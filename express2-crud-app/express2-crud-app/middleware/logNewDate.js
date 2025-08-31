const newDate = (req, res, next) => {
  req.receivedAt = new Date();
  console.log(`this request was received at:" ${req.receivedAt}`)
  next()
};

module.exports = newDate;
