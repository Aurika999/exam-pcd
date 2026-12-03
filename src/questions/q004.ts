import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 4,
  category: "Serverless Orchestration",
  question:
    "You are developing a new image processing application that needs to handle various tasks, such as resizing, cropping, and watermarking images. You also need to monitor the workflow and ensure that it scales efficiently when there are large volumes of images. You want to automate the image processing tasks and workflow monitoring with the least effort. What should you do?",
  options: [
    {
      key: "A",
      text: "Use Cloud Run to deploy the image processing functions. Use Apigee to expose the API. Use Cloud Logging for workflow monitoring.",
      whyWrong:
        "Cloud Run can run the individual processing steps, but nothing here orchestrates them: you would have to write your own code to chain resize, crop and watermark, handle retries and track progress. Apigee is a full API management platform that adds cost and setup effort without helping to automate or orchestrate the workflow.",
    },
    {
      key: "B",
      text: "Use Cloud Build to trigger Cloud Run functions for the image processing tasks. Use Cloud Monitoring for workflow monitoring.",
      whyWrong:
        "Cloud Build is a CI/CD service for building, testing and deploying code, not a runtime orchestrator for application workloads. Using it to trigger image processing for large volumes of images is a misuse of the service, adds latency and build-time costs, and gives you no real workflow state, step sequencing or error handling.",
    },
    {
      key: "C",
      text: "Employ Cloud Composer to manage the image processing workflows. Use Dataproc for workflow monitoring and analytics.",
      whyWrong:
        "Cloud Composer (managed Apache Airflow) is designed for batch data pipelines and requires running and maintaining an environment, which is far more effort than needed here. Dataproc is a managed Spark/Hadoop service for big data processing, not a workflow monitoring tool, so this combination is both heavyweight and the wrong fit.",
    },
    {
      key: "D",
      text: "Implement Workflows to orchestrate the image processing tasks. Use Cloud Logging for workflow monitoring.",
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because Workflows is a fully managed, serverless orchestration service: you define the sequence of steps (resize, crop, watermark) declaratively and it calls the services that do the work, such as Cloud Run or Cloud Run functions, with built-in retries, error handling and parallel steps. It scales automatically with the volume of images and there is no infrastructure to manage. Each workflow execution and step is logged automatically to Cloud Logging, so you get workflow monitoring with almost no extra effort.",
};

export default question;
