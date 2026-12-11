# LearnLens Milestone 3 prototype (Design A): audit against the CSEN 909 heuristics and rules

Status key: ✅ Applied · ⚠️ Partly applied (needs work) · ❌ Missing · ➖ Not applicable to a desktop web prototype

## Tutorial 1: Task analysis

| # | Heuristic / rule | What it says | Status in Design A | Evidence / what to add in Design B |
|---|---|---|---|---|
| 1 | Paired actions | Every action has its opposite, prerequisite and follow-up (log in / log out) | ❌ | No Sign out; no Withdraw submission after Confirm & Submit; no Unpublish after Publish Results. Add them. |
| 2 | Restructure | Reorder and split groups of steps sensibly | ✅ | Upload is split into Choose file → Check pages → Submit. |
| 3 | Balance | Sibling steps have similar complexity | ✅ | Teacher steps OCR → Grading → Feedback → Publish are similar in size. |
| 4 | Generalize | Doing it for 1 item should work for n items | ❌ | Teacher reviews one student and one question at a time. Add batch review / "Keep all AI marks". |
| 5 | Task design ≤ task analysis | The new design should need fewer steps than today | ⚠️ | Mostly fewer steps, but the student must tick 3 checklist boxes before submitting. Pre-check them or make them one confirm. |

## Tutorial 2: Elements of UX (structure, skeleton, surface)

| # | Heuristic / rule | What it says | Status | Evidence / what to add |
|---|---|---|---|---|
| 6 | Information architecture (hierarchical / sequential / matrix) | Pick a clear structure for reaching content | ✅ | Hierarchical sidebar; sequential wizard for upload and grading; matrix access to results (bell, dashboard, sidebar). |
| 7 | Use conventional UI design patterns | Wizard, tabs, cards, modal, breadcrumbs | ✅ | Stepper wizard, Q1–Q5 tabs, cards, modal dialogs, breadcrumbs. |
| 8 | Surface level decided consistently | Colours, typography and icons follow from earlier levels | ✅ | One teal theme, one font, one icon set (Lucide). |

## Tutorial 3: Nielsen's 10 heuristics

| # | Heuristic / rule | What it says | Status | Evidence / what to add |
|---|---|---|---|---|
| 9 | H1 Visibility of system status | Keep users informed; for longer delays use % progress | ⚠️ | Steppers, status chips, recording timer and "1 of 3 answered" are good. Missing: upload progress bar with %, and a progress indicator while the AI/OCR is processing. |
| 10 | H2 Match between system and real world | Speak the user's language; follow real-world conventions | ⚠️ | Child-friendly wording ("You did it!") and good icons. Teacher side uses jargon: "OCR Verification", "Confidence: medium". Rename to "Check the scan". |
| 11 | H3 User control and freedom | Emergency exits: back, cancel, undo/redo | ⚠️ | Back, Cancel, Change file, Record again, Undo on mark change and flag. Missing: undo after submitting an exam, unpublish results, sign out. |
| 12 | H4 Consistency and standards | Same element looks and behaves the same everywhere | ⚠️ | Layout, buttons and colours are consistent. Labels differ: sidebar "Practice & Progress" vs page "My progress"; student "Results & Feedback" vs parent "Results". |
| 13 | H5 Error prevention | Stop errors before they happen | ✅ | Continue disabled until a file is chosen; checklist before submit; required reason for a mark change; publish confirmation dialog; "Not sent yet" warning. |
| 14 | H6 Recognition rather than recall | Make objects, options and actions visible | ✅ | Quiz pre-selected; Q chips show ✓/⚠; scan shown next to extracted text; reference answer shown during grading. |
| 15 | H7 Flexibility and efficiency of use | Shortcuts for experts; tailor frequent actions; see action history | ❌ | No keyboard shortcuts, no bulk approve, no search or filter on the teacher dashboard, no visible history (the dialog says the reason is "saved in the grading history", but no history screen exists). |
| 16 | H8 Aesthetic and minimalist design | Less is more; few colours and fonts | ⚠️ | Clean overall. Student dashboard shows "Upload My Exam" 3 times (sidebar, hero, quick card). Class Analytics is very dense. |
| 17 | H9 Help users recognise, diagnose and recover from errors | Plain error messages that suggest a fix | ❌ | Only the OCR word warning. No error states for wrong file type, file over 10 MB, blurry photo, failed upload, microphone permission denied or no internet. |
| 18 | H10 Help and documentation | Provide help, docs, Q&A, onboarding | ⚠️ | Contextual tips exist ("A clear scan helps"). But "Help & accessibility" in the sidebar is plain text, not a link, so there is no help page, FAQ or first-time walkthrough. |

## Tutorial 4: GOMS / KLM and colour

| # | Heuristic / rule | What it says | Status | Evidence / what to add |
|---|---|---|---|---|
| 19 | KLM-GOMS: remove unnecessary operators | Fewer P, BB, M operators means faster tasks | ⚠️ | Pre-selected quiz saves steps. But teacher grading needs a click per question and 3 checklist clicks before submitting. Add "Keep all" and keyboard Next (fewer P+BB). |
| 20 | Use desaturated colours for the theme | Menus, headers, panels and backgrounds | ✅ | Soft teal and grey background, white panels. |
| 21 | Saturated colours only to attract attention | Alerts, buttons, signs | ✅ | Primary buttons, orange record button, red flag chips. |
| 22 | Avoid pure blue for text and small shapes | Few blue cones in the fovea | ✅ | Text is dark grey; blue only in light chip backgrounds. |
| 23 | Colour meaning fits the purpose | Pick colours whose meaning fits | ✅ | Green/teal for growth and learning, amber for "work on next", red for flags. |
| 24 | Enough brightness and contrast (older users need brighter) | Readable foreground and background | ⚠️ | Small light-grey text (#7A8592 at 10–11 px) and pale disabled buttons are low contrast, a concern for parents and for Grade 4 readers. |

## Tutorial 6: Perception (Model Human Processor and Gestalt)

| # | Heuristic / rule | What it says | Status | Evidence / what to add |
|---|---|---|---|---|
| 25 | Perceptual causality (respond within 100 ms) | Every action gets immediate feedback | ⚠️ | Selected states, ticks and the timer are shown, but each click loads a new page. Add instant feedback (button pressed or loading state). |
| 26 | Perceptual fusion (≥10 fps, no flicker) | Smooth animation | ➖ | Little animation in the prototype. The waveform should animate smoothly in the real build. |
| 27 | Top-down processing: follow known patterns | Users match the UI to what they already know | ✅ | Sidebar on the left, bell and profile at top right, breadcrumbs. |
| 28 | Gestalt: Proximity | Related items placed close together | ✅ | Cards group related info (feedback, totals, scan). |
| 29 | Gestalt: Similarity | Same look means same kind | ✅ | Status chips share shape and colour coding; all primary buttons are teal. |
| 30 | Gestalt: Continuity | Elements arranged one after another | ✅ | Steppers and line charts. |
| 31 | Gestalt: Symmetry | Balanced, aligned layout | ✅ | Even card grids (3 and 4 columns). |
| 32 | Gestalt: Common fate | Breadcrumbs and progress bars | ✅ | Breadcrumbs and steppers on every page. |
| 33 | Gestalt: Figure/ground | Foreground vs background (modals) | ✅ | Change-mark and Publish dialogs dim the page. |
| 34 | Gestalt: Closure | The brain fills in gaps | ✅ | Simple outline icons. |
| 35 | Gestalt: Prägnanz | Simplest form is enough for an overview | ✅ | Simple line and bar charts, not detailed tables. |

## Tutorial 7: Cognitive processing

| # | Heuristic / rule | What it says | Status | Evidence / what to add |
|---|---|---|---|---|
| 36 | Short-term memory load (about 7 items) | Don't make users hold information in mind | ✅ | Scan shown beside extracted text; reference answer beside the student's answer. |
| 37 | Avoid interruption (don't disturb) | Don't interrupt the main task | ⚠️ | Notifications are a passive bell, which is good. No "pause notifications" or focus mode for the teacher during grading, and no notification settings for students. |
| 38 | Chunking | Group data into small chunks | ✅ | Info split into cards; dates as "6 Nov 2026 · 9:15 AM"; marks shown per question. |
| 39 | Message delivery (feedback wording) | Proper language, no jargon, offer a solution | ⚠️ | Good on the OCR warning ("Click the word to correct it"). Jargon remains ("OCR", "Confidence"), and there are no error messages to judge (see H9). |
| 40 | Encoding specificity | Recall is easier in the same context it was learned in | ✅ | Practice opens from the same results page and topic it came from. |
| 41 | Discrimination principle | Use cues users remember, not IDs | ✅ | Quizzes named by topic and date ("Water Cycle · 23 Oct"), not by ID. |
| 42 | Uncertainty principle / Hick's law | Fewer, simpler choices mean faster decisions | ⚠️ | Most screens have 1–2 main actions. The teacher dashboard and Class Analytics show many choices at once. Consider progressive disclosure. |
| 43 | Conceptual model (instructing, conversing, manipulating, exploring) | A clear model of how the system works | ✅ | Instructing (buttons), manipulating (drag-and-drop upload, reorder pages), conversing (voice / Teach It Back). |
| 44 | Use good metaphors | Familiar real-world objects | ✅ | Microphone, bell, upload arrow, red flag, waveform. |

## Tutorial 8: Motor processor

| # | Heuristic / rule | What it says | Status | Evidence / what to add |
|---|---|---|---|---|
| 45 | Fitts' law: large, close targets | Bigger and closer targets are faster to hit | ⚠️ | Big primary buttons and a large record button. Small targets: "Send reminder" and "Open" are text-only, Q1–Q5 chips and "Change file" are small, and the base font is 13 px for Grade 4 children. Make targets bigger. |
| 46 | Labels make targets bigger (toolbar labels) | Icon plus label beats icon alone | ✅ | All sidebar and record icons have text labels. |
| 47 | Steering law: avoid long, narrow cascading menus | Tunnels are slow | ✅ | Flat sidebar with no nested menus. |
| 48 | Kinesthetic store / power law of practice | Let repeated actions become fast (shortcuts, gestures) | ❌ | No keyboard shortcuts for the teacher's repeated grading (for example ←/→ for questions, Enter to keep the mark). |
| 49 | Muscle principles (fatigue, working against gravity) | Small muscles for fine work; avoid long gestures | ➖ | Desktop mouse/keyboard only; no gestures. |

Not design rules, so not audited: Tutorial 3 interaction styles (CLI, gesture, VR/AR/MR, chat), Tutorial 5 brain and EEG, Tutorial 9 experiment design (used for the SUS experiment itself).

## Summary: what Design B should fix

Missing ❌: 1 paired actions, 4 generalize/batch, 15 flexibility and efficiency, 17 error recovery, 48 shortcuts.
Partly ⚠️: 5, 9, 10, 11, 12, 16, 18, 19, 24, 25, 37, 39, 42, 45.
