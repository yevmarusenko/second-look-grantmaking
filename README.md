# Second Look

**Yev Marusenko · Grantmaking 50x · Track B, Evaluate**

Four AI safety proposals. Two grants. Eight minutes left before review. Which single claim is worth checking?

[Open the interactive prototype](https://yevmarusenko.github.io/second-look-grantmaking/) or [watch the demo](https://yevmarusenko.github.io/second-look-grantmaking/demo.mp4) for a narrated walkthrough. The prototype works offline and has no dependencies. It uses fictional proposals, stores nothing, and sends no requests.

## Why this matters

A committee with an ordered shortlist still has to decide what to check. Verifying the strongest proposal first can waste time if the evidence would leave both awards unchanged. A proposal just below the cutoff can be a better use of the same time. Second Look makes that comparison explicit, including what the panel would do if a check failed.

## Try it

1. **Inspect the shortlist.** Assume two equal $50,000 awards and a shared objective of independent replication within a year. Cedar and Lantern lead. Papertrail ranks third, yet its eight-minute citation check offers the greatest expected gain per minute.
2. **Reveal example evidence.** Nineteen of twenty unsupported citations are flagged, clearing the threshold of eighteen. Papertrail replaces Lantern. The expected number of replications under that result rises from 1.52 to 1.68.
3. **Try the fail result.** Thirteen flags fall short. Keep the original pair. There is no benefit from switching in this branch.
4. **Reset and edit the forecasts.** Raise Papertrail’s review time to 26 minutes. Chorus now edges ahead. Change the underlying probabilities to test whether the recommendation survives disagreement.

## What the number means

Each forecast has a pass probability, two conditional replication estimates and a review time. For either result, compare the highest-scoring pair with keeping the original pair under that same evidence. Weight each difference by the chance of that result. Divide by review minutes. One point equals 0.01 expected replications.

For Papertrail, the 40% chance of passing would replace a 72% forecast with an 88% one. The other branch leaves the shortlist intact. The expected gain is 0.40 × 16 = 6.4 points. At eight minutes, that is 0.80 points per minute. At 26 minutes, it is 0.246, just below Chorus at 0.25.

The independent test enumerates all six possible pairs on 10,000 seeded portfolios. All 40,000 check values agreed within 0.00000001. To rerun with Node.js, use `node verify-grants.cjs index.html`. This tests the calculation only.

## Limits and pilot

This is a one-check planning aid. Reviewers supply the probabilities and remain responsible for the decision. The forecasts are illustrative. The model values all replications equally, assumes one check updates one proposal, and excludes dependencies between grants and multiple rounds of review. Points per minute can favor a quick check with small total value. The panel should compare absolute benefit and available time too.

For a pilot, have reviewers independently select the next check on blinded past cases before seeing the outcomes. Compare their choices with the tool under a fixed time budget. Record review minutes, changes to the shortlist and whether each change agrees with a full review. Stop if obtaining forecasts costs more time than the checks it saves, or if the ranking is too sensitive to reasonable disagreement.

## AI disclosure

OpenAI Codex agents developed the concept, wrote and tested the prototype, generated the synthetic cases and prepared this submission. The demo uses a synthesized system voice. No real applicant records or grant decisions were used.
