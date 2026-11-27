---
title: "Appendix C: The Hiwonder SO-ARM101 Kit"
description: "How the Hiwonder SO-ARM101 kit, with HX-10HM and HX-30HM servos, compares with this book's Feetech STS3215 kit: servos, estimated price, leader gear ratios, power, and LeRobot compatibility."
image: appendices/hiwonder/img/social-image-preview.png
---

# Appendix C: The Hiwonder SO-ARM101 Kit

The SO-ARM101 is open hardware, so several companies sell kits for it. This
book's kit uses twelve Feetech STS3215 servos. Hiwonder sells a kit for the
same arm built around its own servos: six **HX-10HM** servos in the leader and
six **HX-30HM** servos in the follower. If you, a classmate or a friend owns
one, most of this book still applies. Three things change: the leader's gear
ratios, the supply voltage, and possibly the software check.

!!! note "Short answer"
    The servos are the same class, not the same part. Hiwonder's follower
    servo, the HX-30HM, is a close match for the 12 V STS3215. Both are 1/345
    gear ratio servos rated 30 kg·cm, with 12-bit magnetic encoders, in the same
    size case. The leader is where the kits differ: Hiwonder uses six identical
    10 kg·cm HX-10HM servos at 1/147 on every joint, and both arms run at 12 V.

## The Two Kits Side by Side

This book's kit is on the left and the Hiwonder kit is on the right. Click any
box for the details behind it, each with its source, or press **Quiz Me** to
test yourself.

<iframe src="../../sims/hiwonder-kit-comparison/main.html" height="1028px" width="100%" scrolling="no"></iframe>

[Run the SO-ARM101 Kits Side by Side MicroSim Fullscreen](../../sims/hiwonder-kit-comparison/main.html){ .md-button .md-button--primary }

| | This book's kit | Hiwonder kit |
|---|---|---|
| Servos | 12 × Feetech STS3215 | 6 × HX-10HM (leader) and 6 × HX-30HM (follower) |
| Estimated price | About $350: $332.04 delivered, plus $20 or more of printed parts | US$439.99 (Starter) to US$529.99 (Advanced), assembled, before shipping and tax |
| Follower | 6 × STS3215, all 1/345, 7.4 V or 12 V | 6 × HX-30HM, all 1/345, 30 kg·cm at 11.1 V |
| Leader | 6 × STS3215 at 7.4 V, three ratios: 1/345, 1/191, 1/147 | 6 × HX-10HM, **all 1/147**, 10 kg·cm at 11.1 V |
| Servo voltage | Leader 7.4 V on a 5 V supply; follower 7.4 V or 12 V | 9–12.6 V on both arms, with two 12 V 5 A adapters |
| Servo bus | Serial bus, 1,000,000 baud, every new servo is ID 1 | Serial bus, 1,000,000 baud, every new servo is ID 1 |
| Controller board | Bus servo board × 2 | BusLinker V3.0 × 2 |
| Printed parts | Not included | Not included in the DIY kit; the assembled kits come built |
| Software | Stock LeRobot | Standard LeRobot commands; servo protocol not documented |

The prices are as of November 2026. This book's price is what we actually paid
(see the [Procurement Notes](../../procurement-notes.md)). The Hiwonder prices
are RobotShop's listings. RobotShop's Canadian store also lists the
unassembled DIY kit at CA$429.99.

## The Servos in This Book's Kit

Our kit arrived with twelve Feetech boxes, one servo in each, and every box
carries a printed specification on its side.

<figure markdown="span">
  ![An open shipping box holding twelve white and black Feetech servo boxes in rows, with bags of cables above them and a printed Seeed Studio card on top](../../img/unpacking-3.jpg){ width="640" }
  <figcaption>The twelve STS3215 servos in this book's kit, each in its own Feetech box. The box at the top right shows the specification label.</figcaption>
</figure>

<figure markdown="span">
  ![Close-up of the STS3215 specification label: torque 16.5 kg·cm at 6 V and 19.5 kg·cm at 7.4 V, speed 0.238 s per 60 degrees at 6 V and 0.192 s at 7.4 V, size 45.22 by 24.7 by 35 mm, command signal digital packet, code ST-3215-C001](img/sts3215-c001-box-label.jpg){ width="320" }
  <figcaption>The label on that box: code ST-3215-C001, the 7.4 V, 1/345 servo. It gives the torque and speed at 6 V and 7.4 V, and the case size.</figcaption>
</figure>

The code at the bottom of the label is the part to check. Chapter 6's parts
list gives the three codes in a 7.4 V pair: C001 for 1/345, C044 for 1/191 and
C046 for 1/147. Every leader needs one C001, at shoulder_lift, so a single C001
box does not tell you what voltage the follower uses. Some "Pro" kits use 12 V
servos for the follower (CNX Software describes one). Read all six follower
boxes before you choose the follower's supply.

## The Servos in the Hiwonder Kit

Hiwonder makes its own line of magnetic-encoder bus servos, named HX. Its
[HX-30HM product page](https://www.hiwonder.com/products/hx-30hm) has
photographs of the servo. The table puts the two HX models beside the two
STS3215 versions. Hiwonder writes gear ratios with a colon (1:345), and the
table uses this book's style (1/345).

| | STS3215, 7.4 V (C001) | STS3215, 12 V | HX-30HM | HX-10HM |
|---|---|---|---|---|
| Used in | This book's leader (shoulder_lift) and 7.4 V followers | 12 V followers | Hiwonder follower | Hiwonder leader |
| Gear ratio | 1/345 | 1/345 | 1/345 | 1/147 |
| Stall torque | 19.5 kg·cm at 7.4 V | 30 kg·cm | 30 kg·cm at 11.1 V | 10 kg·cm at 11.1 V |
| Speed | 0.192 s per 60° at 7.4 V | Not in our sources | 0.19 s per 60° at 11.1 V | 0.10 s per 60° at 11.1 V |
| Supply range | 6 to 7.4 V | 12 V | 9 to 12.6 V | 9 to 12.6 V |
| Position range | 4096 steps per turn | 4096 steps per turn | 0 to 4095 over 360° | Not in our sources |
| Case | 45.22 × 24.7 × 35 mm | Same body | 45.2 × 24.7 × 35 mm | Not in our sources |
| Model number | 777 | 777 | Not published | Not published |

Sources: the box label above and Chapters 3 and 5 for the STS3215; Hiwonder's
[SO-ARM101 user manual](https://wiki.hiwonder.com/projects/LeRobot/en/latest/docs/1_SO_ARM101_Open_Source_6_Axis_Robotic_Arm_User_Manual.html)
for the HX torque, speed and voltage; Hiwonder's HX-30HM product page for its
position range; and the reseller
[OpenELab](https://openelab.io/products/hx-30hm-bus-servo) for its case size.

Two things stand out. The HX-30HM matches the STS3215 in gear ratio, encoder
range and case size, so it fits the same printed frame and does the same job.
The HX-10HM trades torque for speed: a third of the HX-30HM's torque at about
twice its speed. That suits a leader arm, which a person moves by hand and
which never has to lift a load.

## Joint by Joint

The biggest design difference is in the leader. The figure shows each joint's
servo ID and gear ratio for all four arms.

#### Diagram: Leader and Follower Servo Map

<figure markdown="span">
  ![Four side-view arm schematics in a two by two grid. Top row, this book's kit: the leader's joints are colored by gear ratio, 1/191 at shoulder_pan and elbow_flex, 1/345 at shoulder_lift, and 1/147 at the three wrist and gripper joints; the follower is 1/345 at every joint. Bottom row, the Hiwonder kit: the leader is 1/147 at every joint and the follower is 1/345 at every joint.](diagrams/servo-map.svg)
  <figcaption>Servo IDs and gear ratios for both kits. Only the leader differs: this book's leader mixes three ratios, and Hiwonder's uses 1/147 throughout. Source: diagrams/servo-map.py.</figcaption>
</figure>

| ID | Joint | This book's leader | Hiwonder leader | Both followers |
|---|---|---|---|---|
| 1 | shoulder_pan | 1/191 | 1/147 | 1/345 |
| 2 | shoulder_lift | 1/345 | 1/147 | 1/345 |
| 3 | elbow_flex | 1/191 | 1/147 | 1/345 |
| 4 | wrist_flex | 1/147 | 1/147 | 1/345 |
| 5 | wrist_roll | 1/147 | 1/147 | 1/345 |
| 6 | gripper | 1/147 | 1/147 | 1/345 |

LeRobot's guide mixes three ratios so the leader can hold up its own weight
while a hand can still move it without much force (Chapter 2). The 1/345
servo goes at shoulder_lift, the joint that carries the most weight. Hiwonder
uses 1/147 everywhere, so expect its shoulder to move more freely. We could not
find a source that says whether it also drifts down when you let go with the
torque off. Before you record a demonstration, raise the leader, let go, and
watch the shoulder.

## Power: the Difference That Can Destroy a Servo

#### Diagram: Supply Paths in the Two Kits

<figure markdown="span">
  ![Two block diagrams. This book's kit: a 5 V supply feeds a bus servo board and the leader arm of six 7.4 V STS3215 servos, and a 5 V or 12 V supply feeds a second board and the follower. Hiwonder kit: two 12 V 5 A adapters each feed a BusLinker V3.0 board, one for the leader of six HX-10HM servos and one for the follower of six HX-30HM servos, all rated 9 to 12.6 V. Dashed warnings say never to plug a 12 V adapter into a 7.4 V servo board and never to run the HX servos from 5 V.](diagrams/power-paths.svg)
  <figcaption>Each arm has its own supply and board in both kits, but the voltages differ. Source: diagrams/power-paths.py.</figcaption>
</figure>

This book's leader uses 7.4 V servos on a 5 V supply, as the project's parts
list gives (Chapter 3). Hiwonder's two adapters are both 12 V, because both HX
models are rated 9 to 12.6 V. The two kits' supplies must therefore never be
mixed. A 12 V adapter on this book's 7.4 V leader can destroy the servos. A 5 V
supply on the HX servos is below their 9 V minimum, so they will not work
properly.

!!! warning "Different plugs do not protect you"
    Hiwonder's adapters have 5.5 × 2.5 mm plugs, and this book's boards take
    5.5 × 2.1 mm plugs. A 2.5 mm plug can still slide onto a 2.1 mm socket and
    make contact, so the mismatch will not stop the mistake. Keep each kit's
    supplies with that kit, and read the supply, board and servo labels before
    every first power-up.

The controller boards differ too. Chapter 8's jumper check (channel B) is for
the bus servo board in this book's parts list. For the BusLinker V3.0, follow
the wiring in Hiwonder's manual.

## Software: Will Stock LeRobot Work?

Hiwonder's manual uses the standard LeRobot commands with the standard SO-101
robot types: `lerobot-setup-motors` with `so101_leader`, then
`lerobot-calibrate`, teleoperation and recording with the leader and the
`so101_follower`. That is good news, because Chapters 8 and 14 of this book use
the same commands.

Some things are still unknown. None of the Hiwonder pages we read mentions
Feetech, the STS3215, or the model number the HX servos report. Hiwonder's
firmware tutorial updates the HX-30HM with its Windows app, ServoStudio, but
does not say why. The tutorial does connect at 1,000,000 baud, the same rate as
the STS3215.

You can settle the question with the first command of Chapter 8. While it
sets an ID, `lerobot-setup-motors` reads the servo's model number and stops
with an error if the number is not the one it expects. Connect one follower
servo to its board and run:

```bash
lerobot-setup-motors \
    --robot.type=so101_follower \
    --robot.port=/dev/tty.usbmodem585A0076841
```

Use your own port name, which `lerobot-find-port` reports (Chapter 8). If the
command sets the ID, the HX servo answers the way stock LeRobot expects. If it
stops with a model-number error, use the software that Hiwonder publishes on
its [resources page](https://wiki.hiwonder.com/projects/LeRobot/en/latest/docs/3_resources_download.html),
and write down what you found.

## What Changes in This Book for a Hiwonder Builder

| Chapter | What still applies | What to change |
|---|---|---|
| [3. Electricity, Power, and Safety Basics](../../chapters/03-electricity-power-and-safety/index.md) | Everything about voltage, current and safe power-up | Both arms use 12 V. The 5 V supply rows are for this book's kit only |
| [4. Serial and CAN Communication](../../chapters/04-serial-and-can-communication/index.md) | Bus wiring, IDs and the unplug trick for finding a port | Packet layouts and register addresses apply only if the setup test above passes |
| [5. Actuators and Sensors](../../chapters/05-actuators-and-sensors/index.md) | Gears, torque, encoders and PID | The STS3215 numbers. Use the HX table above |
| [6. Sourcing Parts and Planning a Budget](../../chapters/06-sourcing-parts-and-budget/index.md) | How to read a BOM and check a listing | The servo lines and codes. The arrival check expects model 777, so record what the HX servos report |
| [7. 3D Printing, Fasteners, and Tools](../../chapters/07-printing-fasteners-and-tools/index.md) | The printing and fastening skills | Print from Hiwonder's 3D files if you have the DIY kit |
| [8. Building and Calibrating the SO-ARM100](../../chapters/08-building-the-so-arm/index.md) | Assembly order, ID setting, calibration and troubleshooting steps | The leader gear-ratio table (all 1/147), the supply checks, the board's jumper check, and the STS3215 protection limits |
| 10 to 13: the Python library, motion, kinematics and testing | The ideas, the math and the tests | Code that reads servo registers assumes the STS3215's, so run the setup test first |
| [14. Cameras, Perception, and Learning from Demonstration](../../chapters/14-perception-and-learning/index.md) | Recording and training with LeRobot | Nothing, once the setup test passes |

## Sources

- Hiwonder, [SO-ARM101 user manual](https://wiki.hiwonder.com/projects/LeRobot/en/latest/docs/1_SO_ARM101_Open_Source_6_Axis_Robotic_Arm_User_Manual.html):
  servo models, gear ratios, torque, speed, voltage, packing list and LeRobot commands.
- Hiwonder, [magnetic encoder servo firmware tutorial](https://wiki.hiwonder.com/projects/LeRobot/en/latest/docs/2_Magnetic%20Encoder%20Servo%20Firmware%20Flashing%20Tutorial.html):
  ServoStudio and the 1,000,000 baud setting.
- Hiwonder, [resources page](https://wiki.hiwonder.com/projects/LeRobot/en/latest/docs/3_resources_download.html):
  3D-print files and software downloads.
- Hiwonder, [HX-30HM product page](https://www.hiwonder.com/products/hx-30hm), and
  OpenELab, [HX-30HM listing](https://openelab.io/products/hx-30hm-bus-servo).
- RobotShop listings for the Hiwonder
  [Starter Kit](https://www.robotshop.com/products/hiwonder-hiwonder-lerobot-so-arm101-open-source-6-axis-robotic-arm-with-ai-vision-ai-recognition-embodied-intelligence-programming-starter-kit-assembled),
  [Advanced Kit](https://www.robotshop.com/products/hiwonder-hiwonder-lerobot-so-arm101-open-source-6-axis-robotic-arm-with-ai-vision-ai-recognition-embodied-intelligence-programming-advanced-kit-assembled)
  and [DIY Kit](https://ca.robotshop.com/products/hiwonder-hiwonder-lerobot-so-arm101-open-source-6-axis-robotic-arm-with-ai-vision-ai-recognition-embodied-intelligence-programming-diy-kit-unassembled),
  November 2026.
- Hugging Face, [LeRobot SO-101 documentation](https://huggingface.co/docs/lerobot/so101):
  the leader's three gear ratios.
- CNX Software, [SO-ARM101 kit announcement](https://www.cnx-software.com/2025/05/02/so-arm101-open-source-dual-robotic-arm-kit-works-with-hugging-faces-lerobot/):
  12 V follower servos in the Pro kit.
