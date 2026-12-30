/**
 * GET /protected/profile
 */
function getProfile(req, res) {
  return res.status(200).json({
    id: req.user.id,
    email: req.user.email,
    created_at: req.user.created_at,
  });
}

/**
 * GET /protected/dashboard
 */
function getDashboard(req, res) {
  return res.status(200).json({
    message: `Welcome to your dashboard, ${req.user.email}!`,
    userId: req.user.id,
  });
}

module.exports = {
  getProfile,
  getDashboard,
};
