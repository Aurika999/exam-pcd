import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 16,
  category: "Observability & Tracing",
  question:
    "You have a Python web application composed of multiple services that is running on GKE. The application handles incoming requests from users and completes operations, such as RPC calls, when handling the requests. You need to determine the amount of time required for the application to complete the tasks while following Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Analyze the application logs in Log Analytics, and run queries to review application performance.",
      whyWrong:
        "Logs only contain timing information if the application writes it, and they do not link the steps of one request across several services. Log Analytics is useful for querying logs, but it cannot show how long each operation and RPC call takes within a single request the way distributed tracing does.",
    },
    {
      key: "B",
      text: "Configure an OpenTelemetry collector. Instrument your code and send trace data to the collector.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "Insert log statements in the application code, and query the logs in Cloud Logging.",
      whyWrong:
        "Adding timing log statements by hand is manual and error-prone, and it still does not connect the operations of one request across multiple services. Distributed tracing with OpenTelemetry records this automatically, with the duration of every step, and is what Google recommends.",
    },
    {
      key: "D",
      text: "Use Google Cloud Managed Service for Prometheus to collect the application's resource usage metrics.",
      whyWrong:
        "Prometheus metrics show aggregated resource usage such as CPU and memory, or overall counters. They do not show how long a specific request or RPC call took or where that time was spent across services.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because distributed tracing is the recommended way to measure how long requests and their individual operations take. OpenTelemetry is the open standard Google recommends for instrumenting applications: you instrument the Python code (many libraries, such as web frameworks and gRPC clients, can be instrumented automatically), and each request produces a trace made of spans, one for every operation and RPC call, with its duration. The OpenTelemetry collector receives that trace data and exports it to Cloud Trace, where you can see the latency of each step across all the services.",
};

export default question;
