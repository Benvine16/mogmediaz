const { clearCookie, json } = require("../../lib/auth-security");

module.exports = function handler(req, res) {
  if (req.method !== "POST") {
    return json(res, 405, {
      message: "Method not allowed."
    });
  }

  try {
    clearCookie(res, "mog_owner_session");

    return json(res, 200, {
      authenticated: false,
      message: "Logged out successfully."
    });
  } catch (error) {
    console.error("Logout API error:", error);

    return json(res, 500, {
      message: "The server could not complete logout."
    });
  }
};