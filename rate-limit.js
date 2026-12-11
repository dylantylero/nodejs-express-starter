const rateLimit = require("express-rate-limit");
module.exports = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  message: { error: "Too many requests" }
});
