import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 46,
  category: "Client Libraries & Pagination",
  question:
    "You are developing a Python application. You need the application to retrieve all non-deprecated OS custom image names and descriptions from Google Cloud. Your organization has a very large number of images. You want to follow Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Send a single `instances.aggregatedList` request with a `status != DEPRECATED` filter to the Compute Engine API.",
      whyWrong:
        "`instances.aggregatedList` lists VM instances, not images, and instances do not have a DEPRECATED status. It also uses a single request, which would not return all results when there are many.",
    },
    {
      key: "B",
      text: "Send a single `images.list` request with a `deprecated.state != DEPRECATED` filter to the Compute Engine API.",
      whyWrong:
        "The API call and filter are right, but list responses are paginated (up to 500 results per page). With a very large number of images, a single request only returns the first page, so images would be missing unless you also follow the `nextPageToken`.",
    },
    {
      key: "C",
      text: "Use the Cloud Client Library to send a `ListImagesRequest` request with a `deprecated.state != DEPRECATED` filter. Iterate through the result.",
      whyWrong: "",
    },
    {
      key: "D",
      text: "Send a single `images.list` request to the Compute Engine API. Filter the response to remove the deprecated images.",
      whyWrong:
        "Filtering on the client downloads data you do not need, and a single request still only returns the first page of results. Server-side filtering with pagination is more efficient and complete.",
    },
  ],
  correctKey: "C",
  correctExplanation:
    "Option C is correct because Google recommends using the Cloud Client Libraries, which handle authentication, retries and pagination for you. In Python, `ImagesClient.list()` with a `ListImagesRequest` returns a pager: when you iterate through it, the library automatically requests the next pages using the page token, so you get every image even when there are a very large number of them. The `deprecated.state != DEPRECATED` filter is applied on the server, so only the images you need are returned.",
};

export default question;
