import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 31,
  category: "Release Strategies",
  question:
    "You are the lead developer for a company that provides a financial risk calculation API. The API is built on Cloud Run and has a gRPC interface. You frequently develop optimizations to the risk calculators. You want to enable these optimizations for select customers who registered to try out the optimizations prior to rolling out the optimization to all customers. Your CI/CD pipeline has built a new image and stored it in Artifact Registry. Which rollout strategy should you use?",
  options: [
    {
      key: "A",
      text: "Migrate the traffic to the new service by using a feature flag for registered customers.",
      whyWrong: "",
    },
    {
      key: "B",
      text: "Migrate the traffic to the new service by setting Cloud Run's traffic split based on the percentage of registered customers.",
      whyWrong:
        "Cloud Run's traffic split sends a random percentage of requests to each revision. It cannot choose which customers get the new version, so non-registered customers would receive the optimizations while some registered customers would not.",
    },
    {
      key: "C",
      text: "Migrate the traffic to the new service by using a blue/green deployment approach.",
      whyWrong:
        "Blue/green deployment switches all traffic from the old version to the new one at once, with the option to switch back. It does not let you expose the new version only to a selected group of customers first.",
    },
    {
      key: "D",
      text: "Migrate the traffic to the new service and enable session affinity for Cloud Run.",
      whyWrong:
        "Session affinity tries to send requests from the same client to the same container instance. It is a performance setting, not a way to decide which customers receive which version of the code.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because a feature flag lets the application decide, for each request, whether to use the optimized calculation based on who the customer is. You deploy the new image with the optimization behind a flag that is enabled only for the customers who registered for the trial, while everyone else keeps the current behavior. When you are confident in the results, you turn the flag on for all customers, without another deployment, and you can turn it off immediately if there is a problem.",
};

export default question;
