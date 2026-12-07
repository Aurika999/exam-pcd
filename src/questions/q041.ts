import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 41,
  category: "GKE Autoscaling",
  question:
    "Your workload Deployment on GKE has become CPU-intensive. You need to configure autoscaling on your cluster while ensuring consistent performance of your workload. You want to follow Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Change your Deployment to DaemonSet and configure the cluster autoscaler for CPU-based autoscaling.",
      whyWrong:
        "A DaemonSet runs exactly one Pod on each node; it is meant for node-level agents such as log collectors, not for scaling an application. The cluster autoscaler adds or removes nodes based on Pods that cannot be scheduled, not directly on CPU usage, so this does not scale the workload with its load.",
    },
    {
      key: "B",
      text: "Use a Horizontal Pod Autoscaler to configure CPU-based autoscaling for the Deployment.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "Use a Vertical Pod Autoscaler and a Horizontal Pod Autoscaler to configure CPU-based autoscaling for the Deployment.",
      whyWrong:
        "Google recommends not using VPA and HPA together on the same CPU or memory metric. The two autoscalers would conflict: VPA changes the CPU requests that HPA uses to calculate utilization, and VPA restarts Pods to apply new requests, causing unstable scaling and inconsistent performance.",
    },
    {
      key: "D",
      text: "Use a Horizontal Pod Autoscaler to configure CPU-based autoscaling for the Deployment ReplicaSet.",
      whyWrong:
        "The ReplicaSet is managed by the Deployment. If HPA scales the ReplicaSet directly, the Deployment controller can override its replica count, and each new rollout creates a new ReplicaSet that the HPA does not target. The HPA should target the Deployment itself.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because the Horizontal Pod Autoscaler is the recommended way to scale a stateless Deployment based on CPU. It watches the average CPU utilization of the Pods compared with their CPU requests and adds or removes replicas to keep utilization near the target, so performance stays consistent as load changes. Targeting the Deployment means the scaling keeps working across rollouts, and the cluster autoscaler can add nodes when the extra Pods need more capacity.",
};

export default question;
