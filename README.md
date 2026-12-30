# Kerf

A saber rhythm game for the Quest browser. It searches Beat Saver, downloads the chart you pick and plays it in VR. On a flat screen it can play a chart by itself so you can watch.

Not connected to Beat Saber, Beat Games or Beat Saver. No Beat Saber models, sounds, songs or logos are used. Charts stay the work of their mappers, who are credited in the song list.

## Run it

    npm install
    npm run dev      # http://localhost:8080
    npm run build    # makes dist/, a folder of plain files for any https host

VR only starts from an https address, or from localhost.

## Looks

Two places, switched under Settings, Place: a concrete hall with one cut of light in its far wall, and a black timber pier over still water at dusk. Each brings its own blocks, sabers, walls and board. The chart's light events drive the lamps in both.

## Controls

| | |
|---|---|
| Trigger | press what you point at |
| Thumbstick up or down | page through the list |
| Thumbstick click | recenter |
| A, B, X or Y | pause, resume |

## What matches Beat Saber

Checked against three recorded plays from SimSaber (668 cuts): 663 cuts land on the same frame, the other 5 one frame off, and the final scores agree to 99.975% or better.

- Block, bomb and wall hitboxes, the cut angle limit and the minimum speed
- Points: wind-up to 70, follow-through to 30, center to 15, and the multiplier steps
- Energy, misses, chains and arcs
- Note speed, jump distance, the rush in, the jump curve, lane swaps and speed changes during a song
- Vibration on every cut, blocks that split along the real cut

## What doesn't

- The saber angle is worked out from known controller offsets, not measured on a headset. Tilt, turn and reach are in Settings.
- The hitbox of chain links is an estimate.
- Newer light shows (group lighting) aren't drawn. The arena follows the notes instead.
- Environments, avatars, modifiers other than No fail and Left-handed, online leaderboards and multiplayer are not there.
- Difficulties that need Noodle Extensions, Mapping Extensions or Vivify are hidden.

Chart versions 2, 3 and 4 load: Standard, One Saber, No Arrows, 90, 360, Lawless and Legacy.

## Tests

    npm test                      # cuts and scoring
    node test/soak.mjs            # whole charts through the whole game
    node test/xr.mjs              # a pretend Quest 3 with moving controllers
    node test/sync.mjs 0.15 0.05  # hit sounds with a slow speaker and early swings
    node test/frames.mjs Bad 0 x 86   # what the player sees at a given second

The tests need SimSaber and bsmap checked out for their recordings and example charts. Their paths are at the top of each test file.

## Thanks

The measured numbers come from MetaGuard's SimSaber and the BSMG wiki. three.js, fflate, esbuild, iwer. Letters: Sofia Sans.
