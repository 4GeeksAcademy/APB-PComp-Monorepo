# Sitio público de TrackFlow

## Propósito

Esta carpeta contendrá el sitio web público de TrackFlow, separado de la aplicación interna `uis/backoffice/` y de las APIs bajo `services/`.

La primera entrega será una landing page B2B con información de servicios, cobertura, ventajas comerciales y un formulario local de solicitud de información.

## Documentación

- [`spec.md`](spec.md): alcance funcional y contenido.
- [`context.md`](context.md): decisiones técnicas, requisitos y asuntos pendientes.
- [`AGENTS.md`](AGENTS.md): reglas locales para agentes y desarrolladores que trabajen en esta aplicación.

## Idioma

La primera versión incluirá español e inglés completos. Español será el idioma base y el selector permitirá cambiar de idioma sin perder la navegación ni los datos del formulario.

## Requisitos conocidos

- Responsive.
- Accesible.
- Optimizado para SEO.
- Tailwind CSS.
- Formulario con validación del navegador y confirmación local.
- Sin backend en esta fase.
- Sin envío real de datos personales.
- La navegación incluye voluntariamente un enlace «Operación» hacia la galería operativa.

## Stack confirmado para esta fase

- HTML5 semántico.
- Tailwind CSS mediante CDN.
- JavaScript para validación y comportamiento del formulario.
- Sin framework ni backend.
- Sin CSS personalizado salvo una necesidad excepcional.

## Archivos principales

- `index.html`: landing page responsive, bilingüe y con Schema.org.
- `application.html`: formulario de solicitud en tres fases.
- `validation.js`: validación, modales accesibles e interacción bilingüe.
- `spec.md`, `context.md`, `plan.md`, `website-task.md` y `AGENTS.md`: documentación del hito.

## Ejecución local

Desde la raíz del repositorio:

```bash
npx http-server uis/website -p 3000 -a 0.0.0.0 -c-1
```

Después abre `http://localhost:3000` o el puerto 3000 reenviado por Codespaces.

No se debe crear el código de producción fuera de esta carpeta.

## Criterios de entrega

- Responsive en móvil, tableta y escritorio con enfoque mobile-first.
- HTML semántico, navegación por teclado y atributos ARIA adecuados.
- Imágenes con texto alternativo descriptivo.
- Tailwind CSS con clases utilitarias y sin CSS personalizado innecesario.
- JSON-LD Schema.org completo en la landing page.
- Formulario con validación en tiempo real, mensajes específicos y confirmación local.
- Ejecución desde la raíz del repositorio con el puerto 3000 accesible en Codespaces.
- Umbral mínimo de 80 para rendimiento, con objetivo ideal superior a 90. Registra también accesibilidad, mejores prácticas y SEO, sin aplicarles ese umbral. Prioriza PageSpeed Insights sobre la URL pública de Codespaces con el puerto 3000 en modo Public; si no puede acceder, usa Lighthouse de Chrome DevTools sobre la misma vista local/Codespaces y adjunta la captura.

## Pendiente de decidir

- Automatización futura del proceso de compilación de Tailwind.
- Sustitución del texto genérico por la política real aprobada por TrackFlow.
- Identidad visual detallada, paleta y tipografía finales.
- Despliegue permanente fuera de Codespaces.
