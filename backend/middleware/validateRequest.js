// module.exports = (req, res, next) => {
//   const data = req.body;
//   if (!data || !data.device) {
//     return res.status(400).json({ error: "Missing 'device' field in request body" });
//   }

//   const device = data.device;
//   if (!device.phoneNumber && !device.ipv4Address && !device.ipv6Address && !device.networkAccessIdentifier) {
//     return res.status(400).json({
//       error: "At least one identifier (phoneNumber, ipv4Address, ipv6Address, networkAccessIdentifier) must be provided",
//     });
//   }

//   next();
// };

module.exports = (req, res, next) => {
  const data = req.body;
  if (!data || !data.device) {
    return res.status(400).json({ error: "Missing 'device' field in request body" });
  }

  const device = data.device;
  if (!device.phoneNumber && !device.ipv4Address && !device.ipv6Address && !device.networkAccessIdentifier) {
    return res.status(400).json({
      error: "At least one identifier must be provided",
    });
  }

  next();
};
