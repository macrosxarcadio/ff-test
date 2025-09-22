# 🛍️ Boilerplate Netlify + MercadoPago

Un boilerplate completo para crear un sitio de e-commerce con Netlify y MercadoPago.

## 🚀 Características

- ✅ Frontend simple con HTML, CSS y JavaScript
- ✅ Función serverless para crear preferencias de MercadoPago
- ✅ Webhook para notificaciones de pago
- ✅ Diseño responsive y moderno
- ✅ Configuración lista para deploy en Netlify

## 📁 Estructura del Proyecto

```
my-netlify-site/
├── netlify.toml              # Configuración de Netlify
├── netlify/functions/
│   ├── create_preference.js  # Función para crear preferencias
│   └── webhook.js           # Webhook para notificaciones
├── public/
│   └── index.html           # Landing page
├── package.json             # Dependencias
└── README.md               # Este archivo
```

## 🛠️ Instalación

1. **Clona o descarga el proyecto**
2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno en Netlify:**
   - Ve a tu dashboard de Netlify
   - Site settings → Environment variables
   - Agrega: `MP_ACCESS_TOKEN` con tu token de MercadoPago

## 🚀 Deploy

### Opción 1: Deploy automático desde Git
1. Conecta tu repositorio con Netlify
2. Netlify detectará automáticamente la configuración

### Opción 2: Deploy manual
```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

## 🔧 Configuración

### Variables de Entorno Requeridas

En el dashboard de Netlify, configura:

- `MP_ACCESS_TOKEN`: Tu Access Token de MercadoPago (producción o sandbox)

### URLs de Retorno

Actualiza las URLs en `create_preference.js`:

```javascript
back_urls: {
  success: "https://tu-dominio.netlify.app/success",
  failure: "https://tu-dominio.netlify.app/failure", 
  pending: "https://tu-dominio.netlify.app/pending",
}
```

## 🧪 Testing

Para probar localmente:

```bash
# Instalar dependencias
npm install

# Ejecutar servidor local
netlify dev
```

## 📝 Personalización

### Cambiar el Producto

Edita el objeto en `index.html`:

```javascript
body: JSON.stringify({ 
  title: "Tu Producto", 
  unit_price: 2000,
  quantity: 1,
  payer_email: "cliente@ejemplo.com"
})
```

### Agregar Múltiples Productos

Modifica la función `create_preference.js` para manejar arrays de items.

## 🔗 Enlaces Útiles

- [Documentación de MercadoPago](https://www.mercadopago.com.ar/developers)
- [Documentación de Netlify Functions](https://docs.netlify.com/functions/overview/)
- [Netlify CLI](https://docs.netlify.com/cli/get-started/)

## 📄 Licencia

MIT
