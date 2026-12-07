import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 48,
  category: "GKE Autopilot",
  question:
    "You are deploying new workloads on a GKE Autopilot mode cluster. You need to ensure that the Pods are scheduled on nodes that use Arm architecture CPUs. The cluster currently has no Arm-based CPUs. You want to minimize cluster operations. How should you ensure that the workloads on the GKE cluster will use Arm-based CPU nodes?",
  options: [
    {
      key: "A",
      text: "Apply Pod tolerations to request GKE to avoid scheduling Pods on nodes that do not have Arm-based CPUs.",
      whyWrong:
        "Tolerations allow Pods to be scheduled on nodes with matching taints; they do not request a CPU architecture or make GKE create Arm nodes. Since the cluster has no Arm nodes, a toleration alone would not get the Pods onto Arm CPUs.",
    },
    {
      key: "B",
      text: "Request the Scale-out compute class and the `arm64` architecture in your manifest.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "Deploy a new cluster in GKE Standard mode, and set up a node pool with Arm-based CPU nodes. Use `nodeSelector` in your manifest to ensure that Pods are scheduled in this node pool.",
      whyWrong:
        "This works, but creating and managing a new Standard cluster and its node pools greatly increases cluster operations, which is the opposite of the requirement. Autopilot can provision Arm nodes automatically in the existing cluster.",
    },
    {
      key: "D",
      text: "Apply node taints on node pools to tell GKE to only schedule your workloads on Arm-based CPU nodes.",
      whyWrong:
        "In Autopilot, Google manages the nodes and you do not configure node pools or their taints. Taints also repel Pods rather than request specific hardware, and there are no Arm nodes to taint in the first place.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because in Autopilot you describe the hardware you need in the workload manifest, and GKE provisions matching nodes automatically. Adding a `nodeSelector` for `cloud.google.com/compute-class: Scale-Out` and `kubernetes.io/arch: arm64` tells Autopilot to create Arm-based nodes (such as Tau T2A) for these Pods, even though the cluster has none today. There are no node pools to create or manage, which minimizes cluster operations.",
};

export default question;
