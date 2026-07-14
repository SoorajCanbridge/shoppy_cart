const sendSuccess = (res, statusCode, data, message) => {
  const payload = { success: true };

  if (message) {
    payload.message = message;
  }

  if (data !== undefined) {
    payload.data = data;
  }

  return res.status(statusCode).json(payload);
};

const sendError = (res, statusCode, message, errors) => {
  const payload = {
    success: false,
    message: message || 'An error occurred',
  };

  if (errors && errors.length > 0) {
    payload.errors = errors;
  }

  return res.status(statusCode).json(payload);
};

module.exports = { sendSuccess, sendError };
