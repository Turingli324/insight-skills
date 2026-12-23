# Tiered Context & History Contract

`zpd-scout` never depends on a specific database or proprietary memory server. Instead, it resolves user context and deduplication history through three graceful tiers.

## Resolution Priority

1. **Tier 1 — Explicit Caller Inputs** (Highest priority, ideal for scheduled automations and adapters):
   The prompt or wrapper supplies any subset of:
   - `profile`: A short summary of the user's background, current skills, projects, and active questions.
   - `focus`: Optional explicit domains/topics for the `focus` track.
   - `history`: List of previously covered topics/slugs/keywords to avoid repeating.
   - `track`: `"dual"` (default), `"blindspot"`, or `"focus"`.
   - `language`: Target output language (defaults to prompt/profile language).
   - `history_file`: Optional writable path to append `dedupRecord` when `status === "ready"`.

2. **Tier 2 — Conventional Local Files** (Checked when Tier 1 is omitted):
   Look in the current working directory (or a directory named by the user):
   - Context file: `profile.md` or `context.md`
   - History file: `history.jsonl` (preferred) or `history.md`

3. **Tier 3 — Session & Memory Inference** (Fallback):
   If neither Tier 1 nor Tier 2 exists:
   - Inspect available conversation history or agent memory notes for active projects, tools, and recurring interests.
   - If the conversation has almost no personal context (e.g., a cold start with "teach me something surprising"), state `"cold-start-general"` in `contextBasis.tier`, pick a broadly high-leverage cross-disciplinary mental model, and invite the user to share 2–3 current interests for tighter ZPD calibration next time.

## Recommended Local File Formats

### `profile.md` (Example)

```markdown
# Reader Profile

- **Role & Craft**: Full-stack engineer building local-first developer tools and design systems.
- **Strong Areas (Avoid Basics)**: TypeScript, React, SQLite, Docker, prompt engineering basics.
- **Current Focus (Next 30 Days)**: Visual polish, static-site typography, personal knowledge pipelines.
- **Curiosity Edges**: Cognitive science, visual communication, music theory, distributed systems history.
- **Preferred Language**: zh-CN
```

### `history.jsonl` (One JSON object per line)

```jsonl
{"date":"2026-12-20","slug":"equal-temperament-math","topic":"十二平均律与调律数学","track":"blindspot","keywords":["music-theory","logarithms","tuning","zhu-zaiyu"]}
{"date":"2026-12-22","slug":"sqlite-wal-checkpoint-starvation","topic":"SQLite WAL 检查点饥饿与只读连接边界","track":"focus","keywords":["sqlite","wal","concurrency","checkpoint"]}
```

## Deduplication Rules

- Reject any candidate whose `slug` matches an existing entry, OR whose core mechanism overlaps strongly with any entry from the last **30 dispatches** (even if phrased with different keywords).
- Follow-up depth is allowed **only** when explicitly requested or when a genuinely distinct, deeper sub-mechanism builds on a topic covered more than 14 days ago—and must explicitly cite the earlier topic as `knownAnchor`.
- In `dual` mode, inspect the last 5 history entries to balance tracks: avoid running more than 3 `blindspot` or 2 `focus` runs consecutively unless the user explicitly locks a single track.
