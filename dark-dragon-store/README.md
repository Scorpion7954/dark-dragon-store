# Dark Dragon Store — prototipo inicial

Sitio web adaptable a celulares y computadoras, con estética negro/rojo y funciones iniciales:
- Catálogo por categorías.
- Carrito de compras.
- Consulta de pedido por WhatsApp.
- Sección de servicio técnico.
- Pantalla de seguimiento (demostrativa).
- Panel local para agregar y quitar productos.
- Base de PWA y caché offline.

## Cómo probar
Abrí `index.html` en un navegador para revisar la vista. Para probar la instalación PWA y el service worker, publicá el sitio en un hosting con HTTPS o ejecutá un servidor local.

## Configuración pendiente
1. En `app.js`, cambiá `WHATSAPP_NUMBER` por tu número con código de país y área, sin `+`, espacios ni guiones.
2. Reemplazá los productos y precios de ejemplo desde `admin.html` o editando `defaultProducts`.
3. Agregá fotos reales, logo final, dirección, horarios y políticas comerciales.

## Importante antes de vender
Este paquete es un prototipo frontend. El panel guarda cambios solamente en el navegador local. No tiene todavía base de datos, cuentas seguras, control de stock compartido, pasarela de pago ni seguimiento real. Para publicar una tienda operativa con carrito y pagos se debe conectar un backend/base de datos y un proveedor de pagos (por ejemplo, Mercado Pago), además de configurar seguridad, privacidad y condiciones de venta.

## Dominio
No necesitás comprar el dominio para empezar. Primero se puede probar y publicar en una dirección temporal del hosting; después se conecta el dominio propio.


## Siguiente etapa: hosting y datos compartidos
Consultar `docs/PUBLICACION-GRATUITA.md` y `supabase/schema.sql`. La base SQL define el modelo inicial y políticas de acceso, pero el frontend aún requiere integración y autenticación antes de usarlo con datos reales.
