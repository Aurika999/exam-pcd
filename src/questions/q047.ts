import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 47,
  category: "Cloud Build Automation",
  question:
    "Your team built a cloud-native application. You want to use Cloud Build to automatically execute integration tests and receive the test results. You want to follow Google-recommended practices. What should you do? (Select 2 options.)",
  options: [
    {
      key: "A",
      text: "Create a `cloudbuild.yaml` file in the Cloud Build console that specifies steps to build the application and deploys it to a test environment. Run integration tests using Workflows.",
      whyWrong:
        "The build configuration should live in the code repository with the application, so it is versioned and reviewed like code, not maintained separately in the console. Workflows is an orchestration service, not a test runner, and running the tests outside Cloud Build means the build does not report the test results.",
    },
    {
      key: "B",
      text: "Configure Cloud Scheduler to periodically check for code changes and, when detected, trigger a build to run tests and report results.",
      whyWrong:
        "Polling for changes on a schedule is slow and wasteful, and you would have to build the change detection yourself. Cloud Build triggers already start a build automatically when code is pushed.",
    },
    {
      key: "C",
      text: "Configure a Pub/Sub topic and Cloud Run functions to receive events that automatically execute the build and report test results.",
      whyWrong:
        "This builds a custom triggering system with extra components to maintain. Cloud Build triggers connect directly to the repository and run builds on code events, which is simpler and recommended.",
    },
    {
      key: "D",
      text: "Create a `cloudbuild.yaml` file in your code repository that specifies steps to build your application, sets up a test environment, and runs the integration tests.",
      whyWrong: "",
    },
    {
      key: "E",
      text: "Configure a Cloud Build trigger, connecting it to your repository and specifying events such as code pushes that automatically execute the build and report test results.",
      whyWrong: "",
    },
  ],
  correctKey: ["D", "E"],
  correctExplanation:
    "Options D and E are correct. Keeping `cloudbuild.yaml` in the code repository defines the build, test environment and integration tests as code, versioned together with the application, so every change is built and tested the same way. A Cloud Build trigger connected to the repository starts that build automatically on events such as a push or a pull request, and Cloud Build reports the result of each step, including whether the tests passed, in the build history and back to the repository (for example as GitHub checks).",
};

export default question;
