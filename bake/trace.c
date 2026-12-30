// Works out how much light each group of lamps throws on every patch of every face, with shadows and
// light bouncing from stone to stone. Reads quads.bin, writes light.bin (height x 1024 x 8 floats).
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <stdint.h>
#include <pthread.h>
typedef struct { float x, y, z; } V;
static V add(V a, V b) { return (V){a.x + b.x, a.y + b.y, a.z + b.z}; }
static V sub(V a, V b) { return (V){a.x - b.x, a.y - b.y, a.z - b.z}; }
static V mul(V a, float k) { return (V){a.x * k, a.y * k, a.z * k}; }
static float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static V cross(V a, V b) { return (V){a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static V unit(V a) { return mul(a, 1 / sqrtf(dot(a, a))); }
typedef struct { V p[4], n; float origin[3], e[3], f[3], size[2], rect[4]; float group, power, albedo, thin; } Q; // as written by bake.mjs
typedef struct { V a, e1, e2; int q; } T;
typedef struct { V lo, hi; int l, r, first, n; } N;
static Q *qs; static int nq; static T *ts; static int nt; static N *ns; static int nn;
static int H, SPP; static float *out; static uint8_t *bad;
static int axis;
static float mid(const T *t) { V c = add(t->a, mul(add(t->e1, t->e2), 1 / 3.f)); return axis == 0 ? c.x : axis == 1 ? c.y : c.z; }
static int cmp(const void *a, const void *b) { float x = mid(a), y = mid(b); return x < y ? -1 : x > y; }
static int build(int first, int n) {
  int id = nn++; N *o = &ns[id]; o->lo = (V){1e9, 1e9, 1e9}; o->hi = (V){-1e9, -1e9, -1e9};
  for (int i = first; i < first + n; i++) { V p[3] = {ts[i].a, add(ts[i].a, ts[i].e1), add(ts[i].a, ts[i].e2)};
    for (int k = 0; k < 3; k++) { o->lo.x = fminf(o->lo.x, p[k].x); o->lo.y = fminf(o->lo.y, p[k].y); o->lo.z = fminf(o->lo.z, p[k].z); o->hi.x = fmaxf(o->hi.x, p[k].x); o->hi.y = fmaxf(o->hi.y, p[k].y); o->hi.z = fmaxf(o->hi.z, p[k].z); } }
  if (n <= 4) { o->n = n; o->first = first; return id; }
  o->n = 0; V d = sub(o->hi, o->lo); axis = d.x > d.y && d.x > d.z ? 0 : d.y > d.z ? 1 : 2;
  qsort(ts + first, n, sizeof(T), cmp);
  int l = build(first, n / 2), r = build(first + n / 2, n - n / 2);
  ns[id].l = l; ns[id].r = r; return id;
}
static int hit(V o, V d, float *tmax, int any, int skipLamps) {
  V inv = {1 / d.x, 1 / d.y, 1 / d.z}; int st[64], sp = 0, best = -1; st[sp++] = 0;
  while (sp) { N *b = &ns[st[--sp]];
    float x0 = (b->lo.x - o.x) * inv.x, x1 = (b->hi.x - o.x) * inv.x, y0 = (b->lo.y - o.y) * inv.y, y1 = (b->hi.y - o.y) * inv.y, z0 = (b->lo.z - o.z) * inv.z, z1 = (b->hi.z - o.z) * inv.z;
    float a = fmaxf(fmaxf(fminf(x0, x1), fminf(y0, y1)), fminf(z0, z1)), c = fminf(fminf(fmaxf(x0, x1), fmaxf(y0, y1)), fmaxf(z0, z1));
    if (a > c || c < 0 || a > *tmax) continue;
    if (!b->n) { st[sp++] = b->l; st[sp++] = b->r; continue; }
    for (int i = b->first; i < b->first + b->n; i++) { T *t = &ts[i];
      if (skipLamps && qs[t->q].group >= 0) continue;
      V p = cross(d, t->e2); float det = dot(t->e1, p); if (fabsf(det) < 1e-9f) continue; float f = 1 / det;
      V s = sub(o, t->a); float u = dot(s, p) * f; if (u < 0 || u > 1) continue;
      V q = cross(s, t->e1); float v = dot(d, q) * f; if (v < 0 || u + v > 1) continue;
      float h = dot(t->e2, q) * f; if (h > 1e-4f && h < *tmax) { *tmax = h; best = t->q; if (any) return best; } } }
  return best;
}
static float rnd(uint64_t *s) { *s ^= *s << 13; *s ^= *s >> 7; *s ^= *s << 17; return (float)((*s >> 40) / 16777216.0); }
static int lampQ[8][64], lampN[8]; static float lampA[8][64], lampSum[8]; // area times power, added up
static float area(Q *q) { return sqrtf(dot(cross(sub(q->p[1], q->p[0]), sub(q->p[3], q->p[0])), cross(sub(q->p[1], q->p[0]), sub(q->p[3], q->p[0])))); }
static void direct(V p, V n, float w, float *acc, uint64_t *s, int bounce) {
  for (int g = 0; g < 8; g++) { if (!lampN[g]) continue;
    float k = 1; if (bounce) { if (rnd(s) > 0.45f) continue; k = 1 / 0.45f; }
    float r = rnd(s) * lampSum[g]; int i = 0; while (i < lampN[g] - 1 && lampA[g][i] < r) i++;
    Q *l = &qs[lampQ[g][i]]; float u = rnd(s), v = rnd(s);
    V at = add(l->p[0], add(mul(sub(l->p[1], l->p[0]), u), mul(sub(l->p[3], l->p[0]), v)));
    V d = sub(at, p); float L2 = dot(d, d), L = sqrtf(L2); d = mul(d, 1 / L);
    float c = dot(n, d), cl = -dot(l->n, d); if (c <= 0 || cl <= 0) continue;
    float t = L - 2e-3f; if (hit(add(p, mul(n, 1e-3f)), d, &t, 1, 1) >= 0) continue;
    float e = w * k * lampSum[g] * c * cl / (3.14159f * fmaxf(L2, bounce ? 0.6f : 0.01f));
    if (bounce) e = fminf(e, g ? 0.05f : 0.6f); // a rare very bright path would leave a speckle
    acc[g] += e;
  }
}
static V around(V n, uint64_t *s) { float a = 6.2831853f * rnd(s), r = rnd(s), q = sqrtf(r); V t = fabsf(n.x) > 0.8f ? (V){0, 1, 0} : (V){1, 0, 0}; V u = unit(cross(t, n)), v = cross(n, u);
  return add(add(mul(u, cosf(a) * q), mul(v, sinf(a) * q)), mul(n, sqrtf(1 - r))); }
static int next;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static void *work(void *_) {
  for (;;) { pthread_mutex_lock(&lock); int qi = next++; pthread_mutex_unlock(&lock); if (qi >= nq) return 0;
    Q *q = &qs[qi]; if (q->group >= 0) continue; uint64_t s = 88172645463325252ULL ^ ((uint64_t)qi * 0x9E3779B97F4A7C15ULL); for (int i = 0; i < 9; i++) rnd(&s);
    int w = q->rect[2], h = q->rect[3]; V O = {q->origin[0], q->origin[1], q->origin[2]}, E = {q->e[0], q->e[1], q->e[2]}, F = {q->f[0], q->f[1], q->f[2]};
    for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) { float acc[8] = {0}; int inside = 0;
      for (int k = 0; k < SPP; k++) {
        float a = (x + rnd(&s) - 0.5f) / (w - 1), b = (y + rnd(&s) - 0.5f) / (h - 1); a = fminf(fmaxf(a, 0.002f), 0.998f); b = fminf(fmaxf(b, 0.002f), 0.998f);
        V p = add(O, add(mul(E, a * q->size[0]), mul(F, b * q->size[1]))), n = q->n; p = add(p, mul(n, 2e-3f)); float through = 1;
        direct(p, n, 1, acc, &s, 0);
        for (int bn = 0; bn < 4; bn++) { V d = around(n, &s); float t = 1e9; int j = hit(add(p, mul(n, 1e-3f)), d, &t, 0, 1); if (j < 0) break;
          if (dot(qs[j].n, d) > 0) { if (!bn && t < 0.6f) inside++; break; }
          p = add(p, mul(d, t)); n = qs[j].n; p = add(p, mul(n, 2e-3f)); through *= qs[j].albedo; direct(p, n, through, acc, &s, 1); if (through < 0.05f) break; } }
      int o = ((int)q->rect[1] + y) * 1024 + (int)q->rect[0] + x; for (int g = 0; g < 8; g++) out[o * 8 + g] = acc[g] / SPP;
      bad[o] = inside > SPP / 3 ? 2 : 1; }
    // Smooth over neighbours on the same face, leaving out spots that lie inside another stone
    float *tmp = malloc(sizeof(float) * 8 * w * h); static const float K[5] = {0.16f, 0.22f, 0.24f, 0.22f, 0.16f};
    int X0 = q->rect[0], Y0 = q->rect[1];
    for (int pass = 0; pass < 4; pass++) { for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) { float sum[8] = {0}, ws = 0; int me = bad[(Y0 + y) * 1024 + X0 + x];
        int R = me == 2 ? 2 : 1;
        for (int j = -R; j <= R; j++) for (int i = -R; i <= R; i++) { int u = x + i, v = y + j; if (u < 0 || v < 0 || u >= w || v >= h) continue; int o = (Y0 + v) * 1024 + X0 + u; if (bad[o] == 2) continue;
          float k = K[i + 2] * K[j + 2]; ws += k; for (int g = 0; g < 8; g++) sum[g] += out[o * 8 + g] * k; }
        for (int g = 0; g < 8; g++) tmp[(y * w + x) * 8 + g] = ws > 0 ? sum[g] / ws : -1; }
      for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) { int o = (Y0 + y) * 1024 + X0 + x; float *t = &tmp[(y * w + x) * 8]; if (t[0] >= 0) { if (bad[o] == 2 || pass < 3) for (int g = 0; g < 8; g++) out[o * 8 + g] = t[g]; if (bad[o] == 2) bad[o] = 1; } } }
    free(tmp);
    for (int y = -1; y <= h; y++) for (int x = -1; x <= w; x++) { if (x >= 0 && y >= 0 && x < w && y < h) continue; int u = x < 0 ? 0 : x >= w ? w - 1 : x, v = y < 0 ? 0 : y >= h ? h - 1 : y; int a = (Y0 + y) * 1024 + X0 + x, b = (Y0 + v) * 1024 + X0 + u; if (a >= 0 && a < H * 1024) memcpy(&out[a * 8], &out[b * 8], 32); }
  }
}
int main(int c, char **v) {
  SPP = atoi(v[3]); FILE *f = fopen(v[1], "rb"); int32_t head[2]; if (fread(head, 4, 2, f) != 2) return 1; nq = head[0]; H = head[1];
  qs = malloc(sizeof(Q) * nq); if (fread(qs, sizeof(Q), nq, f) != (size_t)nq) return 2; fclose(f);
  ts = malloc(sizeof(T) * nq * 2); for (int i = 0; i < nq; i++) { Q *q = &qs[i]; if (q->thin > 0) continue; ts[nt++] = (T){q->p[0], sub(q->p[1], q->p[0]), sub(q->p[2], q->p[0]), i}; ts[nt++] = (T){q->p[0], sub(q->p[2], q->p[0]), sub(q->p[3], q->p[0]), i};
    if (q->group >= 0) { int g = q->group; lampSum[g] += area(q) * q->power; lampQ[g][lampN[g]] = i; lampA[g][lampN[g]++] = lampSum[g]; } }
  ns = malloc(sizeof(N) * nt * 2); build(0, nt); out = calloc((size_t)H * 1024 * 8, 4); bad = calloc((size_t)H * 1024, 1);
  pthread_t th[4]; for (int i = 0; i < 4; i++) pthread_create(&th[i], 0, work, 0); for (int i = 0; i < 4; i++) pthread_join(th[i], 0);
  f = fopen(v[2], "wb"); fwrite(out, 4, (size_t)H * 1024 * 8, f); fclose(f); return 0;
}
