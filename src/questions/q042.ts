import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 42,
  category: "Local Testing with Emulators",
  question:
    "You have a web application that publishes messages to Pub/Sub. You plan to build new versions of the application locally and need to quickly test Pub/Sub integration for each new build. How should you configure local testing?",
  options: [
    {
      key: "A",
      text: [
        "Install the Pub/Sub emulator using gcloud, and start the emulator with a valid Google Project ID.",
        "When developing locally, configure your application to use the local emulator by exporting the `PUBSUB_EMULATOR_HOST` variable.",
      ],
      whyWrong: "",
    },
    {
      key: "B",
      text: [
        "In the Google Cloud console, navigate to the API Library, and enable the Pub/Sub API.",
        "When developing locally, configure your application to call `googleapis.com`.",
      ],
      whyWrong:
        "This tests against the real Pub/Sub service in Google Cloud, which costs money, needs credentials and network access, and can mix test messages with real topics and subscribers. It is slower for testing every local build than a local emulator.",
    },
    {
      key: "C",
      text: [
        "Install Cloud Code on the integrated development environment (IDE). Navigate to Cloud APIs, and enable Pub/Sub against a valid Google Project ID.",
        "When developing locally, configure your application to call `googleapis.com`.",
      ],
      whyWrong:
        "Enabling the API through Cloud Code instead of the console does not change anything: the application still calls the real Pub/Sub service in the cloud, with the same costs, credentials and risk of affecting real data.",
    },
    {
      key: "D",
      text: "Run the `gcloud config set api_endpoint_overrides/pubsub https://googleapis.com` command to change the Pub/Sub endpoint prior to starting the application.",
      whyWrong:
        "This setting only changes the endpoint used by gcloud commands, not by your application's client library. Pointing it at a public googleapis.com endpoint also still means using the real cloud service, not a local test environment.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because the Pub/Sub emulator, installed as a gcloud component, runs a local, in-memory version of Pub/Sub for development and testing. You start it with `gcloud beta emulators pubsub start --project=PROJECT_ID`, then run `$(gcloud beta emulators pubsub env-init)` to export `PUBSUB_EMULATOR_HOST`. The Pub/Sub client libraries detect this variable and connect to the emulator instead of the cloud, so you can test each new build quickly, for free and without touching real topics.",
};

export default question;
