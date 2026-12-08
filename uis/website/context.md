# Contexto técnico del sitio web

## Propósito

Este documento recoge decisiones y restricciones específicas del sitio público. No reemplaza el contexto empresarial ni establece decisiones técnicas que todavía estén pendientes.

## Estado de definición

- La landing page está especificada a nivel de contenido y alcance.
- La implementación inicial usa HTML5, Tailwind CSS mediante CDN y JavaScript sin framework.
- Tailwind CSS es obligatorio para el diseño; no se escribirá CSS personalizado salvo que sea absolutamente necesario.
- La navegación incluye voluntariamente el enlace «Operación», que dirige a la galería operativa.
- El bloque JSON-LD confirmado está documentado en `spec.md`.
- El proyecto se ejecutará con un servidor estático compatible con Codespaces.

## Estructura prevista

La implementación deberá vivir bajo `uis/website/` y separarse del backoffice y de los servicios backend.

No se crearán árboles paralelos de aplicaciones dentro de `uis/`. Si el stack elegido necesita carpetas adicionales, deben mantener una estructura convencional dentro de `uis/website/` y quedar documentada en `README.es.md`.

## Requisitos visuales

- Apariencia profesional y seria, acorde con una empresa logística B2B.
- Debe comunicar operación física, escala internacional y tecnología.
- Los componentes deben ser modernos, organizados y fáciles de escanear.
- Las tarjetas de servicios deben verse como agrupaciones de contenido, no como elementos decorativos excesivos.
- Se debe mantener coherencia visual entre escritorio y móvil.
- La identidad visual detallada, paleta, tipografía y recursos gráficos quedan pendientes de definición.

## Accesibilidad

- HTML semántico.
- Navegación accesible por teclado.
- Contraste suficiente.
- Estados de foco visibles.
- Errores asociados mediante atributos ARIA definidos al implementar el formulario.
- Sin contenido que dependa exclusivamente del color.
- Gestión responsable de etiquetas, títulos, enlaces y estructura de encabezados.

## SEO

- Idioma principal declarado en el documento.
- Título y descripción específicos.
- Jerarquía de encabezados coherente.
- URLs con navegación clara.
- Datos estructurados JSON-LD cuando se confirme el contenido Schema.org.
- Contenido indexable sin depender de una integración backend.

## Idiomas

- Español e inglés serán idiomas completos de la primera entrega.
- Español será el idioma base.
- Todas las traducciones deberán estar completas antes de publicar.
- El selector de idioma será visible y accesible.
- La selección se conservará al navegar y al cambiar de fase del formulario.

## Contenido y datos

- Dominio confirmado: https://trackflow.com.
- LinkedIn confirmado: https://linkedin.com/company/trackflow.
- Correo comercial confirmado: comercial@trackflow.com.
- Estados Unidos: +1 213 555 0147.
- España: +34 976 123 456.
- Copyright: año fijado en 2025 según el briefing proporcionado.
- Formulario: tres fases con conservación de datos al navegar hacia atrás.
- Validación: del navegador, con mensajes específicos y asociación accesible a cada campo.
- Comentarios: máximo 500 caracteres con contador visible.
- Volumen bajo: muestra un modal accesible inmediatamente al seleccionar 0-100 envíos.
- Confirmación: mensaje local predefinido, sin transmisión ni almacenamiento de datos.
- No almacenar ni enviar datos personales hasta que exista backend y una política acordada.

## Integraciones pendientes

- Backend de formulario.
- CRM.
- Google Analytics o herramientas de medición.
- Despliegue permanente fuera de Codespaces y contratación del dominio.
- Certificados, robots, sitemap y otros aspectos operativos según la plataforma final.
- Procesamiento real del formulario.
- Sustitución del texto genérico por la política aprobada por TrackFlow.

## Decisiones pendientes

- Versión futura de Tailwind si se actualiza el proceso de compilación.
- Sistema de iconos o recursos gráficos.
- Política real aprobada que sustituirá el texto genérico del modal.
- Identidad visual detallada, paleta y tipografía finales.
- Recursos gráficos finales que sustituirán las imágenes libres temporales.
- Automatización futura del proceso de compilación de Tailwind.
