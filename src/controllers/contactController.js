exports.sendMessage = async (req, res) => {
  // For now just log; in production integrate email service or ticketing
  try {
    const { name, email, message, platform } = req.body;
    console.log("Contact message", { name, email, message, platform });
    res.json({ message: "Message received" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
