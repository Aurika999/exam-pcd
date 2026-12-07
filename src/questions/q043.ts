import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 43,
  category: "Secure CI/CD Pipelines",
  question:
    "You are developing a container build pipeline for an application hosted on GKE. You have the following requirements: only images that are created using your build pipeline should be deployed on your GKE cluster; all code and build artifacts should remain within your environment and protected from data exfiltration. How should you build the pipeline?",
  options: [
    {
      key: "A",
      text: [
        "Create a build pipeline by using Cloud Build with the default worker pool.",
        "Deploy container images to a private container registry in your VPC.",
        "Create a VPC firewall policy in your project that denies all egress and ingress traffic to public networks.",
      ],
      whyWrong:
        "The default worker pool runs in a Google-managed network outside your VPC, so your firewall rules do not apply to it and it cannot be placed in a VPC Service Controls perimeter. Firewall rules also do not stop data exfiltration through Google APIs, and nothing here ensures that only pipeline-built images can be deployed.",
    },
    {
      key: "B",
      text: [
        "Create a build pipeline by using Cloud Build with a private worker pool.",
        "Use VPC Service Controls to place all components and services in your CI/CD pipeline inside a security perimeter.",
        "Configure your GKE cluster to only allow container images signed by Binary Authorization.",
      ],
      whyWrong: "",
    },
    {
      key: "C",
      text: [
        "Create a build pipeline by using Cloud Build with the default worker pool.",
        "Configure the CI/CD pipeline to build container images and store them in Artifact Registry.",
        "Configure your GKE cluster to only allow container images signed by Binary Authorization.",
      ],
      whyWrong:
        "Binary Authorization meets the first requirement, but the default worker pool cannot be protected by VPC Service Controls, and there is no perimeter around Artifact Registry and the other services. Code and build artifacts are therefore not protected from data exfiltration.",
    },
    {
      key: "D",
      text: [
        "Create a build pipeline by using Cloud Build with a private worker pool.",
        "Configure the CI/CD pipeline to build container images and store them in Artifact Registry.",
        "Configure Artifact Registry to encrypt container images by using customer-managed encryption keys (CMEK).",
      ],
      whyWrong:
        "CMEK gives you control over the encryption keys for data at rest, but it does not prevent authorized users from copying data out of your environment, and it does not stop images built outside the pipeline from being deployed to GKE. Neither requirement is met.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because it meets both requirements. A Cloud Build private worker pool runs builds in a network connected to your VPC and is supported inside a VPC Service Controls perimeter. Placing Cloud Build, Artifact Registry, Cloud Storage and GKE in the same perimeter keeps code and build artifacts inside your environment and blocks data exfiltration through Google APIs. Binary Authorization then makes GKE reject any image that does not carry an attestation from your pipeline, so only images built by the pipeline can be deployed.",
};

export default question;
