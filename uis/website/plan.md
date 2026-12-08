# Plan de implementación del sitio web de TrackFlow

## Objetivo

Construir la landing page pública y el formulario de solicitud de TrackFlow dentro de `uis/website/`, usando HTML5 semántico, Tailwind CSS mediante CDN y JavaScript sin framework ni backend.

## Alcance de esta entrega

- Landing page responsive en español e inglés.
- Navegación y contenido corporativo de TrackFlow.
- Schema.org JSON-LD.
- Formulario de solicitud en tres fases.
- Validación en navegador y confirmación local simulada.
- Ejecución desde la raíz con `npx http-server uis/website -p 3000 -a 0.0.0.0 -c-1`.
- Comprobación de accesibilidad, responsive y Lighthouse cuando exista una URL accesible.

Quedan fuera: backend, CRM, persistencia de datos, envío real, autenticación, dominio permanente y despliegue permanente fuera de Codespaces.

## Fase 1: Preparar el documento HTML base

### Archivos

- Crear `index.html`.
- Crear `application.html`.
- Crear `validation.js`.

### Tareas

1. Crear `index.html` con estructura HTML5 semántica.
2. Configurar metadatos básicos de idioma, título y descripción.
3. Insertar los datos JSON-LD definidos en `spec.md`.
4. Cargar Tailwind mediante CDN y aplicar sus clases utilitarias.
5. Añadir meta de viewport y enlaces entre `index.html` y `application.html`.

### Criterio de salida

- Ambos documentos cargan sin JavaScript propio aún.
- HTML válido y estructura semántica visible.
- Tailwind aplica estilos mediante clases utilitarias.

## Fase 2: Implementar la landing page

### Contenido y estructura

1. Crear el `header` con nombre TrackFlow y navegación a Inicio, Servicios, Cobertura, Operación y Contacto. El enlace «Operación» se añade voluntariamente y dirige a la galería operativa.
2. Crear el hero con titular, subtítulo y acción principal hacia el formulario.
3. Crear la sección de servicios con tres columnas responsive:
   - Gestión de almacenes.
   - Entregas de última milla.
   - Logística inversa.
4. Crear la sección de cobertura para Estados Unidos y España.
5. Crear la galería operativa accesible desde el enlace voluntario «Operación».
6. Crear la sección "Por qué TrackFlow" con cuatro beneficios.
7. Crear el bloque de contacto con correo y teléfonos.
8. Crear el footer con copyright 2025 y LinkedIn.

### Diseño y contenido

1. Aplicar diseño mobile-first con breakpoints móvil, tableta y escritorio.
2. Usar un lenguaje visual serio y profesional para una empresa B2B de logística.
3. Utilizar imágenes libres temporales hasta disponer de activos reales.
4. Añadir `alt` descriptivo a todas las imágenes relevantes.
5. Mantener contraste, estados de foco y estructura de encabezados accesibles.

### Criterio de salida

- Las secciones aparecen en el orden definido en `spec.md`.
- Navegación y enlaces funcionan en escritorio y móvil.
- No hay solapamientos ni texto fuera de sus contenedores.

## Fase 3: Implementar el formulario multipaso

### Página y estructura

1. Crear `application.html` con un `form` válido.
2. Agrupar campos relacionados con `fieldset` y `legend`.
3. Asociar cada control con su `label` mediante `for` e `id`.
4. Aplicar `required` a los campos obligatorios.
5. Dividir el formulario en tres fases que conservan datos al retroceder.

### Fase 1: empresa y contacto

- Nombre de la empresa.
- Persona de contacto.
- Correo electrónico.
- Teléfono.
- Sitio web opcional.

### Fase 2: operación logística

- País de operación principal.
- Tipo de producto.
- Volumen mensual estimado.
- Trabajo actual con otro 3PL.

### Fase 3: necesidades y consentimiento

- Servicios de interés.
- Comentarios o necesidades específicas.
- Casilla de política de privacidad.
- Botones Atrás, Siguiente, Enviar y Limpiar.

### Comportamiento adicional

1. Limpiar devuelve todos los campos a su estado inicial y vuelve a la fase 1.
2. El formulario no transmite ni almacena datos personales.
3. El envío simulado muestra el mensaje de éxito aprobado.

### Criterio de salida

- Las tres fases son navegables por teclado.
- Las fases conservan los datos al retroceder.
- Los campos obligatorios tienen tipos, etiquetas y estados claros.

## Fase 4: Implementar validación JavaScript

### Validaciones

1. Nombre de empresa: mínimo 2 caracteres.
2. Persona de contacto: al menos nombre y apellido.
3. Correo electrónico: formato válido.
4. Teléfono: comienza con `+` y contiene código de país y número.
5. Sitio web: opcional; debe comenzar por `http://` o `https://` si existe.
6. País: selección obligatoria.
7. Tipo de producto: selección obligatoria.
8. Volumen mensual: selección obligatoria.
9. 3PL actual: selección obligatoria.
10. Servicios de interés: al menos una selección.
11. Comentarios: máximo 500 caracteres con contador visible.
12. Política de privacidad: debe estar marcada.

### Comportamiento de errores

1. Validar al escribir o perder foco y también al cambiar de fase o enviar.
2. Mostrar los mensajes exactos definidos en `spec.md`.
3. Asociar errores mediante `aria-invalid`, `aria-describedby` y `aria-live`.
4. Impedir avanzar o enviar cuando falle la validación.

### Criterio de salida

- Cada campo inválido muestra su mensaje específico.
- El usuario no puede enviar datos inválidos.
- Los mensajes pueden anunciarse a tecnologías de asistencia.

## Fase 5: Implementar modales accesibles

### Modal de volumen bajo

1. Mostrarlo inmediatamente al seleccionar `0-100` si el tipo de producto ya está seleccionado.
2. Añadir acciones "Continuar" y "Revisar datos".
3. Añadir cierre visible y cierre con Escape.
4. Usar `role="dialog"`, `aria-modal="true"`, título y descripción asociados.
5. Restaurar el foco al campo o elemento que abrió el modal.

### Modal de privacidad

1. Añadir texto bilingüe equivalente al texto genérico aprobado.
2. Añadir botones "Aceptar y continuar" y "Cerrar".
3. "Aceptar y continuar" marca la casilla y cierra el modal.
4. "Cerrar" sale sin aceptar ni marcar la casilla.
5. Aplicar Escape, bloqueo del fondo, foco inicial y restauración de foco.

### Criterio de salida

- Ambos modales funcionan con teclado y lectores de pantalla.
- No permiten acciones incoherentes con el estado del formulario.

## Fase 6: Implementar español e inglés

1. Mantener español como idioma base.
2. Traducir completamente navegación, landing, formulario, errores y modales.
3. Añadir un selector de idioma visible y accesible.
4. Conservar idioma y datos del formulario al navegar entre fases.
5. Evitar texto parcialmente traducido o cadenas sin traducir.

### Criterio de salida

- Ambas versiones tienen el mismo contenido y calidad.
- Cambiar de idioma no reinicia ni pierde datos del formulario.

## Fase 7: Ejecutar y validar localmente

### Ejecución

Desde la raíz del repositorio:

```bash
npx http-server uis/website -p 3000 -a 0.0.0.0 -c-1
```

Abrir `http://localhost:3000` o el puerto reenviado por Codespaces.

### Comprobaciones

1. Landing en móvil, tableta y escritorio.
2. Formulario completo en las tres fases.
3. Validaciones, advertencia y modales.
4. Navegación por teclado y estados de foco.
5. Contraste y asociación ARIA.
6. Limpieza del formulario y confirmación local.
7. HTML y enlaces internos.
8. JSON-LD Schema.org.

## Fase 8: SEO y rendimiento

1. Completar título, descripción y etiquetas de idioma.
2. Mantener jerarquía semántica de encabezados.
3. Añadir canonical y Open Graph si se confirman URL y activos finales.
4. Comprobar texto alternativo en imágenes.
5. Priorizar PageSpeed Insights sobre la URL pública de Codespaces con el puerto 3000 configurado como Public.
6. Si PageSpeed Insights no puede acceder, ejecutar Lighthouse desde Chrome DevTools sobre la misma vista local/Codespaces y adjuntar la captura.
7. Registrar rendimiento, accesibilidad, mejores prácticas y SEO. Para rendimiento, el mínimo requerido es 80 y el objetivo ideal es superior a 90; no se establece ese umbral para las otras categorías.

### Criterio de salida

- Rendimiento Lighthouse de al menos 80; el objetivo ideal es superar 90. Las demás categorías se registran sin umbral de aceptación definido.
- Sin bloqueos de accesibilidad que impidan navegar o completar el formulario.

## Fase 9: Revisar y preparar entrega

1. Revisar el diff completo dentro de `uis/website/`.
2. Comprobar que no se creó código fuera de la carpeta autorizada.
3. Actualizar `README.es.md` si aparecen cambios reales de ejecución.
4. Actualizar `context.md` si se confirma una decisión técnica.
5. Mantener `spec.md` como fuente de alcance y aceptación.
6. Preparar resumen de cambios, capturas y URL local o reenviada.

## Pendientes de decisión o suministro externo

- Versión concreta de Tailwind CDN.
- Identidad visual, paleta y tipografía finales.
- Recursos gráficos reales sustituyendo las imágenes libres temporales.
- Política real aprobada por TrackFlow sustituyendo el texto genérico.
- Despliegue permanente fuera de Codespaces.

## Criterios finales de aceptación

- HTML5 semántico y Tailwind como único sistema de diseño principal.
- Landing responsive con todas las secciones aprobadas.
- Formulario multipaso validado y confirmado localmente.
- Español e inglés completos.
- Modales accesibles de privacidad y volumen bajo.
- Ejecución desde la raíz en el puerto 3000.
- Sin backend ni transmisión de datos personales.
- JSON-LD, SEO básico y Lighthouse revisados.
