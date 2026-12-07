import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 36,
  category: "Migrating to Cloud Run",
  question:
    "You manage an application that is hosted on-premises. You plan to deploy your application in Cloud Run. You configured your on-premises application to: listen for client requests on a single port (port 80); persist data to a local file system; implement Transport Layer Security (TLS); serve requests, streams, or events delivered over gRPC, HTTP, HTTP/2 or Websockets. What updates should you make to your application prior to deployment on Cloud Run? (Select 2 options.)",
  options: [
    {
      key: "A",
      text: "Set up a Dedicated Interconnect between the on-premises datacenter and Google Cloud.",
      whyWrong:
        "Dedicated Interconnect is a private physical connection between a data center and Google Cloud. It is not a change to the application, and nothing in the scenario requires the Cloud Run service to reach on-premises systems, so it does not prepare the app for Cloud Run.",
    },
    {
      key: "B",
      text: "Configure the application to listen to requests on port 8080.",
      whyWrong:
        "Port 8080 is only Cloud Run's default. You can set the container port to 80 in the service configuration, and Cloud Run passes the port in the `PORT` environment variable. Listening on a single port is already compatible, so no code change is required.",
    },
    {
      key: "C",
      text: "Update the application code to only support requests, streams, or events over HTTP/2.",
      whyWrong:
        "Cloud Run supports HTTP/1.1, HTTP/2, gRPC and WebSockets, so the application can keep supporting all of them. Restricting it to HTTP/2 only would break existing clients without any benefit.",
    },
    {
      key: "D",
      text: "Remove the TLS implementation in the application.",
      whyWrong: "",
    },
    {
      key: "E",
      text: "Update the application code to persist the files on Cloud Storage.",
      whyWrong: "",
    },
  ],
  correctKey: ["D", "E"],
  correctExplanation:
    "Options D and E are correct. Cloud Run terminates TLS for you: clients connect over HTTPS to Google's front end, which handles the certificates, and requests are forwarded to the container over plain HTTP (or h2c for HTTP/2). The application must therefore listen without TLS, or it will not work. Cloud Run containers are also stateless: the local file system is in-memory, is lost when an instance stops and is not shared between instances. Data that must persist should be stored in an external service such as Cloud Storage (for example with the client library or a Cloud Storage volume mount).",
};

export default question;
