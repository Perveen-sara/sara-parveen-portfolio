const Contact = require("../models/Contact");
const sendContactNotification = require("../utils/sendEmail");

async function createContact(req, res, next) {
  try {
    // Honeypot field: normal visitors never see or fill this input.
    if (req.body.website) {
      return res.status(200).json({ success: true, message: "Thanks for reaching out." });
    }

    const { name, email, subject, message } = req.body;
    const savedContact = await Contact.create({ name, email, subject, message });

    let emailSent = false;
    try {
      emailSent = await sendContactNotification(savedContact);
    } catch (mailError) {
      console.error("Email notification failed:", mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Your message has been received. Thank you!",
      emailNotificationSent: emailSent
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { createContact };
