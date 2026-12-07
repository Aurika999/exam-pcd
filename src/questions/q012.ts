import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 12,
  category: "Cloud Spanner Consistency",
  question:
    "You are building the customer details screen in your company's support software, backed by a multi-region Spanner database. When a customer representative needs to fix a customer's information, they open the customer's record, make the correction, and save it. The screen then reloads the record, and the representative sees the change they just saved. To reduce latency, the screen currently loads the record using a bounded staleness read. You need the reloaded screen to show the representative's saved change. What should you do?",
  options: [
    {
      key: "A",
      text: "Set a smaller staleness bound on the existing read.",
      whyWrong:
        "A smaller bound only shrinks the window of possibly stale data; it does not remove it. Any bounded staleness read can still return a version older than the write that was just committed, especially when the screen reloads immediately after saving. Only a strong read guarantees that the latest committed change is visible.",
    },
    {
      key: "B",
      text: "Put a cache in front of Spanner and refresh it after each save.",
      whyWrong:
        "A cache adds a new component to build, run and keep consistent, and it introduces its own risks of stale or out-of-order data (for example, when several representatives edit the same record or when the cache refresh fails). Spanner already offers strong reads that solve the problem directly, so a cache adds complexity without being the right fix.",
    },
    {
      key: "C",
      text: "Direct the read to the region that holds the Spanner leader replica.",
      whyWrong:
        "The type of read decides consistency, not where it is sent. A bounded staleness read is allowed to return data up to the staleness bound even when it is served in the leader region, so the saved change may still be missing. Routing every read to the leader region would also increase latency for representatives in other regions.",
    },
    {
      key: "D",
      text: "Switch the record read to a strong read.",
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because a strong read in Spanner is guaranteed to see all transactions committed before the read started, so the reloaded screen always shows the change the representative has just saved (read-your-writes). Bounded staleness reads trade freshness for lower latency and may return data that is slightly out of date, which is exactly the problem here. Spanner's external consistency makes strong reads correct from any replica: a nearby read-write or read-only replica can serve the read once it has confirmed with the leader that it is up to date, so the extra latency is usually small. You can keep stale reads for screens where slightly older data is acceptable.",
};

export default question;
