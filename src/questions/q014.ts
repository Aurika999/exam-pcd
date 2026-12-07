import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 14,
  category: "Secret Manager",
  question:
    "You are responsible for managing the security of internal applications in your company. The applications are deployed on Cloud Run, and use Secret Manager to store passwords needed to access internal databases. Each application can cache secrets for up to 5 minutes. You need to determine how to rotate the secrets. You want to avoid application downtime. What should you do?",
  options: [
    {
      key: "A",
      text: "Design the applications to retrieve the latest secret payload on application startup, and continue to use the secret for the duration of the application run.",
      whyWrong:
        "If the application only reads the secret at startup, it keeps using the old password until the instance restarts. Once the database password is rotated, running instances can no longer connect, which causes errors or downtime. Cloud Run instances can live for a long time, so you cannot rely on restarts to pick up the new value.",
    },
    {
      key: "B",
      text: "Store the new password in the secret. Reference the latest version of any secret required, and cache the secret for 5 minutes.",
      whyWrong:
        "For up to 5 minutes after the rotation, instances still use the cached old password, while others may already have the new one. Whichever password the database accepts at that moment, one group of instances fails to connect. Without a way to try both passwords during the transition, this causes temporary downtime.",
    },
    {
      key: "C",
      text: "Store the new password and the old password in the secret. Reference the latest version of any secret required, and cache the secret for 5 minutes.",
      whyWrong: "",
    },
    {
      key: "D",
      text: "Store the new password in the secret. Design the applications to reference a specific secret version. Change the code to reference the new version, and schedule the deployment of the application during a maintenance window.",
      whyWrong:
        "Pinning a specific version means every rotation requires a code change and a redeployment, and scheduling it in a maintenance window accepts planned downtime. This is manual, slow and does not meet the requirement to avoid downtime.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because keeping both the new and the old password in the latest secret version gives the application a safe transition period. Applications always reference the `latest` version, so they pick up the change automatically within the 5-minute cache window without a redeployment. While the database password is being switched, the application can try the new password and fall back to the old one, so every instance can keep connecting whatever moment it refreshed its cache. After the cache period has passed, the old password can be removed in a later rotation. This allows rotation with no downtime.",
};

export default question;
