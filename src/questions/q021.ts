import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 21,
  category: "Testing & Cloud Build",
  question:
    "You are developing a microservice that processes financial transactions and stores data in a strongly consistent Cloud Spanner instance. You need to execute automated integration tests in your CI/CD pipeline without mutating the production database or incurring high infrastructure costs. You want to configure Cloud Build to run these tests in an isolated environment before deploying the application to Cloud Run. What should you do?",
  options: [
    {
      key: "A",
      text: "Add a step in your `cloudbuild.yaml` file to run the Cloud Spanner emulator using Docker, and configure the test suite to connect to the emulator's local endpoint.",
      whyWrong: "",
    },
    {
      key: "B",
      text: "Create a dedicated testing database in your production Cloud Spanner instance, and use Secret Manager to inject the access credentials into Cloud Build.",
      whyWrong:
        "A test database inside the production instance is not isolated: tests share the production instance's compute capacity and can affect real transaction performance, and a misconfiguration could touch production data. Granting the CI pipeline access to the production instance also widens the security risk.",
    },
    {
      key: "C",
      text: "Add steps in your `cloudbuild.yaml` file to provision an ephemeral Cloud Spanner instance using the gcloud CLI, execute the test suite, and delete the instance upon completion.",
      whyWrong:
        "This is isolated, but creating a real Spanner instance for every build is slow and costs money for each run, which goes against the requirement to avoid high infrastructure costs. If a build fails before the cleanup step, the instance may also be left running and keep generating charges.",
    },
    {
      key: "D",
      text: "Deploy the microservice to a staging Cloud Run environment, and configure an Eventarc trigger to execute the test suite asynchronously.",
      whyWrong:
        "The requirement is to run the tests before deploying. Running them asynchronously after a staging deployment means the pipeline does not wait for the results and cannot block a bad build. The staging environment would also still need its own Spanner database, which does not solve the cost or isolation problem.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because the Cloud Spanner emulator is a free, local, in-memory implementation of Spanner provided by Google for development and testing. Running it as a container in a Cloud Build step gives every build its own isolated database that disappears when the build ends, so tests never touch production and there are no Spanner instance costs. The client libraries connect to it simply by setting the `SPANNER_EMULATOR_HOST` environment variable, so the same test code works without changes.",
};

export default question;
