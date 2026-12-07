import type { QuizQuestion } from "./types";

// NOTE: the source screenshot cut off the end of option C and the whole of option D.
// Option C was completed where the meaning was clear; option D is still missing.
const question: QuizQuestion = {
  id: 13,
  category: "Cloud Workstations & Gemini",
  question:
    "You are architecting a secure development environment on Cloud Workstations for a globally distributed team building an event-driven application using Cloud Run and Eventarc. The team needs to resolve delivery bottlenecks using AI-powered development tools for context engineering and automated debugging. You must efficiently provision a standardized workspace that securely integrates an AI coding assistant to help troubleshoot complex trace IDs across microservices without violating data exfiltration policies. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Provision custom Compute Engine VMs to serve as the standardized workspaces, and allow developers to install their preferred local IDEs.",
        "Configure Gemini Cloud Assist by embedding long-lived Service Account JSON keys within the IDE configuration, and use VPC Peering to isolate the development environment from the production Eventarc and Cloud Run services.",
      ],
      whyWrong:
        "Custom VMs with whatever IDE each developer prefers are not a standardized workspace, and you have to build and maintain them yourself instead of using Cloud Workstations. Embedding long-lived service account JSON keys in IDE configurations is a serious security risk, since keys can be copied and leaked. VPC Peering connects networks; it is not a data exfiltration control.",
    },
    {
      key: "B",
      text: [
        "Mandate the use of Cloud Shell and the built-in Cloud Shell Editor as the primary, standardized development environment for the distributed team.",
        "Instruct developers to use the Gemini chat interface exclusively within the Google Cloud console for troubleshooting trace IDs while relying on strict IAM condition attributes to prevent data exfiltration across the microservices.",
      ],
      whyWrong:
        "Cloud Shell is a temporary, per-user environment with limited resources and session time; it is not designed as a team's primary, standardized development platform, and the requirement is to use Cloud Workstations. IAM conditions control who can access which resources, but they do not stop authorized users from copying data out of the environment. That protection comes from VPC Service Controls.",
    },
    {
      key: "C",
      text: [
        "Deploy Cloud Workstations within a Shared VPC, and enforce a VPC Service Controls perimeter around the workspace environment.",
        "Use the Cloud Code extension to integrate Gemini Cloud Assist, authenticating via the workstation's attached IAM service account.",
      ],
      whyWrong: "",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because Cloud Workstations provide managed, standardized development environments defined by a shared workstation configuration, so every developer in the distributed team gets the same tools. Placing them in a Shared VPC keeps networking centrally controlled, and a VPC Service Controls perimeter prevents data from being exfiltrated from Google Cloud services to outside the perimeter. The Cloud Code extension integrates Gemini directly into the IDE to help analyze logs and trace IDs across Cloud Run and Eventarc services, and authenticating with the workstation's attached service account uses short-lived credentials instead of exported keys.",
};

export default question;
