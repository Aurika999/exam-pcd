import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 9,
  category: "gRPC & Messaging",
  question:
    "You are developing a new API that creates requests on an asynchronous message service. Requests will be consumed by different services. You need to expose the API by using a gRPC interface while minimizing infrastructure management overhead. How should you deploy the API?",
  options: [
    {
      key: "A",
      text: [
        "Deploy your API to a GKE cluster.",
        "Create a Kafka cluster, and configure your API to write messages to the cluster.",
      ],
      whyWrong:
        "GKE can serve gRPC, but you still have to manage the cluster, node pools, upgrades and scaling. Running your own Kafka cluster adds even more work: brokers, storage, partitions, replication and monitoring. This is the opposite of minimizing infrastructure management overhead when fully managed alternatives exist.",
    },
    {
      key: "B",
      text: [
        "Deploy your API on a Compute Engine instance.",
        "Create a Kafka cluster, and configure your API to write messages to the cluster.",
      ],
      whyWrong:
        "A Compute Engine VM means you manage the operating system, patching, scaling and availability yourself, and a self-managed Kafka cluster adds a second system to operate. This option has the highest management overhead of all the choices.",
    },
    {
      key: "C",
      text: [
        "Deploy your API as a Cloud Run job.",
        "Create a Pub/Sub topic, and configure your API to push messages to the topic.",
      ],
      whyWrong:
        "Pub/Sub is the right messaging choice, but a Cloud Run job is meant for tasks that run to completion (such as batch processing or scripts) and then stop. A job does not listen on a port or receive requests, so it cannot expose a gRPC API to clients.",
    },
    {
      key: "D",
      text: [
        "Deploy your API as a Cloud Run service.",
        "Create a Pub/Sub topic, and configure your API to push messages to the topic.",
      ],
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because a Cloud Run service is a fully managed, serverless platform that serves requests continuously and supports gRPC (over HTTP/2, including streaming), so it can expose the API without you managing any servers or clusters. Pub/Sub is a fully managed, asynchronous messaging service: the API publishes each request to a topic, and different services can consume it independently through their own subscriptions, which decouples producers from consumers. Both services scale automatically, so infrastructure management overhead is kept to a minimum.",
};

export default question;
