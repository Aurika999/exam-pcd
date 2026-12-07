import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 25,
  category: "Software Supply Chain Security",
  question:
    "You are migrating a containerized application to Cloud Run. You plan to use Cloud Build to build your container image and push it to Artifact Registry, and you plan to use Cloud Deploy to deploy the image to production. You need to ensure that only secure images are deployed to production. What should you do?",
  options: [
    {
      key: "A",
      text: "Use Binary Authorization to enforce a policy that only allows images that have been signed with a trusted key to be deployed to production.",
      whyWrong: "",
    },
    {
      key: "B",
      text: "Use Cloud Armor in front of Cloud Run to protect the container image from threats.",
      whyWrong:
        "Cloud Armor is a web application firewall and DDoS protection service for incoming HTTP traffic behind a load balancer. It does not inspect container images or control which images can be deployed, so an insecure image could still reach production.",
    },
    {
      key: "C",
      text: "Use Secret Manager to store the encrypted image. Deploy this image to production.",
      whyWrong:
        "Secret Manager stores small secrets such as passwords, API keys and certificates (up to 64 KiB), not container images. Encrypting an image also says nothing about whether it is secure; Cloud Run deploys images from Artifact Registry.",
    },
    {
      key: "D",
      text: "Use Artifact Analysis to scan the image for vulnerabilities. Use Cloud Key Management Service to encrypt the image to be deployed to production.",
      whyWrong:
        "Vulnerability scanning is useful, but on its own it only reports findings; nothing here prevents a vulnerable image from being deployed. Encrypting the image with Cloud KMS protects it at rest but does not verify that it is secure or block deployment.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because Binary Authorization is a deploy-time security control for Cloud Run and GKE. You define a policy that requires attestations, signatures created with a trusted key (often stored in Cloud KMS), for example after Cloud Build has built the image and vulnerability scanning has passed. When Cloud Deploy releases to production, Cloud Run checks the policy and blocks any image that does not have the required attestations, so only verified, trusted images can run in production.",
};

export default question;
