# Style, Anti-AI-Slop & Comprehension Check Rubric

This self-contained editorial guide powers `explorable-report` without requiring any external writing or linting skill.

## 1. Clarity Core (Distilled ASD-STE100 Principles)

Optimize for **comprehension speed per sentence**, not word count:

- **Conclusion first**: State the verdict or takeaway in the first sentence, then explain the mechanism, then give supporting evidence and edge cases.
- **One idea per sentence**: Split any sentence a careful reader would have to re-read. Target <= 25 Chinese characters or <= 20 English words for key explanatory sentences.
- **Active voice with concrete actors**: Write "The scheduler pauses checkpoints while a long read holds the snapshot", not "Checkpoints are prevented from completing due to read activity".
- **One name per concept**: Pick one term for each mechanism or entity and stick to it throughout the report—do not cycle through synonyms to sound fancy.
- **Define once on first use**: Introduce unfamiliar domain terms in one plain sentence immediately upon first mention; drop jargon whenever a plain word is just as accurate.
- **State uncertainty plainly**: If a measurement or causal link is uncertain, write "unverified" or "uncertain" directly instead of hedging with fluffy qualifiers.

## 2. Subtractive Editorial Craft (Anti-Slop Visual & Structural Discipline)

- **Match register to topic (`brief` vs `monograph`)**: Do not dress up everyday consumer, travel, lifestyle, or product comparisons with academic formula bands, mandatory scrollytelling, or comprehension quizzes. Use `brief` for decisive verdicts; reserve `monograph` for deep technical or scientific mechanisms.
- **No filler static KPI cards**: Constants, complexity notation (`O(1)`), or HTTP status codes (`429`) do not belong in KPI cards. Omit KPI strips unless 2–4 genuine quantitative headline metrics carry real insight.
- **Declarative takeaway headings, never textbook prefixes**: Never write `图 1：` / `Figure 1:` or generic labels like `Algorithm Comparison`. Title each figure with the takeaway the reader should see (e.g., *"Boundary bursts double downstream load to 20 req"*).
- **Zero redundant repetition**: Do not repeat the same intro narrative across deck, TL;DR, stage subtitle, and chart caption; each layer must add new information or a different lens.
- **Localize controls to the visual**: Never tell a reader to scroll back up to another section to adjust a parameter—mirror `data-scrub` controls right inside the active stage header.

## 3. Built-In Anti-AI-Slop Checklist (Zero External Dependency)

Run this scan over all prose before emitting output. Rewrite any violation while keeping facts untouched.

### English Patterns to Cut
- **AI buzzwords**: `delve`, `crucial`, `pivotal`, `vibrant`, `landscape`, `testament`, `underscore`, `foster`, `showcase`, `enhance`, `additionally`, `utilize`, `leverage`. Use plain verbs (`use`, `show`, `change`, `explain`, `measure`).
- **Abstract metaphor nouns**: `substrate`, `flywheel`, `north star`, `paradigm`, `scaffolding`, `wedge`, `nexus`, `ratchet`, `surface` (when used figuratively instead of literally). Name the actual mechanism.
- **Rhetorical crutches**:
  - No `"not just X, but Y"` / `"more than just X"`—state `Y` directly.
  - No trailing participial filler (`"...highlighting the importance of..."`, `"...ensuring seamless..."`).
  - No forced rule-of-three lists when two or four points are the truth.
  - No `"from X to Y"` unless X and Y sit on a real measurable scale.
  - No vague attributions (`"experts believe"`, `"industry observers note"`). Name the exact source or delete.
- **Formatting tells**:
  - Avoid em-dash chains—replace with periods or commas.
  - No bold-label tautologies (`**Performance:** Performance improved by 20%`).
  - No decorative emojis in prose or headings.
  - No chatbot openers/closers (`"Here is your report!"`, `"Hope this helps!"`, `"Let me know if you'd like..."`).

### Chinese Patterns to Cut
- **Empty transitions & openings**: `值得注意的是`, `不可否认的是`, `毫无疑问`, `换言之`, `总而言之`, `综上所述`, `归根结底`, `在这个快速变化的时代`. Start directly with the fact or claim.
- **Corporate/AI buzzwords**: `赋能`, `抓手`, `范式转移`, `全链路闭环`, `深度重构`, `破局之道`, `底层逻辑` (unless referring literally to low-level logic), `显著提升` (replace with the actual number or concrete change).
- **Balanced-fence fluff ("端水套话")**: `既要……又要……`, `是一把双刃剑`, `机遇与挑战并存`, `不仅……更……` (when used as filler rather than a true logical escalation).
- **Title bloat**: Never mash 3 unrelated news items into one headline separated by semicolons (`；`/`;`), and never prepend boilerplate like `深度研报 · 2026-12-24 · `.

### Immutable Integrity Boundary
Editing for style MUST NEVER alter:
- Any number, percentage, latency, price, date, or software version
- Any URL or source attribution
- Any code snippet, equation, command, or JSON schema key

## 4. Comprehension Check Rubric (3 Closed-Ended Questions)

When `quiz` is ON (default in `monograph` register for cognitive-expansion / ZPD learning essays; default OFF in `brief` register, decision memos, and operational digests):

Write **exactly 3** concrete, answerable, non-open-ended questions that force the reader to apply the mechanism rather than nod passively:

| Good (Include) | Bad (Reject) |
|---|---|
| **Scenario prediction**: "If you double X while keeping Y fixed, which bottleneck triggers first—A or B, and why?" | "What are your thoughts on X?" (open-ended, untestable) |
| **Failure diagnosis**: "A system shows symptom S under load; which assumption from the report was violated?" | "Have you ever encountered something similar at work?" (conversational fluff) |
| **Principle transfer / distinction**: "Between Case 1 and Case 2, which one actually exhibits mechanism M?" | "Can you summarize the main points of this article?" (rote recall, not grasp) |

Every question MUST include a crisp, verifiable 1–3 sentence answer grounded directly in the report's mechanism (collapsed in `<details>` for Markdown, placed in an inverted answer-key box in Typst PDF, rendered via `data-quiz` / `data-quiz-draw` in Explorable HTML, or stored in `checkQuestions[].answer` for JSON).
