# Senderos — adaptación para Angular 17

Proyecto educativo basado en la guía **Rutas en Angular 22 – Proyecto Senderos**, adaptado a Angular 17.3.x.

## Versiones detectadas en el computador

- Node.js: 22.15.0
- npm: 11.8.0
- Angular CLI global: 17.3.17
- Angular del proyecto: 17.3.12
- TypeScript del proyecto: 5.4.5

> Importante: Angular 17 no declara compatibilidad oficial con Node 22. Esta adaptación conserva la versión de CLI instalada, pero no puede garantizarse que funcione en ese equipo con Node 22.15.0. La guía original exige Angular 22 y Node 22.22.3 o superior. Este proyecto no debe presentarse como Angular 22.

## Contenido implementado

- Inicio y navegación con Angular Router.
- Listado de senderos con filtro de dificultad.
- Modelos TypeScript `Sendero`, `Opinion` y `Refugio`.
- Servicios de catálogo, favoritos y mochila.
- Detalle de sendero con rutas hijas de resumen, opiniones y planificación.
- Carga diferida de páginas mediante `loadComponent` y `loadChildren`.
- Guard de sesión para la sección administrativa.
- Guard `CanDeactivate` para advertir sobre cambios sin guardar.
- Datos de ejemplo y archivo JSON de refugios.
- Prueba unitaria inicial.

## Adaptaciones necesarias frente a Angular 22

Angular 17 no incluye las APIs estables de Angular 22 que presenta la guía, como Signal Forms y `httpResource`. El formulario se implementó con FormsModule y los datos de catálogo se suministran mediante un servicio local. Las pruebas usan la configuración tradicional de Karma/Jasmine en lugar de Vitest.

## Cómo abrir el proyecto

En una terminal, dentro de la carpeta `Senderos-Angular17`:

```powershell
npm install
npm start
```

Abrir `http://localhost:4200/` en el navegador.

Para compilar:

```powershell
npm run build
```

Para ejecutar pruebas (después de instalar dependencias y tener Chrome disponible):

```powershell
npm test
```

## Nota sobre el uso sin Internet

El ZIP contiene el código fuente y los archivos de configuración, pero no incluye `node_modules`. Si el computador no tiene las dependencias en caché y no permite acceso a Internet, `npm install` no podrá completar la instalación. No se han incluido dependencias descargadas ni se afirma que las pruebas o la compilación hayan sido ejecutadas en el computador del SENA.
