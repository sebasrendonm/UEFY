# Historial (datos simulados)

Aplicación web móvil (Next.js, TypeScript, Tailwind CSS) que muestra un historial **inventado** de una cerradura inteligente.
No se conecta a cerraduras reales, no usa datos biométricos y no necesita servicios externos ni APIs de pago.

## Instalación

Requisito: Node.js 22.6 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando | Función |
|---|---|
| `npm run build` | Compilación de producción |
| `npm start` | Servir la compilación |
| `npm test` | Comprobar los datos sintéticos |
| `npm run typecheck` | Revisar tipos (ejecutar después de `build`) |

## Despliegue en Vercel

**Desde GitHub**
1. Sube esta carpeta a un repositorio.
2. En vercel.com: **Add New → Project** e importa el repositorio.
3. Vercel detecta Next.js. No hacen falta variables de entorno. Pulsa **Deploy**.

**Desde la terminal**
```bash
npx vercel          # vista previa
npx vercel --prod   # producción
```

## Estructura

```
app/          layout, página y estilos
components/   calendario, filtros, tarjetas, navegación y vistas
lib/          tipos, datos sintéticos, fechas y localStorage
tests/        pruebas de los datos
```

## Datos

`lib/data.ts` genera los eventos con una semilla fija (siempre son iguales) y añade casos límite a mano:
PIN incorrecto, puerta entreabierta, cerradura atascada, conexión perdida, batería baja y alerta de manipulación.
Rango: 5/12/2026 00:00 a 16/12/2026 03:56.

Escenario ficticio (puerta principal): apertura 12/12 12:46, cierre 13/12 00:10, apertura 13/12 17:00.

Las fechas anteriores al 5/12/2026 muestran una carga de 2 segundos y el aviso de que no hay registros.

## localStorage

Claves `lockdemo:v1:tab`, `lockdemo:v1:date` y `lockdemo:v1:filter`. Los eventos no se pueden editar.

## Aviso

Mantén la etiqueta «Datos simulados». Estos datos no son registros reales y no deben presentarse como tales.
