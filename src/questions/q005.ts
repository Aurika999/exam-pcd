import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 5,
  category: "Security & IAM",
  question:
    "You are deploying a new microservice to Cloud Run that must read from a specific Cloud Spanner database and publish events to a single Cloud Pub/Sub topic. During a security review, the auditor flags that the service is currently running with the Compute Engine default service account, granting it overly broad Editor permissions across the entire project. You need to configure the service to consume the Spanner and Pub/Sub APIs by enforcing the principle of least privilege. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Modify the IAM bindings for the Compute Engine default service account to remove the Project Editor role.",
        "Explicitly add the `roles/spanner.databaseReader` and `roles/pubsub.publisher` roles.",
      ],
      whyWrong:
        "The Compute Engine default service account is shared by every VM, GKE node and Cloud Run service in the project that does not specify its own identity. Changing its roles can break other workloads that rely on it, and every one of them would also inherit Spanner read and Pub/Sub publish access. Least privilege means giving this service its own identity, not modifying a shared one.",
    },
    {
      key: "B",
      text: [
        "Configure VPC Service Controls to create a perimeter around the Cloud Run service.",
        "Use an ingress rule to explicitly allow access to the `spanner.googleapis.com` and `pubsub.googleapis.com` API endpoints.",
      ],
      whyWrong:
        "VPC Service Controls protect against data exfiltration by restricting which networks and projects can reach Google APIs; they do not change what an identity is allowed to do. The service would still run as the default service account with the Editor role, so the overly broad IAM permissions flagged by the auditor would remain.",
    },
    {
      key: "C",
      text: [
        "Generate a service account key for a custom service account with the required roles.",
        "Store the key in Secret Manager.",
        "Configure the Cloud Run service to mount the secret as an environment variable at runtime.",
      ],
      whyWrong:
        "Using a custom service account with the right roles is good, but creating a long-lived JSON key is an unnecessary security risk: keys can leak, must be rotated, and are discouraged by Google's best practices. Cloud Run can run directly as a service account and obtain short-lived credentials automatically, so no key file is needed.",
    },
    {
      key: "D",
      text: [
        "Create a dedicated, custom IAM service account.",
        "Grant it only the `roles/spanner.databaseReader` and `roles/pubsub.publisher` roles.",
        "Deploy the Cloud Run service using the `--service-account` flag.",
      ],
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because it gives the microservice its own identity with only the permissions it needs. A dedicated service account isolates this service from other workloads, `roles/spanner.databaseReader` allows it only to read the database, and `roles/pubsub.publisher` allows it only to publish messages (ideally granted on the specific database and topic rather than the whole project). Deploying with `--service-account` makes Cloud Run run as that identity and obtain short-lived credentials automatically from the metadata server, so there are no keys to manage and the broad Editor role is no longer used.",
};

export default question;
