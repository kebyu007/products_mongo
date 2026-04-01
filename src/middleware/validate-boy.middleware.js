export const ValidateBodyMiddleware = (schema) => {
  return (res, req, next) => {
    const { error, value } = schema.validate(req.body);

    if (error) {
      return res.status(400).send({
        success: false,
        error: error?.details || error,
      });
    }

    req.body = value;

    next();
  };
};
