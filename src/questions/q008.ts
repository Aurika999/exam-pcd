import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 8,
  category: "Cloud Run Deployment",
  question:
    "You are migrating a legacy Node.js web application to Cloud Run to take advantage of serverless scaling. You want to automate the deployment process, but your team lacks experience writing Dockerfiles and wants to avoid manually maintaining container image configurations. You need to deploy the application to Cloud Run directly from the application's source directory using a streamlined approach. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Write a `cloudbuild.yaml` file with a step to run `npm run build`.",
        "Configure a Cloud Build trigger to push the resulting artifact directly to Cloud Run.",
      ],
      whyWrong:
        "Cloud Run only runs container images, so the output of `npm run build` (JavaScript files, not an image) cannot be pushed to Cloud Run directly. You would still need a step that packages the app into a container, plus a separate deploy step, and you would have to write and maintain the `cloudbuild.yaml` yourself. That is neither the streamlined approach nor a working one as described.",
    },
    {
      key: "B",
      text: "Execute `gcloud run deploy --source .` in the application directory to automatically build the container image using Google Cloud buildpacks and deploy it.",
      whyWrong: "",
    },
    {
      key: "C",
      text: [
        "Execute `gcloud builds submit --pack image=[IMAGE_NAME]` in the source directory to build the image.",
        "Then execute `gcloud run deploy --image=[IMAGE_NAME]` to deploy the application.",
      ],
      whyWrong:
        "This also uses buildpacks, so it works without a Dockerfile, but it splits the job into two separate commands and makes you name and manage the image yourself. `gcloud run deploy --source .` does both the build and the deployment in a single step, which is the more streamlined approach the question asks for.",
    },
    {
      key: "D",
      text: [
        "Execute `gcloud app deploy` in the source directory to push the code to App Engine.",
        "Configure a serverless VPC access connector to route traffic to Cloud Run.",
      ],
      whyWrong:
        "`gcloud app deploy` deploys the application to App Engine, a different service, not to Cloud Run. A Serverless VPC Access connector lets serverless services reach resources in a VPC; it does not deploy code or route user traffic from App Engine to Cloud Run. This adds an extra platform and does not meet the goal.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because `gcloud run deploy --source .` deploys straight from the source directory in a single command. If there is no Dockerfile, it uses Google Cloud buildpacks, which detect that the project is a Node.js app (from `package.json`), choose the right runtime and build a secure container image automatically. Cloud Build runs the build, the image is stored in Artifact Registry, and the new revision is deployed to Cloud Run. The team never has to write or maintain a Dockerfile, and the same command is easy to automate in a CI/CD pipeline.",
};

export default question;
