import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 22,
  category: "GKE Availability",
  question:
    "You have an application running on a GKE cluster. Your application has a stateless web frontend, and has a high-availability requirement. Your cluster is set to automatically upgrade, and some of your nodes need to be drained. You need to ensure that the application has a serving capacity of 10% of the Pods prior to the drain. What should you do?",
  options: [
    {
      key: "A",
      text: "Configure a Vertical Pod Autoscaler (VPA) to increase the memory and CPU by 10% and set the `updateMode` to `Auto`.",
      whyWrong:
        "VPA changes the CPU and memory requests of Pods; it does not control how many Pods stay running during a node drain. In `Auto` mode it also restarts Pods to apply new requests, which causes even more disruption instead of protecting availability.",
    },
    {
      key: "B",
      text: "Configure the Pod replica count to be 10% more than the current replica count.",
      whyWrong:
        "More replicas add capacity, but nothing stops the drain from evicting many of them at the same time. Without a disruption budget, Kubernetes does not guarantee that any minimum number of Pods stays available while nodes are drained.",
    },
    {
      key: "C",
      text: "Configure the Horizontal Pod Autoscaler (HPA) `maxReplicas` value to 10% more than the current replica count.",
      whyWrong:
        "`maxReplicas` is only an upper limit on how far HPA may scale out based on load; it does not create Pods by itself or protect them from eviction. It gives no guarantee about how many Pods remain available during a drain.",
    },
    {
      key: "D",
      text: "Configure a Pod Disruption Budget (PDB) value to have a `minAvailable` value of 10%.",
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because a Pod Disruption Budget defines how many Pods of an application must stay available during voluntary disruptions, such as node drains during GKE automatic upgrades. With `minAvailable: 10%`, the eviction API refuses to evict a Pod if doing so would leave fewer than 10% of the selected Pods running, so the drain waits until replacement Pods are ready elsewhere. GKE respects PDBs during upgrades (for up to one hour per node), which guarantees the required serving capacity throughout the drain.",
};

export default question;
