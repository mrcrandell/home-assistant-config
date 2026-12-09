# DIY command capture — 2026-12-08

Captured from the macOS SSLight app with Apple PacketLogger. Outgoing ATT Write Command characteristic handle: `0x0009`. All commands below were observed; proposed field meanings are interpretations and need replay validation before ESPHome implementation.

## App settings

- DIY list: create, select, edit, delete, brightness slider, and more menu. Started empty; one red/white pattern was saved during this test.
- Single-pattern branch: static, cycle right, cycle left, move right, move left, flicker, breathe, speed, pause/resume, and Holiday themes color ratio (initially 1 LED per color).
- Animated branch: multiple frames, add/remove frame, jump or breathe playback, speed, pause/resume. Holiday themes is disabled here. Two frames were created for capture; animated pattern was not saved.
- Canvas: pen, undo, redo, change-color brush, fill brush, hue gradient with right/left direction, eyedropper, eraser, clear, spectrum and fixed color swatches. Pan, zoom and full-screen controls also exist. Not all canvas tool variations were exercised.

## Individual bulbs and canvas writes

`AA DA 04 00 IH IL COLOR BB` sets an individual zero-based bulb index. Captured red at index 0: `AA DA 04 00 00 00 00 BB`; white at index 1: `AA DA 04 00 00 01 FF BB`. White is `FF`, red is `00`, erased/unassigned is `FE`. Undo and redo issue corresponding bulb writes (undo index 29: `AA DA 04 00 00 1D FE BB`; redo: same with `FF`).

The fill-brush action on index 0 produced `AA DA 04 01 00 00 FF BB`. Scope of the `01` variant needs further testing; do not treat it as a confirmed whole-string fill command.

Gradient Apply sent two batches, each containing index/color triples. Full bytes are in the sequence below. This supports batch updates: `AA DA LENGTH 00 [INDEX_H INDEX_L COLOR]... BB`. The app split the 50 bulbs into batches of 30 and 20. Captured gradient colors follow a hue progression.

The canvas has 50 bulbs, indexes 0–49. Rows are serpentine: 0–14 left to right; 15–29 right to left; 30–44 left to right; 45–49 right to left.

## Playback

`AA D0 04 MODE BRIGHTNESS SPEED CONTEXT BB` is correlated with mode and editor changes. Brightness was `63`, speed `64` then `32` (100% then 50%). Context was `00` inside canvas, `01` on single-pattern playback, `02` on animated playback. Initial entry also produced context `03`; its meaning is unresolved.

| Mode | Byte |
| --- | --- |
| Static | `00` |
| Cycle right | `02` |
| Cycle left | `01` |
| Move right | `04` |
| Move left | `03` |
| Flicker | `05` |
| Breathe | `06` |

Pause/resume use `AA 11 01 01 BB` / `AA 11 01 00 BB`. Animated jump/breathe additionally sent `AA DC 01 00 BB` / `AA DC 01 01 BB`.

Animation frame management produced `AA D7 02 FRAME ACTION DD`: frame 1 actions `00`, `01`, `02` were observed while entering branch, entering canvas, and completing/adding a frame; adding frame 2 then sent `AA D7 02 02 00 DD`. This is an observed sequence, not a fully decoded frame lifecycle.

## Saved Christmas pattern

Saved a static 50-bulb pattern, alternating red on even indexes and white on odd indexes. The red corresponds to local `automations.yaml` Christmas `hs_color: [0, 100]`; white uses `FF`. The preview showed the full alternation and the app confirmed Save success. Final brightness slider produced `AA 12 01 64 BB` (100%). The lights were left on this pattern. Physical appearance still requires the user's confirmation.

Clicking the already selected saved pattern did not yield a distinct new replay payload during this test. Recall after switching to another scene, persistence across reconnect/power loss, brightness interaction, color ratio behavior, clearing, eyedropper, and full frame upload/save lifecycle remain to be tested. No Home Assistant/ESPHome code was changed.

## Complete captured DIY light-write sequence

The first write below is the 182-byte initialization sent when entering DIY. Unrelated Mac Bluetooth traffic is excluded.

```text
001  AA A6 B2 00 01 02 03 04 05 06 07 08 09 0A 0B 0C 0D 0E 0F 10 11 12 13 14 15 16 17 18 19 1A 1B 1C 1D 1E 1F 20 21 22 23 24 25 26 27 28 29 2A 2B 2C 2D 2E 2F 30 31 32 33 34 35 36 37 38 39 3A 3B 3C 3D 3E 3F 40 41 42 43 44 45 46 47 48 49 4A 4B 4C 4D 4E 4F 50 51 52 53 54 55 56 57 58 59 5A 5B 5C 5D 5E 5F 60 61 62 63 64 65 66 67 68 69 6A 6B 6C 6D 6E 6F 70 71 72 73 74 75 76 77 78 79 7A 7B 7C 7D 7E 7F 80 81 82 83 84 85 86 87 88 89 8A 8B 8C 8D 8E 8F 90 91 92 93 94 95 96 97 98 99 9A 9B 9C 9D 9E 9F A0 A1 A2 A3 A4 A5 A6 A7 A8 A9 AA AB AC AD AE AF B0 B1 8B
002  AA D0 04 00 63 46 03 BB
003  AA D0 04 00 63 64 01 BB
004  AA D0 04 00 63 64 00 BB
005  AA DA 04 00 00 00 00 BB
006  AA DA 04 00 00 01 FF BB
007  AA DA 04 00 00 1D FF BB
008  AA DA 04 00 00 1D FE BB
009  AA DA 04 00 00 1D FF BB
010  AA DA 04 00 00 01 FE BB
011  AA DA 04 01 00 00 FF BB
012  AA DA 5B 00 00 00 00 00 01 01 00 02 03 00 03 05 00 04 07 00 05 09 00 06 0B 00 07 0C 00 08 0E 00 09 10 00 0A 12 00 0B 14 00 0C 16 00 0D 17 00 0E 19 00 0F 1B 00 10 1D 00 11 1F 00 12 21 00 13 22 00 14 24 00 15 26 00 16 28 00 17 2A 00 18 2C 00 19 2D 00 1A 2F 00 1B 31 00 1C 33 00 1D 35 BB
013  AA DA 3D 00 00 1E 37 00 1F 38 00 20 3A 00 21 3C 00 22 3E 00 23 40 00 24 42 00 25 43 00 26 45 00 27 47 00 28 49 00 29 4B 00 2A 4D 00 2B 4E 00 2C 50 00 2D 52 00 2E 54 00 2F 56 00 30 58 00 31 5A BB
014  AA D0 04 00 63 64 01 BB
015  AA D0 04 02 63 64 01 BB
016  AA D0 04 01 63 64 01 BB
017  AA D0 04 04 63 64 01 BB
018  AA D0 04 03 63 64 01 BB
019  AA D0 04 05 63 64 01 BB
020  AA D0 04 06 63 64 01 BB
021  AA D0 04 00 63 64 01 BB
022  AA 11 01 01 BB
023  AA 11 01 00 BB
024  AA D0 04 00 63 64 01 BB
025  AA D0 04 00 63 32 01 BB
026  AA D7 02 01 00 DD
027  AA D0 04 00 63 32 02 BB
028  AA DC 01 00 BB
029  AA D0 04 00 63 32 00 BB
030  AA D7 02 01 01 DD
031  AA DA 04 00 00 00 00 BB
032  AA D7 02 01 02 DD
033  AA D7 02 02 00 DD
034  AA DA 04 01 00 00 00 BB
035  AA D7 02 02 02 DD
036  AA D0 04 00 63 32 02 BB
037  AA DC 01 00 BB
038  AA D0 04 00 63 32 02 BB
039  AA DC 01 01 BB
040  AA D0 04 00 63 32 02 BB
041  AA DC 01 00 BB
042  AA D0 04 00 63 32 01 BB
043  AA D0 04 00 63 32 00 BB
044  AA DA 04 00 00 00 00 BB
045  AA DA 04 00 00 02 00 BB
046  AA DA 04 00 00 04 00 BB
047  AA DA 04 00 00 06 00 BB
048  AA DA 04 00 00 08 00 BB
049  AA DA 04 00 00 0A 00 BB
050  AA DA 04 00 00 0C 00 BB
051  AA DA 04 00 00 0E 00 BB
052  AA DA 04 00 00 10 00 BB
053  AA DA 04 00 00 12 00 BB
054  AA DA 04 00 00 14 00 BB
055  AA DA 04 00 00 16 00 BB
056  AA DA 04 00 00 18 00 BB
057  AA DA 04 00 00 1A 00 BB
058  AA DA 04 00 00 1C 00 BB
059  AA DA 04 00 00 1E 00 BB
060  AA DA 04 00 00 20 00 BB
061  AA DA 04 00 00 22 00 BB
062  AA DA 04 00 00 24 00 BB
063  AA DA 04 00 00 26 00 BB
064  AA DA 04 00 00 28 00 BB
065  AA DA 04 00 00 2A 00 BB
066  AA DA 04 00 00 2C 00 BB
067  AA DA 04 00 00 2E 00 BB
068  AA DA 04 00 00 30 00 BB
069  AA DA 04 00 00 01 FF BB
070  AA DA 04 00 00 03 FF BB
071  AA DA 04 00 00 05 FF BB
072  AA DA 04 00 00 07 FF BB
073  AA DA 04 00 00 09 FF BB
074  AA DA 04 00 00 0B FF BB
075  AA DA 04 00 00 0D FF BB
076  AA DA 04 00 00 0F FF BB
077  AA DA 04 00 00 11 FF BB
078  AA DA 04 00 00 13 FF BB
079  AA DA 04 00 00 15 FF BB
080  AA DA 04 00 00 17 FF BB
081  AA DA 04 00 00 19 FF BB
082  AA DA 04 00 00 1B FF BB
083  AA DA 04 00 00 1D FF BB
084  AA DA 04 00 00 1F FF BB
085  AA DA 04 00 00 21 FF BB
086  AA DA 04 00 00 23 FF BB
087  AA DA 04 00 00 25 FF BB
088  AA DA 04 00 00 27 FF BB
089  AA DA 04 00 00 29 FF BB
090  AA DA 04 00 00 2B FF BB
091  AA DA 04 00 00 2D FF BB
092  AA DA 04 00 00 2F FF BB
093  AA DA 04 00 00 31 FF BB
094  AA D0 04 00 63 32 01 BB
095  AA 12 01 64 BB
```
