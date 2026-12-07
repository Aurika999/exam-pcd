import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 45,
  category: "Workflows & Cloud Run Jobs",
  question:
    "You are building a Workflow to process complex data analytics for your application. You plan to use the Workflow to execute a Cloud Run job while following Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Determine the entry point of the Cloud Run job, and send an HTTP request from the Workflow.",
      whyWrong:
        "Cloud Run jobs do not have an HTTP entry point: they do not listen for requests like Cloud Run services. A job is started through the Cloud Run Admin API, so an HTTP request to the job's code is not possible.",
    },
    {
      key: "B",
      text: "Create a Pub/Sub topic, and subscribe the Cloud Run job to the topic.",
      whyWrong:
        "A Cloud Run job cannot subscribe to a Pub/Sub topic, because it does not run continuously or receive pushed messages. Even with extra components, the Workflow would lose direct control over the job and could not easily wait for it to finish.",
    },
    {
      key: "C",
      text: "Use the Cloud Run Admin API connector to execute the Cloud Run job within the Workflow.",
      whyWrong: "",
    },
    {
      key: "D",
      text: "Configure an Eventarc trigger to invoke the Cloud Run job, and include the trigger in a step of the Workflow.",
      whyWrong:
        "Eventarc triggers react to events and route them to destinations; they cannot be called as a step in a Workflow. This adds an unnecessary component when Workflows can run the job directly with a connector.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because Workflows connectors are the recommended way to call Google Cloud APIs from a workflow. The Cloud Run Admin API connector (`googleapis.run.v2.projects.locations.jobs.run`) starts the job execution, handles authentication with the workflow's service account, and by default waits until the long-running execution finishes, with built-in retries. The workflow can then read the result and continue with the next analytics steps.",
};

export default question;
