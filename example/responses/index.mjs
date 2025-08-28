export function sendResponse(statusCode, data) {
  const response = {
    statusCode: statusCode,
    body: JSON.stringify({ data }),
  };

  return response;
}
