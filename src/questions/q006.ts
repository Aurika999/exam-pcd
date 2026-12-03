import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 6,
  category: "Cloud Run Authentication",
  question:
    "You are developing a Go application for your company's internal users that will be deployed to Cloud Run. You have configured IAM to ensure that only authorized users can access the application. During local development using Cloud Shell, you attempt to invoke your application's endpoint and receive a 403 Forbidden error, even though you are logged in with a Google account that has IAM access. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Review the VPC firewall rules in the network host project for ingress rules that deny HTTPS traffic.",
        "Configure a firewall rule to allow HTTPS traffic from the IP address of your local workstation to the external IP address of your Cloud Run instance.",
      ],
      whyWrong:
        "Cloud Run services are not VMs in your VPC and do not have an external IP address that VPC firewall rules apply to; requests reach them through Google's front end at a `*.run.app` URL. A 403 Forbidden response is also an authorization error, not a network block: the request reached Cloud Run but was rejected because it carried no valid identity.",
    },
    {
      key: "B",
      text: [
        "Configure the `Authorization` header to include a valid JSON Web Token (JWT).",
        "Retrieve the JWT token by running the `gcloud auth print-identity-token` command.",
        "Set the `Authorization: Bearer` header in your request.",
      ],
      whyWrong: "",
    },
    {
      key: "C",
      text: [
        "Configure the `Authorization` header to include a Basic access authentication header.",
        "Set the `Authorization: Basic` header in your request where the field is a base64-encoded string of ID and password joined by a single colon.",
      ],
      whyWrong:
        "Cloud Run IAM authentication does not support HTTP Basic authentication with a user ID and password. It only accepts a Google-signed OIDC identity token in the `Authorization: Bearer` header, so a Basic header would still be rejected. Sending passwords in requests would also be a poor security practice.",
    },
    {
      key: "D",
      text: "Configure an IAM policy in your project, and assign the Cloud Run Invoker role to the `allUsers` principal.",
      whyWrong:
        "Granting `roles/run.invoker` to `allUsers` makes the service public, so anyone on the internet could call it. That removes the access control you configured for internal users and breaks the requirement that only authorized users can access the application. It hides the problem instead of fixing the missing credentials.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because a Cloud Run service that requires authentication only accepts requests that carry a Google-signed OIDC identity token. Being logged in to Cloud Shell does not automatically add that token to a request made with `curl` or a similar tool, so Cloud Run rejects it with 403 Forbidden. Running `gcloud auth print-identity-token` returns an identity token (a JWT) for your logged-in account, and sending it as `Authorization: Bearer TOKEN` lets Cloud Run verify your identity and check that you have the Cloud Run Invoker role. For example: `curl -H \"Authorization: Bearer $(gcloud auth print-identity-token)\" SERVICE_URL`.",
};

export default question;
