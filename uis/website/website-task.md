# Tareas de implementación del sitio web de TrackFlow

## Estado

Documento de ejecución basado en `plan.md` y en los archivos de especificación existentes. No contiene implementación ni cambios de código.

## 1. Preparar la estructura base

- [x] Crear `index.html` en `uis/website/`.
- [x] Crear `application.html` en `uis/website/`.
- [x] Crear `validation.js` en `uis/website/`.
- [x] Confirmar el uso de HTML5 semántico.
- [x] Configurar Tailwind CSS mediante CDN.
- [x] Añadir metadatos básicos de título, descripción y viewport.
- [x] Insertar el bloque JSON-LD `Organization` definido en `spec.md`.
- [x] Añadir enlaces correctos entre la landing page y el formulario.

**Criterio de finalización:** las páginas tienen estructura HTML básica, Tailwind carga y los metadatos están presentes.

## 2. Implementar la landing page

### Header

- [x] Mostrar el nombre o logo `TrackFlow`.
- [x] Añadir navegación a Inicio, Servicios, Cobertura y Contacto.
- [x] Añadir un selector visible de idioma español/inglés.
- [x] Conservar la selección de idioma al navegar.

### Hero

- [x] Mostrar el titular «Logística que escala con tu e-commerce».
- [x] Mostrar el subtítulo aprobado.
- [x] Añadir el botón «Solicitar información» enlazado al formulario.

### Servicios

- [x] Crear la sección de Gestión de almacenes.
- [x] Crear la sección de Entregas de última milla.
- [x] Crear la sección de Logística inversa.
- [x] Presentar las tres áreas en columnas responsive.

### Cobertura

- [x] Mostrar Estados Unidos con Los Ángeles, cobertura nacional y transportistas UPS, FedEx y DHL.
- [x] Mostrar España con Zaragoza, cobertura peninsular e islas y transportistas MRW, SEUR y DHL.

### Por qué TrackFlow

- [x] Añadir operación binacional.
- [x] Añadir el dato de más de 130 profesionales.
- [x] Añadir tecnología propia para visibilidad del inventario.
- [x] Añadir especialización en moda, electrónica y cosmética.

### Contacto y footer

- [x] Mostrar comercial@trackflow.com.
- [x] Mostrar el teléfono de Los Ángeles.
- [x] Mostrar el teléfono de Zaragoza.
- [x] Añadir el copyright 2025.
- [x] Añadir el enlace confirmado de LinkedIn.

**Criterio de finalización:** todas las secciones aprobadas aparecen en el orden definido y funcionan en móvil, tableta y escritorio.

## 3. Preparar imágenes y diseño visual

- [x] Seleccionar imágenes libres temporales adecuadas para logística y e-commerce.
- [ ] Comprobar licencia y origen de cada imagen.
- [x] Guardar recursos locales cuando sea posible.
- [x] Añadir una galería operativa con cuatro imágenes y textos bilingües.
- [x] Añadir texto `alt` descriptivo y bilingüe a todas las imágenes.
- [x] Aplicar diseño mobile-first con breakpoints Tailwind.
- [x] Evitar CSS personalizado y usar clases utilitarias.
- [x] Mantener una apariencia profesional B2B.
- [x] Identificar las áreas donde se sustituirán activos reales por los del cliente.

**Criterio de finalización:** no quedan imágenes sin alternativa textual ni solapamientos visibles en los tres tamaños principales.

## 4. Construir el formulario multipaso

### Estructura

- [x] Añadir un formulario en `application.html`.
- [x] Agrupar campos con `fieldset` y `legend`.
- [x] Asociar cada campo mediante `label for` e `id`.
- [x] Añadir `required` a los campos obligatorios.
- [x] Crear navegación Atrás y Siguiente.
- [x] Conservar los datos al cambiar de fase.
- [x] Añadir el botón Limpiar que vacíe los campos y vuelva a la fase 1.

### Fase 1: empresa y contacto

- [x] Nombre de la empresa.
- [x] Persona de contacto.
- [x] Correo electrónico.
- [x] Teléfono.
- [x] Sitio web opcional.

### Fase 2: operación logística

- [x] País de operación principal.
- [x] Tipo de producto.
- [x] Volumen mensual estimado.
- [x] ¿Actualmente trabaja con otro 3PL?

### Fase 3: necesidades y consentimiento

- [x] Servicios de interés mediante casillas múltiples.
- [x] Comentarios o necesidades con máximo 500 caracteres.
- [x] Contador visible de caracteres restantes.
- [x] Casilla obligatoria de política de privacidad.
- [x] Botón de envío simulado.

**Criterio de finalización:** las tres fases son navegables, mantienen datos y presentan todos los campos aprobados.

## 5. Implementar validación con JavaScript

- [x] Crear la lógica principal en `validation.js`.
- [x] Validar nombre de empresa con mínimo 2 caracteres.
- [x] Validar persona de contacto con nombre y apellido.
- [x] Validar correo electrónico con formato básico válido.
- [x] Validar teléfono con `+` y código de país.
- [x] Validar sitio web opcional con `http://` o `https://`.
- [x] Validar país, producto, volumen y 3PL.
- [x] Validar al menos un servicio de interés.
- [x] Limitar comentarios a 500 caracteres.
- [x] Validar aceptación de privacidad.
- [x] Ejecutar validación al escribir y al perder foco.
- [x] Revalidar al avanzar de fase y al enviar.
- [x] Impedir el envío con datos incorrectos.
- [x] Asociar errores con `aria-invalid`, `aria-describedby` y `aria-live`.
- [x] Usar los mensajes exactos definidos en `spec.md`.

**Criterio de finalización:** cada campo tiene validación específica, mensajes visibles y prevención de envío inválido.

## 6. Implementar los modales accesibles

### Modal de volumen bajo

- [x] Mostrar al seleccionar `0-100` si el tipo de producto está seleccionado.
- [x] Añadir título y descripción asociados por ARIA.
- [x] Añadir acción «Continuar».
- [x] Añadir acción «Revisar datos».
- [x] Añadir botón de cierre.
- [x] Permitir cierre con Escape.
- [x] Restaurar el foco al campo de volumen al cerrarse.
- [x] Usar `role="dialog"`, `aria-modal="true"` y foco inicial definido.

### Modal de privacidad

- [x] Mostrar el texto genérico aprobado en español e inglés.
- [x] Añadir botón «Aceptar y continuar».
- [x] Marcar automáticamente la casilla al aceptar.
- [x] Añadir botón «Cerrar».
- [x] Permitir cierre con Escape.
- [x] Restaurar el foco al enlace que abrió el modal.
- [x] Mantener el texto genérico sustituible por la política real futura.

**Criterio de finalización:** ambos modales funcionan con teclado, lectores de pantalla y navegación por foco.

## 7. Implementar español e inglés

- [x] Mantener español como idioma base.
- [x] Traducir completamente la landing page.
- [x] Traducir todos los campos y opciones del formulario.
- [x] Traducir mensajes de error y confirmaciones.
- [x] Traducir ambos modales.
- [x] Conservar la selección de idioma al navegar y cambiar de fase.
- [x] Evitar textos sin traducir o traducciones incompletas.

**Criterio de finalización:** español e inglés tienen equivalencia completa y suficiente calidad.

## 8. Validar SEO y datos estructurados

- [x] Completar título y descripción por idioma.
- [x] Mantener jerarquía semántica de encabezados.
- [x] Mantener URL y enlaces consistentes.
- [x] Verificar el JSON-LD `Organization`.
- [x] Añadir canonical, Open Graph, Twitter Card y robots; confirmar URL final antes del despliegue.
- [x] Revisar metadatos y datos estructurados sin introducir backend.
- [x] Verificar que el contenido sea indexable.

**Criterio de finalización:** el HTML contiene metadatos, JSON-LD y jerarquía SEO coherentes.

## 9. Ejecutar y comprobar en local

- [x] Ejecutar desde la raíz del repositorio:

```bash
npx http-server uis/website -p 3000 -a 0.0.0.0 -c-1
```

Comprobaciones:

- [x] Abrir `http://localhost:3000`.
- [x] Comprobar el puerto reenviado por Codespaces si está disponible.
- [x] Probar la landing en móvil.
- [x] Probar la landing en tableta.
- [x] Probar la landing en escritorio.
- [x] Probar las tres fases del formulario.
- [x] Probar los mensajes de error.
- [x] Probar la limpieza completa del formulario.
- [x] Probar el mensaje de éxito local.
- [x] Probar ambos modales.

**Criterio de finalización:** el sitio carga en el puerto 3000 y los flujos principales funcionan.

## 10. Revisar responsive y accesibilidad

- [x] Comprobar navegación por teclado.
- [x] Comprobar orden de foco.
- [x] Comprobar estados de foco visibles.
- [x] Comprobar contraste de texto y controles.
- [x] Comprobar etiquetas y nombres accesibles.
- [x] Comprobar anuncios de errores.
- [x] Comprobar que no existan solapamientos.
- [x] Comprobar que los textos quepan en sus contenedores.
- [x] Comprobar que las imágenes tengan `alt` bilingüe.
- [x] Comprobar que los modales bloquean y restauran correctamente el foco.

**Criterio de finalización:** el sitio puede navegarse y utilizarse sin depender exclusivamente del ratón.

## 11. Ejecutar Lighthouse

- [x] Obtener una URL accesible localmente en el puerto 3000.
- [x] Ejecutar Lighthouse o PageSpeed sobre la landing.
- [x] Registrar en `assets/screenshots/Rendimiento Sitio Web.png` la captura Lighthouse en vista móvil.
- [x] Verificar rendimiento: 91.
- [x] Verificar accesibilidad: 96.
- [x] Verificar mejores prácticas: 96.
- [x] Verificar SEO: 66.
- [x] Alcanzar el mínimo de 80 en rendimiento; la captura registra 91.
- [x] Superar 90 como objetivo ideal de rendimiento; la captura registra 91.

**Criterio de finalización:** no quedan errores críticos evidentes y rendimiento alcanza al menos 80, con un objetivo ideal superior a 90. Las otras categorías se registran sin umbral de aceptación definido.

## 12. Revisar el resultado final

- [x] Revisar `git diff` dentro de `uis/website/`.
- [x] Ejecutar `git diff --check`.
- [x] Comprobar que no existan cambios fuera de `uis/website/`.
- [x] Actualizar `README.es.md` si cambió la ejecución real.
- [x] Actualizar `context.md` si se confirmó una decisión técnica.
- [x] Mantener `spec.md` como fuente del alcance.
- [x] Preparar capturas desktop, tableta y móvil en `assets/screenshots/`.
- [ ] Preparar el resumen de cambios para la pull request.

## Pendientes externos

- [ ] Automatizar la recompilación futura de Tailwind.
- [ ] Sustituir el texto genérico por la política real aprobada.
- [ ] Sustituir las imágenes libres temporales por activos reales.
- [ ] Confirmar la identidad visual, paleta y tipografía finales.
- [ ] Decidir el despliegue permanente fuera de Codespaces.

## Definición de terminado

La implementación estará terminada cuando:

- Landing y formulario estén completos en español e inglés.
- Todas las validaciones aprobadas funcionen.
- Ambos modales sean accesibles y correctos.
- El sitio sea responsive y utilizable con teclado.
- El sitio ejecute en el puerto 3000 desde la raíz.
- No haya errores críticos de HTML, JavaScript o Lighthouse.
- No haya backend ni transmisión real de datos personales.
- Los cambios estén limitados a `uis/website/`.
