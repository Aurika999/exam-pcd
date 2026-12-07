import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 19,
  category: "Structured Logging",
  question:
    "You are developing a data processing pipeline deployed to Cloud Run that processes large batches of financial records. Currently, the application writes standard printf statements to standard output, which appear as unstructured text blocks in Cloud Logging. During complex data anomalies, operators are unable to efficiently query logs for specific customer IDs or transaction amounts, severely impacting incident response times. You need to implement an instrumentation strategy that enables high-performance, structured log querying in Cloud Logging while maintaining the native stdout logging mechanism of the containerized application. What should you do?",
  options: [
    {
      key: "A",
      text: "Update the application logging library to serialize all log entries as structured JSON payloads, ensuring that the customer IDs and transaction amounts are emitted as distinct top-level keys in the JSON object written to standard output.",
      whyWrong: "",
    },
    {
      key: "B",
      text: "Enable the Error Reporting integration for the Cloud Run service, and configure the application to throw a custom exception containing the transaction details whenever a processing anomaly occurs.",
      whyWrong:
        "Error Reporting groups and counts application errors and stack traces; it is not a tool for querying log data by fields. Throwing exceptions just to record transaction details misuses exceptions, only covers failures rather than all records, and still does not give you searchable customer ID or amount fields in Cloud Logging.",
    },
    {
      key: "C",
      text: "Implement the Cloud Logging client library in the application code, and utilize the API to synchronously send custom LogEntry objects containing the specific transaction details directly to the Cloud Logging endpoint.",
      whyWrong:
        "This produces structured logs, but it replaces the native stdout mechanism the question requires you to keep. Sending each entry synchronously to the API adds a network call per log line, which slows down a pipeline processing large batches and can hit API quotas. Writing JSON to stdout gives the same structured result with no extra latency.",
    },
    {
      key: "D",
      text: "Configure a log sink in Cloud Logging to export all standard output logs to a BigQuery dataset, and write scheduled SQL queries to parse the text blocks and extract the required customer data.",
      whyWrong:
        "This does not fix the root cause: the logs are still unstructured text. Parsing text with scheduled SQL queries is fragile, delayed and costly, so operators would not get fast, reliable queries during an incident. Structuring the logs at the source is simpler and more effective.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because Cloud Run automatically sends everything the container writes to stdout and stderr to Cloud Logging, and when a line is a valid JSON object, Cloud Logging parses it as structured data and stores it in the log entry's `jsonPayload`. Customer IDs and transaction amounts then become separate fields that operators can filter on directly, for example `jsonPayload.customer_id=\"12345\"` or `jsonPayload.amount>10000`. Special keys such as `severity` and `message` are also recognized. This keeps the native stdout logging mechanism, needs no extra API calls, and makes log queries fast and precise.",
};

export default question;
