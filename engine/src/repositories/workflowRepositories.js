const {db} = require("../db/mysql");

async function getWorkflowIdFromInstance(id){

  const [rows] = await db.query(`
  SELECT workflow_id
  FROM workflow_instances
  WHERE id = ?
  `,[id]);

  return rows[0];
}


async function getNextStep(workflow_id,lastOrder){

  const [rows] = await db.query(`
  SELECT *
  FROM workflow_steps
  WHERE workflow_id = ?
  AND step_order > ?
  ORDER BY step_order
  LIMIT 1
  `,[workflow_id,lastOrder]);

  return rows[0];
}

async function markWorkflowRunningIfPending(id){
  await db.query(`
    UPDATE workflow_instances
    SET status='running'
    WHERE id=? AND status='pending'
  `,[id]);
}


async function completeWorkflow(id){

  await db.query(`
  UPDATE workflow_instances
  SET status='completed'
  WHERE id=?
  `,[id]);

}


async function failWorkflow(id){

  await db.query(`
  UPDATE workflow_instances
  SET status='failed'
  WHERE id=?
  `,[id]);

}

module.exports = {
  getWorkflowIdFromInstance,
  getNextStep,
  markWorkflowRunningIfPending,
  completeWorkflow,
  failWorkflow
};