const {db} = require("../db/mysql");
const { workflowQueue } = require("../queues/workflowQueue");

const resumeWorkflows = async() =>{

    const [instances] = await db.query(`
        SELECT id
        FROM workflow_instances
        WHERE status IN ('pending','running')
    `);
    if(!instances.length) {
        console.log("No running workflows to recover");
        return;
    }

    for (const instance of instances) {

        const workflow_instance_id = instance.id;

        console.log("Recovering workflow:", workflow_instance_id);

        await workflowQueue.add("workflowQueue", {
            workflow_instance_id
        });

    }

}

module.exports = {resumeWorkflows};