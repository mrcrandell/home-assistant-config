# House scene capture — 2026-12-08

Captured from the macOS SSLight app with Apple PacketLogger, outgoing ATT Write Command to characteristic handle `0x0009`. All 58 preset selections below were individually exercised and matched the recorded payload. Brightness displayed 100%, speed displayed 54% before slider tests. These are the app’s current preset-selection commands; factory color definitions inside controller firmware are not transmitted by these selections.

## Every House preset

| App preset | Captured command |
| --- | --- |
| 1 | `AA 03 07 02 01 03 E8 00 36 00 FF D7` |
| 2 | `AA 03 07 02 02 03 E8 00 36 00 FF D8` |
| 3 | `AA 03 07 02 03 03 E8 00 36 00 FF D9` |
| 4 | `AA 03 07 02 04 03 E8 00 36 00 FF DA` |
| 5 | `AA 03 07 02 05 03 E8 00 36 00 FF DB` |
| 6 | `AA 03 07 02 06 03 E8 00 36 00 FF DC` |
| 7 | `AA 03 07 02 07 03 E8 00 36 00 FF DD` |
| 8 | `AA 03 07 02 08 03 E8 00 36 00 FF DE` |
| 9 | `AA 03 07 02 09 03 E8 00 36 00 FF DF` |
| 10 | `AA 03 07 02 0A 03 E8 00 36 00 FF E0` |
| 11 | `AA 03 07 02 0B 03 E8 00 36 00 FF E1` |
| 12 | `AA 03 07 02 0C 03 E8 00 36 00 FF E2` |
| 13 | `AA 03 07 02 0D 03 E8 00 36 00 FF E3` |
| 14 | `AA 03 07 02 0E 03 E8 00 36 00 FF E4` |
| 15 | `AA 03 07 02 0F 03 E8 00 36 00 FF E5` |
| 16 | `AA 03 07 02 10 03 E8 00 36 00 FF E6` |
| 17 | `AA 03 07 02 11 03 E8 00 36 00 FF E7` |
| 18 | `AA 03 07 02 12 03 E8 00 36 00 FF E8` |
| 19 | `AA 03 07 02 13 03 E8 00 36 00 FF E9` |
| 20 | `AA 03 07 02 14 03 E8 00 36 00 FF EA` |
| 21 | `AA 03 07 02 15 03 E8 00 36 00 FF EB` |
| 22 | `AA 03 07 02 16 03 E8 00 36 00 FF EC` |
| 23 | `AA 03 07 02 17 03 E8 00 36 00 FF ED` |
| 24 | `AA 03 07 02 18 03 E8 00 36 00 FF EE` |
| 25 | `AA 03 07 02 19 03 E8 00 36 00 FF EF` |
| 26 | `AA 03 07 02 1A 03 E8 00 36 00 FF F0` |
| 27 | `AA 03 07 02 1B 03 E8 00 36 00 FF F1` |
| 28 | `AA 03 07 02 1C 03 E8 00 36 00 FF F2` |
| 29 | `AA 03 07 02 1D 03 E8 00 36 00 FF F3` |
| 30 | `AA 03 07 02 1E 03 E8 00 36 00 FF F4` |
| 31 | `AA 03 07 02 1F 03 E8 00 36 00 FF F5` |
| 32 | `AA 03 07 02 20 03 E8 00 36 00 FF F6` |
| 33 | `AA 03 07 02 21 03 E8 00 36 00 FF F7` |
| 34 | `AA 03 07 02 22 03 E8 00 36 00 FF F8` |
| 35 | `AA 03 07 02 23 03 E8 00 36 00 FF F9` |
| 36 | `AA 03 07 02 24 03 E8 00 36 00 FF FA` |
| 37 | `AA 03 07 02 25 03 E8 00 36 00 FF FB` |
| 38 | `AA 03 07 02 26 03 E8 00 36 00 FF FC` |
| 39 | `AA 03 07 02 27 03 E8 00 36 00 FF FD` |
| 40 | `AA 03 07 02 28 03 E8 00 36 00 FF FE` |
| 41 | `AA 03 07 02 29 03 E8 00 36 00 FF FF` |
| 42 | `AA 03 07 02 2A 03 E8 00 36 00 FF 00` |
| 43 | `AA 03 07 02 2B 03 E8 00 36 00 FF 01` |
| 44 | `AA 03 07 02 2C 03 E8 00 36 00 FF 02` |
| 45 | `AA 03 07 02 2D 03 E8 00 36 00 FF 03` |
| 46 | `AA 03 07 02 2E 03 E8 00 36 00 FF 04` |
| 47 | `AA 03 07 02 2F 03 E8 00 36 00 FF 05` |
| 48 | `AA 03 07 02 30 03 E8 00 36 00 FF 06` |
| 49 | `AA 03 07 02 31 03 E8 00 36 00 FF 07` |
| 50 | `AA 03 07 02 32 03 E8 00 36 00 FF 08` |
| 51 | `AA 03 07 02 33 03 E8 00 36 00 FF 09` |
| 52 | `AA 03 07 02 34 03 E8 00 36 00 FF 0A` |
| 53 | `AA 03 07 02 35 03 E8 00 36 00 FF 0B` |
| 54 | `AA 03 07 02 36 03 E8 00 36 00 FF 0C` |
| 55 | `AA 03 07 02 37 03 E8 00 36 00 FF 0D` |
| 56 | `AA 03 07 02 38 03 E8 00 36 00 FF 0E` |
| 57 | `AA 03 07 02 39 03 E8 00 36 00 FF 0F` |
| 58 | `AA 03 07 02 3A 03 E8 00 36 00 FF 10` |

## Controls and editor commands

| Action | Captured command |
| --- | --- |
| Pause | `AA 11 01 01 BB` |
| Resume | `AA 11 01 00 BB` |
| Brightness displayed 48% | `AA 12 01 30 BB` |
| Brightness displayed 100% | `AA 12 01 63 BB` |
| Speed displayed 1% | `AA 0C 01 01 B8` |
| Speed displayed 100% | `AA 0C 01 63 1A` |
| Speed displayed 54% | `AA 0C 01 35 EC` |
| Open effect 58 editor after slider tests | `AA 03 07 02 3A 03 DE 00 35 00 FF 05` |
| Reverse effect 58 | `AA 03 07 02 3A 03 DE 00 35 02 08` |
| Restore effect 58 | `AA 03 07 02 3A 03 DE 00 35 03 09` |
| Effect 58 palette: white | `AA 03 09 02 3A 03 DE 00 35 01 01 FF 09` |
| Effect 58 palette: red | `AA 03 09 02 3A 03 DE 00 35 01 01 00 0A` |
| Effect 1: replace first palette color with white | `AA 03 0F 02 01 03 DE 00 35 01 07 FF 3C 78 1E 5A 87 FF 8E` |
| Effect 1: remove selected first color | `AA 03 0E 02 01 03 DE 00 35 01 06 3C 78 1E 5A 87 FF 8D` |
| Effect 1: add color (white appended) | `AA 03 0F 02 01 03 DE 00 35 01 07 3C 78 1E 5A 87 FF FF 8E` |
| Restore effect 1 | `AA 03 07 02 01 03 DE 00 35 03 D0` |

The editor shows an animated house preview, selectable effect-color slots, a hue spectrum, fixed color swatches, plus/minus color count controls for multicolor effects, reverse, restore, and a checkmark. Effect 58 had one color; effect 1 had seven. Changes to colors send immediately; the checkmark returned to Scene Effect without an additional write in the observed test. A bulb drawn in a preview alone does not establish individual bulb addressability. DIY remains untested and was not opened.

Palette frame interpretation supported by these captures: `AA 03 LL 02 ID BH BL SH SL 01 COUNT COLORS... CHECKSUM`. Color values match half-degree hue for saturated colors (green `3C`, blue `78`, yellow `1E`, cyan `5A`, purple `87`), with `FF` as white. Arbitrary hue/saturation encoding is not fully established. Reverse and restore use operation bytes `02` and `03` after speed, and omit the `00 FF` default-palette marker. Their length field remains `07` despite shorter actual payload; preserve captured behavior. Checksums are low-byte additive sums.

Slider rounding: a displayed 100% sent 99 (`63`) and entering an editor then sent brightness 990 (`03 DE`); displayed 54% sent speed 53 (`35`). Do not assume labels equal wire values.

## Favorites and loop

Favorites are empty after cleanup. Two temporary favorites (1 and 2) were added, loop was enabled, interval moved from 30s to displayed 140s, restored to 30s, then loop disabled and both favorites removed. The following configuration writes were captured:

```text
AA 19 10 00 1E 01 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
AA 19 10 00 1E 03 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
AA 19 10 01 1E 03 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
AA 19 10 00 1E 03 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
AA 19 10 00 1E 02 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
AA 19 10 00 1E 00 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
```

The loop frame begins `AA 19 10 ENABLE INTERVAL ... BB`. At 30s, interval is `1E`. Favorite 1 produced a first mask byte `01`, favorites 1+2 produced `03`, favorite 2 produced `02`, and no favorites produced `00`; this supports a bitmask interpretation, but mappings above ID 2 are not yet verified. The 140s slider move did not produce a separate outgoing write in the capture; persistence/transmission of changed intervals remains unresolved. No firmware-loop timing test was performed.

## Home Assistant implementation map

- Preset selector: all IDs 1–58 have captured selection commands; brightness and speed can be encoded into the selection frame.
- Scene brightness, speed, pause and resume: direct command captures available.
- Custom scene palette, reverse, restore: new command families captured; validate replay before exposing controls.
- Favorites and looping: setup frame captured; interval behavior and mask mapping need further tests.
- Editor variations across all 58 presets, arbitrary colors, per-bulb editing, and physical appearance of each effect remain unverified. No ESPHome implementation or firmware change was made in this capture.

## Complete outgoing light-write sequence

Only light characteristic writes are included below; unrelated Mac Bluetooth traffic is excluded.

```text
001  AA 03 07 02 01 03 E8 00 36 00 FF D7
002  AA 03 07 02 02 03 E8 00 36 00 FF D8
003  AA 03 07 02 03 03 E8 00 36 00 FF D9
004  AA 03 07 02 04 03 E8 00 36 00 FF DA
005  AA 03 07 02 05 03 E8 00 36 00 FF DB
006  AA 03 07 02 06 03 E8 00 36 00 FF DC
007  AA 03 07 02 07 03 E8 00 36 00 FF DD
008  AA 03 07 02 08 03 E8 00 36 00 FF DE
009  AA 03 07 02 09 03 E8 00 36 00 FF DF
010  AA 03 07 02 0A 03 E8 00 36 00 FF E0
011  AA 03 07 02 0B 03 E8 00 36 00 FF E1
012  AA 03 07 02 0C 03 E8 00 36 00 FF E2
013  AA 03 07 02 0D 03 E8 00 36 00 FF E3
014  AA 03 07 02 0E 03 E8 00 36 00 FF E4
015  AA 03 07 02 0F 03 E8 00 36 00 FF E5
016  AA 03 07 02 10 03 E8 00 36 00 FF E6
017  AA 03 07 02 11 03 E8 00 36 00 FF E7
018  AA 03 07 02 12 03 E8 00 36 00 FF E8
019  AA 03 07 02 13 03 E8 00 36 00 FF E9
020  AA 03 07 02 14 03 E8 00 36 00 FF EA
021  AA 03 07 02 15 03 E8 00 36 00 FF EB
022  AA 03 07 02 16 03 E8 00 36 00 FF EC
023  AA 03 07 02 17 03 E8 00 36 00 FF ED
024  AA 03 07 02 18 03 E8 00 36 00 FF EE
025  AA 03 07 02 19 03 E8 00 36 00 FF EF
026  AA 03 07 02 1A 03 E8 00 36 00 FF F0
027  AA 03 07 02 1B 03 E8 00 36 00 FF F1
028  AA 03 07 02 1C 03 E8 00 36 00 FF F2
029  AA 03 07 02 1D 03 E8 00 36 00 FF F3
030  AA 03 07 02 1E 03 E8 00 36 00 FF F4
031  AA 03 07 02 1F 03 E8 00 36 00 FF F5
032  AA 03 07 02 20 03 E8 00 36 00 FF F6
033  AA 03 07 02 21 03 E8 00 36 00 FF F7
034  AA 03 07 02 22 03 E8 00 36 00 FF F8
035  AA 03 07 02 23 03 E8 00 36 00 FF F9
036  AA 03 07 02 24 03 E8 00 36 00 FF FA
037  AA 03 07 02 25 03 E8 00 36 00 FF FB
038  AA 03 07 02 26 03 E8 00 36 00 FF FC
039  AA 03 07 02 27 03 E8 00 36 00 FF FD
040  AA 03 07 02 28 03 E8 00 36 00 FF FE
041  AA 03 07 02 29 03 E8 00 36 00 FF FF
042  AA 03 07 02 2A 03 E8 00 36 00 FF 00
043  AA 03 07 02 2B 03 E8 00 36 00 FF 01
044  AA 03 07 02 2C 03 E8 00 36 00 FF 02
045  AA 03 07 02 2D 03 E8 00 36 00 FF 03
046  AA 03 07 02 2E 03 E8 00 36 00 FF 04
047  AA 03 07 02 2F 03 E8 00 36 00 FF 05
048  AA 03 07 02 30 03 E8 00 36 00 FF 06
049  AA 03 07 02 31 03 E8 00 36 00 FF 07
050  AA 03 07 02 32 03 E8 00 36 00 FF 08
051  AA 03 07 02 33 03 E8 00 36 00 FF 09
052  AA 03 07 02 34 03 E8 00 36 00 FF 0A
053  AA 03 07 02 35 03 E8 00 36 00 FF 0B
054  AA 03 07 02 36 03 E8 00 36 00 FF 0C
055  AA 03 07 02 37 03 E8 00 36 00 FF 0D
056  AA 03 07 02 38 03 E8 00 36 00 FF 0E
057  AA 03 07 02 39 03 E8 00 36 00 FF 0F
058  AA 03 07 02 3A 03 E8 00 36 00 FF 10
059  AA 11 01 01 BB
060  AA 11 01 00 BB
061  AA 12 01 30 BB
062  AA 12 01 63 BB
063  AA 0C 01 01 B8
064  AA 0C 01 63 1A
065  AA 0C 01 35 EC
066  AA 03 07 02 3A 03 DE 00 35 00 FF 05
067  AA 03 07 02 3A 03 DE 00 35 02 08
068  AA 03 07 02 3A 03 DE 00 35 03 09
069  AA 03 09 02 3A 03 DE 00 35 01 01 FF 09
070  AA 03 09 02 3A 03 DE 00 35 01 01 00 0A
071  AA 03 07 02 3A 03 DE 00 35 02 08
072  AA 03 07 02 3A 03 DE 00 35 03 09
073  AA 03 07 02 01 03 DE 00 35 00 FF CC
074  AA 03 07 02 01 03 DE 00 35 00 FF CC
075  AA 03 07 02 01 03 DE 00 35 00 FF CC
076  AA 03 0F 02 01 03 DE 00 35 01 07 FF 3C 78 1E 5A 87 FF 8E
077  AA 03 0E 02 01 03 DE 00 35 01 06 3C 78 1E 5A 87 FF 8D
078  AA 03 0F 02 01 03 DE 00 35 01 07 3C 78 1E 5A 87 FF FF 8E
079  AA 03 07 02 01 03 DE 00 35 03 D0
080  AA 19 10 00 1E 01 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
081  AA 03 07 02 01 03 DE 00 35 00 FF CC
082  AA 03 07 02 02 03 DE 00 35 00 FF CD
083  AA 19 10 00 1E 03 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
084  AA 03 07 02 02 03 DE 00 35 00 FF CD
085  AA 19 10 01 1E 03 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
086  AA 19 10 00 1E 03 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
087  AA 19 10 00 1E 02 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
088  AA 19 10 00 1E 00 00 00 00 00 00 00 00 00 00 00 00 00 00 BB
```
