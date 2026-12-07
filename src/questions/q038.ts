import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 38,
  category: "API Performance",
  question:
    "Your ecommerce application has a rapidly growing user base, and it is experiencing performance issues due to excessive requests to your backend API. Your team develops and manages this API. The Cloud SQL backend database is struggling to handle the high demand, leading to latency and timeouts. You need to implement a solution that optimizes API performance and improves user experience. What should you do?",
  options: [
    {
      key: "A",
      text: [
        "Use Apigee to expose your API.",
        "Use Memorystore for Redis to cache frequently accessed data.",
        "Implement exponential backoff in the application to retry failed requests.",
      ],
      whyWrong: "",
    },
    {
      key: "B",
      text: [
        "Use Apigee to expose your API.",
        "Implement rate limiting and access control policies in Apigee to control API traffic.",
        "Use Pub/Sub to queue requests to prevent database overload.",
      ],
      whyWrong:
        "Rate limiting protects the backend by rejecting requests, which makes the experience worse for a growing user base instead of better. Queuing requests in Pub/Sub makes processing asynchronous, which does not suit user-facing reads that need an immediate response. Neither option reduces the load on Cloud SQL for frequently read data.",
    },
    {
      key: "C",
      text: [
        "Use Cloud Load Balancing to expose your API.",
        "Use Cloud CDN in front of the load balancer to cache responses.",
        "Implement exponential backoff to retry failed requests.",
      ],
      whyWrong:
        "Cloud CDN caches public, static or rarely changing content at the edge. Ecommerce API responses are often personalized or change frequently (prices, stock, carts), so they are poor candidates for CDN caching, and the database load would remain.",
    },
    {
      key: "D",
      text: [
        "Use Cloud Load Balancing to expose your API.",
        "Increase the memory for the database instances to handle more concurrent requests.",
        "Implement a custom rate-limiting mechanism in your application code to control API requests.",
      ],
      whyWrong:
        "Adding memory to the database only delays the problem as the user base keeps growing, and it increases costs. Building your own rate limiting in the application is extra work and rejects users' requests instead of serving them faster.",
    },
  ],
  correctKey: "A",
  correctExplanation:
    "Option A is correct because it addresses the cause of the problem. Memorystore for Redis caches frequently accessed data in memory, so most reads are served in milliseconds without touching Cloud SQL, which removes the pressure on the database and reduces latency. Apigee exposes and manages the API, with analytics, security and the ability to add caching or traffic policies. Exponential backoff makes the application retry failed requests with increasing delays, which handles temporary errors gracefully without overloading the backend further.",
};

export default question;
