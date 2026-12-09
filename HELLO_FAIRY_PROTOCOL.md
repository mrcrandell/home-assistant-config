# Decoding the Hello Fairy Bluetooth Protocol: A Reverse-Engineering Guide

This guide details how to reverse-engineer and extract raw Bluetooth Low Energy (BLE) control commands from smart light strings using the **Hello Fairy** app.

Many budget smart light strips and seasonal lights (such as C9 Christmas strings) use proprietary or undocumented BLE protocols. Rather than relying on trial-and-error payload guessing, sniffing the BLE traffic between your mobile app and the light controller lets you capture exact hex structures for Home Assistant, ESPHome, or custom microcontrollers.

---

## Prerequisites

- **Hello Fairy App** installed on an iOS device (iPhone) or Android phone.
- **Apple Silicon Mac** (for Wireshark/PacketLogger analysis) or a PC running Wireshark.
- **Target BLE Light Controller** paired with the Hello Fairy app.
- **Home Assistant / ESPHome** setup (if porting commands into automations).

---

## Step 1: Capture Raw BLE Traffic

The tested workflow for this controller used macOS Bluetooth logging and Apple's PacketLogger while the desktop SSLight app controlled the lights. This captures commands at the Mac BLE host and ties each packet to a deliberate app action.

### Option A: macOS + PacketLogger Capture (Recommended)

1. **Enable Bluetooth logging on the Mac:** Download Apple's Bluetooth logging profile for macOS from [Apple's Profiles and Logs page](https://developer.apple.com/feedback-assistant/profiles-and-logs/). Open the downloaded `.mobileconfig`, install it from **System Settings > Privacy & Security > Profiles** (the exact location can vary by macOS release), then restart the Mac. In this capture, the installed file was `Bluetooth_macOS.mobileconfig`.
2. **Open the capture and control apps:** Launch **PacketLogger** and **SSLight** (the desktop Hello Fairy app). In SSLight, reconnect to the light controller if needed; the tested device appeared as `Hello Fairy-0016` (BMSL20, firmware 1.0.8).
3. **Capture one action at a time:** Start a fresh PacketLogger capture. Perform one clearly identifiable app action, wait briefly, then perform the next. Record the action order and timestamp. For example, capture a static color, a numbered effect, a speed/brightness adjustment, and pause/resume as separate actions. Avoid changing multiple controls at once.
4. **Find the BLE writes:** In PacketLogger, inspect ATT Write Request/Write Command records for the controller connection and characteristic handle `0x0009`. Record each full value as hex, including all trailing bytes. Compare consecutive writes with the single action just performed. Some actions also caused writes on handle `0x000C`; keep those separate until correlated.
5. **Save the trace and notes:** Save/export the PacketLogger capture and pair it with the action/timestamp list. Repeat uncertain actions in isolation. When done, restore the lights to the requested state. Keep the phone-microphone feature off unless it is specifically being tested.

This workflow was used successfully on macOS to identify the static-color, scene-effect, scene-slider, pause/resume, and music-mode frames recorded below. The 182-byte scene-group write and several settings/navigation writes remain uncorrelated.

### Option B: Android HCI Snoop Logging

1. Enable **Developer Options** on your Android device (`Settings > About Phone > Tap Build Number 7 times`).
2. Inside Developer Options, toggle **Enable Bluetooth HCI snoop log** to **ON**.
3. Open **Hello Fairy** and perform your test actions (Power, Colors, Effects).
4. Turn off Bluetooth or reboot to flush the buffer.
5. Retrieve the capture file via ADB:

```bash
adb pull /sdcard/btsnoop_hci.log

```

---

## Step 2: Locate and Inspect the Trace File

1. For the macOS workflow above, inspect the live PacketLogger capture directly or open the saved PacketLogger trace. For archived iOS/Android captures, extract the archive first.
2. If using an extracted archive, search for the BLE log file inside it:

```bash
find . -iname "*bluetoothd-hci-latest.pklg*" -o -iname "*.btsnoop"

```

_(On iOS, the key trace file is typically located at `logs/Bluetooth/bluetoothd-hci-latest.pklg`)._ Open a saved trace using **PacketLogger** (part of Apple's _Additional Tools for Xcode_) or **Wireshark**. In PacketLogger, inspect ATT Write Request/Command entries; isolate writes to the controller's characteristic handle `0x0009`.

---

## Step 3: Decipher the Protocol Payload

Hello Fairy controllers typically communicate using **9-byte array payloads** sent as hex values.

### Reverse-Engineered Packet Structure

| Byte Index | Field                | Hex Example       | Description / Function                               |
| ---------- | -------------------- | ----------------- | ---------------------------------------------------- |
| **0–1**    | **Header & Command** | `AA 03`           | Frame Start & Main Command ID                        |
| **2–3**    | **Sub-function**     | `07 01`           | Sub-mode ID (e.g., Static Color Mode)                |
| **4–5**    | **Hue Word**         | `00 00` – `01 68` | 16-bit Hue degree integer ($0^\circ$ to $360^\circ$) |
| **6–7**    | **Sat / Brightness** | `03 E8`           | Color Saturation or Level ($1000$ in decimal = 100%) |
| **8**      | **Checksum / Tail**  | `BB`              | Frame Termination Byte                               |

### Decoded Example Commands

- **Power ON:** `[170, 2, 1, 1, 174]` _(5-byte framing)_
- **Power OFF:** `[170, 2, 1, 0, 173]` _(5-byte framing)_
- **Pure Red ($0^\circ$ Hue):**
- Hex: `AA 03 07 01 00 00 03 E8 BB`
- Decimal Payload: `[170, 3, 7, 1, 0, 0, 3, 232, 187]`

- **Pure Green ($120^\circ$ Hue / `0x0078`):**
- Hex: `AA 03 07 01 00 78 03 E8 BB`
- Decimal Payload: `[170, 3, 7, 1, 0, 120, 3, 232, 187]`

- **Pure Blue ($240^\circ$ Hue / `0x00F0`):**
- Hex: `AA 03 07 01 00 F0 03 E8 BB`
- Decimal Payload: `[170, 3, 7, 1, 0, 240, 3, 232, 187]`

---

## Step 4: Home Assistant Integration Example

Once you have verified your controller's payload structure, you can implement it in Home Assistant using a **Template Light** paired with an ESP32 Bluetooth Proxy or local BLE integration:

```yaml
light:
  - platform: template
    lights:
      christmas_light:
        friendly_name: "Christmas Light"
        unique_id: christmas_light
        turn_on:
          action: esphome.esp32_bluetooth_proxy_send_command
          data:
            payload: [170, 2, 1, 1, 174]
        turn_off:
          action: esphome.esp32_bluetooth_proxy_send_command
          data:
            payload: [170, 2, 1, 0, 173]
        set_hs:
          action: esphome.esp32_bluetooth_proxy_send_command
          data:
            payload: >-
              {% set hue = h | default(0) | int %}
              {% set h_high = hue // 256 %}
              {% set h_low = hue % 256 %}
              {{ [170, 3, 7, 1, h_high, h_low, 3, 232, 187] }}
```

---

## Unexplored Protocol Gaps (Help Wanted!)

If you have captured trace logs for other features in the Hello Fairy app, please open a PR or issue to help map the remaining protocol bytes:

- [ ] **Dynamic Scene / Effect Modes:** Exact byte maps for animation presets (e.g., Rainbow, Strobe, Twinkle).
- [ ] **Effect Speed & Direction:** Sub-command bytes controlling pattern speed and movement.
- [ ] **Segmented Color Mapping:** Individual LED addressing commands on multi-segment strings.
- [ ] **Hardware White Channels:** Dedicated RGBW / Cool White / Warm White payload variants.

---

## Local Controller Capture Notes (2026-11-30)

These observations are from PacketLogger while controlling the local `Hello Fairy-0016` controller in SSLight 3.6.8. Device information in the app identified model `BMSL20`, firmware `1.0.8`, PID `400400`, and 50 LEDs. Control frames below were ATT `Write Command`s to handle `0x0009`.

### Previously confirmed static white

PacketLogger contains the app's static-white command:

```text
AA 03 07 01 00 00 00 00 03 E8 BB
```

This is hue `0`, saturation `0`, brightness `1000` on the static-color subcommand. It matches the current ESPHome `set_light_color` frame format and is the known bright-white setting. No separate warm-white command has been identified.

### Correlated static color controls

The HSV color page writes the known static color frame. The first saved warm swatch was captured as hue 17, saturation 970/1000, brightness 1000:

```text
AA 03 07 01 00 11 03 CA 03 E8 BB
```

This looks like a saturated amber/orange value, not a dedicated warm-white channel. The saved neutral-white swatch writes `AA 03 07 01 00 00 00 00 03 E8 BB`; no separate CCT or RGBW white command was found.

### Numbered scene effects

See [the complete House capture](HELLO_FAIRY_HOUSE_CAPTURE.md) for all 58 individually captured presets, palette editing, reverse/restore, favorites, and loop configuration captured on 2026-12-08.

The House scene contains 58 numbered effects. Selecting effects 1 through 18, 19, and 58 produced the same frame shape:

```text
AA 03 07 02 NN 03 E8 00 64 00 FF CC
```

The fields are effect ID (`NN`), 16-bit brightness (0–1000), 16-bit speed, fixed bytes `00 FF`, and an additive checksum equal to the low byte of the sum of all preceding bytes. Examples:

```text
Effect 1:  AA 03 07 02 01 03 E8 00 64 00 FF 05
Effect 2:  AA 03 07 02 02 03 E8 00 64 00 FF 06
Effect 18: AA 03 07 02 12 03 E8 00 64 00 FF 16
Effect 19 at speed 99: AA 03 07 02 13 03 E8 00 63 00 FF 16
Effect 58 at speed 99: AA 03 07 02 3A 03 E8 00 63 00 FF 3D
Effect 2, brightness 500, speed 99: AA 03 07 02 02 01 F4 00 63 00 FF 0F
```

These frames do not end in `BB`; preserve the captured trailer bytes. The app also sent `AA 03 04 02 01 03 E8 BB` when opening a scene group and then a 182-byte write beginning `AA A6 B2 00`, containing sequential bytes `01` through `B1` and ending `8B`. Its purpose is unknown. Scene brightness slider movement was observed as `AA 12 01 VV BB` (app display 51% yielded `VV=32`; 100% yielded `64`). Scene speed was `AA 0C 01 VV CC`, with additive checksum; app display 56% yielded `VV=37, CC=EE`, while displayed 100% yielded `VV=63, CC=1A`. Slider display-to-byte rounding is not fully established. Pause and resume were correlated as `AA 11 01 01 BB` and `AA 11 01 00 BB`.

#### Scene-family comparison (macOS PacketLogger capture, 2026-12-08)

To compare scene families under the same settings, effect 3 was selected in each visual family with brightness 100% and speed 54%. House, Tree, Fence, Palm, and Window all emitted the identical frame:

```text
AA 03 07 02 03 03 E8 00 36 00 FF D9
```

The separate calendar-style scene family emitted:

```text
AA 03 07 02 03 03 E8 00 36 00 05 DF
```

The frame format and effect number are shared, but the byte before the checksum is `05` for the calendar-style family and `FF` for the five shape families; the checksums consequently differ (`DF` vs `D9`). Therefore the five shape families use the same numbered-effect command and their previews represent different physical layouts, while the calendar-style family is not byte-for-byte equivalent. This comparison confirms only effect 3; it does not establish whether every effect number maps identically across all six families.

The app presents six scene families (House, Tree, Fence, Palm, Window, and a calendar-style pattern page), each with Effects and Favorites. The calendar-style page showed a different, smaller selection of numbered patterns. Its complete effect list was not exhaustively recorded. The More/loop panel offered favorite effects for looping; Favorites were empty and Loop was off at the displayed 30-second interval. Entering the numbered-effect editor showed a strip of individually drawn LEDs and color controls, but no edits were made. DIY was not opened. Scene playback through HA has not been validated and may depend on the opaque group initialization write.

### Music-reactive controls

Selecting a music mode produced this frame:

```text
AA 03 09 03 MM SS 03 E8 00 00 03 E8 BB
```

The high nibble of `MM` matched the mode (Energy `1`, Rhythm `2`, Spectrum `3`, Rolling `4`); the low nibble was `1` for AUTO and `0` for manual. `SS` tracked sensitivity: 100% was observed as `64`, 50% as `32`, and restoring the app's displayed 100% produced `63` (the app appears to round the slider display). Examples captured:

```text
Energy / AUTO / 100%:   AA 03 09 03 11 64 03 E8 00 00 03 E8 BB
Rhythm / AUTO / 100%:   AA 03 09 03 21 64 03 E8 00 00 03 E8 BB
Spectrum / AUTO / 100%: AA 03 09 03 31 64 03 E8 00 00 03 E8 BB
Rolling / AUTO / 100%:  AA 03 09 03 41 64 03 E8 00 00 03 E8 BB
Rolling / manual / 50%: AA 03 09 03 40 32 03 E8 00 00 03 E8 BB
```

No audio was played, and the Phone Mic switch stayed off. The mode-control frames are confirmed, but music response behavior was not tested. The app was restored to Energy/AUTO/100% with Phone Mic off after capture.

### Remaining uncategorized writes

At approximately 15:13 local time on November 30, PacketLogger recorded this sequence:

| Time | Bytes | Observation |
| --- | --- | --- |
| 15:13:39.738 | `AA 05 07 6B 0D D8 F3 00 01 2C BB` | Opcode `05`; meaning unknown. |
| 15:13:39.943 | `AA 00 00 BB` | Short command; meaning unknown. |
| 15:13:40.192 | `AA 0C 00 BB` | Short command; meaning unknown. |
| 15:13:41.359 | `AA 01 00 AB` | Short command with `AB` tail; meaning unknown. |
| 15:13:41.411 | `AA 20 03 00 01 00 BB` | Command `20`; meaning unknown. |
| 15:13:41.818 | `AA 03 07 01 00 FB 00 32 03 E8 BB` | Static-color frame: hue `251°`, saturation `50/1000` (5%), brightness `1000`. The action that produced it is unknown; it is near-white but does not prove a warm-white mode. |
| 15:13:41.870 | `AA 01 00 AB` | Repeated short command; meaning unknown. |

PacketLogger also showed a write request to handle `0x000C` with value `01 00` around this sequence, followed by a write response. This is separate from the color write on handle `0x0009`.

Further short writes seen during app/settings navigation were `AA 0A 00 B4`, `AA 0F 00 BB`, `AA E0 00 BB`, `AA AF 00 BB`, `AA CF 00 BB`, `AA 06 00 BB`, and `AA 07 00 BB`. Their exact app actions and meanings are not established, so they remain raw observations. Pause/resume and scene slider commands are correlated above; other uncategorized writes include `AA 05 07 6B 0D DD F1 00 01 2C BB`, `AA 00 00 BB`, `AA 0C 00 BB`, `AA 01 00 AB`, and `AA 20 03 00 01 00 BB`.

### HA coverage and next validation

The ESPHome `send_command` service already accepts arbitrary byte arrays, so captured frames can be sent without changing the BLE transport. Typed services include `set_music_mode` and scene effect/brightness/speed/pause helpers; all need to be exercised from Home Assistant against the lights. The scene effect helper sends the captured effect frame and does not send the undecoded 182-byte group initialization. Slider display rounding, the initialization behavior, extra short opcodes, and any dedicated warm-white channel remain unverified.

The vendor's general Hello Fairy app pages advertise preset scenes, DIY effects, segmented/custom colors, and Musical Rhythm with four modes (`Energy`, `Rhythm`, `Roll`, `Spectrum`), sensitivity, and Auto/Manual options. One vendor page says the controller has a built-in microphone. These are app-family capabilities, not verified features of this specific C9 controller or confirmed HA protocol support. Sources: [Hello Fairy app features](https://www.hellofairylighting.com/hello-fairy-app/) and [Hello Fairy how it works](https://hellofairy.com/pages/how-it-works).

For the next HA validation, send a captured scene frame through `send_command` and check whether the controller starts that effect without the app's 182-byte group initialization. If it does not, test the captured initialization sequence first. For a warm-white option, compare any explicit white-temperature control against the neutral-white frame above; no warm-white frame is confirmed yet.

### DIY capture (2026-12-08)

See [DIY commands and settings](HELLO_FAIRY_DIY_CAPTURE.md) for individual bulb addressing, batch gradient writes, modes, animated frames, and the saved red/white alternating pattern. These commands are captured but have not been replay-validated through ESPHome.
