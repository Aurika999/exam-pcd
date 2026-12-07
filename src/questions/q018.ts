import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 18,
  category: "Serverless Compute",
  question:
    "You are building an internal ITSM/Change Management web app for employees. The app is built as two containers: a React frontend and an HTTP API backend. The web frontend sends requests to the API when someone submits or updates a change request. Traffic can be bursty during business hours and nearly disappears overnight and on weekends. Your team is small, wants to minimize operational overhead and compute cost during idle periods. What should you do?",
  options: [
    {
      key: "A",
      text: "Host both containers on a managed instance group of Compute Engine VMs behind a load balancer.",
      whyWrong:
        "A managed instance group can autoscale, but it keeps at least one VM running, so you pay for compute overnight and on weekends when there is almost no traffic. Your team also has to manage VM images, the container runtime, OS patching and the load balancer configuration, which is significant operational overhead for a small team.",
    },
    {
      key: "B",
      text: "Deploy both containers to Cloud Run.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "Put both containers on the App Engine flexible environment.",
      whyWrong:
        "App Engine flexible runs your containers on Compute Engine VMs and always keeps at least one instance running for each service, so it cannot scale to zero and you pay during idle periods. It also scales more slowly than Cloud Run, which handles bursty traffic less well.",
    },
    {
      key: "D",
      text: "Run both containers as workloads on a Google Kubernetes Engine Standard cluster.",
      whyWrong:
        "With GKE Standard you manage the cluster and its node pools, and you pay for the nodes even when no requests arrive. Running and maintaining Kubernetes is a lot of operational work for two simple containers and a small team.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because Cloud Run is a fully managed, serverless platform for containers, so you can deploy the React frontend and the API backend as two separate services without managing any servers or clusters. Cloud Run scales automatically with the number of requests, so it handles bursts during business hours, and it scales to zero when there is no traffic, so with request-based billing you pay almost nothing overnight and on weekends. This gives the small team the lowest operational overhead and the lowest cost during idle periods.",
};

export default question;
