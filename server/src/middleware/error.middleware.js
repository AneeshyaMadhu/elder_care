// import ApiError from "../utils/ApiError.js";

// const errorHandler = (err, req, res, next) => {
//   let error = err;

//   if (!(error instanceof ApiError)) {
//     const statusCode = error.statusCode || 500;
//     const message = error.message || "Internal Server Error";
//     error = new ApiError(statusCode, message, [], err.stack);
//   }

//   const response = {
//     ...error,
//     message: error.message,
//     ...(process.env.NODE_ENV === "development" ? { stack: error.stack } : {}),
//   };

//   res.status(error.statusCode).json(response);
// };

// export { errorHandler };


import ApiError from "../utils/ApiError.js";

const errorHandler = (err, req, res, next) => {
  console.error("========== SERVER ERROR ==========");
  let error = err;

  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || 500;
    const message = error.message || "Internal Server Error";
    error = new ApiError(statusCode, message, [], err.stack);
  }

  const response = {
    ...error,
    message: error.message,
    ...(process.env.NODE_ENV === "development" ? { stack: error.stack } : {}),
  };

  res.status(error.statusCode).json(response);
};

export { errorHandler };