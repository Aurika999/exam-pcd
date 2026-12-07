import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 34,
  category: "Cloud Run Networking",
  question:
    "Your organization has applications running both on Google Cloud and on-premises. Your organization's on-premises environment is connected to Google Cloud through Cloud Interconnect. You are developing an internal API that uses Cloud Run that will be consumed by all of the cloud and on-premises applications. You need to secure access to this API while following Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Configure a global HTTPS load balancer for the API, and set network ingress to Internal and Cloud Load Balancing.",
      whyWrong:
        "\"Internal and Cloud Load Balancing\" ingress with a global external HTTPS load balancer exposes the API to the internet through the load balancer. This is unnecessary for an internal API, and without IAM authentication anyone who can reach the load balancer could call it.",
    },
    {
      key: "B",
      text: "Configure an API key for the API, and use Cloud CDN to protect the API.",
      whyWrong:
        "API keys identify a calling project but do not securely authenticate users or services, and they are easy to leak. Cloud CDN caches content to improve performance; it is not an access control mechanism, and an internal API does not need it.",
    },
    {
      key: "C",
      text: "Configure IAM authentication for the API, and set the network ingress to All.",
      whyWrong:
        "IAM authentication is right, but \"All\" ingress makes the API reachable from the internet. For an internal API used only by cloud and on-premises applications, Google recommends also restricting network access so that only internal traffic can reach it.",
    },
    {
      key: "D",
      text: "Configure IAM authentication for the API, and set the network ingress to Internal.",
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because it applies two layers of security. Internal ingress only accepts requests coming from your VPC networks (including Shared VPC and Private Service Connect), which also covers on-premises applications that reach Google Cloud through Cloud Interconnect, so the API is not reachable from the internet. IAM authentication then requires every caller to present a valid identity token and to have the Cloud Run Invoker role, so only authorized applications can use the API.",
};

export default question;
