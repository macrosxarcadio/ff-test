import mercadopago from "mercadopago";

// Configuración con tu Access Token (se carga en Variables de Entorno de Netlify)
mercadopago.configurations.setAccessToken(process.env.MP_ACCESS_TOKEN);

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { title, unit_price, quantity = 1, payer_email } = JSON.parse(event.body);

    const preference = {
      items: [
        {
          title: title || "Compra desde Netlify",
          quantity: Number(quantity),
          currency_id: "ARS",
          unit_price: Number(unit_price),
        },
      ],
      payer: payer_email ? { email: payer_email } : undefined,
      back_urls: {
        success: `${event.headers.origin || 'https://tu-dominio.netlify.app'}/success`,
        failure: `${event.headers.origin || 'https://tu-dominio.netlify.app'}/failure`,
        pending: `${event.headers.origin || 'https://tu-dominio.netlify.app'}/pending`,
      },
    };

    const response = await mercadopago.preferences.create(preference);

    return {
      statusCode: 200,
      body: JSON.stringify({
        ok: true,
        init_point: response.body.init_point,
        preference_id: response.body.id,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, error: err.message }),
    };
  }
}
