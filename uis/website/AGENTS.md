# Reglas locales del sitio web de TrackFlow

Estas reglas complementan las instrucciones del repositorio. Cuando exista conflicto, siguen prevaleciendo las reglas globales y las rutas protegidas.

## Alcance

- Trabaja únicamente en `uis/website/` salvo autorización explícita.
- No modifiques `main` ni protejas rutas ajenas a este sitio.
- No implementes backend, CRM, base de datos ni envío real de formularios en este hito.
- No uses datos personales reales en ejemplos o pruebas.

## Documentación

- Mantén la documentación en español.
- Conserva nombres propios, siglas técnicas y términos de producto necesarios.
- No presentes propuestas como decisiones ya aprobadas.
- Actualiza `README.es.md`, `spec.md` y `context.md` cuando una decisión técnica o de alcance quede confirmada.

## Idioma

- Español e inglés tendrán implementaciones completas en la primera entrega.
- Español será el idioma base.
- Todo el contenido visible, campos, opciones, validaciones y modales debe existir en ambos idiomas.
- El selector será visible, accesible y deberá conservar la selección.

## Contenido

- Sigue el orden de secciones definido en `spec.md`.
- Corrige faltas ortográficas sin alterar afirmaciones comerciales proporcionadas por el cliente.
- No infieras métricas, ubicaciones, capacidades o certificaciones no incluidas en el briefing.
- Mantén el copyright en 2025 hasta una instrucción distinta.
- LinkedIn confirmado: usa https://linkedin.com/company/trackflow.
- Dominio público confirmado: usa https://trackflow.com.

## Tecnología

- Usa HTML5 semántico, Tailwind CSS mediante CDN y JavaScript sin framework.
- Tailwind CSS es obligatorio para todo el diseño.
- No escribas CSS personalizado ni crees `styles.css` ni `tailwind.css`.
- No uses React, Next.js, librerías de componentes ni backend en esta fase.
- Ejecuta el proyecto desde la raíz con `npx http-server uis/website -p 3000 -a 0.0.0.0 -c-1`.

## Implementación futura

- Crea componentes pequeños y reutilizables.
- Usa HTML semántico y navegación accesible por teclado.
- Haz que el contenido sea responsive.
- Incluye metadatos SEO y el bloque JSON-LD definido en `spec.md`.
- Implementa el formulario en tres fases y conserva los datos al navegar hacia atrás.
- Implementa validación visible con los mensajes definidos en `spec.md` y errores asociados mediante atributos ARIA específicos.
- Limita comentarios a 500 caracteres y mantén un contador visible de caracteres restantes.
- Al seleccionar 0-100 envíos, muestra inmediatamente el modal accesible de volumen bajo definido en `spec.md`.
- Implementa el modal de privacidad con texto bilingüe, cierre, Escape, restauración de foco y aceptación mediante "Aceptar y continuar".
- Sustituye el texto genérico por la política real aprobada antes de cualquier despliegue definitivo.
- El formulario mostrará la confirmación local exacta definida en `spec.md` sin transmitir datos.

## Validación

- No uses pruebas, build o lint globales como reemplazo de comprobaciones específicas cuando existan.
- Durante implementación, documenta el comando relevante de ejecución o validación.
- Revisa que móvil, tableta y escritorio no tengan solapamientos ni textos fuera de sus contenedores.
- Comprueba navegación por teclado y estados de foco antes de entregar.
- Comprueba el puerto 3000 reenviado por Codespaces y la ejecución local desde el navegador.
- Prioriza PageSpeed Insights sobre la URL pública de Codespaces, con el puerto 3000 configurado como Public. Si PageSpeed Insights no puede acceder, ejecuta Lighthouse desde Chrome DevTools sobre la misma vista local/Codespaces y adjunta la captura. El indicador de rendimiento debe alcanzar al menos 80; el objetivo ideal es superar 90. Registra las demás categorías sin aplicarles ese umbral.
