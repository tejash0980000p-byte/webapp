module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed. Use POST." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const {
      channel = "Email",
      recipient = "",
      subject = "Aadya AC Party Hall Notification",
      message = "",
      bookingId = ""
    } = body;

    if (!recipient || !message) {
      return res.status(400).json({
        success: false,
        error: "Both 'recipient' and 'message' are required."
      });
    }

    const messageId = `MSG-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;

    return res.status(200).json({
      success: true,
      httpStatus: 200,
      messageId,
      channel,
      recipient,
      subject,
      bookingId,
      provider: channel === "Email" ? "Aadya SMTP / REST Gateway" : channel === "SMS" ? "Aadya SMS Gateway API" : "WhatsApp Business API",
      deliveredAt: new Date().toISOString(),
      echo: { message }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message || "Internal Server Error"
    });
  }
};
