const SibApiV3Sdk = require("sib-api-v3-sdk");

const sendEmail = async (to, subject, text) => {
  const defaultClient = SibApiV3Sdk.ApiClient.instance;
  const apiKey = defaultClient.authentications["api-key"];
  apiKey.apiKey = process.env.BREVO_API_KEY;

  const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

  const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
  sendSmtpEmail.to = [{ email: to }];
  sendSmtpEmail.sender = { name: "Carbon Tracker", email: "cambayyves4@gmail.com" };
  sendSmtpEmail.subject = subject;
  sendSmtpEmail.textContent = text;

  console.log("Sending email to:", to, "subject:", subject);
  const info = await apiInstance.sendTransacEmail(sendSmtpEmail);
  console.log("Brevo API response:", JSON.stringify(info));
  return info;
};

module.exports = sendEmail;
