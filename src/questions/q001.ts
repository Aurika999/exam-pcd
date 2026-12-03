import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 1,
  category: "Google Cloud Architecture",
  question:
    "You are modernizing an enterprise retail platform that requires strict global consistency for its inventory database and sub-millisecond latency for user session caching. Your team is using an AI coding assistant to refactor the legacy monolithic schema into a globally distributed architecture capable of handling unpredictable seasonal traffic spikes without manual sharding. You need to efficiently design the primary database schema to guarantee global ACID transactions while integrating with Eventarc to trigger asynchronous notifications to downstream services whenever inventory levels change. What should you do?",
  options: [
    {
      key: "A",
      text: "Design a Cloud Spanner schema utilizing commit_timestamp columns to track inventory changes. Prompt an AI coding assistant to write a serverless Cloud Function that continuously polls the database for updated timestamps to forward to Eventarc.",
      whyWrong:
        "Continuously polling the database from a serverless function is inefficient: it adds latency and needlessly increases costs compared to native change streams.",
    },
    {
      key: "B",
      text: "Design a Cloud Spanner schema utilizing monotonically increasing sequential IDs for the primary inventory table's primary key to ensure chronologically ordered transactions. Configure an Eventarc trigger to consume Spanner change streams.",
      whyWrong:
        "Monotonically increasing sequential primary keys create write hotspots on a single split in Cloud Spanner, limiting scalability during traffic spikes.",
    },
    {
      key: "C",
      text: "Design a Cloud Spanner schema using interleaved tables to maintain data locality for inventory items, and configure an Eventarc trigger to consume Spanner change streams.",
      whyWrong: "",
    },
    {
      key: "D",
      text: "Design an AlloyDB for PostgreSQL schema utilizing cross-region replication for read pools. Prompt the AI coding assistant to generate a Datastream-to-Pub/Sub pipeline to capture change data events (CDC), and trigger Eventarc from the Pub/Sub topic.",
      whyWrong:
        "AlloyDB for PostgreSQL uses cross-region replication for read pools only; it does not provide Cloud Spanner's native globally distributed, strongly consistent writes without sharding or a complex architecture.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because Cloud Spanner provides strict external consistency and global ACID transactions without manual sharding. Interleaved tables physically co-locate child rows with their parent rows (for example, stock details next to the inventory item), reducing read/write I/O, and Spanner change streams can be connected directly to Eventarc for asynchronous, event-driven notifications.",
};

export default question;
