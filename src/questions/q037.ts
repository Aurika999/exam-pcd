import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 37,
  category: "Memorystore High Availability",
  question:
    "You are developing a dashboard that aggregates temperature readings from thousands of IoT devices monitoring a city's ambient temperature. You expect a large amount of viewing traffic resulting in a large amount of data egress once the dashboard is live. The dashboard temperature display data doesn't need to be real-time and can tolerate a few seconds of lag. You decide to deploy Memorystore for Redis as the storage backend. You want to ensure that the dashboard will be highly available. How should you configure the service in Memorystore for Redis?",
  options: [
    {
      key: "A",
      text: "Configure Memorystore to use read replicas.",
      whyWrong: "",
    },
    {
      key: "B",
      text: "Update Memorystore for Redis to the latest version.",
      whyWrong:
        "A newer Redis version may bring improvements, but it does not add redundancy or extra read capacity. A single instance would still be a single point of failure and a bottleneck for heavy read traffic.",
    },
    {
      key: "C",
      text: "Use Private Service Access to enable low-latency network throughput.",
      whyWrong:
        "Private Service Access is how your VPC connects privately to Memorystore; it is a networking option, not a high-availability feature. It does not add replicas, failover or read capacity.",
    },
    {
      key: "D",
      text: "Set up Serverless VPC Access to avoid receiving traffic over the internet.",
      whyWrong:
        "Serverless VPC Access lets serverless services such as Cloud Run reach resources in a VPC. Memorystore is already only reachable inside the VPC, and this setting does nothing for the availability or read scalability of the Redis instance.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because read replicas (available on the Standard tier) add copies of the data in other zones. If the primary fails, a replica is automatically promoted, which keeps the dashboard highly available. Read replicas also share the large volume of read traffic through the read endpoint, which scales the dashboard for many viewers. Replication is asynchronous, so replicas can be a few seconds behind the primary, which is acceptable because the dashboard does not need real-time data.",
};

export default question;
