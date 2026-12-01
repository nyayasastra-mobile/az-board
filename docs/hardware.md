# Physical A–Z board: parts and bench setup

The board is a USB keyboard: 26 switches send the letters A–Z to the local
browser, and the host plays each recording. You do not need a display on the
button panel itself. You do need a host that can run Node.js, a browser, and a
speaker; use the browser window to start and check the board.

Before buying parts, [try the software demo](../README.md#try-it-without-hardware-or-recordings)
with your computer keyboard or mouse.

## Parts to buy or reuse

| Qty | Hardware | Example purchase link |
| --- | --- | --- |
| 1 | Programmable 32-input USB keyboard encoder, with data cable | [Ultimarc I-PAC2](https://www.ultimarc.com/control-interfaces/i-pacs/i-pac2/) |
| 26 | Large, panel-mounted, normally open momentary pushbuttons. Use only the switch, not the LED. The example has a 60 mm face; use the vendor's actual mounting dimensions. | [Adafruit 60 mm button](https://www.adafruit.com/product/1192) |
| 1 set | 26 signal leads, ground daisy-chain, and 52 insulated switch terminals, sized to the **switch** tabs | [Adafruit 0.25-inch switch leads](https://www.adafruit.com/product/3838) · [Amazon.com insulated switch terminals search](https://www.amazon.com/s?k=insulated+female+quick+disconnect+terminals) (match the tabs before ordering) |
| 1 | Rigid panel with a tool-opened enclosure, captive hardware, removable only by an adult, strain relief, and room for every button body, nut and wire. A 5-by-6 grid leaves four unused positions; do not drill unused holes. | [Amazon.com project enclosure search](https://www.amazon.com/s?k=screw+closed+project+enclosure+large) |
| 1 | Laptop or mini PC with a speaker and an available USB port. If you already have a laptop, start with that. Use a powered speaker only if needed. | [Beelink mini PCs](https://www.bee-link.com/collections/mini-pc) · [Amazon.com powered USB speaker search](https://www.amazon.com/s?k=powered+usb+computer+speaker) |
| Optional | Instead of a laptop: Raspberry Pi 4, its 15 W USB-C supply, microSD card for Raspberry Pi OS Desktop, micro-HDMI display cable and a speaker. You still need access to Windows for WinIPAC setup. | [Raspberry Pi 4 and authorized resellers](https://www.raspberrypi.com/products/raspberry-pi-4-model-b/) · [Official power supply](https://www.raspberrypi.com/products/type-c-power-supply/) |
| 1 set | Printed letter/picture labels. Keep them behind a fixed cover or mark the panel permanently; no detachable stickers, caps or magnets. | Print the board page; no special label kit is needed. |

These are parts for a prototype, not recommendations for child-rated components.
Verify dimensions, vendor availability, and electrical compatibility before
ordering.

## Assemble and verify on an adult workbench

1. Plan the full layout on paper first: allow for the switch bodies and mounting
   nuts, not only the button faces. Leave sharp tools and small hardware out of
   reach. Disconnect USB before wiring and keep mains power outside the enclosure.
2. Wire one separate I-PAC input to the **NO** (normally open) terminal of each
   switch. Join the **COM** terminals to the encoder's **GND** using a ground
   daisy-chain. Leave **NC** (normally closed) and the separate LED terminals
   disconnected. Do not feed voltage to the switch inputs.
3. Use WinIPAC from the [I-PAC2 vendor page](https://www.ultimarc.com/control-interfaces/i-pacs/i-pac2/)
   on Windows. Set the encoder to **keyboard mode**. Assign 26 distinct inputs
   to `A` through `Z`, with no shift inputs, macros, or modifier mappings. Leave
   the other six inputs unwired. Save the mapping to the board and reconnect it.
4. With a US-English keyboard layout selected on the host, use a plain text
   editor to verify that each physical button produces its label's letter.
   Then follow the [voice and launch setup](../README.md), open the board tab
   and confirm all 26 buttons play the matching recordings. Verify that long
   holds don't repeat and that a new press interrupts the previous recording.
5. Shut down and re-check the mounting, strain relief and enclosure before
   putting it away. If a button triggers the wrong clip, check the mapping in
   the text editor first. If it types the correct letter, check the audio file.

## Age and safety limits

For a two-year-old, keep this DIY prototype **adult-operated and out of reach**
unless the finished assembly has been independently assessed for under-three
use. A large button face does not make its removable cap, nut, microswitch or
broken-off pieces safe. See the [U.S. CPSC small-parts guidance](https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Small-Parts-for-Toys-and-Childrens-Products).
No coin cells or loose batteries are needed. Keep plug-in cords and power bricks
inaccessible, use low volume, and immediately stop use if anything loosens,
cracks, or shifts. Use the supervised touchscreen board if the physical build
cannot be made appropriate for this age.
