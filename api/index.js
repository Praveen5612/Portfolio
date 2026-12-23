// Vercel entry point. If the backend fails to start (usually a missing or invalid environment
// variable), answer every request with the reason instead of Vercel's generic
// FUNCTION_INVOCATION_FAILED page. Only variable names and paths are shown, never values.
let handler;
try {
  ({ default: handler } = await import('../backend/src/app.js'));
} catch (err) {
  console.error('Backend failed to start:', err);
  const body = JSON.stringify({ success: false, message: 'Server configuration error', detail: err.message });
  handler = (req, res) => {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(body);
  };
}

export default handler;
