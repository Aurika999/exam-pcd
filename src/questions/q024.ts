import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 24,
  category: "Cloud Storage Security",
  question:
    "You are developing a secure document sharing platform. The platform allows users to share documents with other users who may be external to their organization. Access to these documents should be revoked after a configurable time period. The documents are stored in Cloud Storage. How should you configure Cloud Storage to support this functionality?",
  options: [
    {
      key: "A",
      text: "Apply access control list (ACL) permissions to the Cloud Storage bucket.",
      whyWrong:
        "ACLs grant access to specific accounts, but the access has no expiration: you would have to build your own process to remove it later. External users would also need Google accounts, and Google recommends uniform bucket-level access instead of ACLs.",
    },
    {
      key: "B",
      text: "Grant the Storage Object Viewer IAM role to all authenticated users.",
      whyWrong:
        "`allAuthenticatedUsers` means anyone with any Google account, so every document in the bucket would effectively become public to the whole internet. There is no per-document control and no automatic expiration.",
    },
    {
      key: "C",
      text: "Create signed policy documents on the Cloud Storage bucket.",
      whyWrong:
        "Signed policy documents control what users are allowed to upload through HTML form POST requests (for example file size and content type). They are for uploads, not for sharing existing documents for reading.",
    },
    {
      key: "D",
      text: "Generate a signed URL for each document the user wants to share.",
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because a signed URL gives time-limited access to one specific object to anyone who has the link, without needing a Google account or any IAM permission. The application signs the URL with a service account's credentials and sets an expiration time (up to 7 days with V4 signing), which matches the configurable sharing period: once it expires, the link stops working automatically. Each document is shared individually and the bucket itself stays private.",
};

export default question;
