// Middleware to measure and log response time in milliseconds
module.exports = (req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const end = process.hrtime.bigint();
    const ms = Number(end - start) / 1e6;
    console.log(`[ResponseTime] ${req.method} ${req.originalUrl} - ${ms.toFixed(2)} ms`);
  });
  next();
};
