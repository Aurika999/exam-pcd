import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 10,
  category: "GKE Workload Identity",
  question:
    "You are deploying a microservices application to GKE. One microservice needs to download files from a Cloud Storage bucket. You have an IAM service account with the Storage Object Viewer role on the project with the bucket. You need to configure your application to access the Cloud Storage bucket while following Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Create a Kubernetes service account.",
        "Create a Kubernetes secret with a base64-encoded IAM service account key file.",
        "Annotate the Kubernetes secret with the Kubernetes service account.",
        "Assign the Kubernetes ServiceAccount to the Pods that need to access the bucket.",
      ],
      whyWrong:
        "This relies on a long-lived service account key, which Google recommends avoiding: keys can leak, must be rotated manually, and give access to anyone who obtains them. Kubernetes secrets are only base64-encoded, not encrypted by default. Workload Identity Federation for GKE gives Pods short-lived credentials without any key file.",
    },
    {
      key: "B",
      text: [
        "Assign the IAM service account to the cluster's node pool.",
        "Encrypt the IAM service account key file by using a symmetric block cipher, and store the encrypted file on a persistent volume.",
        "Store the encryption key in Secret Manager.",
      ],
      whyWrong:
        "This still depends on an exported service account key, only wrapped in extra layers of encryption that you have to build and maintain yourself. Assigning the service account to the node pool also gives bucket access to every Pod on those nodes. It is complex, error-prone and against Google-recommended practices.",
    },
    {
      key: "C",
      text: [
        "Assign the IAM service account to the cluster's node pool.",
        "Configure the application to authenticate to the bucket by using Application Default Credentials.",
      ],
      whyWrong:
        "This works technically, but every Pod scheduled on that node pool would inherit the node's service account and could read the bucket, not just the one microservice that needs it. That violates the principle of least privilege. Google recommends Workload Identity Federation for GKE so that each workload gets its own identity.",
    },
    {
      key: "D",
      text: [
        "Create a Kubernetes service account.",
        "Create a Storage Object Viewer IAM policy with the Kubernetes ServiceAccount object as the member.",
        "Assign the Kubernetes ServiceAccount to the Pods that need to access the bucket.",
      ],
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because it uses Workload Identity Federation for GKE, Google's recommended way for workloads in GKE to access Google Cloud APIs. You grant the Storage Object Viewer role directly to the Kubernetes ServiceAccount as an IAM principal, and only the Pods that run with that ServiceAccount get access to the bucket. GKE exchanges the Kubernetes identity for short-lived Google Cloud credentials automatically, so the application can use Application Default Credentials with no service account keys to create, store or rotate, and other Pods in the cluster get no access.",
};

export default question;
