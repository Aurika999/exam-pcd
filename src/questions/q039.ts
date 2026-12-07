import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 39,
  category: "Cloud Run Concurrency",
  question:
    "You have developed a Cloud Run application with the following characteristics: the service is configured to autoscale; startup latency is not a concern; each incoming request will require most of the CPU and memory of the Cloud Run instance. You need to ensure that the service processes every incoming request and minimizes requests that are dropped due to CPU or memory limitations. How should you configure the Cloud Run service?",
  options: [
    {
      key: "A",
      text: "Configure the service for instance-based billing with the minimum number of instances to 1.",
      whyWrong:
        "Instance-based billing keeps CPU allocated outside of requests, and a minimum instance reduces cold starts, but startup latency is not a concern here. Neither setting prevents several heavy requests from being sent to the same instance at the same time and exhausting its CPU or memory.",
    },
    {
      key: "B",
      text: "Use the default maximum concurrent requests per instance.",
      whyWrong:
        "The default concurrency is 80 requests per instance. If each request needs most of the instance's CPU and memory, several requests running at the same time on one instance would exceed its resources, causing slow responses, out-of-memory crashes and dropped requests.",
    },
    {
      key: "C",
      text: "Configure the minimum number of instances to 1 and no maximum limit.",
      whyWrong:
        "A minimum instance only keeps one instance warm, and removing the maximum lets Cloud Run add instances, but with the default concurrency each instance can still receive many heavy requests at once. The problem of requests competing for the same CPU and memory remains.",
    },
    {
      key: "D",
      text: "Configure the maximum concurrency to 1.",
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because a maximum concurrency of 1 tells Cloud Run to send only one request at a time to each instance. Every request therefore gets the full CPU and memory of its instance, and when more requests arrive, the autoscaler starts additional instances to handle them in parallel. Because startup latency is not a concern, the extra cold starts are acceptable, and requests are no longer dropped because of CPU or memory limits.",
};

export default question;
