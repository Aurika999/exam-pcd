import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 17,
  category: "Eventarc & Cloud Run",
  question:
    "You are migrating a legacy application from your on-premises environment to Cloud Run. The application processes images that are uploaded by application users. The application currently uses a cron job on an on-premises server to trigger image processing. You need to replace the cron job with a serverless solution that triggers the Cloud Run service as soon as a new image is uploaded to a Cloud Storage bucket. You want to implement a simple solution that follows Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Configure Eventarc to listen to Cloud Storage object creation events and invoke the Cloud Run service.",
      whyWrong: "",
    },
    {
      key: "B",
      text: [
        "Configure Eventarc to listen to Cloud Storage object creation events and route those events to a Pub/Sub topic.",
        "Subscribe a separate Cloud Run function to the Pub/Sub topic.",
        "Configure the Cloud Run function to directly invoke the Cloud Run service's endpoint.",
      ],
      whyWrong:
        "This works, but it adds a Pub/Sub topic and an extra function that you have to build, deploy and maintain, only to forward the event. Eventarc can deliver the event straight to the Cloud Run service, so this is not the simple solution the question asks for.",
    },
    {
      key: "C",
      text: [
        "Create a Cloud Scheduler job that invokes a Cloud Run function on the same schedule as the cron job.",
        "Implement logic in the function to scan the Cloud Storage bucket for new files and invoke the Cloud Run service if new files are found.",
      ],
      whyWrong:
        "This simply recreates the cron job in the cloud. Images are only processed at the next scheduled run, not as soon as they are uploaded, and you have to write and maintain code that scans the bucket and keeps track of which files are new.",
    },
    {
      key: "D",
      text: [
        "Configure Eventarc to listen to Cloud Storage object creation events and invoke a Cloud Run function.",
        "Use the Cloud Run function to invoke the Cloud Run service.",
      ],
      whyWrong:
        "The extra Cloud Run function only passes the event on to the Cloud Run service. It adds another component, more latency and more code to maintain, without any benefit, because Eventarc can invoke the Cloud Run service directly.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because Eventarc is Google's managed eventing service and natively supports Cloud Storage events. An Eventarc trigger on the `google.cloud.storage.object.v1.finalized` event (object created) delivers an event to the Cloud Run service as soon as an image is uploaded, with the bucket and file name in the request. It is fully serverless, needs no polling or extra components, and handles retries and authentication to Cloud Run for you, making it the simplest event-driven replacement for the cron job.",
};

export default question;
