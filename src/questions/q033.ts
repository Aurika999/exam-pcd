import type { QuizQuestion } from "./types";

// NOTE: the end of option D was cropped in the source screenshot ("every [X] minutes").
const question: QuizQuestion = {
  id: 33,
  category: "Analytics & Replication",
  question:
    "You are a developer at a company that operates an ecommerce website. The website stores the customer order data in a Cloud SQL for PostgreSQL database. Data scientists on the marketing team access this data to run their reports. Every time they run these reports, the website's performance is negatively affected. You want to provide access to up-to-date customer order datasets without affecting your website. What should you do?",
  options: [
    {
      key: "A",
      text: "Set up a Bigtable table for the data science team. Configure the application to perform dual writes to both Cloud SQL and Bigtable simultaneously.",
      whyWrong:
        "Dual writes add complexity to the application and can leave the two databases inconsistent when one write fails. Bigtable is a NoSQL database for high-throughput key lookups, not a tool for analytical SQL reports.",
    },
    {
      key: "B",
      text: "Set up a BigQuery dataset for the data science team. Configure Datastream to replicate the relevant Cloud SQL tables in BigQuery.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "Configure Cloud Scheduler to run an hourly Cloud Run function that exports the data from the Cloud SQL database into CSV format and sends the data to a Cloud Storage bucket.",
      whyWrong:
        "The data would be up to an hour old, so it is not up to date. Each export also runs queries against the production database, and CSV files in Cloud Storage are not convenient for running reports.",
    },
    {
      key: "D",
      text: "Create a clone of the PostgreSQL database instance for the data science team. Schedule a job to create a new clone every N minutes.",
      whyWrong:
        "Creating a full database clone repeatedly is slow and costly, and the data is still out of date between clones. A transactional PostgreSQL database is also not optimized for large analytical reports.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because Datastream is a serverless change data capture (CDC) service that reads changes from the Cloud SQL for PostgreSQL logs and replicates them continuously to BigQuery with low latency. Reading the database logs puts very little load on the website, so the reports no longer slow it down. The data scientists get near real-time order data in BigQuery, a data warehouse designed for analytical queries.",
};

export default question;
