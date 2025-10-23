const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async (name, email, shortToken) => {
  const html = `
    <p>Hello <strong>${name}</strong>,</p>
    <p>Your verification code is:</p>
    <p style="font-size:18px;font-weight:700">${shortToken}</p>
    <p>This code will expire in 15 minutes.</p>
  `;

  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: 'Your verification code',
    html: html,
  });
};

module.exports = { sendEmail };