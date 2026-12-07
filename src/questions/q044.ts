import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 44,
  category: "Synchronous vs Asynchronous Design",
  question:
    "You are a developer that works for a local concert venue. Customers use your company's website to purchase tickets for events. You need to provide customers with immediate confirmation when a selected seat has been reserved. How should you design the ticket ordering process?",
  options: [
    {
      key: "A",
      text: "Submit the seat reservation in an HTTP POST request to an Application Load Balancer. Configure the Application Load Balancer to distribute the request to the backend service that processes the seat reservation.",
      whyWrong: "",
    },
    {
      key: "B",
      text: "Add the seat reservation to a Cloud Tasks queue, which triggers Workflows to process the seat reservation.",
      whyWrong:
        "Cloud Tasks processes work asynchronously: adding a task only confirms that it was queued, not that the seat was reserved. The customer would have to wait or check again later, so they would not get immediate confirmation.",
    },
    {
      key: "C",
      text: "Upload the seat reservation to a Cloud Storage bucket, which triggers an event to the backend service that processes the seat reservation.",
      whyWrong:
        "Using file uploads and storage events is an asynchronous, indirect way to send a request. The upload succeeds before the reservation is processed, so there is no immediate answer about whether the seat is available, and it adds latency and complexity.",
    },
    {
      key: "D",
      text: "Publish the seat reservation to a Pub/Sub topic. Configure the backend service to subscribe to the topic to process the seat reservation.",
      whyWrong:
        "Pub/Sub decouples publishers and subscribers, so publishing only confirms that the message was accepted. The reservation is processed later by the subscriber, and the customer does not get an immediate confirmation that the seat is theirs.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because immediate confirmation requires a synchronous request-response flow. The browser sends the reservation in an HTTP POST request, the Application Load Balancer routes it to a healthy backend, and the backend reserves the seat (for example in a database transaction) and returns the result in the same response. The customer immediately knows whether the seat was reserved or already taken. The other options are asynchronous and only confirm that the request was queued.",
};

export default question;
