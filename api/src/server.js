const express = require("express");
const { router: workflowRoutes } = require("./routes/workflows");
const { router: runRoutes } = require("./routes/runs");
const dotenv = require("dotenv");

dotenv.config();


// Resume any running workflows on server start
console.log("Resuming workflows...");

//giving access control to frontend http://localhost:5173/

const app = express();
app.use(express.json());
const cors = require("cors");
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true
}));


app.get("/", async (req, res) => {
  res.json({ message: "Workflow Engine API" });
});

app.use("/workflows", workflowRoutes);
app.use("/runs", runRoutes);

const port = process.env.server_port || 8000;

app.listen(port, () => {
  console.log(`🚀 Engine running on port ${port}`);
});