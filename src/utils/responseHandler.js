// utils/responseHandler.js
class ResponseHandler {
  constructor(res, statusCode, message, data = null) {
    this.res = res;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }

  send() {
    const response = {
      success: this.statusCode >= 200 && this.statusCode < 300,
      message: this.message,
      ...(this.data && { data: this.data })
    };
    
    return this.res.status(this.statusCode).json(response);
  }
}

export default ResponseHandler;