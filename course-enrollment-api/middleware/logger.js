const logger = (req, res, next) => {
    console.log(`Request: ${req.methode} ${req.path}`);
    next();
}

module.exports = logger;