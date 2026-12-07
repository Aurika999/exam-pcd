import type { QuizQuestion } from "./types";

// NOTE: the end of option D was hidden in the source screenshot and was completed where the meaning was clear.
const question: QuizQuestion = {
  id: 15,
  category: "GKE & Artifact Registry",
  question:
    "You configured a Cloud Build trigger in a dedicated tooling project to build a container image and push it to an Artifact Registry repository within the same project. The pipeline then successfully executes `kubectl apply -f deployment.yaml` to deploy the application to a Google Kubernetes Engine (GKE) cluster located in a separate production project. However, the deployment stalls, and running `kubectl describe pod` reveals a persistent `ImagePullBackOff` error indicating unauthorized access to the repository. You need to ensure the GKE cluster in the production project can securely pull the image from the Artifact Registry in the tooling project using Google-recommended best practices. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Navigate to the tooling project's IAM settings and grant the `roles/artifactregistry.reader` role to the default Cloud Build Service Account.",
        "Ensure the CI/CD pipeline has the necessary scopes to transfer the image into the production cluster.",
      ],
      whyWrong:
        "Cloud Build already pushed the image successfully, so its permissions are not the problem. The image is not transferred by the pipeline: the GKE nodes in the production project pull it from Artifact Registry themselves. Giving more access to the Cloud Build service account does not change the identity that is being denied.",
    },
    {
      key: "B",
      text: [
        "Export a JSON key for a Service Account in the tooling project that has Artifact Registry read permissions.",
        "Create a Kubernetes `docker-registry` secret in the production cluster and reference it under the `imagePullSecrets` block in your deployment manifest.",
      ],
      whyWrong:
        "This can work, but it relies on a long-lived service account key, which Google recommends avoiding: keys can leak, must be rotated manually, and are stored in Kubernetes secrets that are only base64-encoded. Granting IAM access to the identity that already pulls images is simpler and more secure.",
    },
    {
      key: "C",
      text: [
        "Enable Workload Identity Federation on the production GKE cluster.",
        "Map the deployment's Kubernetes Service Account (KSA) to a Google Service Account (GSA) in the tooling project, and grant the `roles/artifactregistry.reader` role to the GSA.",
      ],
      whyWrong:
        "Workload Identity Federation gives credentials to the application running inside the Pod, for calls it makes to Google Cloud APIs. Container images are pulled by the kubelet on the node before the Pod starts, using the node's service account, not the Pod's identity. Mapping the KSA to a GSA therefore does not fix the `ImagePullBackOff` error.",
    },
    {
      key: "D",
      text: [
        "Identify the IAM Service Account attached to the GKE worker nodes (the node service account) in the production project.",
        "Grant that Service Account the `roles/artifactregistry.reader` role on the Artifact Registry repository in the tooling project.",
      ],
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because GKE pulls container images using the service account attached to the cluster's nodes. When the repository is in another project, that node service account has no access to it by default, which causes the unauthorized `ImagePullBackOff` error. Granting the node service account `roles/artifactregistry.reader` on the specific repository in the tooling project lets the cluster pull the image with short-lived credentials and no keys. Granting the role at repository level, rather than on the whole tooling project, also follows the principle of least privilege.",
};

export default question;
