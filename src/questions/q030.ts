import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 30,
  category: "Event-Driven Deployment",
  question:
    "You developed a Python script that retrieves information from files that are uploaded to Cloud Storage and writes the information to Bigtable. You have completed testing on your local environment and created the python-script service account with the Bigtable User IAM role. You want to deploy the code with the appropriate authentication while following Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Deploy your image to Cloud Run. Create a trigger in Cloud Scheduler that triggers the service every minute.",
        "Configure IAM binding for authentication.",
      ],
      whyWrong:
        "The authentication part is right, but polling every minute with Cloud Scheduler is the wrong trigger. The script runs even when nothing was uploaded, files wait up to a minute to be processed, and you have to write code to find which files are new. A Cloud Storage event trigger runs the code exactly when a file is uploaded.",
    },
    {
      key: "B",
      text: [
        "Deploy your image to Cloud Run. Create a trigger in Cloud Scheduler that triggers the service every minute.",
        "Create a service account key for authentication.",
      ],
      whyWrong:
        "Both parts are wrong. Scheduled polling is inefficient compared with an event trigger on uploads, and a service account key is a long-lived secret that can leak and must be rotated. Cloud Run can run as the service account directly without any key.",
    },
    {
      key: "C",
      text: [
        "Deploy your code to Cloud Run functions. Create a Cloud Storage trigger.",
        "Configure IAM binding for authentication.",
      ],
      whyWrong: "",
    },
    {
      key: "D",
      text: [
        "Deploy your code to Cloud Run functions. Create a Cloud Storage trigger.",
        "Create a service account key for authentication.",
      ],
      whyWrong:
        "The deployment and trigger are right, but creating a service account key is against Google-recommended practices. The function can run as the python-script service account and receive short-lived credentials automatically, so a key only adds the risk of it being leaked.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because Cloud Run functions with a Cloud Storage trigger run your Python code automatically each time a file is uploaded, with no polling and no servers to manage. For authentication, you deploy the function to run as the python-script service account and use IAM bindings, so it already has the Bigtable User role and receives short-lived credentials automatically through Application Default Credentials. No service account key is needed, which is what Google recommends.",
};

export default question;
