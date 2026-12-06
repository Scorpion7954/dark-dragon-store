# Publicar Dark Dragon Store gratis (guía inicial)

## Servicios propuestos
- **Cloudflare Pages**: publica los archivos estáticos y entrega una dirección gratuita `*.pages.dev`.
- **Supabase Free**: base de datos PostgreSQL, autenticación y almacenamiento para el catálogo y administración.

En las páginas oficiales se describen los límites y condiciones vigentes:
- Cloudflare Pages: https://developers.cloudflare.com/pages/
- Supabase precios: https://supabase.com/pricing

Los planes gratuitos tienen límites y pueden cambiar. Supabase Free puede pausar proyectos con baja actividad; no incluye copias de seguridad automáticas según su tabla de planes. No lo tomes como único respaldo de datos de un negocio en producción.

## Publicación inicial de la web estática
1. Crear una cuenta en Cloudflare.
2. Entrar a Workers & Pages y crear un proyecto Pages.
3. Para una primera prueba, subir los archivos del sitio (index.html, styles.css, app.js, admin.html, admin.js, manifest.webmanifest, sw.js y carpeta assets).
4. Cloudflare entrega una URL `nombre-elegido.pages.dev`.
5. Abrir esa URL desde Android y computadora y probar el diseño.

Para mantener actualizaciones cómodas, después conviene conectar un repositorio GitHub a Pages. No hace falta comprar dominio para esta etapa.

## Base de datos y administración compartida
1. Crear un proyecto en Supabase.
2. Abrir SQL Editor y ejecutar `supabase/schema.sql`.
3. Configurar autenticación por email y crear el usuario administrador.
4. Asignar el rol `admin` en `app_metadata` desde un entorno confiable / panel seguro. No permitir que el propio usuario se otorgue ese rol desde la web.
5. Conectar el frontend con la URL del proyecto y la clave pública `anon` (nunca la `service_role`).
6. Implementar login, CRUD de productos, gestión de órdenes y Edge Functions para solicitudes públicas y seguimiento.

## Seguridad
- No publicar contraseñas, tokens privados ni la clave `service_role` en archivos JavaScript.
- No permitir que el público consulte directamente datos de clientes, ventas o reparaciones.
- El seguimiento público debe responder solo con información mínima y validar el código en el servidor.
- Antes de cobrar online, validar el importe y el stock en el servidor y crear el pago mediante una integración segura con el proveedor de pagos.
- Configurar políticas de privacidad, términos, cambios/devoluciones y datos de contacto antes de abrir ventas.

## Estado actual del prototipo
La tienda que acompaña este archivo todavía usa datos locales del navegador para el catálogo y carrito. La base SQL es la estructura preparada para migrar a datos compartidos; no implica que el sitio ya esté conectado a Supabase ni que el panel esté protegido.
