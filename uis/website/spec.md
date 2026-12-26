# Especificación del sitio público de TrackFlow

## Objetivo

Crear una landing page corporativa que presente a TrackFlow como un operador logístico serio con presencia en Estados Unidos y España, y permita a las empresas interesadas solicitar información.

## Idioma

- El sitio se implementará en español e inglés.
- Español será el idioma base y tendrá prioridad en el contenido inicial.
- Todas las secciones, campos, opciones, errores, modales y mensajes de confirmación tendrán traducción completa en ambos idiomas.
- El selector de idioma será visible, accesible y conservará la selección al navegar y al cambiar de fase.
- Las traducciones deben ser equivalentes en significado y calidad, sin dejar contenido sin traducir.

## Contenido de la landing page

El contenido debe mostrarse en este orden:

1. Encabezado
   - Nombre o logo: TrackFlow.

- Navegación: Inicio, Servicios, Cobertura, Operación y Contacto. El enlace «Operación» es una ampliación voluntaria que dirige a la galería operativa.

2. Hero
   - Titular: "Logística que escala con tu e-commerce".
   - Subtítulo: "Gestión de almacenes, entregas de última milla y logística inversa en Estados Unidos y España. Más de 15 años ayudando a marcas de moda, electrónica y cosmética a crecer sin preocuparse por la operación".
   - Acción principal: "Solicitar información", enlazada a la sección o formulario de contacto.
3. Servicios
   - Gestión de almacenes:
     - Almacenamiento, recolección y embalaje.
     - Inventario en tiempo real.
     - Operación de almacenes en Los Ángeles y Zaragoza.
   - Entregas de última milla:
     - Red de transportistas certificados en ambos países.
     - Seguimiento unificado de envíos.
     - Gestión de incidencias y devoluciones.
   - Logística inversa:
     - Gestión completa de devoluciones.
     - Inspección y reacondicionamiento.
     - Integración con la plataforma de ventas.
4. Cobertura
   - Estados Unidos:
     - Almacén en Los Ángeles.
     - Cobertura nacional.
     - Transportistas: UPS, FedEx y DHL.
   - España:
     - Almacén en Zaragoza.
     - Cobertura peninsular e islas.
     - Transportistas: MRW, SEUR y DHL.
5. Galería operativa
   - Recepción y almacenamiento.
   - Preparación de pedidos.
   - Entrega y seguimiento.
   - Logística inversa.
6. Por qué TrackFlow
   - Operación binacional: el único operador con infraestructura propia en Estados Unidos y España.
   - Más de 130 profesionales dedicados a la logística.
   - Tecnología propia para visibilidad total del inventario.
   - Especialización en comercio electrónico de moda, electrónica y cosmética.
7. Contacto

- Correo: comercial@trackflow.com.
  - Los Ángeles: +1 213 555 0147.
  - Zaragoza: +34 976 123 456.
  - Formulario de solicitud de información.

8. Pie de página
   - Copyright: © 2025 TrackFlow. Todos los derechos reservados.
   - Enlace de LinkedIn: https://linkedin.com/company/trackflow.

## Formulario

El formulario estará dividido en varias fases para reducir su longitud y deberá conservar los datos al navegar entre fases.

### Fase 1: información de la empresa y contacto

- Nombre de la empresa: campo de texto obligatorio, mínimo 2 caracteres.
- Persona de contacto: campo de texto obligatorio, debe contener nombre y apellido.
- Correo electrónico corporativo: campo de correo obligatorio y con formato válido.
- Teléfono: campo de teléfono obligatorio, debe comenzar con `+` seguido del código de país.
- Sitio web: campo URL opcional, debe comenzar con `http://` o `https://` cuando se proporcione.

### Fase 2: operación logística

- País de operación principal: selección obligatoria.
  - Estados Unidos.
  - España.
  - Ambos.
  - Otro.
- Tipo de producto: selección obligatoria.
  - Moda.
  - Electrónica.
  - Cosmética.
  - Alimentación.
  - Otro.
- Volumen mensual estimado de envíos: selección obligatoria.
  - 0-100.
  - 101-500.
  - 501-2000.
  - 2000+.
  - No estoy seguro.
- ¿Actualmente trabaja con otro 3PL?: selección obligatoria.
  - Sí.
  - No.
  - Estoy evaluando opciones.

### Fase 3: necesidades y consentimiento

- Servicios de interés: casillas de selección múltiple, al menos una obligatoria.
  - Almacenaje.
  - Última milla.
  - Logística inversa.
- Comentarios o necesidades específicas: área de texto opcional, máximo 500 caracteres con contador visible de caracteres restantes.
- Política de privacidad: casilla obligatoria enlazada a un modal accesible con el texto aprobado para esta fase.

### Validaciones y errores

La validación se realizará en el navegador al avanzar de fase y al enviar. Los errores deberán asociarse visual y semánticamente al campo correspondiente.

- Nombre de empresa: "El nombre de la empresa debe tener al menos 2 caracteres".
- Persona de contacto: "Ingresa nombre y apellido del contacto".
- Correo electrónico: "Ingresa un correo electrónico corporativo válido (ejemplo: nombre@empresa.com)".
- Teléfono: "El teléfono debe incluir código de país (ejemplo: +1 213 555 0147)".
- Sitio web: "Si incluye sitio web, debe ser una URL válida".
- País: "Selecciona el país de operación principal".
- Tipo de producto: "Selecciona el tipo de producto que manejas".
- Volumen mensual: "Selecciona el volumen mensual estimado".
- Servicios de interés: "Selecciona al menos un servicio de interés".
- 3PL actual: "Indica si actualmente trabajas con otro proveedor logístico".
- Comentarios: "Los comentarios no pueden exceder los 500 caracteres (quedan X)".
- Política de privacidad: "Debes aceptar la política de privacidad para continuar".

### Restricción sobre volumen bajo

Cuando el usuario seleccione el volumen "0-100" aparecerá inmediatamente un modal accesible si el tipo de producto ya está seleccionado:

> Para volúmenes menores a 100 envíos mensuales, nuestros servicios podrían no ser la solución más eficiente. ¿Seguro que quieres continuar?

El modal deberá ofrecer:

- "Continuar": permite mantener los datos y seguir con el formulario.
- "Revisar datos": cierra el modal y devuelve el foco al campo de volumen.
- Cierre con Escape y botón visible de cierre.
- Restauración del foco al elemento que abrió el modal al cerrarse.
- `role="dialog"`, `aria-modal="true"` y relación ARIA con título y descripción.

### Confirmación local

El envío no tendrá backend en este hito. Cuando todas las validaciones sean correctas y se confirme la advertencia, si corresponde, se mostrará:

> ¡Gracias por tu interés en TrackFlow!
>
> Hemos recibido tu solicitud. Nuestro equipo comercial revisará tu información y te contactará en las próximas 24-48 horas para agendar una llamada y conocer tus necesidades logísticas en detalle.
>
> Si tienes alguna consulta urgente, escríbenos directamente a comercial@trackflow.com

La confirmación será local y no transmitirá ni almacenará datos personales.

### Texto genérico de privacidad

La casilla deberá abrir, mediante un modal accesible, el siguiente texto en español. La versión inglesa deberá conservar el mismo significado:

> TrackFlow utiliza la información proporcionada a través de este formulario únicamente para gestionar solicitudes de información relacionadas con sus servicios logísticos.
>
> Los datos no se enviarán ni compartirán con terceros en esta versión de demostración. Cuando exista una versión definitiva, TrackFlow indicará cómo se recopilan, usan, conservan y protegen los datos personales, así como los derechos disponibles.
>
> Al continuar, confirmas que has leído esta política de privacidad.

El botón "Aceptar y continuar" marcará automáticamente la casilla de privacidad y cerrará el modal. También habrá un botón "Cerrar" que permitirá salir sin aceptar ni marcar la casilla. El modal cerrará con Escape y restaurará el foco al enlace que lo abrió.

> Nota interna: sustituir este texto por la política real aprobada por TrackFlow antes del despliegue definitivo.

## Datos estructurados y SEO

El sitio debe incluir JSON-LD con tipo `Organization` y estos datos confirmados:

- Nombre: TrackFlow.
- Descripción: Gestión de almacenes y entregas de última milla para e-commerce.
- URL: https://trackflow.com.
- Fecha de fundación: 2009.
- Direcciones:
  - Los Ángeles, California, Estados Unidos.
  - Zaragoza, Aragón, España.
- Correo comercial: comercial@trackflow.com.
- Punto de contacto comercial de Estados Unidos: +1-213-555-0147.
- Punto de contacto comercial de España: +34-976-123-456.
- Idiomas disponibles: español e inglés.
- LinkedIn: https://linkedin.com/company/trackflow.
- Cobertura: Estados Unidos y España.

El bloque JSON-LD base que se utilizará será:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "TrackFlow",
  "description": "Gestión de almacenes y entregas de última milla para e-commerce",
  "url": "https://trackflow.com",
  "foundingDate": "2009",
  "email": "comercial@trackflow.com",
  "address": [
    {
      "@type": "PostalAddress",
      "addressCountry": "US",
      "addressLocality": "Los Ángeles",
      "addressRegion": "California"
    },
    {
      "@type": "PostalAddress",
      "addressCountry": "ES",
      "addressLocality": "Zaragoza",
      "addressRegion": "Aragón"
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-213-555-0147",
      "contactType": "sales",
      "areaServed": "US",
      "availableLanguage": ["Spanish", "English"]
    },
    {
      "@type": "ContactPoint",
      "telephone": "+34-976-123-456",
      "contactType": "sales",
      "areaServed": "ES",
      "availableLanguage": ["Spanish", "English"]
    }
  ],
  "sameAs": ["https://linkedin.com/company/trackflow"],
  "areaServed": [
    {
      "@type": "Country",
      "name": "Estados Unidos"
    },
    {
      "@type": "Country",
      "name": "España"
    }
  ]
}
```

Este bloque deberá aplicarse al documento HTML una vez implementado. Mantendrá los datos estructurados separados de cualquier lógica de formulario.

## Requisitos transversales

- Diseño responsive para móvil, tableta y escritorio.
- Cumplimiento de estándares básicos de accesibilidad.
- Navegación por teclado y navegación fija.
- Texto alternativo cuando existan imágenes relevantes, incluida la galería operativa.
- Etiquetas visibles y asociadas a cada campo.
- Estados de foco, error y confirmación claramente diferenciados.
- Tailwind CSS como requisito.
- Optimización básica para SEO, incluyendo metadatos, estructura semántica y títulos jerárquicos.
- Schema.org mediante datos estructurados JSON-LD usando el bloque confirmado de esta especificación.

## Criterios de aceptación

- El proyecto usa HTML5, Tailwind CSS mediante CDN y JavaScript sin framework.
- Puede ejecutarse desde la raíz con `npx http-server uis/website -p 3000 -a 0.0.0.0 -c-1`.
- El puerto 3000 podrá utilizarse mediante el reenvío de puertos de Codespaces.
- Todas las secciones solicitadas aparecen en el orden indicado.
- La navegación permite acceder a Inicio, Servicios, Cobertura, Operación y Contacto; «Operación» dirige voluntariamente a la galería operativa.
- El botón principal conduce al formulario.
- El sitio conserva una presentación coherente en móvil y escritorio.
- El formulario muestra todas las fases, conserva los datos al retroceder y muestra validaciones y una confirmación local después de una entrada válida.
- El contenido se presenta completamente en español e inglés con equivalencia entre ambas versiones.
- Existe un selector de idioma que conserva la selección y permite cambiar entre español e inglés.
- Los elementos interactivos funcionan con teclado y tienen nombres o etiquetas accesibles.
- Los errores se anuncian mediante texto visible asociado al campo y marcado ARIA compatible.
- El contador de comentarios refleja siempre los caracteres restantes y impide exceder los 500 caracteres.
- La advertencia de volumen bajo aparece al seleccionar 0-100 como modal accesible y permite continuar o revisar los datos.
- La galería operativa muestra recepción, preparación, entrega y logística inversa con imágenes temporales libres.
- La confirmación local reproduce exactamente el mensaje de éxito aprobado y no transmite datos.
- Se incluyen metadatos y datos estructurados básicos sin introducir backend.
- El mínimo de aceptación para el indicador de rendimiento es 80; el objetivo ideal es superar 90. Accesibilidad, mejores prácticas y SEO se registran, pero este requisito no les asigna un umbral. Se prioriza PageSpeed Insights sobre la URL pública de Codespaces con el puerto 3000 configurado como Public. Si PageSpeed Insights no puede acceder, se permite Lighthouse desde Chrome DevTools sobre la misma vista local/Codespaces y se adjunta la captura. La captura `assets/screenshots/Rendimiento Sitio Web.png`, tomada en vista móvil, registra rendimiento 91, accesibilidad 96, mejores prácticas 96 y SEO 66; rendimiento cumple el mínimo y el objetivo ideal.

## Fuera de alcance actual

- Envío real de formularios.
- Integración con CRM.
- Panel de administración.
- Procesamiento real o almacenamiento persistente de datos.
- Backend, base de datos y autenticación.
- Contratación de dominio y despliegue permanente fuera de Codespaces.

La URL pública temporal de Codespaces se utiliza para PageSpeed Insights cuando está disponible; si no es accesible para esa herramienta, se valida la misma vista mediante Lighthouse de Chrome DevTools.
