import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 23,
  category: "Databases & Caching",
  question:
    "Your team developed a web-based game that has many simultaneous players. Recently, users have started to complain that the leaderboard tallies the top scores too slowly. You investigated the issue and discovered that the application stack is currently using Cloud SQL for PostgreSQL. You want to improve the leaderboard performance as much as possible to provide a better user experience. What should you do?",
  options: [
    {
      key: "A",
      text: "Migrate the database and store the data in AlloyDB.",
      whyWrong:
        "AlloyDB is faster than Cloud SQL for many PostgreSQL workloads, but it is still a disk-based relational database. Ranking scores still requires sorting queries on every read, so the improvement is limited and the migration is a big effort compared with using an in-memory data structure built for leaderboards.",
    },
    {
      key: "B",
      text: "Optimize the SQL queries to minimize slow-running queries.",
      whyWrong:
        "Query tuning and indexes can help, but with many simultaneous players continuously updating and reading rankings, a relational database still has to sort and lock rows. This gives a modest improvement, not the largest one possible.",
    },
    {
      key: "C",
      text: "Re-implement the leaderboard data to be stored in Memorystore for Redis.",
      whyWrong: "",
    },
    {
      key: "D",
      text: "Update Cloud SQL for PostgreSQL to the latest version.",
      whyWrong:
        "A newer PostgreSQL version may bring small performance gains, but it does not change how the leaderboard is computed. The underlying problem of sorting large tables on every request remains.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because Memorystore for Redis is a fully managed in-memory data store with sub-millisecond latency, and Redis sorted sets are designed for leaderboards. Each player's score is stored as a member with a score, and Redis keeps the set ordered automatically: updating a score with `ZADD` or `ZINCRBY` and reading the top players with `ZREVRANGE` are very fast, even with many simultaneous players. This gives the biggest possible performance improvement, while Cloud SQL can remain the durable system of record.",
};

export default question;
