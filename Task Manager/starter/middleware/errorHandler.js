const { CustomAPIError ,createCustomError } = require('../errors/custom-error');
const errorHandlerMiddleware = (err, req, res, next) => {
   if (err instanceof CustomAPIError) {
        return res.status(err.statusCode).json({ message: err.message });
    }
    res.status(500).json({ message: 'Internal Server Error', error: err.message });
};

module.exports = errorHandlerMiddleware; 