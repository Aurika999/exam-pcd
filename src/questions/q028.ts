import type { QuizQuestion } from "./types";

// NOTE: only the first two options were visible in the source screenshot; options C and D are missing.
const question: QuizQuestion = {
  id: 28,
  category: "Choosing Data Storage",
  question:
    "You are developing a new mobile game that will be deployed on GKE and Cloud Run as a set of microservices. Currently, there are no projections for the game's user volume. You need to store the following data types: Data type 1: leaderboard data. Data type 2: player profiles, chats, and news feed. Data type 3: player clickstream data for BI. You need to identify a data storage solution that is easy to use, cost-effective, scalable, and supports offline caching on the user's device. Which data storage option should you choose for the different data types?",
  options: [
    {
      key: "A",
      text: [
        "Data type 1: Firestore",
        "Data type 2: Cloud SQL",
        "Data type 3: BigQuery",
      ],
      whyWrong:
        "Cloud SQL does not support offline caching on the user's device and has to be sized and scaled manually, which is hard when there are no projections for user volume. Player profiles, chats and news feeds are document-like data that fit Firestore much better. Firestore can store a leaderboard, but ranking many changing scores is faster and cheaper with Memorystore sorted sets.",
    },
    {
      key: "B",
      text: [
        "Data type 1: Memorystore",
        "Data type 2: Firestore",
        "Data type 3: BigQuery",
      ],
      whyWrong: "",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because each data type uses the service designed for it. Memorystore (Redis) keeps the leaderboard in memory, and its sorted sets rank scores with sub-millisecond latency. Firestore is a serverless, automatically scaling document database with mobile SDKs that support offline caching on the user's device and real-time updates, which suits player profiles, chats and news feeds. BigQuery is a serverless data warehouse that can ingest large volumes of clickstream events and run BI analytics on them. All three are managed and scale without capacity planning, which matters when user volume is unknown.",
};

export default question;
