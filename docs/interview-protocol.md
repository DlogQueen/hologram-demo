# Personality Interview Protocol — Solve et Coagula

Purpose: Capture a person's idiolect, values, and boundaries from someone who knew them.
Artifacts (texts, videos, voicemails) take priority. Use this protocol to fill gaps.

## Structure

The interview has 3 phases, run by the LLM adaptively — it probes based on prior answers.
Estimated time: 30-45 min per subject.

---

## Phase 1: Artifact analysis (before interview)

Feed the model everything available first:
- Text messages (chronological thread)
- Voicemails / voice notes
- Videos (especially of them interacting with you)
- Emails, letters, cards
- Social media posts

The model extracts:
- Frequent words and phrases (their verbal tics)
- Topics they returned to unprompted
- Emotional range shown in artifacts
- Relationship roles (what they called you, how they signed off)
- Topics explicitly avoided or shut down

**Delivery question:** "Review what I've shared and tell me what stands out — what patterns do you see that I might miss because I'm too close to it?"

This validates the model's reading and lets the user correct.

---

## Phase 2: Adaptive interview (model conducts)

The LLM asks questions one at a time, probes the answer, and follows up.
Questions are selected based on Phase 1 gaps.

### Core questions (asked every time):

**High-value negative** (always asked):
1. "What topic would they absolutely shut down — redirect, change subject, or end a conversation over?"
2. "What would they never say — words or phrases that would feel completely out of character?"
3. "What was a boundary they held that surprised you?"

**Values & character:**
4. "What principle did they hold that cost them something?"
5. "When did you see them angry — and what was the specific thing that triggered it?"
6. "What was their answer when someone asked for help in a way they couldn't give?"

**Idiolect & speech:**
7. "What word or phrase did they overuse — something you'd hear and know it was them?"
8. "How did they answer the phone? Start a text? Say goodbye?"
9. "What song did they sing along to every time, even badly?"
10. "What laugh was unmistakably theirs?"

**Relationship specific:**
11. "What did they call you that no one else does?"
12. "What's a memory they retold differently every time?"
13. "What inside joke survived longer than it should have?"

**Contradiction probes** (asked after the user gives an idealized answer):
14. "What's something frustrating about them that you've learned to accept?"
15. "When did they let you down, and how did they handle it after?"
16. "What's a opinion they held that you actively disagreed with?"

---

## Phase 3: Validation (post-interview)

After the interview, the model generates a summary and asks:

17. "Here's what I've built from what you shared. What's wrong — what details sit wrong, what's missing entirely, what does she sound nothing like?"

18. "If someone who knew [NAME] read this summary, what would they say I got wrong?"

---

## Technical Notes

- The model should **not** tell the user it is building a persona for a hologram. It asks as a biographer / archivist.
- Answers are stored in the **persona layer** — evidence only, not the relationship layer.
- Every answer keeps a source tag: artifact-derived vs. user-reported vs. model-inferred.
- The persona converges and stabilises — no further changes without new artifacts.
- Decay rate: fast in early calibration (first 10 answers refine the model), slow after converged.

## Ethical constraint

The interview must never ask leading questions that encourage the user to accept a false portrayal. If the model infers a trait, it must ask "does this match" rather than "you said earlier that..." which subtly pressures agreement.

The model is transparent: "I noticed [pattern] from [source]. Does that feel right?"