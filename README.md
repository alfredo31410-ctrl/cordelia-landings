# Cordelia Landings

Páginas de registro de Cordelia para clases gratuitas, construidas con Next.js App Router, TypeScript y Tailwind CSS. Cada campaña tiene su propio formulario de ActiveCampaign, página de gracias y grupo de WhatsApp.

## Desarrollo local

Con Node.js y npm instalados, ejecuta desde la raíz del repositorio

```sh
npm ci
npm run dev
```

El desarrollo local funciona sin variables de entorno. La rotación en producción requiere Redis. Abre la campaña directamente desde la tabla. La portada en `/` solo enlaza a ABC de Pensiones IMSS.

| Campaña | Formulario | Página de gracias |
| --- | --- | --- |
| [ABC de Pensiones IMSS](http://localhost:3000/cordelia-landings/abc-pensiones-imss) | 410 | `/cordelia-landings/abc-pensiones-imss/gracias?ac_success=1` |
| [Planear tu pensión](http://localhost:3000/cordelia-landings/planear-tu-pension) | 416 | `/cordelia-landings/planear-tu-pension/gracias?ac_success=1` |

## Asesor en Pensiones (CO-10)

[Landing del 6 de enero de 2027](http://localhost:3000/cordelia-landings/asesor-en-pensiones) · [Página de gracias](http://localhost:3000/cordelia-landings/asesor-en-pensiones/gracias)

En `app/cordelia-landings/asesor-en-pensiones/config.ts`, el formulario de ActiveCampaign es el 443. El formulario externo debe solicitar nombre, WhatsApp, correo y profesión e incluir los campos de atribución. Configura la redirección de éxito a `/cordelia-landings/asesor-en-pensiones/gracias?ac_success=1` en el mismo origen.

### Rotación de WhatsApp

El botón envía un POST a `/cordelia-landings/asesor-en-pensiones/gracias/grupo`. El proxy debe conservar el método y la respuesta 303. En `gracias/grupo/route.ts` se configuran los enlaces y el tamaño de bloque. Los clics 1–200 van al grupo 1, 201–400 al grupo 2 y 401–600 vuelven al grupo 1. Se cuentan solicitudes, no miembros confirmados.

En producción configura `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` de escritura en el servidor y vuelve a desplegar. También se admite el par `KV_REST_API_URL` y `KV_REST_API_TOKEN`. Redis incrementa un contador compartido por entorno y campaña. Sin conexión o configuración en producción se registra un error y se redirige al grupo 1 sin garantizar el conteo. En desarrollo sin Redis el contador vive en memoria y se reinicia con el proceso.

#### Conexión en Vercel

1. Vincula Upstash Redis al proyecto de Cordelia en Production. Comprueba que existe el par `KV_REST_API_URL` y `KV_REST_API_TOKEN` sin prefijos personalizados. Usa el token de escritura. No uses `NEXT_PUBLIC_` ni copies secretos al repositorio.
2. Para verificar desde un entorno con las variables disponibles, ejecuta `npm run check:redis` con Node 20.12 o posterior. También lee `.env.local`. Si las credenciales solo están en Vercel, puedes ejecutar `npm run check:redis && npm run build` como Build Command de ese entorno. Una prueba fallida detiene ese build.
3. Vuelve a desplegar. La prueba usa SET e INCR sobre una clave temporal con caducidad de 60 segundos, sin cambiar los grupos. Una prueba local no valida las variables del despliegue.
4. Para consultar el total de producción sin sumar clics, ejecuta `GET cordelia:co10:2027-01:whatsapp:production` en Redis. La clave aparece con el primer clic. Mantén activas las variables del sistema de Vercel para distinguir Preview de Production.

Al terminar la clase, cambia `closed` a `true` y vuelve a desplegar para sustituir el registro por el aviso de clase finalizada.

## Cómo actualizar una campaña

- En `app/cordelia-landings/<campaña>/config.ts`, revisa la fecha, el horario y el enlace de WhatsApp. Edita la presentación en `page.tsx` y la confirmación en `gracias/page.tsx`.
- Guarda las imágenes en `public/cordelia-landings/<campaña>/` y usa rutas públicas sin el prefijo `public`.
- El formulario 410 se define en `components/forms/ActiveCampaignAbcPensionesForm.tsx`. Si cambia, revisa también el prefijo de confirmación en `registration-adapter.ts`. El formulario 416 se configura con `activeCampaignFormId` en el archivo de configuración de su campaña.

## Registro y medición

Configura en ActiveCampaign la redirección de éxito de cada formulario con el origen público de la landing seguido de la ruta de gracias de la tabla. Conserva `?ac_success=1` y abre la confirmación en la misma pestaña. Si cambia el protocolo, el dominio, el subdominio o el puerto, la página de gracias pierde acceso al `sessionStorage` del registro.

Meta Pixel usa el identificador de `lib/tracking/config.ts`. Ambas campañas envían los siguientes eventos.

| Evento | Cuándo se envía |
| --- | --- |
| `PageView` | Al abrir la landing o la página de gracias. |
| `ViewContent` | Al abrir la landing. |
| `Lead` | Al llegar con `ac_success=1` y una confirmación pendiente de esa campaña de hasta 30 minutos. La página consume la confirmación para evitar duplicados al recargar. |
| `JoinGroupIntent` | Al pulsar el enlace de WhatsApp. El clic no confirma el ingreso al grupo. |

La clave `cordelia_traffic` de `sessionStorage` conserva las cinco UTM estándar, `fbclid`, `campaign_id`, `adset_id`, `ad_id` y `placement`. Los formularios intentan completar los campos 7 a 11 de ActiveCampaign con origen, medio, campaña, contenido y término, en ese orden.

## Validación y despliegue

1. Ejecuta `npm run lint`, `npm run typecheck` y `npm run build`. Usa `npm start` para probar la compilación local.
2. Si el proyecto se sirve detrás de un proxy, verifica que enrute `/cordelia-landings/*` y `/cordelia-landings-static/_next/static/*` al despliegue de Cordelia. El segundo prefijo viene de `assetPrefix` en `next.config.ts`. Conserva las rutas y los parámetros de consulta.
3. Antes de lanzar cada campaña, verifica las imágenes, los estilos y el formulario en el dominio público. Haz un registro de prueba con UTM, comprueba los campos en ActiveCampaign y confirma que Meta recibe un solo `Lead` incluso al recargar la página de gracias.
