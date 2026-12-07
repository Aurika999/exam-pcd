import type { QuizQuestion } from "./types";

const question: QuizQuestion = {
  id: 27,
  category: "Error Reporting",
  question:
    "You are developing a Java application on Compute Engine that is experiencing frequent exceptions. You want to quickly identify, diagnose, and manage these errors in a centralized and automated way. You need to implement a solution that provides detailed error reporting, including stack traces, grouping of similar errors while adhering to Google-recommended practices. What should you do?",
  options: [
    {
      key: "A",
      text: "Use the standard error (stderr) and standard output (stdout) logs of the application, and review the Compute Engine instance's serial console logs.",
      whyWrong:
        "Reading stdout, stderr and the serial console is a manual process on each VM. It is not centralized, does not group similar errors and does not alert you about new ones. The serial console is meant for boot and OS troubleshooting, not for application error management.",
    },
    {
      key: "B",
      text: "Use the Ops Agent to capture exception details in Cloud Logging. Format log entries to capture error events with Error Reporting.",
      whyWrong: "",
    },
    {
      key: "C",
      text: "Instrument the Java application using the Cloud Trace client library. Use the Cloud Trace console to filter for traces containing labels and attributes with relevant error messages.",
      whyWrong:
        "Cloud Trace measures request latency across services. It is not designed to collect stack traces, group similar exceptions or track error counts. Filtering traces for error labels is a manual workaround, not a centralized error management solution.",
    },
    {
      key: "D",
      text: "Configure the Ops Agent to capture exception details in Cloud Logging. Configure a Cloud Router to export logs to BigQuery. Use SQL queries and views to analyze logs.",
      whyWrong:
        "Cloud Router is a networking service for dynamic BGP routing; it cannot export logs (that is done with a log sink). Even with a sink, analyzing exceptions with your own SQL queries is manual work that Error Reporting already does automatically, including grouping and notifications.",
    },
  ],
  correctKey: "B",
  correctExplanation:
    "Option B is correct because the Ops Agent is Google's recommended agent for collecting logs and metrics from Compute Engine VMs and sends the application's logs to Cloud Logging. When the log entries containing exceptions are formatted correctly (for example with the stack trace in the message and an `ERROR` severity), Error Reporting detects them automatically. Error Reporting then groups similar errors, shows the full stack traces, counts how often each error occurs, and can notify you about new errors, giving you a centralized and automated way to manage exceptions.",
};

export default question;
