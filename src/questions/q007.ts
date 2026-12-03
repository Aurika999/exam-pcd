import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 7,
  category: "Cloud SQL & Local Development",
  question:
    "You are using Cloud Run and Cloud SQL for PostgreSQL to develop an application. You want to test your application code locally before deploying new application versions to the development environment that is shared with other developers. You need to set up your Cloud Run local development environment to test your application while keeping all traffic to Cloud SQL instances encrypted and authenticated to Cloud IAM and PostgreSQL. What should you do before starting the local development server?",
  options: [
    {
      key: "A",
      text: [
        "Download and install the Cloud SQL Auth Proxy to your local development environment.",
        "Configure the Cloud SQL Auth Proxy to connect to the Cloud SQL instance and run the proxy.",
        "Configure the application to connect to a PostgreSQL instance on `localhost`.",
      ],
      whyWrong: "",
    },
    {
      key: "B",
      text: [
        "Configure your local development server to connect to the private IP address of the Cloud SQL instance.",
        "Encrypt database entries with a cryptographic library before submitting them to the database.",
        "Store the decryption key as an environment variable in Cloud Run.",
      ],
      whyWrong:
        "A private IP address is only reachable from inside the VPC, so a local workstation normally cannot connect to it at all. Encrypting the data in the application protects the stored values but not the connection itself, and it does not add Cloud IAM authentication. Keeping a decryption key in a plain environment variable is also poor key management and adds complexity without meeting the requirement.",
    },
    {
      key: "C",
      text: [
        "Deploy a Compute Engine instance, and install HAProxy on the instance.",
        "Configure Cloud SQL Auth Proxy on the instance, and use the instance's service account to authenticate to Cloud SQL.",
        "Configure the application to connect to the Compute Engine instance's IP address.",
      ],
      whyWrong:
        "This adds a VM and HAProxy that you have to pay for and maintain, only for local development. The traffic between your workstation and the Compute Engine instance would not be encrypted by the Auth Proxy, and every developer would connect with the VM's service account instead of their own IAM identity, so requests are no longer authenticated per user.",
    },
    {
      key: "D",
      text: [
        "Install PostgreSQL on your local workstation.",
        "Run a local PostgreSQL database on your workstation.",
        "Configure the application to connect to a PostgreSQL instance on `localhost`.",
      ],
      whyWrong:
        "A local PostgreSQL database does not connect to Cloud SQL at all, so you are not testing against the real Cloud SQL instance and its configuration. The requirement to keep traffic to Cloud SQL encrypted and authenticated with Cloud IAM is simply not addressed.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because the Cloud SQL Auth Proxy is Google's recommended way to connect to Cloud SQL from a local environment. It runs on your machine, authenticates to Cloud SQL with your own IAM credentials (for example from `gcloud auth application-default login`), and sends all traffic to the instance through an encrypted TLS 1.3 tunnel, without having to open authorized networks or manage SSL certificates. The application simply connects to `localhost`, as if PostgreSQL were local, and still authenticates with its PostgreSQL user (or IAM database authentication). This also mirrors how Cloud Run connects to Cloud SQL, so the same code works when you deploy.",
};

export default question;
