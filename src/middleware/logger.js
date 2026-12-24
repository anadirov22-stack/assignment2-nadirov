function logger(req, res, next) {
  const started = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const duration = Date.now() - started;
    console.log(
      `[${timestamp}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );
  });

  next();
}

module.exports = logger;
