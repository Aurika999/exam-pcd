import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 50,
  category: "Compute Engine API",
  question:
    "You are developing a shell script and using the curl tool to make an API call to the Compute Engine API to create a new VM. You need to ensure that the new VM is running before moving to the next step in the shell script. You want to follow Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Write a function to poll the operation by using a wait request that returns the DONE status when the operation is complete. Establish an SSH connection to the VM to verify that the VM exists and is running.",
      whyWrong:
        "Waiting on the operation is fine, but using SSH to check the VM's state is the wrong tool. SSH depends on firewall rules, keys and the guest OS being fully booted, so it can fail even when the VM is running. The VM's state should be read from the Compute Engine API.",
    },
    {
      key: "B",
      text: "Write a function to periodically poll the operation by using a get request until operation status is DONE. Send a get request to the VM resource URI to confirm that the VM exists and is running.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "Write a function to establish an SSH connection to the VM and run a test command. If the SSH connection fails, retry until successful.",
      whyWrong:
        "This ignores the operation returned by the API, so the script cannot tell whether the creation failed. SSH also requires network access, keys and a booted OS, and repeated connection attempts are slow and unreliable for checking the VM's state.",
    },
    {
      key: "D",
      text: "Write a function to periodically ping the VM until there is a successful response.",
      whyWrong:
        "Ping (ICMP) is often blocked by firewall rules, and a response only shows that the network interface answers. It does not use the API, does not detect failed operations and does not confirm the VM's `RUNNING` status.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because creating a VM through the Compute Engine API is asynchronous: the API immediately returns an operation resource. The recommended approach is to poll that operation until its status is `DONE` (and check that it has no `error`), then send a get request to the instance's resource URI to confirm that it exists and its status is `RUNNING`. This relies only on the API's own state, without depending on SSH, firewall rules or the guest operating system.",
};

export default question;
