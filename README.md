# Kerf

A rhythm game for the Quest browser and for phones. It searches Beat Saver, downloads the chart you pick and plays it: in VR with two sabers, on a phone with your fingers. On a computer it can play a chart by itself so you can watch.

Not connected to Beat Saber, Beat Games or Beat Saver. No Beat Saber models, sounds, songs or logos are used. Charts stay the work of their mappers, who are credited in the song list.

## Run it

    npm install
    npm run dev      # http://localhost:8080
    npm run build    # makes dist/, a folder of plain files for any https host

VR, a phone's motion sensors and its camera only work from an https address, or from localhost.

## Looks

Two places, switched under Settings, Place: an underground stone quarry, lit by the light blades still stuck in the cuts they made, and a black timber pier over still water at dusk. The chart's light events drive the lamps in both.

The quarry's light is worked out beforehand by a small path tracer, one layer for each group of lamps, and mixed live while a song plays:

    npm run bake            # needs a C compiler and Python with numpy and Pillow; a few minutes
    node bake/bake.mjs 12   # a quick rough one

## Controls

| | |
|---|---|
| Saber | point at things in the menu, cut the block to play, resume or play again |
| Trigger | press what you point at |
| Thumbstick up or down | page through the list |
| Thumbstick click | recenter |
| A, B, X or Y | pause, resume |

## On a phone

The page shows the phone version by itself. Hold the phone upright or on its side; swipe through the block in the menu to start.

- **Slicing:** any number of fingers. A swipe has to run along the arrow, within 60 degrees, and cross the block within 0.16 seconds before or 0.13 after its beat. A finger that rests or creeps cuts nothing, and going back the way you came doesn't count against you unless it's right on the block and the beat.
- **Points:** the run-up to the block is worth 70, running on past it 30, the center 15. Best scores are kept apart from the headset's.
- **Phone motion** is a setting and starts off, so nothing moves but the blocks. *Tilt* lets you look around the track by tilting the phone, *Tilt and camera* also by moving it. Either way the blocks land where they would without it, so nothing slips away from under a finger, and walls only count when it's on.
- **The camera's pictures** are looked at on the phone and thrown away.
- **Center**, top right while motion is on, makes the way you hold the phone straight ahead. It also catches up slowly by itself.
- **Full screen:** Android phones do it by themselves when a song starts. On an iPhone or iPad, Safari only does it for pages opened from the Home Screen: Share, then Add to Home Screen.
- **Hit sound:** Slice, Snap or Spark, or a file of your own, which stays on your device. In the headset's browser, pick the file on the page before you enter VR.
- **How a hit sounds** follows the swing: its speed, the way it came before the block and goes on after it, and how close to the middle it went. A flick is dull and short, a full swing is bright, deep and rings out. When sound has a long way to go, as with wireless earphones, the hit is sent off early, sounding like the swing so far, and put right at the cut.
- **Settings:** motion, whether any finger cuts any color or the left one red and the right one blue, vibration, sound delay.

Songs come as Ogg Vorbis, which iPhones play since iOS 18.4. Android phones vibrate on a cut. iPhones have no vibration for pages; a page can make one of their switches knock on some versions of iOS (17.4 to 26.4 by what others report), and the game uses that where it works.

The tracker in `src/phone/track.js` is written for this game. On handheld recordings with a known path (TUM RGB-D) it was 1 to 5 cm off over 20 seconds of ordinary movement, and lost its way in fast sweeps across a whole room. How far a movement goes in the hall depends on how far away the things in the room are, since one camera can't tell.

## What matches Beat Saber

Checked against three recorded plays from SimSaber (668 cuts): 663 cuts land on the same frame, the other 5 one frame off, and the final scores agree to 99.975% or better.

- Block, bomb and wall hitboxes, the cut angle limit and the minimum speed
- Points: wind-up to 70, follow-through to 30, center to 15, and the multiplier steps
- Energy, misses, chains and arcs
- Note speed, jump distance, the rush in, the jump curve, lane swaps and speed changes during a song
- Vibration on every cut, blocks that split along the real cut

## What doesn't

- The saber angle is worked out from known offsets: the original holds the blade 40 degrees above where the controller aims, and Meta's own emulator puts a WebXR grip 45 degrees above that, which leaves 5 down. Tilt, turn and reach are in Settings.
- The hitbox of chain links is an estimate.
- Newer light shows (group lighting) aren't drawn. The arena follows the notes instead.
- Environments, avatars, modifiers other than No fail and Left-handed, online leaderboards and multiplayer are not there.
- Difficulties that need Noodle Extensions, Mapping Extensions or Vivify are hidden.

Chart versions 2, 3 and 4 load: Standard, One Saber, No Arrows, 90, 360, Lawless and Legacy.

## Tests

    npm test                      # cuts and scoring
    node test/soak.mjs            # whole charts through the whole game
    node test/xr.mjs              # a pretend Quest 3 with moving controllers
    node test/offer.mjs           # cutting the block in the menu starts the song
    node test/closeup.mjs         # blocks up close, whole and cut
    node test/sync.mjs 0.15 0.05  # hit sounds with a slow speaker and early swings
    node test/frames.mjs Bad 0 x 86   # what the player sees at a given second
    node test/touch.mjs           # charts played by made-up thumbs, exact and sloppy
    node test/hitsound.mjs        # hit sounds, and a file of your own
    node test/phone-away.mjs      # leaving the tab, late sizes, lost sound and picture
    node test/hold.mjs            # every way of holding a phone
    node test/phone-menu.mjs      # the phone version by touch, and with everything refused
    node test/phone-list.mjs      # the song list, filling up and scrolling
    node test/phone-play.mjs      # a chart with a bot's fingers while the phone sways
    node test/phone-eye.mjs xyz   # the camera, fed with a recorded walk
    node test/phone-shot.mjs tall 1 Hard name:47.6   # what the player sees at a given second

The tests need SimSaber and bsmap checked out for their recordings and example charts. Their paths are at the top of each test file.

## Thanks

The measured numbers come from MetaGuard's SimSaber and the BSMG wiki. three.js, fflate, esbuild, iwer. Letters: Big Shoulders Stencil and Sofia Sans.
