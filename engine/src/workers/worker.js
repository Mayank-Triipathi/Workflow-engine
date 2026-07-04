const { Worker } = require("bullmq");
const {connection} = require("../redis/connection");
const {executeWorkflow} = require("../services/workflowExecutor");

const worker = new Worker(
  "workflowQueue",
  async job => {

    const { workflow_instance_id } = job.data;

    console.log("Processing:", workflow_instance_id);

    try {
      await executeWorkflow(workflow_instance_id);
    } catch (err) {
      console.error("Execution error:", err);
      throw err;
    }

  },
  { connection, concurrency: 5 } 
  // Node switches between them while waiting for I/O.
// So concurrency is not true CPU parallelism, but it still gives parallel progress.
);

worker.on("completed", job => {
  console.log("Job completed:", job.id);
});

worker.on("failed", (job, err) => {
  console.error("Job failed:", err);
});

worker.on("error", err => {
  console.error("Worker error:", err);
});

module.exports = { worker };