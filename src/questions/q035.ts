import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 35,
  category: "API Management with Apigee",
  question:
    "You are developing an external-facing application on GKE that provides a streaming API to users. You want to offer two subscription tiers, \"basic\" and \"premium\", to users based on the number of API requests that each client application is allowed to make each day. You want to design the application architecture to provide subscription tiers to users while following Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Configure the service on GKE as a backend to two new projects, each with a separate Application Load Balancer.",
        "Configure the quota \"Queries per second (QPS) per region per network\" for each project individually.",
        "Provide users with API endpoints based on the subscription tier.",
      ],
      whyWrong:
        "Project-level quotas limit total traffic for the whole project, not the requests of each individual client application, and they are measured per second rather than per day. Duplicating projects and load balancers per tier is also complex and does not identify who is calling the API.",
    },
    {
      key: "B",
      text: [
        "Deploy the application to two GKE clusters, one for each subscription tier. Configure each cluster to have a separate Ingress.",
        "Configure each cluster as a backend to an Apigee proxy.",
        "Provide API keys to users to identify client applications.",
        "Configure separate rate limits for client applications based on the subscription tier.",
      ],
      whyWrong:
        "Apigee and API keys are the right tools, but running a separate GKE cluster for each tier doubles infrastructure and maintenance without any benefit. Tiers are a policy decision that Apigee can enforce in front of a single backend.",
    },
    {
      key: "C",
      text: [
        "Configure the service on GKE as a backend to an Apigee proxy.",
        "Provide API keys to users to identify client applications.",
        "Configure a Quota policy in Apigee for API keys based on the subscription tier.",
      ],
      whyWrong: "",
    },
    {
      key: "D",
      text: [
        "Configure the service on GKE as a backend to an Apigee proxy.",
        "Provide API keys to users to identify client applications.",
        "Configure a SpikeArrest policy in Apigee for API keys based on the subscription tier.",
      ],
      whyWrong:
        "SpikeArrest protects the backend from sudden traffic bursts by smoothing requests over short intervals (per second or per minute). It does not count requests over a day per client, so it cannot enforce a daily request allowance for each subscription tier.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because Apigee is Google's API management platform and is designed for this use case. The GKE service stays a single backend behind an Apigee proxy, and API keys identify each client application. Apigee API products can represent the \"basic\" and \"premium\" tiers, and the Quota policy counts each application's requests over a time interval, such as one day, and rejects requests once the tier's limit is reached. This gives you per-client, per-tier daily limits without changing the application.",
};

export default question;
