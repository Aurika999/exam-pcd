import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 2,
  category: "Google Kubernetes Engine",
  question:
    "You recently deployed an application to GKE where Pods are writing files to a Compute Engine persistent disk. You have created a PersistentVolumeClaim (PVC) and a PersistentVolume (PV) object on Kubernetes for the disk, and you reference the PVC in the deployment manifest file. You recently expanded the size of the persistent disk because the application has used up almost all of the disk space. You have logged in to one of the Pods, and you notice that the disk expansion is not visible in the container file system. What should you do?",
  options: [
    {
      key: "A",
      text: "Recreate the application Pods by running the kubectl delete deployment DEPLOYMENT_NAME && kubectl apply -f deployment.yaml command, where the DEPLOYMENT_NAME parameter is the name of your deployment and deployment.yaml is its manifest file.",
      whyWrong:
        "Recreating the Pods does not change the PVC or PV objects, so Kubernetes still believes the volume has its old size and never triggers a file system resize. The new Pods mount the same disk with the same, unexpanded file system, and deleting the whole deployment also causes unnecessary downtime.",
    },
    {
      key: "B",
      text: "Set the spec.resources.requests.storage value of the PVC object to match the size of the persistent disk. Apply the updated configuration by using kubectl.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "In the Pod, resize the disk partition to the maximum value by using the fdisk or parted utility.",
      whyWrong:
        "Application containers normally run without the privileges needed to modify block devices, and GKE persistent disks are usually formatted without a partition table, so there is no partition to grow. Even if it worked, the change would bypass Kubernetes: the PVC and PV would still report the old capacity. Storage size should be managed declaratively through the PVC, not by hand inside a container.",
    },
    {
      key: "D",
      text: "Set the spec.capacity.storage value of the PV object to match the size of the persistent disk. Apply the updated configuration by using kubectl.",
      whyWrong:
        "The PV capacity describes the volume, but editing it does not start the volume expansion workflow. Kubernetes expands volumes in response to a larger storage request on the PVC; the PV capacity is updated by the system as a result. Changing only the PV leaves the PVC request unchanged, so the file system in the Pod is never resized.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because in Kubernetes, volume expansion is requested through the PersistentVolumeClaim. When you increase spec.resources.requests.storage on the PVC (and the StorageClass allows volume expansion), the Compute Engine persistent disk CSI driver and the kubelet run the expansion workflow: the PV capacity is updated and the file system on the disk is grown, usually online while the Pod keeps running. After that, the extra space becomes visible in the container's file system.",
};

export default question;
