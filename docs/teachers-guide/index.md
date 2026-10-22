---
title: "Teacher's Guide"
description: "How to teach with Controlling a Robot Arm: what each part of the book does, why it is a Level 2.99 intelligent textbook, and how the xAPI skills can move it to Level 3 and above."
---

# Teacher's Guide

Welcome to the teacher's guide for *Controlling a Robot Arm*. This guide explains what each part of the book does, how to use it with a class, and how to make your own copy. It assumes no technical background, and every technical term is defined before it is used.

One topic gets more space than the others. This book is built to a level that the author calls **2.99**, and a set of tools called the **xAPI skills** can move it to **Level 3 and above**. If you read only one section, read [Level 2.99 Today, and the Path to Level 3](#level-299).

## Five Things to Know First

1. **The book is free and has no login.** Students open a web page. Nothing is installed, and the book never asks who they are.
2. **You can teach it without a robot arm.** Every lab can be done without hardware. Programs run on a software "fake arm" before they touch a real one, so a class can do all of the Python work at ordinary desks.
3. **It is a Python book that moves a robot.** Students need the Python taught in the [Learning Python](https://dmccreary.github.io/learning-python/) course. The full list is in the [Course Description](../course-description.md).
4. **It is highly interactive.** There are 19 chapters, 70 MicroSims (small simulations that run in the browser), 190 quiz questions, a glossary of 537 terms, and a map of how all 537 concepts depend on each other.
5. **It keeps no record of any student.** That is what the ".99" means, and it is a choice that you can change.

## About This Intelligent Textbook

### What Is an Intelligent Textbook?

An **intelligent textbook** is a digital textbook that does more than show text and pictures. It has simulations that students can change, quizzes they can check themselves, a searchable glossary, and a map of how its concepts connect. Some intelligent textbooks go further and adjust themselves to each student.

### The Five Levels of Intelligent Textbooks

Digital textbooks differ widely in how much they do. The author sorts them into five levels. The level tells you what the book can do, and also what the book must know about each student in order to do it.

<iframe src="https://dmccreary.github.io/intelligent-textbooks/sims/book-levels/main.html" height="500px" width="100%" scrolling="no" style="overflow: hidden;"></iframe>

| Level | Name | What the book does | What it must know about each student |
|---|---|---|---|
| **1** | Static | Shows text and pictures, like a PDF | Nothing |
| **2** | Interactive | Adds search, links, quizzes, a glossary and MicroSims | Nothing. Anonymous visit counts are optional |
| **3** | Adaptive | Tracks which concepts each student has mastered and adjusts what comes next | A learning history for each student |
| **4** | Chatbot | Adds an AI tutor that answers students' questions | Conversation logs |
| **5** | Autonomous | Writes new lessons for each student as they learn | A full profile of the learner |

The line between Level 2 and Level 3 is the important one. Below it, a book needs no data about any student. At Level 3 and above, the book holds a record about each child, and whoever runs it takes on legal duties for that record. The author's [chapter on the five levels](https://dmccreary.github.io/intelligent-textbooks/concepts/five-levels-of-intelligent-textbooks/) explains each level in full.

**This book is a Level 2.99 intelligent textbook.** The next section explains what that means and how to change it.

## Level 2.99 Today, and the Path to Level 3 { #level-299 }

### What "2.99" Means

Level 2.99 means the book is as close to Level 3 as it can get without keeping a record of any student. It follows two rules:

1. **Be as interactive as possible.** Students change sliders, sort cards, order steps, predict outcomes and check answers on almost every page.
2. **Record nothing about any one student.** There is no login, no gradebook and no saved score.

The table shows what happens today to each thing a student does.

| What a student does | What happens to it today |
|---|---|
| Opens a page | Google Analytics counts a visit. The book has no login and never asks for a name, so the count is not tied to a student you could identify |
| Answers a quiz question | Nothing is recorded. The student clicks **Show Answer** and checks their own work |
| Scores 5 of 6 in a MicroSim practice round | The score shows on the screen. It is gone when the page is closed or reloaded |
| Moves a slider or sorts a card | Nothing is recorded |
| Signs in | There is no sign-in |

### Why the Author Stopped at 2.99

At Level 3 a book starts to keep a learning history for each student. That changes who is responsible for what. In the United States, the laws **FERPA** (which protects student education records) and **COPPA** (which protects children under 13) apply to such records, and many states add their own rules. In Europe the **GDPR** applies. A school that holds these records must secure them, limit who sees them, delete them on time, and tell families what is kept.

The author's rule is to do everything that makes the book more interactive, and nothing that could put a teacher at legal risk for leaking student data. So the book ships at 2.99. You can assign it tomorrow with no paperwork, no accounts and no approval from a data privacy officer.

### What Level 3 Adds

Level 3 adds three things: a record of evidence for each student, an estimate of which concepts each student has mastered, and changes to the book based on that estimate. The table compares the two levels from a teacher's seat.

| A teacher asks | At Level 2.99 | At Level 3 and above |
|---|---|---|
| Did this student do the Chapter 5 quiz? | You ask, or you collect a paper exit ticket | The book has a record |
| Which concepts has this student mastered? | You judge from classwork | Each concept has a mastery estimate, shown on the student's own copy of the learning graph |
| What should this student work on next? | The next chapter | A "ready to learn" list: the concepts whose prerequisites the student has mastered |
| Which concept is the whole class stuck on? | You infer it from questions in class | A class view shows it by concept |
| What must I arrange before I start? | Nothing | A data privacy review, before any record leaves a student's browser |

### What Is Already in Place

Level 3 needs three raw materials, and this book already has all three.

- **A learning graph.** The [learning graph](../learning-graph/index.md) lists 537 concepts and 908 links that say which concept must come before which. An adaptive book uses these links to decide what a student is ready for.
- **Questions tied to concepts.** Each of the 190 quiz questions names the concept it tests. For 188 of the 190, that name matches a learning-graph concept exactly, so a right or wrong answer can be credited to the right place.
- **MicroSims that check answers.** Nearly all of the 70 MicroSims end with a practice round in which the student commits to an answer and the sim checks it. A checked answer is much stronger evidence than a moved slider.

The site is also ready to show the change. Its navigation already has a status called **instrumented**, drawn as a teal signal icon, for a MicroSim that reports what students do with it.

What is missing is the part that writes events down. That is the job of xAPI.

### xAPI in Plain English

**xAPI** (short for *Experience API*) is a standard format for recording one learning event as a short sentence: who did what, to which thing, with what result. Each sentence is called a **statement**. Here is one in plain English:

> A student *answered* practice question 4 in the *PID Step Response* MicroSim. Result: correct. Concept: *PID Control*.

A **Learning Record Store**, or **LRS**, is the database that keeps statements.

The xAPI tools used by this family of textbooks produce three kinds of statement.

| Verb | Meaning | Example from this book | Kind of evidence |
|---|---|---|---|
| *experienced* | Spent time with something | Worked with the Gear Ratio Explorer for two minutes | Exposure |
| *interacted* | Changed or inspected something | Moved the \(K_p\) slider in PID Step Response | Exposure |
| *answered* | Committed to an answer that was checked | Chose "raise \(K_d\)" for response 4 and was right | Assessed |

The last column matters most. **Exposure** evidence shows that a student had a chance to learn. **Assessed** evidence shows what the student can do. Reading a page and playing with a slider can mark a concept as *exposed*. Only checked answers can mark it as *mastered*.

### What the xAPI Skills Do

A **skill** is a packaged set of instructions that an AI coding assistant, such as Claude Code, follows to do one job in a book's files. This whole book was built with a chain of skills, and you can run the same skills on your own copy.

The xAPI skill is named `add-xapi-events-to-microsim`. It works on MicroSims and on chapter quiz pages. You ask for it in plain English, for example "add xAPI events to the Chapter 5 MicroSims". For each MicroSim, the skill does seven things:

1. It reads the sim and lists every way a student can act on it.
2. It decides which actions are evidence. A mouse that crosses the sim is not evidence. A hover of more than half a second on a label may be. A checked answer always is.
3. It ties each piece of evidence to one concept in the learning graph. If no concept fits, it leaves the item unmapped and tells you, because crediting the wrong concept is worse than crediting none.
4. It installs a shared piece of code, called the **runtime**, once for the whole book.
5. It adds a short piece of wiring to the sim, usually 20 to 60 lines. The sim looks and behaves exactly as it did before.
6. It tests the result: the right statements appear, students see nothing new, and the sim still runs when a teacher pastes it into the p5.js editor.
7. It marks the sim as **instrumented** in the navigation.

Before it writes any code, the skill shows a table of its decisions whenever something is open to debate. That table is where your judgment as a teacher counts. "Does 5 of 6 right in this practice round show that a student understands an H-bridge?" is a teaching question, and the skill asks it instead of guessing.

### What Instrumenting Does Not Do

!!! warning "An instrumented book is still Level 2.99"
    After the skill runs, the MicroSims *build* statements, but the statements go nowhere. Nothing is stored and nothing is sent. Think of a house that has been wired but is not yet connected to the power lines. The book reaches Level 3 only when the statements are kept for each student and used to change what that student sees.

This is by design. It means you can instrument your copy, look at what would be recorded, and decide later whether to record it.

### Seeing the Statements Yourself

Once a MicroSim is instrumented, add `?xapi=teaching` to the end of the address of the page that shows it. A panel opens under the sim and lists each statement as the sim produces it. The switch lasts for one visit and changes no file. Students who do not add it see nothing.

As of October 2026, none of this book's 70 MicroSims is instrumented, so the switch has no effect here yet. To see the panel today, open the [Bouncing Ball MicroSim](https://dmccreary.github.io/learning-record-store/sims/bouncing-ball/) in the author's companion book on Learning Record Stores. Move its slider, press Start and Pause, and watch the statements appear.

The panel is also a good teaching aid. In a class on data and privacy, students can see exactly what a piece of educational software could record about them.

### The Path, One Step at a Time

Moving up is not a single switch. Each step below adds something, and you can stop after any of them.

| Step | What changes | Does student data leave the browser? | Level | What you need first |
|---|---|---|---|---|
| **0. Today** | Nothing is instrumented | No | 2.99 | Nothing |
| **1. Instrument** | The xAPI skill wires the MicroSims and quizzes. Statements are built and can be viewed, but are not stored | No | 2.99, and ready | Your own copy of the book |
| **2. Record locally** | Statements are kept in each student's own browser. The student sees their own progress and a personal learning graph | No | 3 | A check of your school's policy |
| **3. Sync and class view** | Records are copied to storage that the school owns, so they follow a student between devices. You see a class view | Yes | 3+ | A signed data privacy agreement and notice to families |
| **4. Adapt** | The book suggests what each student is ready to learn. You get reports on struggle and on missing prerequisites | Yes | 3+ | The same as step 3 |

**What exists today.** Step 1 is what the xAPI skill delivers now. Steps 2 to 4 need a Learning Record Store. The author's companion project, the [Learning Record Store](https://dmccreary.github.io/learning-record-store/) book, describes two of them:

- A **full LRS** that runs on servers and is sized for a school district with thousands of students.
- **[LRS-Lite](https://dmccreary.github.io/learning-record-store/lrs-lite/)**, which needs no server. Records live in the student's browser and in low-cost cloud storage. It is designed for one teacher, one course and up to about 150 students, at an estimated cost of a few dollars a month.

As of October 2026, LRS-Lite is a published design with its first layer built: the part that folds a student's many small actions in a MicroSim into one summary statement. The local store, the mastery estimate, the sync and the dashboards are planned phases. Check that project for its current state before you promise anything to your school.

### How Mastery Would Be Estimated

The LRS-Lite design estimates mastery with **Bayesian Knowledge Tracing**, a method that keeps a running probability that a student knows a concept and updates it after each checked answer. The design turns a concept green on the student's learning graph only when three conditions hold:

- the probability is at least 0.95,
- it rests on at least three checked answers across at least two different questions,
- the most recent checked answer was right.

In practice that is about three correct answers in a row. A lucky guess does not turn a concept green, and neither does retrying one question. Reading and exploring never turn a concept green. They mark it as *exposed*. A concept with some checked answers, but not enough, is marked *developing*. A concept with no evidence whose prerequisites are all mastered is marked *ready to learn*. [Chapter 12 of the Learning Record Store book](https://dmccreary.github.io/learning-record-store/chapters/12-bayesian-knowledge-tracing/) explains the method.

### The Gap a Skill Cannot Close

Mastery needs checked answers, and checked answers need questions. Here is where this book stands today.

| Measure | Count |
|---|---|
| Concepts in the learning graph | 537 |
| Concepts with at least one quiz question | 181 |
| Concepts with two or more quiz questions | 7 |

The green rule asks for two different questions on a concept, and only 7 concepts have that from the quizzes alone. The MicroSim practice rounds help, because each checked item in a practice round counts as its own question for the concept it tests. That is why instrumenting the MicroSims matters more in this book than in most.

Even so, plan for this outcome: after step 2, most concepts can reach *exposed* or *developing*, and only some can reach *mastered*. You can close the gap in three ways. Run the `quiz-generator` skill to add questions for thinly covered concepts. Write your own questions. Or tell students plainly that gray and orange concepts mean "not yet tested", and not "not yet learned".

### Before Any Record Leaves a Student's Browser

!!! warning "Talk to your school's data privacy officer before step 3"
    This book's minimum age is 12, so a middle-school class is likely to include students under 13, and COPPA will apply. The points below are the starting positions recommended in the LRS-Lite design. They are a checklist to take to your school, not legal advice.

    - Sign a data privacy agreement between the school and whoever operates the book.
    - Have the school authorize the use, and send families a notice that says what is recorded and how to opt out.
    - Keep the records in a cloud account that the school district owns.
    - Delete everything a fixed time after the course ends. The design suggests 60 days.
    - Let students sign in with the school accounts they already have, and store no email address.

Two more points apply even with all of that in place.

- **The evidence is self-reported.** The answer keys are on the page, and each student's browser writes its own record. Use the results to guide teaching. Do not use them for grades.
- **Step 2 is different from step 3.** In step 2 nothing is sent anywhere. The LRS-Lite design treats that as not being "collection" under U.S. children's privacy rules. That is the design's reading. Your school decides whether it agrees.

### How to Start

You can do step 1 yourself with help from someone who is comfortable with a command line.

1. **Make your own copy of the book.** Follow [Customizing Your Own Copy](#customizing-your-own-copy) below. Never experiment on the original.
2. **Install an AI coding assistant that supports skills**, such as Claude Code.
3. **Install the skills.** Download the [ibook-skills](https://github.com/dmccreary/ibook-skills) repository and run its installer, `scripts/bk-install-skills`. The repository's README gives the exact commands.
4. **Download the runtime source.** The xAPI skill copies the runtime from the [learning-record-store](https://github.com/dmccreary/learning-record-store) repository, so put a copy of that repository on the same computer. The skill looks for it at `~/Documents/ws/learning-record-store`. If you put it somewhere else, set the `LRS_RUNTIME_SRC` environment variable to its `docs` folder.
5. **Start with one MicroSim.** Open your copy in the assistant and type: "Add xAPI events to the PID Step Response MicroSim." Read the table of evidence that the skill proposes, and correct anything you disagree with.
6. **Look at the result.** Open the sim's page, add `?xapi=teaching` to the address, and work through the practice round. Check that each statement names the concept you expect.
7. **Do one chapter, then stop and review.** Chapter 5 is a good first chapter. It has seven MicroSims and a quiz, and most of its sims check answers.
8. **Publish your copy** with the command in [Step 5: Publish Your Version](#step-5-publish-your-version).

At that point your copy is instrumented, still at Level 2.99, and ready for a Learning Record Store whenever you and your school are.

### Which Step Is Right for You?

| Your situation | A sensible stopping point |
|---|---|
| You want a free, interactive book and no paperwork | Step 0. Use the book as it is |
| You want to see what the book could record, or to teach about learning data | Step 1 |
| Your students want to track their own progress, and nothing may leave their devices | Step 2, when a local store is available |
| You need a class view, and your school will sign an agreement and notify families | Steps 3 and 4 |

There is no wrong answer. A Level 2.99 book taught by a teacher who knows the class is a strong combination, and the steps above add tools without replacing your judgment.

## Using the Chapters

### Chapter Structure

The book has **19 chapters**. Chapters 1 to 18 form the core, and Chapter 19 is optional and marked Advanced. Each chapter builds on earlier ones, so teach them in order unless the table below says otherwise.

| Chapters | Topic area |
|---|---|
| 1 | Setting up Python: virtual environments, tracebacks, file paths and JSON |
| 2–5 | How an arm works: anatomy, electricity and safety, serial and CAN communication, actuators and sensors |
| 6–7 | Getting the parts: sourcing, budget, 3D printing, fasteners and tools |
| 8–9 | Building and calibrating the SO-ARM100 and the reBot-DevArm |
| 10–13 | Programming the arm: a Python hardware library, motion, kinematics, logging, testing and simulation |
| 14 | Cameras, perception and learning from demonstration |
| 15–17 | AI agents: tools and OpenClaw skills, planning and vision, safety layers and evaluation |
| 18 | Projects, operation and teaching |
| 19 | Optional advanced chapter: the mathematics of arm paths |

Nothing in Chapters 1 to 18 depends on Chapter 19. Chapters 8 and 9 each build a different arm, and the example schedule in Chapter 18 has a class build with one of them, not both.

### What Each Chapter Contains

Every chapter follows the same pattern:

1. **Summary.** A short statement of what the chapter covers and what students will be able to do.
2. **Concepts Covered.** A table of the chapter's concepts from the learning graph. Each has a *Concept Impact Score*, which counts how much later material depends on it. A high score marks a concept worth extra class time.
3. **Prerequisites.** Links to the earlier chapters that this one builds on.
4. **A welcome from Servo**, the book's mascot. See [Servo, the Book's Guide](#servo-the-books-guide).
5. **Main content.** Explanations, tables and Python listings. The listings have line numbers, so you can say "look at line 12".
6. **MicroSims**, each under a heading that begins "Diagram:". A collapsible block under each one holds its specification.
7. **A lab.** Every chapter has a Python lab that needs no hardware. Each lab has a *Check Your Work* list and a *Challenge* extension.
8. **Summary and Key Takeaways.** Some chapters add self-check questions with answers that open on a click.

Two more pages sit beside each chapter in the navigation: a **Quiz** and a list of **Annotated References**.

### Suggested Classroom Use

- **Before class.** Assign a section of the chapter as reading. The chapters are long, from about 8,000 to 21,000 words with their code, so assign sections and not whole chapters.
- **During class.** Put a MicroSim on the projector. Ask students to predict what will happen before you move a slider or press Check. Then run the lab on the fake arm.
- **After class.** Assign the lab's Challenge and the chapter quiz.
- **Pacing.** Chapter 18 gives an [example nine-week schedule](../chapters/18-projects-operation-and-teaching/index.md#classroom-use-and-lab-schedule) for six teams that share two arms. Parts are ordered and printed in the first two weeks, because they take the longest to arrive. Stretch or cut the weeks to fit your term.

Chapter 18 also has an example [assessment rubric](../chapters/18-projects-operation-and-teaching/index.md#assessment-rubric) for the capstone project, scored on whether the project works, its safety, its testing, its documentation and the team's reflection.

## Teaching With and Without the Hardware

### The Fake Arm

The book's rule is "simulate first, then power on". Every program runs against a software **fake arm** before it touches a motor. The fake arm is a Python class that behaves like the real arm's library but only keeps numbers in memory. For a teacher this has three benefits. A class can start before the parts arrive. Mistakes cost nothing. And a class with no budget for arms can still complete every Python lab.

### Cost and Sharing

Chapter 18 works out a [group order](../chapters/18-projects-operation-and-teaching/index.md#group-parts-ordering): about $364 per team for an SO-ARM101 kit, printed parts and one spare servo, at the prices the author found. Prices change often, so run the budget code in Chapter 6 with current figures before you order.

One arm serves only one group at a time. The chapter recommends that groups write and test on the fake arm at their desks and book the real arm for final runs. At the arm, one student drives and one watches the table with a hand on the emergency stop, and then they swap.

### Safety and Supervision

The book's minimum age is 12. Students under 16 should work with an adult when they use 3D printers, soldering irons or mains-powered supplies, and when they work with the higher-voltage reBot-DevArm. The book flags each such step. Chapter 3 covers electrical and workspace safety, and Chapter 17 covers the safety layers that an AI-controlled arm needs. These chapters are a minimum. Your school's and your workshop's own rules come first.

### Hands-On Labs

The [Hands-On Labs](../labs/index.md) section plans a set of low-cost labs on a Raspberry Pi Pico that let students practice on a $4 servo before they touch a full arm. As of October 2026 these labs are in the planning stage.

## Using the MicroSims

### What Is a MicroSim?

A **MicroSim** is a small simulation that runs in a web browser and teaches one concept. Students need no software and no account. MicroSims work in any current browser, including Chrome, Firefox, Safari and Edge.

MicroSims appear inside the chapter text. They are embedded with an **iframe**, a web feature that shows one web page inside another. You do not need to know how iframes work. The full list is on the [MicroSims page](../sims/index.md).

### Kinds of MicroSims in This Book

Most MicroSims have two modes, chosen from a menu. **Explore** mode lets students change things freely. A practice mode then presents a set of problems, usually five to eight, with a **Check** button.

| Kind | What students do | Examples |
|---|---|---|
| Explorers | Move sliders and watch a model respond | Ohm's Law Explorer, Gear Ratio Explorer, PID Step Response |
| Calculators | Work numeric problems and check them | Landed Cost Calculator, Packet Checksum Calculator, Trapezoid Profile Calculator |
| Sorters and matchers | Put cases into classes | Log Level Sorter, Actuator Type Matcher, Injection Spotter |
| Sequencers | Put steps in the right order | Safe Power-Up Sequencer, Pick and Place Sequencer |
| Fault finders | Find a cause from its symptoms | Bus Fault Finder, Print Defect Diagnoser, Assembly Fault Finder |
| Checkers and readers | Judge a file or a message against rules | JSON Syntax Doctor, Tool Call Checker, Pytest Output Reader |
| Predictors and tracers | Commit to a prediction, then watch what happens | With Block Predictor, H-Bridge Current Paths, Driver Swap Tracer |

All 70 are written with p5.js, a JavaScript library for drawing and interaction. The [Learning Graph Viewer](../sims/graph-viewer/index.md) uses a different library, vis-network, for drawing networks.

### Status Icons in the Navigation

Each MicroSim has a small icon beside its name in the left navigation.

| Icon | Status | Meaning |
|---|---|---|
| Red dot | Scaffold | A specification exists, but the sim is not built |
| Orange dot | Built | The sim works and is waiting for the author's review |
| Green check | Approved | The author has tested the sim and approved it for learners |
| Teal signal | Instrumented | The sim produces xAPI statements. See [the path to Level 3](#level-299) |

As of October 2026 all 70 MicroSims are at **Built**. Try each one yourself before you put it on a projector, and [report anything odd](#feedback).

### Tips for Using MicroSims in Class

1. **Predict first.** Ask students to say what will happen before anyone touches a control. The practice rounds are built on the same idea.
2. **Project, then release.** Show the sim to the whole class, then give students five to ten minutes with it on their own devices.
3. **Use the practice round as an exit ticket.** Students show you their score on the screen before they leave. Nothing is saved, so the score is a conversation and not a grade.
4. **Go back to the text.** Each sim sits beside the concept it teaches. After students use the sim, have them reread the paragraphs around it.
5. **Check your connection.** MicroSims need the internet unless you run the book on your own computer, as described in [Customizing Your Own Copy](#customizing-your-own-copy).

### Embedding a MicroSim in Your Own Page

You can add any MicroSim to a page you control, such as a Google Site, a class blog, or a learning management system like Canvas or Schoology. Each MicroSim's own page gives a line of HTML to copy. For PID Step Response it is:

```html
<iframe src="https://dmccreary.github.io/robot-arm/sims/pid-step-response/main.html"
        height="637px" width="100%" scrolling="no"></iframe>
```

The height differs from sim to sim, so copy the line from the sim's page and do not reuse this one.

### MicroSim Specifications

Under each MicroSim in a chapter is a collapsible block that carries the sim's name. Click it to see the full specification, which includes:

- **Bloom Level and Bloom Verb.** The thinking skill the sim targets. The levels are explained below.
- **Learning Objective.** What a student should be able to do afterward, with a number, such as "at least 5 of 6 correct on the first attempt".
- **Prerequisites.** The concepts a student needs first.
- **Evidence of Mastery.** What a student must do in the sim to show the objective is met.
- **Misconceptions.** The wrong ideas the sim is built to expose.
- **Instructional Rationale.** Why the sim is designed as it is.

These blocks are useful for lesson planning. The *Evidence of Mastery* line is also what an xAPI statement would record if you instrument the sim.

### Bloom's Taxonomy Levels

**Bloom's Taxonomy** is a framework that sorts thinking skills from simple to complex. The MicroSim specifications and the quizzes both use it.

| Level | What it means | Example verbs |
|---|---|---|
| Remember | Recall facts and definitions | Define, list, name |
| Understand | Explain an idea in your own words | Explain, describe, infer |
| Apply | Use an idea to solve a problem | Calculate, demonstrate, solve |
| Analyze | Break something down and examine its parts | Compare, diagnose, trace |
| Evaluate | Make a judgment against criteria | Assess, critique, justify |
| Create | Produce original work | Design, build, propose |

## Using the Glossary

The [Glossary](../glossary.md) defines 537 terms, one for each concept in the learning graph. Each entry has a short, precise definition, a sentence on why the term matters for a robot arm, and an example.

- **Find a term** with the search bar at the top of any page, or open the Glossary and use your browser's find command (Ctrl+F on Windows and Linux, Cmd+F on a Mac).
- **Preview vocabulary.** Before a chapter, give students its Concepts Covered table and have them look up five terms they do not know.
- **Compare definitions.** After a chapter, have students write their own definition of a term and compare it with the glossary's.

## Using the FAQ

The [FAQ](../faq.md) answers 106 common questions in six groups: getting started, core concepts, technical detail, common challenges, best practices and advanced topics.

- **Start a discussion.** Pick two questions at the start of class and have students answer them before they read the book's answer.
- **Support homework.** Point students to the FAQ when they are stuck outside class hours.
- **Review.** The *Common Challenge Questions* group makes a good troubleshooting review before a build day.

## Using the Quizzes

Each chapter has a **Quiz** page with 10 multiple-choice questions, for 190 in all.

- Open a quiz from the **Quiz** link under its chapter in the left navigation.
- Each question has four choices. The student decides, then clicks **Show Answer** to see the correct choice and an explanation.
- Each answer names the **Concept Tested** and links to the chapter section that teaches it.
- Quizzes are **not graded and not recorded**. They are self-checks.

Across the book, the questions are spread over Bloom's levels: 27 percent Remember, 29 percent Understand, 25 percent Apply, 16 percent Analyze and 3 percent Evaluate. No question is at the Create level, because a multiple-choice question cannot ask a student to design something. The labs and the capstone cover that level.

Ways to use the quizzes in class:

- **Exit ticket.** Have students do the quiz in the last ten minutes.
- **Pre-test.** Assign the quiz before the chapter to see what students already know.
- **Pair discussion.** Have two students agree on an answer before they reveal it.
- **Question bank.** Use the questions in your own tests. The [license](#understanding-the-license) allows it.

Because the answers are on the page, these quizzes cannot serve as secure tests. If you need a graded test, copy questions into your own assessment tool.

## Using the References

Each chapter has an **Annotated References** page with 10 sources for further reading. Each entry gives the title, the publisher or author, and a few sentences on why the source is useful for that chapter. The lists favor Wikipedia articles, because they are free and their addresses are stable, and add well-regarded textbooks and tutorials.

**Link rot** is what happens when a web address stops working because a page was moved or deleted. If a link is broken, search for the title on the source's website, try the [Wayback Machine](https://web.archive.org/), and then [report it](#feedback).

## The Learning Graph

A **learning graph** is a map of the book's concepts, with an arrow from each concept to the concepts it depends on. This book's graph has 537 concepts and 908 arrows. The arrows never form a loop, so there is always a valid order in which to learn the concepts.

Open the [Learning Graph Viewer](../sims/graph-viewer/index.md) to explore it. Teachers use it in four ways:

- **Check prerequisites.** Before you teach a concept, see what it depends on.
- **Find a gap.** When a student is stuck, follow the arrows back to an earlier concept that may be missing.
- **Map your curriculum.** Compare the graph with your syllabus to see what the book covers and what it leaves out.
- **Offer enrichment.** A student who is ahead can follow the arrows forward.

At Level 3 the same graph becomes personal. Each student gets a copy that is colored by what they have mastered, as described in [the path to Level 3](#level-299).

## Servo, the Book's Guide

**Servo** is the book's mascot, a small orange robot arm with a face screen. A character like this is called a **pedagogical agent**: a guide who appears through a textbook to welcome, explain, warn and encourage. Servo's catchphrase is "Let's move it!", and Servo calls readers "builders".

Servo appears in colored boxes in the student chapters. Each kind of box has a job.

| Box | Job | Where it appears |
|---|---|---|
| Welcome | Opens the chapter and says why it matters | Once, at the start of each chapter |
| Thinking | Points out a key idea or a way to picture it | A few times in each chapter |
| Tip | Gives a shortcut or a rule of thumb | Where the material calls for one |
| Warning | Flags a common mistake | Where the material calls for one |
| Encourage | Supports students through a hard passage | Where students tend to struggle |
| Celebration | Marks the end of the chapter | Once, at the end |

A chapter has between 6 and 14 of these boxes, and two never appear back to back. Servo does not appear in this guide, because the mascot is for students.

Ideas for class:

- **Read Servo's boxes aloud.** They are short and written to be spoken.
- **Use the Thinking boxes as discussion prompts.** They mark the most important ideas in each chapter.
- **Point to the Warning boxes on build days.** Many of them are about safety.

## Feedback

This book is an open-source project on **GitHub**, a website where people develop software and documents together. You do not need to program to report a problem.

A **GitHub Issue** is like a support ticket. It is how you report an error, suggest an improvement or ask a question.

1. Go to the book's repository: [dmccreary/robot-arm](https://github.com/dmccreary/robot-arm).
2. Click the **Issues** tab near the top of the page.
3. Click the green **New issue** button.
4. Give the issue a clear title, such as "Broken link in Chapter 5 references".
5. Say which page has the problem, what you expected to see, and what you saw. Add your browser and device if a MicroSim is involved.
6. Click **Submit new issue**.

You need a free GitHub account to submit an issue. If you prefer not to make one, use the [Contact](../contact.md) page.

All of these are welcome: typos and factual errors, broken links, MicroSims that do not load or that behave oddly, suggestions for content, and anything that is hard to read or use for a student with a disability.

## Understanding the License

A **license** is a legal document that says what others may do with a work. A **Creative Commons** license is a standard license for educational and creative work, written so that you do not need a lawyer to understand it.

This book uses the **CC BY-NC-SA 4.0** license.

| Code | Name | What it means |
|---|---|---|
| **CC** | Creative Commons | A standard open license |
| **BY** | Attribution | You must credit the original author |
| **NC** | NonCommercial | You may not use the material to make money |
| **SA** | ShareAlike | If you change the material and share it, you must use the same license |
| **4.0** | Version 4.0 | The current version of the license |

**You may:**

- copy the whole book or any chapter for your students,
- share the link with teachers, students and families,
- print chapters for classroom use,
- change the content by adding examples, removing sections or changing the order,
- translate it,
- build your own version of the book from this one.

**You may not:**

- sell the book or charge students for access,
- remove the credit to the original author, Dan McCreary,
- share a changed version under a different license,
- present the work as your own.

The full terms are on the [License](../license.md) page.

## Customizing Your Own Copy

You can make your own version of this book. This section explains how.

### Key Technical Terms

- **Repository**, or **repo**. A folder on GitHub that holds all of a project's files.
- **Git.** A tool that tracks every change to a set of files.
- **Fork.** A complete copy of a repository in your own GitHub account.
- **Clone.** A complete copy of a repository on your own computer.
- **Markdown.** A simple way to format plain text. `**bold**` makes **bold**, `# Heading` makes a heading, and `-` starts a bullet.
- **MkDocs.** The program that turns the book's Markdown files into a website.
- **mkdocs.yml.** The book's main settings file. It holds the title, the navigation, the colors and the list of features.

### Step 1: Create a GitHub Account

If you do not have one, go to [github.com](https://github.com) and create a free account.

### Step 2: Fork and Clone the Repository

1. Go to [dmccreary/robot-arm](https://github.com/dmccreary/robot-arm).
2. Click the **Fork** button in the upper right. This makes a copy in your account.
3. Install Git on your computer from [git-scm.com](https://git-scm.com/).
4. Open a terminal (Command Prompt on Windows, Terminal on a Mac) and run this command with your own username:

```bash
git clone https://github.com/YOUR-USERNAME/robot-arm.git
```

This downloads your copy of the book to your computer.

### Step 3: Make Changes

All of the content is in the `docs/` folder, in Markdown files that end in `.md`. You can edit them with any text editor.

To change the title and the description, open `mkdocs.yml` and edit these lines:

```yaml
site_name: 'Your Custom Textbook Title'
site_description: 'Your description here'
site_author: 'Your Name'
site_url: 'https://YOUR-USERNAME.github.io/robot-arm/'
```

To change the colors, find the `palette` section in `mkdocs.yml`:

```yaml
theme:
  palette:
    primary: 'indigo'    # try: blue, red, purple, teal, green
    accent: 'orange'
```

To change the logo, replace the file `docs/img/logo.png` with your own image.

To add a page, create a Markdown file under `docs/` and add a line for it in the `nav:` section of `mkdocs.yml`. A page that is not in `nav:` does not appear in the navigation.

### Step 4: Preview Your Changes

1. Install Python, version 3.8 or newer, from [python.org](https://python.org).
2. Install MkDocs and its Material theme:

    ```bash
    pip install mkdocs mkdocs-material
    ```

3. Go to the project folder and start the preview:

    ```bash
    cd robot-arm
    mkdocs serve
    ```

4. Open `http://127.0.0.1:8000/robot-arm/` in your browser.

The preview watches your files. When you save a change, the page reloads.

### Step 5: Publish Your Version

To publish your copy as a free website on GitHub Pages, run:

```bash
mkdocs gh-deploy
```

This builds the site and publishes it at `https://YOUR-USERNAME.github.io/robot-arm/`. It takes a minute or two.

## Analytics

**Web analytics** measures how visitors use a website: which pages they open, how long they stay, and what kind of device they use.

This book includes **Google Analytics**, a free service from Google. The original site reports to the author's account. If you publish your own copy, set up your own:

1. Go to [analytics.google.com](https://analytics.google.com/) and sign in with a Google account.
2. Create a **property**, which is Google's word for a website that it tracks.
3. Google gives you a **Measurement ID** that looks like `G-XXXXXXXXXX`.
4. Put it in your `mkdocs.yml`:

    ```yaml
    extra:
      analytics:
        provider: google
        property: G-YOUR-MEASUREMENT-ID
    ```

5. Publish your site again. Data appears within a day or two.

To publish with no analytics at all, delete the `analytics` block.

Analytics can tell you which chapters and MicroSims are opened most and least, how long visitors stay on a page, what share use phones or computers, and what they search for on the site. It cannot tell you what any one student did or learned. For that, see [the path to Level 3](#level-299), and read its section on privacy before you begin.
