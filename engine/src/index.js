console.log("Engine started");
const dotenv = require("dotenv");
dotenv.config();

// start worker
require("./workers/worker");

// resume workflows on startup
const { resumeWorkflows } = require("./recovery/resumeWorkflows");

resumeWorkflows();
console.log("✅ Connected to MySQL");