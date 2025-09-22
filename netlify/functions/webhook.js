export async function handler(event) {
  try {
    const data = JSON.parse(event.body);
    console.log("Webhook recibido:", data);

    return { statusCode: 200, body: "OK" };
  } catch (err) {
    return { statusCode: 500, body: err.message };
  }
}
