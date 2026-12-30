/**
 * GET /public/info
 */
function getPublicInfo(req, res) {
  return res.status(200).json({
    message: 'Welcome stranger! This info is public.',
  });
}

module.exports = {
  getPublicInfo,
};
