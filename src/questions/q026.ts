import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 26,
  category: "IAM Policies",
  question:
    "Your Cloud Run application exposes a web UI that allows users to search for data on permitted Cloud Storage buckets. You granted the service account the appropriate IAM read permissions to search within the project's permitted buckets. You need to ensure that your application's underlying service account does not have access to storage buckets in unapproved projects. What should you do?",
  options: [
    {
      key: "A",
      text: "Configure a principal access boundary policy that specifies the list of projects that your service account should be able to access.",
      whyWrong: "",
    },
    {
      key: "B",
      text: "Create an IAM audit log alerting policy for projects that the service account should not be able to access.",
      whyWrong:
        "Audit logs and alerts only notify you after the access has already happened. They do not prevent the service account from reading buckets in unapproved projects, so they are a detective control, not the preventive one the question requires.",
    },
    {
      key: "C",
      text: "Generate a Policy Analyzer report that lists the Cloud Storage buckets that your service account should be able to access, and take appropriate remediation actions.",
      whyWrong:
        "Policy Analyzer shows who has access to what at a point in time, but it is a manual, one-off check. Anyone could later grant the service account access to a bucket in another project, and nothing would stop it until the next report.",
    },
    {
      key: "D",
      text: "Configure VPC Service Controls, and include your project and the projects that the service account should be able to access in the same perimeter.",
      whyWrong:
        "VPC Service Controls build perimeters around projects to prevent data exfiltration. They are designed to protect resources inside the perimeter, require planning for every service and project involved, and are much heavier to set up. They are not the direct way to limit which resources one specific principal is eligible to access.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because a principal access boundary (PAB) policy defines which resources a principal is eligible to access. You bind the policy to the service account and list the approved projects; even if someone later grants it a role on a bucket in another project, IAM denies the access because that project is outside the boundary. It is a preventive control that enforces the restriction centrally, without changing the IAM permissions the application needs on the permitted buckets.",
};

export default question;
