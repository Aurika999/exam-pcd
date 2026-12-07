import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 20,
  category: "Cloud Run Authentication",
  question:
    "You manage an order processing Cloud Run service that is used by all restaurants in your company's restaurant chain. Restaurants collect orders by using a Node.js application that runs on GKE which calls the Cloud Run-hosted order processing service. You need to configure the authentication between the Node.js application and the order processing service by using a service account. You have created a service account, which you plan to use in the Node.js application. How should you configure the service account?",
  options: [
    {
      key: "A",
      text: [
        "Make the service account a principal in the order processing Cloud Run service.",
        "Grant the service account the `roles/container.nodeServiceAccount` IAM role.",
      ],
      whyWrong:
        "The binding is placed on the right resource, but the role is wrong. `roles/container.nodeServiceAccount` gives the minimum permissions a GKE node needs (writing logs and metrics, pulling images); it does not include `run.routes.invoke`, so the Node.js application still could not call the Cloud Run service.",
    },
    {
      key: "B",
      text: [
        "Make the service account a principal in the Node.js application.",
        "Grant the service account the `roles/container.nodeServiceAccount` IAM role.",
      ],
      whyWrong:
        "Both parts are wrong. Access must be granted on the resource being called (the Cloud Run service), not on the caller, and `roles/container.nodeServiceAccount` is meant for GKE nodes and gives no permission to invoke Cloud Run.",
    },
    {
      key: "C",
      text: [
        "Make the service account a principal in an IAM binding of the order processing Cloud Run service.",
        "Grant the service account the `roles/run.invoker` IAM role.",
      ],
      whyWrong: "",
    },
    {
      key: "D",
      text: [
        "Make the service account a principal in an IAM binding of the Node.js application.",
        "Grant the service account the `roles/run.invoker` IAM role.",
      ],
      whyWrong:
        "The role is right, but it is granted in the wrong place. The Node.js application on GKE is the caller, not a Cloud Run service, so an IAM binding there does not control who can invoke the order processing service. The invoker permission must be granted on the Cloud Run service that receives the requests.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because Cloud Run checks permissions on the service that receives the request. Adding the service account as a principal in an IAM binding of the order processing service with `roles/run.invoker` allows exactly that identity to call exactly that service, following the principle of least privilege. The Node.js application then runs as this service account (for example through Workload Identity Federation for GKE), obtains an OIDC identity token for the Cloud Run URL, and sends it in the `Authorization: Bearer` header, which Cloud Run verifies before accepting the request.",
};

export default question;
