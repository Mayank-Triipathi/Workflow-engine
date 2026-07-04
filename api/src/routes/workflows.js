const express = require("express");
const router = express.Router();
const workflowController = require("../controllers/workflowController.js");

router.post("/", workflowController.createWorkflow);
router.post("/:id/steps", workflowController.addStep);
router.get("/", workflowController.getWorkflows);
router.get("/dashboard", workflowController.getDashboard);
router.get("/:id", workflowController.getWorkflow);
router.delete("/:workflowId/steps/:stepId", workflowController.deleteStep);
router.delete("/:id", workflowController.deleteWorkflow);

module.exports = { router };