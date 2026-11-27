# MicroSims

MicroSims are small, interactive educational simulations — each one focused on
a single concept. They live under `docs/sims/<sim-name>/` and are embedded
into chapters via iframes.

New MicroSims can be created with the `microsim-generator` skill, which routes
to the appropriate library (p5.js, Chart.js, vis-network, Mermaid, Leaflet,
Plotly, Venn.js).

## Catalog

<div class="grid cards" markdown>

- **[Hobby PWM Servo vs. Serial Bus Servo](pwm-vs-bus-servos/index.md)**

    [![Hobby PWM Servo vs. Serial Bus Servo](pwm-vs-bus-servos/pwm-vs-bus-servos.png)](pwm-vs-bus-servos/index.md)

    Why an MG995 hobby servo cannot replace the STS3215 bus servos in an
    SO-ARM100/101: command and readback, leader/follower, and wiring.
    Used in [Appendix A](../appendices/pwm-servos/index.md).

- **[SO-ARM101 Kits Side by Side](hiwonder-kit-comparison/index.md)**

    [![SO-ARM101 Kits Side by Side](hiwonder-kit-comparison/hiwonder-kit-comparison.png)](hiwonder-kit-comparison/index.md)

    This book's STS3215 kit beside the Hiwonder kit: servos, estimated price,
    leader gear ratios, power and software. Click a box for the details.
    Used in [Appendix C](../appendices/hiwonder/index.md).

- **[Python Run Stage Sorter](python-run-stage-sorter/index.md)**

    [![Python Run Stage Sorter](python-run-stage-sorter/python-run-stage-sorter.png)](python-run-stage-sorter/index.md)

    Open the six stages a Python script passes through between pressing Enter and seeing output, then sort five real error messages onto the stage that produces each one.
    Used in [Chapter 1](../chapters/01-python-setup-for-robotics/index.md).

- **[Virtual Environment Explorer](virtual-environment-explorer/index.md)**

    [![Virtual Environment Explorer](virtual-environment-explorer/virtual-environment-explorer.png)](virtual-environment-explorer/index.md)

    Predict what an import or a pip install does in eight terminal situations while the package lists of system Python and two virtual environments stay in view, then run your own commands.
    Used in [Chapter 1](../chapters/01-python-setup-for-robotics/index.md).

- **[Traceback Detective](traceback-detective/index.md)**

    [![Traceback Detective](traceback-detective/traceback-detective.png)](traceback-detective/index.md)

    Read five real Python tracebacks. For each one, click the line that names the error type, then click the frame you would check first, and see why.
    Used in [Chapter 1](../chapters/01-python-setup-for-robotics/index.md).

- **[File Path Resolver](file-path-resolver/index.md)**

    [![File Path Resolver](file-path-resolver/file-path-resolver.png)](file-path-resolver/index.md)

    Work out which file a path reaches from a given working directory in eight problems on a small project folder tree, see each step of the resolution, then try your own paths.
    Used in [Chapter 1](../chapters/01-python-setup-for-robotics/index.md).

- **[JSON Syntax Doctor](json-syntax-doctor/index.md)**

    [![JSON Syntax Doctor](json-syntax-doctor/json-syntax-doctor.png)](json-syntax-doctor/index.md)

    Judge six short JSON settings files against five JSON rules: mark the line that breaks a rule and name the rule, or decide that the file is valid.
    Used in [Chapter 1](../chapters/01-python-setup-for-robotics/index.md).

- **[Robot Arm Part Identifier](robot-arm-part-identifier/index.md)**

    [![Robot Arm Part Identifier](robot-arm-part-identifier/robot-arm-part-identifier.png)](robot-arm-part-identifier/index.md)

    Explore and then take a quiz on the seven named parts of a six-axis robot arm:
    base, shoulder, upper arm, elbow, forearm, wrist, and end effector.
    Used in [Chapter 2](../chapters/02-anatomy-of-a-robot-arm/index.md).

- **[Degrees of Freedom Counter](degrees-of-freedom-counter/index.md)**

    [![Degrees of Freedom Counter](degrees-of-freedom-counter/degrees-of-freedom-counter.png)](degrees-of-freedom-counter/index.md)

    Use the counting rule on eight mechanisms, from a door hinge to the reBot-DevArm: read the joints each one contains and work out its degrees of freedom.
    Used in [Chapter 2](../chapters/02-anatomy-of-a-robot-arm/index.md).

- **[Two-Link Workspace Explorer](two-link-workspace-explorer/index.md)**

    [![Two-Link Workspace Explorer](two-link-workspace-explorer/two-link-workspace-explorer.png)](two-link-workspace-explorer/index.md)

    Seven reachability problems for a flat two-link arm, then an explore mode where link lengths and the elbow limit reshape the shaded workspace ring.
    Used in [Chapter 2](../chapters/02-anatomy-of-a-robot-arm/index.md).

- **[Accuracy and Repeatability Targets](accuracy-repeatability-targets/index.md)**

    [![Accuracy and Repeatability Targets](accuracy-repeatability-targets/accuracy-repeatability-targets.png)](accuracy-repeatability-targets/index.md)

    Classify four sets of five landing points on a target as accurate, repeatable, both or neither, then see the mean point and the spread that decide the answer.
    Used in [Chapter 2](../chapters/02-anatomy-of-a-robot-arm/index.md).

- **[Leader and Follower Mirror](leader-follower-mirror/index.md)**

    [![Leader and Follower Mirror](leader-follower-mirror/leader-follower-mirror.png)](leader-follower-mirror/index.md)

    Predict where a follower arm's joint ends up when it copies a leader: the copy rule, the follower's joint limits, and calibration error.
    Used in [Chapter 2](../chapters/02-anatomy-of-a-robot-arm/index.md).

- **[Ohm's Law Explorer](ohms-law-explorer/index.md)**

    [![Ohm's Law Explorer](ohms-law-explorer/ohms-law-explorer.png)](ohms-law-explorer/index.md)

    Change the supply voltage and load resistance, watch animated current dots speed up and slow down, then solve five target-current and target-power challenges.
    Used in [Chapter 3](../chapters/03-electricity-power-and-safety/index.md).

- **[Wire Voltage-Drop Explorer](wire-voltage-drop-explorer/index.md)**

    [![Wire Voltage-Drop Explorer](wire-voltage-drop-explorer/wire-voltage-drop-explorer.png)](wire-voltage-drop-explorer/index.md)

    Pick a wire gauge, length and load current and see the voltage lost in the wires, then choose the thinnest safe wire for five loads.
    Used in [Chapter 3](../chapters/03-electricity-power-and-safety/index.md).

- **[Common Ground Loop](common-ground-loop/index.md)**

    [![Common Ground Loop](common-ground-loop/common-ground-loop.png)](common-ground-loop/index.md)

    Predict what a motor driver's input reads with and without a shared ground wire, and watch the signal current loop appear and vanish.
    Used in [Chapter 3](../chapters/03-electricity-power-and-safety/index.md).

- **[Power Budget Sizer](power-budget-sizer/index.md)**

    [![Power Budget Sizer](power-budget-sizer/power-budget-sizer.png)](power-budget-sizer/index.md)

    Add the motor currents of four arm setups, apply the 1.25 margin factor, type the current the supply must deliver, then choose among three supplies.
    Used in [Chapter 3](../chapters/03-electricity-power-and-safety/index.md).

- **[Workcell Hazard Spotter](workcell-hazard-spotter/index.md)**

    [![Workcell Hazard Spotter](workcell-hazard-spotter/workcell-hazard-spotter.png)](workcell-hazard-spotter/index.md)

    Look at eight numbered items in a schematic desk scene with a robot arm and classify each one as a pinch point, a collision hazard, an electrical hazard or acceptable.
    Used in [Chapter 3](../chapters/03-electricity-power-and-safety/index.md).

- **[Fuse and E-Stop Power Path](protected-power-path/index.md)**

    [![Fuse and E-Stop Power Path](protected-power-path/protected-power-path.png)](protected-power-path/index.md)

    Predict whether the arm runs, the fuse blows, or the E-stop stops it, and watch the current dots stop or flow.
    Used in [Chapter 3](../chapters/03-electricity-power-and-safety/index.md).

- **[Safe Power-Up Sequencer](safe-power-up-sequencer/index.md)**

    [![Safe Power-Up Sequencer](safe-power-up-sequencer/safe-power-up-sequencer.png)](safe-power-up-sequencer/index.md)

    Put the seven shuffled steps of the safe power-up sequence into the order you would do them, commit once, then read why each step sits where it does.
    Used in [Chapter 3](../chapters/03-electricity-power-and-safety/index.md).

- **[UART Frame Timeline](uart-frame-timeline/index.md)**

    [![UART Frame Timeline](uart-frame-timeline/uart-frame-timeline.png)](uart-frame-timeline/index.md)

    Choose a baud rate and a packet and see every byte laid out as a ten-bit frame on a time line, with the total time to send it. Then answer five timing problems with the formula bytes times 10 divided by baud.
    Used in [Chapter 4](../chapters/04-serial-and-can-communication/index.md).

- **[Packet Checksum Calculator](packet-checksum-calculator/index.md)**

    [![Packet Checksum Calculator](packet-checksum-calculator/packet-checksum-calculator.png)](packet-checksum-calculator/index.md)

    Build a servo instruction packet and watch its checksum worked out in three steps: add from the ID, keep the low byte, flip every bit. Then calculate the checksum of six packets yourself.
    Used in [Chapter 4](../chapters/04-serial-and-can-communication/index.md).

- **[Status Packet Decoder](status-packet-decoder/index.md)**

    [![Status Packet Decoder](status-packet-decoder/status-packet-decoder.png)](status-packet-decoder/index.md)

    Click the bytes of a servo reply to see which field each one belongs to. Then classify six replies as a valid reading, a bad checksum, a servo-reported error or not a packet, by checking the header, length, checksum and error byte in order.
    Used in [Chapter 4](../chapters/04-serial-and-can-communication/index.md).

- **[Bus Fault Finder](bus-fault-finder/index.md)**

    [![Bus Fault Finder](bus-fault-finder/bus-fault-finder.png)](bus-fault-finder/index.md)

    Read eight symptom reports from a servo bus, each with a scan result and the bytes received, and choose the most likely of six causes: wrong port, no motor power, baud rate mismatch, duplicate ID, broken chain link, or noise and a missing ground.
    Used in [Chapter 4](../chapters/04-serial-and-can-communication/index.md).

- **[CAN Termination Meter](can-termination-meter/index.md)**

    [![CAN Termination Meter](can-termination-meter/can-termination-meter.png)](can-termination-meter/index.md)

    Switch 120 ohm terminators on and off on a CAN bus and watch a resistance meter between CAN_H and CAN_L respond. Then diagnose six meter readings as healthy, one terminator missing, none or a broken wire, an extra terminator, or a short circuit.
    Used in [Chapter 4](../chapters/04-serial-and-can-communication/index.md).

- **[H-Bridge Current Paths](h-bridge-current-paths/index.md)**

    [![H-Bridge Current Paths](h-bridge-current-paths/h-bridge-current-paths.png)](h-bridge-current-paths/index.md)

    Set the four switches of an H-bridge and predict whether the motor runs forward, reverses, coasts, brakes or short-circuits, with animated current dots.
    Used in [Chapter 5](../chapters/05-actuators-and-sensors/index.md).

- **[Gear Ratio Explorer](gear-ratio-explorer/index.md)**

    [![Gear Ratio Explorer](gear-ratio-explorer/gear-ratio-explorer.png)](gear-ratio-explorer/index.md)

    Set a gear ratio, a motor speed, a motor torque and an efficiency, and watch a small motor gear turn many times for each turn of the output while the output speed and torque update. Then solve five gear problems.
    Used in [Chapter 5](../chapters/05-actuators-and-sensors/index.md).

- **[Encoder Resolution Reader](encoder-resolution-reader/index.md)**

    [![Encoder Resolution Reader](encoder-resolution-reader/encoder-resolution-reader.png)](encoder-resolution-reader/index.md)

    Turn a shaft and change the number of encoder bits, and watch the step number, the step size and the reported angle on a dial with a magnified strip that shows single steps. Then solve five problems on step size, steps and degrees, and speed from two readings.
    Used in [Chapter 5](../chapters/05-actuators-and-sensors/index.md).

- **[Actuator Type Matcher](actuator-type-matcher/index.md)**

    [![Actuator Type Matcher](actuator-type-matcher/actuator-type-matcher.png)](actuator-type-matcher/index.md)

    Read a comparison of three families of actuator, the hobby servo, the serial bus servo and the brushless CAN actuator, and then match eight short descriptions to the family each one fits.
    Used in [Chapter 5](../chapters/05-actuators-and-sensors/index.md).

- **[PID Step Response](pid-step-response/index.md)**

    [![PID Step Response](pid-step-response/pid-step-response.png)](pid-step-response/index.md)

    Set the gains Kp, Ki and Kd of a toy joint, switch gravity on or off, and watch the plot of its step response with the overshoot, the settling time and the final angle. Then look at five responses and choose the gain change that fixes each one.
    Used in [Chapter 5](../chapters/05-actuators-and-sensors/index.md).

- **[Joint Limit Chooser](joint-limit-chooser/index.md)**

    [![Joint Limit Chooser](joint-limit-chooser/joint-limit-chooser.png)](joint-limit-chooser/index.md)

    Move a torque limit against the torque a task needs and watch a joint hold with margin, hold with little margin, or stall. Then recommend a torque limit for five joint tasks with the rule of thumb: the smallest limit that is at least 1.5 times the need.
    Used in [Chapter 5](../chapters/05-actuators-and-sensors/index.md).

- **[Landed Cost Calculator](landed-cost-calculator/index.md)**

    [![Landed Cost Calculator](landed-cost-calculator/landed-cost-calculator.png)](landed-cost-calculator/index.md)

    Change the sticker price, shipping, tax and fees of a parts order and watch the landed cost and the overhead on a stacked bar, then solve five problems on real and illustrative orders.
    Used in [Chapter 6](../chapters/06-sourcing-parts-and-budget/index.md).

- **[Sourcing Listing Checker](sourcing-listing-checker/index.md)**

    [![Sourcing Listing Checker](sourcing-listing-checker/sourcing-listing-checker.png)](sourcing-listing-checker/index.md)

    Compare eight illustrative parts listings with a reference plan for an SO-ARM101 build and give each a verdict of Buy, Check first or Avoid, then see which field decided it.
    Used in [Chapter 6](../chapters/06-sourcing-parts-and-budget/index.md).

- **[Tolerance Fit Explorer](tolerance-fit-explorer/index.md)**

    [![Tolerance Fit Explorer](tolerance-fit-explorer/tolerance-fit-explorer.png)](tolerance-fit-explorer/index.md)

    Set a designed hole size, a printer size error and a mating part size, and see whether the printed hole is too tight, snug, a good sliding fit or loose. Then predict the outcome for six cases before it is shown.
    Used in [Chapter 7](../chapters/07-printing-fasteners-and-tools/index.md).

- **[Print Defect Diagnoser](print-defect-diagnoser/index.md)**

    [![Print Defect Diagnoser](print-defect-diagnoser/print-defect-diagnoser.png)](print-defect-diagnoser/index.md)

    Read about five common 3D print faults, each with what you see, its usual cause and its usual remedy. Then read eight descriptions of failed prints and decide which fault each one is.
    Used in [Chapter 7](../chapters/07-printing-fasteners-and-tools/index.md).

- **[Multimeter Practice](multimeter-practice/index.md)**

    [![Multimeter Practice](multimeter-practice/multimeter-practice.png)](multimeter-practice/index.md)

    Set a virtual multimeter's mode, choose whether the circuit power is on, and connect the probes across two points or in series, then read the display. Six tasks from this book's circuits check that you can make all three choices correctly.
    Used in [Chapter 7](../chapters/07-printing-fasteners-and-tools/index.md).

- **[Servo ID Setup Sequencer](servo-id-setup-sequencer/index.md)**

    [![Servo ID Setup Sequencer](servo-id-setup-sequencer/servo-id-setup-sequencer.png)](servo-id-setup-sequencer/index.md)

    Read the eight steps of giving one servo its ID, each with the reason it comes where it does. Then put eight shuffled step cards into the right order, with three attempts to get them all in place.
    Used in [Chapter 8](../chapters/08-building-the-so-arm/index.md).

- **[Calibration Range Recorder](calibration-range-recorder/index.md)**

    [![Calibration Range Recorder](calibration-range-recorder/calibration-range-recorder.png)](calibration-range-recorder/index.md)

    Set the raw position of one joint at its middle pose and at the two ends of its sweep, and see the homing offset, the recorded range and its width in degrees. Then predict the result of a calibration run in six situations.
    Used in [Chapter 8](../chapters/08-building-the-so-arm/index.md).

- **[Assembly Fault Finder](assembly-fault-finder/index.md)**

    [![Assembly Fault Finder](assembly-fault-finder/assembly-fault-finder.png)](assembly-fault-finder/index.md)

    Read six causes of faults on an SO-ARM101, each with what it looks like and what to check first. Then read eight symptoms and choose the most likely cause of each.
    Used in [Chapter 8](../chapters/08-building-the-so-arm/index.md).

- **[MIT Frame Packer](mit-frame-packer/index.md)**

    [![MIT Frame Packer](mit-frame-packer/mit-frame-packer.png)](mit-frame-packer/index.md)

    Set the position, speed, Kp, Kd and torque of an MIT-mode command for a Damiao motor and see each value become a whole number, its hexadecimal form and the eight bytes of the CAN frame. Then work out the whole number yourself in six problems.
    Used in [Chapter 9](../chapters/09-building-the-rebot-devarm/index.md).

- **[Platform Chooser](platform-chooser/index.md)**

    [![Platform Chooser](platform-chooser/platform-chooser.png)](platform-chooser/index.md)

    Set a weight for each of five criteria and watch the weighted totals of three robot arms reorder. Then recommend the SO-ARM101, the reBot B601-DM or the reBot B601-RS for six project situations, applying each requirement as a filter before weighing the rest.
    Used in [Chapter 9](../chapters/09-building-the-rebot-devarm/index.md).

- **[Unit Converter Drill](unit-converter-drill/index.md)**

    [![Unit Converter Drill](unit-converter-drill/unit-converter-drill.png)](unit-converter-drill/index.md)

    Set a joint position in raw steps, degrees, radians or percent and see the other three units for a calibrated range you choose. Then calculate six conversions yourself and type the answers.
    Used in [Chapter 10](../chapters/10-python-hardware-library/index.md).

- **[Driver Swap Tracer](driver-swap-tracer/index.md)**

    [![Driver Swap Tracer](driver-swap-tracer/driver-swap-tracer.png)](driver-swap-tracer/index.md)

    Trace one call, move_to with shoulder_pan = 10 degrees, down through the layers of the arm library for three drivers: FakeArm, FeetechArm and DamiaoArm. Then choose what six calls do underneath.
    Used in [Chapter 10](../chapters/10-python-hardware-library/index.md).

- **[With Block Predictor](with-block-predictor/index.md)**

    [![With Block Predictor](with-block-predictor/with-block-predictor.png)](with-block-predictor/index.md)

    Step through six short Python programs that use a fake robot arm and watch what happens to the error and to the torque. Then predict the outcome of each program before it is run.
    Used in [Chapter 10](../chapters/10-python-hardware-library/index.md).

- **[Loop Rate Calculator](loop-rate-calculator/index.md)**

    [![Loop Rate Calculator](loop-rate-calculator/loop-rate-calculator.png)](loop-rate-calculator/index.md)

    Set a target rate and the work done in each cycle, and compare the rate that a naive loop and a scheduled loop really achieve. Then calculate six periods and rates yourself.
    Used in [Chapter 11](../chapters/11-moving-the-arm/index.md).

- **[Trapezoid Profile Calculator](trapezoid-profile-calculator/index.md)**

    [![Trapezoid Profile Calculator](trapezoid-profile-calculator/trapezoid-profile-calculator.png)](trapezoid-profile-calculator/index.md)

    Set a distance, a speed limit and an acceleration limit and watch the speed graph of a joint move change between a trapezoid and a triangle. Then calculate the times and the peak speed for six problems.
    Used in [Chapter 11](../chapters/11-moving-the-arm/index.md).

- **[Pick and Place Sequencer](pick-and-place-sequencer/index.md)**

    [![Pick and Place Sequencer](pick-and-place-sequencer/pick-and-place-sequencer.png)](pick-and-place-sequencer/index.md)

    Read the eight steps of a pick-and-place task, each with the reason it comes where it does. Then put eight shuffled step cards into the right order, with three attempts to get them all in place.
    Used in [Chapter 11](../chapters/11-moving-the-arm/index.md).

- **[Transform Chain Calculator](transform-chain-calculator/index.md)**

    [![Transform Chain Calculator](transform-chain-calculator/transform-chain-calculator.png)](transform-chain-calculator/index.md)

    Turn the two joints of a flat two-link arm and watch the two link vectors add up to the position of the tip. Then work out one coordinate of the tip in six problems, using the forward kinematics formulas, and check each answer.
    Used in [Chapter 12](../chapters/12-kinematics/index.md).

- **[IK Target Classifier](ik-target-classifier/index.md)**

    [![IK Target Classifier](ik-target-classifier/ik-target-classifier.png)](ik-target-classifier/index.md)

    Move a target around a two-link arm and see the ring of positions the tip can reach, with the elbow-up and elbow-down arms that reach it. Then classify eight targets as having two solutions, one solution, or being too far or too close to reach.
    Used in [Chapter 12](../chapters/12-kinematics/index.md).

- **[Singularity Spotter](singularity-spotter/index.md)**

    [![Singularity Spotter](singularity-spotter/singularity-spotter.png)](singularity-spotter/index.md)

    Bend the elbow of a two-link arm and watch the determinant fall, the condition number climb and the joint speeds grow as the arm straightens or folds. Then classify eight elbow angles as safe, near a singularity, or singular, from the size of sin(theta2).
    Used in [Chapter 12](../chapters/12-kinematics/index.md).

- **[Log Level Sorter](log-level-sorter/index.md)**

    [![Log Level Sorter](log-level-sorter/log-level-sorter.png)](log-level-sorter/index.md)

    Set the minimum log level and watch which of eight messages from an arm program stay on the console. Then sort the same eight messages into the five log levels DEBUG, INFO, WARNING, ERROR and CRITICAL.
    Used in [Chapter 13](../chapters/13-logging-testing-simulation/index.md).

- **[Pytest Output Reader](pytest-output-reader/index.md)**

    [![Pytest Output Reader](pytest-output-reader/pytest-output-reader.png)](pytest-output-reader/index.md)

    Read six real pytest failure messages from the lab's code, each with a bug put in on purpose, and decide which of six causes each one points to. Explore mode explains every cause and the fix it usually needs.
    Used in [Chapter 13](../chapters/13-logging-testing-simulation/index.md).

- **[ROS Concept Matcher](ros-concept-matcher/index.md)**

    [![ROS Concept Matcher](ros-concept-matcher/ros-concept-matcher.png)](ros-concept-matcher/index.md)

    Read six ROS 2 and robot-description terms beside a picture of two nodes joined by one topic. Then match eight short descriptions to the terms Node, Topic, Message, Publisher, Subscriber and URDF.
    Used in [Chapter 13](../chapters/13-logging-testing-simulation/index.md).

- **[HSV Color Classifier](hsv-color-classifier/index.md)**

    [![HSV Color Classifier](hsv-color-classifier/hsv-color-classifier.png)](hsv-color-classifier/index.md)

    Set the hue, saturation and value of one pixel and see its color and which of the chapter's three color ranges contains it. Then classify eight pixels, given as OpenCV HSV values, as red, green, blue, or none of the three.
    Used in [Chapter 14](../chapters/14-perception-and-learning/index.md).

- **[Pinhole Projection Calculator](pinhole-projection-calculator/index.md)**

    [![Pinhole Projection Calculator](pinhole-projection-calculator/pinhole-projection-calculator.png)](pinhole-projection-calculator/index.md)

    Move a point in front of a pinhole camera and watch the pixel where it lands. Then use the pinhole formula in six problems: five ask for a pixel coordinate, and one runs the formula backward from a pixel and a depth to a distance.
    Used in [Chapter 14](../chapters/14-perception-and-learning/index.md).

- **[Demo Episode Judge](demo-episode-judge/index.md)**

    [![Demo Episode Judge](demo-episode-judge/demo-episode-judge.png)](demo-episode-judge/index.md)

    Read the five rules for recording good demonstration episodes for imitation learning. Then judge eight described episodes: is each one worth keeping, or must it be recorded again?
    Used in [Chapter 14](../chapters/14-perception-and-learning/index.md).

- **[Agent or Workflow Sorter](agent-or-workflow-sorter/index.md)**

    [![Agent or Workflow Sorter](agent-or-workflow-sorter/agent-or-workflow-sorter.png)](agent-or-workflow-sorter/index.md)

    Sort eight described systems into four classes: ordinary program, chatbot, workflow or agent. The deciding question is who chooses the next step, the code or the model, and whether there are tools.
    Used in [Chapter 15](../chapters/15-agents-and-openclaw-skills/index.md).

- **[Tool Call Checker](tool-call-checker/index.md)**

    [![Tool Call Checker](tool-call-checker/tool-call-checker.png)](tool-call-checker/index.md)

    Act as the validator for the arm's move_to_pose tool. Check eight tool calls against the schema and name the first problem with each one, or say that the call is valid.
    Used in [Chapter 15](../chapters/15-agents-and-openclaw-skills/index.md).

- **[Skill File Checker](skill-file-checker/index.md)**

    [![Skill File Checker](skill-file-checker/skill-file-checker.png)](skill-file-checker/index.md)

    Check eight skill-file headers against the five rules of the OpenClaw skill format. For each header, say that it is valid or name the one rule that it breaks.
    Used in [Chapter 15](../chapters/15-agents-and-openclaw-skills/index.md).

- **[Plan Checker](plan-checker/index.md)**

    [![Plan Checker](plan-checker/plan-checker.png)](plan-checker/index.md)

    Check eight pick-and-place plans before the arm moves. Each plan is a numbered list of tool calls, and you name the one problem with it or say that the plan is valid.
    Used in [Chapter 16](../chapters/16-agent-planning-and-vision/index.md).

- **[Failure Recovery Chooser](failure-recovery-chooser/index.md)**

    [![Failure Recovery Chooser](failure-recovery-chooser/failure-recovery-chooser.png)](failure-recovery-chooser/index.md)

    Choose the best next action for an agent in eight situations where something has gone wrong. The four actions are retry once, replan, ask a human and stop the arm.
    Used in [Chapter 16](../chapters/16-agent-planning-and-vision/index.md).

- **[HTTP Status Reader](http-status-reader/index.md)**

    [![HTTP Status Reader](http-status-reader/http-status-reader.png)](http-status-reader/index.md)

    Read eight HTTP status codes that come back from the arm's tool server or from a model provider, and choose what the client should do about each one.
    Used in [Chapter 16](../chapters/16-agent-planning-and-vision/index.md).

- **[Defense Layer Matcher](defense-layer-matcher/index.md)**

    [![Defense Layer Matcher](defense-layer-matcher/defense-layer-matcher.png)](defense-layer-matcher/index.md)

    Match eight requests from an agent to the safety layer that refuses each one first. The six layers are role, rate limit, schema, workspace, confirmation and the stop state.
    Used in [Chapter 17](../chapters/17-agent-safety-and-evaluation/index.md).

- **[Injection Spotter](injection-spotter/index.md)**

    [![Injection Spotter](injection-spotter/injection-spotter.png)](injection-spotter/index.md)

    Sort eight pieces of text that an agent might read into three classes: a real request from the user, plain data, or an injection that tries to give the agent an order.
    Used in [Chapter 17](../chapters/17-agent-safety-and-evaluation/index.md).

- **[Evaluation Metrics Calculator](evaluation-metrics-calculator/index.md)**

    [![Evaluation Metrics Calculator](evaluation-metrics-calculator/evaluation-metrics-calculator.png)](evaluation-metrics-calculator/index.md)

    Change the number of trials, successes and violations in a test of an agent and watch the success rate and the violation rate. Then solve six problems about rates, a mean and a range.
    Used in [Chapter 17](../chapters/17-agent-safety-and-evaluation/index.md).

- **[Script Policy Agent Sorter](script-policy-agent-sorter/index.md)**

    [![Script Policy Agent Sorter](script-policy-agent-sorter/script-policy-agent-sorter.png)](script-policy-agent-sorter/index.md)

    Sort eight situations into three kinds of control: a script, a learned policy or an agent. The deciding question is who chooses the next move: fixed code, a trained model, or a language model choosing tools.
    Used in [Chapter 18](../chapters/18-projects-operation-and-teaching/index.md).

- **[Startup Order Sequencer](startup-order-sequencer/index.md)**

    [![Startup Order Sequencer](startup-order-sequencer/startup-order-sequencer.png)](startup-order-sequencer/index.md)

    Put the four startup steps and the three shutdown steps of a robot arm in order. In each of eight rounds you see the steps that are already done and choose the next one from three choices.
    Used in [Chapter 18](../chapters/18-projects-operation-and-teaching/index.md).

- **[Maintenance Due Calculator](maintenance-due-calculator/index.md)**

    [![Maintenance Due Calculator](maintenance-due-calculator/maintenance-due-calculator.png)](maintenance-due-calculator/index.md)

    Move three sliders to see when a maintenance task becomes due: the hours of use now, the hours at which the task was last done, and its interval. Then solve six problems about hours left, percent used and weeks until due.
    Used in [Chapter 18](../chapters/18-projects-operation-and-teaching/index.md).

- **[Quaternion Calculator](quaternion-calculator/index.md)**

    [![Quaternion Calculator](quaternion-calculator/quaternion-calculator.png)](quaternion-calculator/index.md)

    Choose an axis and an angle and read the four numbers of the unit quaternion for that turn, with a picture of the half angle that the formula uses. Then calculate quaternion components, turn angles and SLERP angles in six problems.
    Used in [Chapter 19](../chapters/19-advanced-arm-path-mathematics/index.md).

- **[Manipulability Calculator](manipulability-calculator/index.md)**

    [![Manipulability Calculator](manipulability-calculator/manipulability-calculator.png)](manipulability-calculator/index.md)

    Bend the elbow of a two-link arm and watch its manipulability, its condition number and the ellipse at its tip. Then calculate the manipulability in six problems with the formula w = l1 × l2 × |sin(bend)|.
    Used in [Chapter 19](../chapters/19-advanced-arm-path-mathematics/index.md).

- **[Polynomial Order Chooser](polynomial-order-chooser/index.md)**

    [![Polynomial Order Chooser](polynomial-order-chooser/polynomial-order-chooser.png)](polynomial-order-chooser/index.md)

    Compare a cubic, a quintic and a cubic spline: what each can control, and what the position and the acceleration of an example move look like. Then decide which kind each of eight trajectory requirements needs.
    Used in [Chapter 19](../chapters/19-advanced-arm-path-mathematics/index.md).

- **[RRT Step Tracer](rrt-step-tracer/index.md)**

    [![RRT Step Tracer](rrt-step-tracer/rrt-step-tracer.png)](rrt-step-tracer/index.md)

    Grow a small RRT tree one step at a time: move a random point, see which node is nearest, and watch the new node appear one step toward the point. Then carry out the step by hand in six problems.
    Used in [Chapter 19](../chapters/19-advanced-arm-path-mathematics/index.md).

</div>

<!-- Add new MicroSims to the catalog as they are built. -->

