# RE/MAX Victoria — Portal Inmobiliario

Portal web para RE/MAX Victoria, oficina 449 en Durango, México. Permite consultar, filtrar y visualizar propiedades en venta y renta a través de la API de RE/MAX México.

## Desarrolladores

- **Omar Alvarez Barraza**
- **Mariana Nuñez de la Hoya**

---

## Stack

- **Frontend:** HTML, CSS, JavaScript (vanilla)
- **Backend:** Node.js + Express
- **Proxy:** Nginx
- **Process manager:** PM2

## Estructura del proyecto

```
remox-aws/
├── backend/
│   ├── src/
│   │   └── server.js       # Servidor Express + proxy hacia RE/MAX API
│   └── package.json
├── frontend/
│   └── public/
│       ├── index.html
│       ├── propiedades.html
│       ├── property-detail.html
│       ├── contacto.html
│       ├── nom247.html
│       ├── carta-derechos.html
│       ├── styles.css
│       ├── property-detail.css
│       ├── app.js
│       └── img/
├── nginx/
│   └── default.conf        # Configuración Nginx
└── README.md
```
