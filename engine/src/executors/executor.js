const sendEmail = async (context) => {
  const { previousOutputs } = context;

  const userData = previousOutputs["fetchUser"];

  return {
    emailSentTo: userData.email,
    timestamp: Date.now()
  };
};

const step1 = async (context) => {
  console.log("Executing Step 1 with context:", context);
  return { step1Data: "Data from step 1" };
};

const step2 = async (context) => {
  console.log("Executing Step 2 with context:", context);
  return { step2Data: "Data from step 2" };
};

module.exports = {sendEmail, step1, step2};