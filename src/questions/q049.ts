import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 49,
  category: "Cloud Run Source Deployments",
  question:
    "You are developing an application and deploying a Cloud Run service from Python source code that uses Cloud Run's automated container building workflow. You are packaging JPEG images within your Cloud Run application deployed from source code. You notice that when updating an image, the web browser is displaying the prior version of the image instead of the latest image. You notice that all files have a modification time of Jan 1, 1980. How should you resolve this?",
  options: [
    {
      key: "A",
      text: "Change the format of the images from JPEG to PNG.",
      whyWrong:
        "The image format has nothing to do with caching. PNG files built the same way would also get the Jan 1, 1980 modification time, so browsers would keep showing old versions.",
    },
    {
      key: "B",
      text: "Ensure that the `Access-Control-Allow-Origin` header includes the correct domain name for your application.",
      whyWrong:
        "`Access-Control-Allow-Origin` is a CORS header that controls which other websites may read your resources. It does not affect browser caching or whether the browser loads a newer version of an image.",
    },
    {
      key: "C",
      text: "Configure a Cloud Run continuous git deployment from Cloud Build.",
      whyWrong:
        "Continuous deployment still builds the container with the same buildpacks, so the files would still have the 1980 timestamp. It changes when you deploy, not how the images are cached.",
    },
    {
      key: "D",
      text: "Configure your application to not send `etag` and `Last-Modified` HTTP headers when serving images.",
      whyWrong: "",
    },
  ],
  correctKey: "D",
  correctExplanation:
    "Option D is correct because Cloud Run's source deployments use Google Cloud buildpacks, which set every file's modification time to Jan 1, 1980 to make builds reproducible. Web frameworks usually derive the `Last-Modified` header, and often the `ETag`, from the file's modification time and size, so an updated image can look unchanged. The browser sends a conditional request, the server answers that nothing changed, and the old cached image is shown. Not sending these headers (or using content-based ETags or versioned file names) makes the browser load the latest image.",
};

export default question;
