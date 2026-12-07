import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 40,
  category: "Load Testing & Tracing",
  question:
    "You are developing a discussion portal that is built on Cloud Run. Incoming external requests are routed through a set of microservices before a response is sent. Some of these microservices connect to databases. You need to run a load test to identify any bottlenecks in the application when it is under load. You want to follow Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Add log statements that capture elapsed time. Analyze the logs and metrics by using BigQuery.",
      whyWrong:
        "Timing with log statements is manual and error-prone, and logs from different services are not linked to the same request. Exporting them to BigQuery and writing your own analysis is a lot of work compared with distributed tracing, which records this automatically.",
    },
    {
      key: "B",
      text: "Expose the latency metrics per service for each request. Configure Google Cloud Managed Service for Prometheus, and use it to scrape and analyze the metrics.",
      whyWrong:
        "Prometheus metrics are aggregates, such as average latency per service. They do not show the path of an individual request across the microservices and databases, so it is hard to see exactly which call causes the delay.",
    },
    {
      key: "C",
      text: "Modify the response to include a time series that shows elapsed time per service. Use Log Analytics in Cloud Logging to create a heatmap that exposes any service that could be a bottleneck.",
      whyWrong:
        "Changing API responses to carry timing data mixes diagnostics into the product's API and requires custom code in every service. It is a homemade version of tracing that is harder to maintain and less reliable.",
    },
    {
      key: "D",
      text: "Configure Cloud Trace to capture traces for the load testing requests. Review the timings in Cloud Trace.",
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because Cloud Trace is Google Cloud's distributed tracing service. Each load testing request produces a trace that follows it through every microservice and database call, with the duration of each step. Cloud Run integrates with Cloud Trace, and services can be instrumented with OpenTelemetry to add spans for database calls. In the Cloud Trace console you can compare latency across requests and immediately see which service or query is the bottleneck under load.",
};

export default question;
