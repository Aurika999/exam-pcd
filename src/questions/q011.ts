import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 11,
  category: "Containers & Cloud Run",
  question:
    "You are tasked with using C++ to build and deploy a microservice for an application hosted on Google Cloud. The code needs to be containerized and use several custom software libraries that your team has built. You want to minimize maintenance of the underlying infrastructure. How should you deploy the microservice?",
  options: [
    {
      key: "A",
      text: "Use Cloud Shell to containerize your microservice, and deploy it on GKE Standard.",
      whyWrong:
        "GKE Standard can run the container, but you are responsible for the cluster's nodes: sizing node pools, upgrades, scaling and capacity. That is significant infrastructure maintenance for a single microservice. Building images by hand in Cloud Shell is also a manual step rather than a repeatable build process.",
    },
    {
      key: "B",
      text: "Use Cloud Build to create the container, and deploy it on Cloud Run.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "Use Cloud Shell to containerize your microservice, and deploy it on a Container-Optimized OS Compute Engine instance.",
      whyWrong:
        "Container-Optimized OS simplifies running containers on a VM, but it is still a VM that you have to manage: sizing, updates, availability and scaling are your responsibility. A single instance does not scale automatically, so this option has more maintenance overhead than a serverless platform.",
    },
    {
      key: "D",
      text: "Use Cloud Run functions to deploy the microservice.",
      whyWrong:
        "Cloud Run functions deploy source code for supported language runtimes (such as Node.js, Python, Go, Java, .NET, Ruby and PHP); C++ is not one of them. Functions also do not let you provide your own container image with custom libraries, which this microservice requires.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because Cloud Run runs any container image, so you can package the C++ microservice together with your team's custom libraries exactly as needed. Cloud Run is fully managed and serverless: there are no servers, clusters or node pools to maintain, and it scales automatically, even down to zero. Cloud Build is a managed service that builds the container image from your Dockerfile in a repeatable way, stores it in Artifact Registry and can deploy it to Cloud Run as part of a CI/CD pipeline, which keeps infrastructure maintenance to a minimum.",
};

export default question;
