import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 29,
  category: "Cloud Build & Cloud SQL",
  question:
    "You are using Cloud Build for CI/CD and want to execute integration tests as part of the Cloud Build process. The integration tests require access to a Cloud SQL for MySQL database instance with a public IP address for data validation after API calls. You need to grant the integration tests the necessary IAM privileges to access the Cloud SQL for MySQL database using the Cloud SQL Auth Proxy. You want to follow Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Create a service account with the Cloud SQL Client IAM role, and store the service account's key file in Secret Manager.",
        "Grant the Secret Manager Secret Accessor IAM role to the Cloud Build service account.",
        "Configure the integration tests to use Application Default Credentials to download the key file from Secret Manager and authenticate to Cloud SQL using the key file.",
      ],
      whyWrong:
        "Storing the key in Secret Manager is better than storing it in Git, but it still relies on a long-lived service account key that can leak and must be rotated manually. Google recommends avoiding service account keys whenever a keyless option, such as impersonation, is available.",
    },
    {
      key: "B",
      text: [
        "Create a service account with the Cloud SQL Client IAM role.",
        "Download the service account's key file, and store the key file in the same Git repository as your integration tests.",
        "Configure the integration tests to authenticate to Cloud SQL using the key file.",
      ],
      whyWrong:
        "Committing a service account key to a Git repository is one of the most common causes of credential leaks: anyone with access to the repository, its history or its clones can use the key. This goes directly against Google's security recommendations.",
    },
    {
      key: "C",
      text: [
        "Create a service account with the Cloud SQL Client IAM role.",
        "Grant the Service Account Token Creator IAM role to the Cloud Build service account.",
        "Configure the integration tests to impersonate the service account that has the Cloud SQL Client IAM role to connect to the Cloud SQL for MySQL database.",
      ],
      whyWrong: "",
    },
    {
      key: "D",
      text: [
        "Grant the Cloud SQL Client IAM role to the Cloud Build service account.",
        "Configure the integration tests to use Application Default Credentials to connect to the Cloud SQL for MySQL database.",
      ],
      whyWrong:
        "This avoids keys, but it adds database access to the Cloud Build service account, which is shared by every build that uses it. Any build step, in any pipeline using that account, could then connect to the database. A dedicated service account used only by the integration tests keeps the privilege separate and follows least privilege.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because it uses service account impersonation, which is keyless and follows least privilege. A dedicated service account holds only the Cloud SQL Client role needed by the tests. The Cloud Build service account gets the Service Account Token Creator role on it, so it can request short-lived access tokens for that account only when needed, and no key file is ever created. The Cloud SQL Auth Proxy supports this directly with its `--impersonate-service-account` flag, so the tests connect to the database with temporary credentials.",
};

export default question;
