import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 32,
  category: "Software Supply Chain Security",
  question:
    "You are developing a containerized application. You are using Cloud Build to build, test, and deploy your application. Your security team is concerned that malicious users could circumvent your build pipeline to deploy containers on the application's production GKE cluster. You need to ensure that container images are always built and tested using your Cloud Build pipeline before being pushed to production. You want to use the Google-recommended approach. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Configure Cloud Build to encrypt the container image using a symmetric Customer Managed Encryption Key (CMEK) before pushing the image to Artifact Registry.",
        "Create a separate deployment pipeline that pulls the encrypted image to decrypt and deploys the image to GKE.",
        "Restrict the deployment pipeline to a small subset of users with permissions to release new versions.",
      ],
      whyWrong:
        "Encryption protects images at rest but does not prove that an image went through the build and test pipeline. Anyone with access to the key or to the cluster could still deploy an image directly. This is a complex custom process that does not enforce anything at deploy time.",
    },
    {
      key: "B",
      text: [
        "Configure Cloud Build to push container images to a private Cloud Storage bucket.",
        "Set IAM permissions on the bucket to restrict access to only the service account of the production GKE cluster's node pool.",
      ],
      whyWrong:
        "Container images are stored in Artifact Registry, not in Cloud Storage buckets, and GKE does not pull images from a bucket. Restricting storage access also does not stop someone from deploying an image from another registry to the cluster.",
    },
    {
      key: "C",
      text: [
        "Configure Cloud Build to push container images to Artifact Registry.",
        "Implement a VPC Service Controls perimeter around Cloud Build and Artifact Registry to restrict network access to the GKE cluster.",
      ],
      whyWrong:
        "VPC Service Controls help prevent data exfiltration, but they do not verify how an image was built. A user with deployment permissions could still deploy an image that never went through the pipeline.",
    },
    {
      key: "D",
      text: [
        "Configure Cloud Build to push container images to Artifact Registry.",
        "Implement Binary Authorization policies that require attestations from Cloud Build before allowing deployments to the production environment.",
      ],
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because Binary Authorization enforces, at deploy time, that only trusted images run on the production GKE cluster. Cloud Build creates an attestation for every image it builds and tests, and the Binary Authorization policy on the cluster requires that attestation. If someone bypasses the pipeline and tries to deploy an image without it, GKE rejects the deployment. This is Google's recommended way to secure the software supply chain.",
};

export default question;
