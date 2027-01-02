# Propuesta de arquitectura backend de TrackFlow

## Estado y alcance

Este documento recoge la arquitectura elegida para orientar el diseño: **arquitectura hexagonal, organizada en capas y por dominios**, en una única aplicación FastAPI. La estructura detallada, las rutas y las decisiones identificadas como propuestas todavía necesitan revisión; no constituyen una implementación ni un contrato de API aprobado.

El frontend previsto utiliza Next.js; el backend, FastAPI y `uv` para gestionar el entorno y las dependencias Python. El sitio público existente es estático y todavía no está integrado con una API. No se crean dependencias ni código como parte de esta propuesta.

## Contexto de negocio

TrackFlow presta servicios logísticos a marcas de comercio electrónico: almacena inventario, prepara pedidos, coordina entregas mediante transportistas y gestiona devoluciones. El briefing describe operaciones en Estados Unidos y España, dos almacenes con sistemas distintos y ocho transportistas. También identifica un ERP heredado, integraciones sin documentar y procesos manuales.

El backend debe poder servir tanto a marcas como a personal de TrackFlow y, cuando se defina el acceso, a destinatarios de envíos. No se ha acordado qué procesos logísticos se implementarán primero ni cómo se verificarán los accesos de cada perfil.

## Patrón arquitectónico

### Alternativas consideradas

| Enfoque    | Funcionamiento y responsabilidades                                                                                                                      | Ventajas                                                                                          | Inconvenientes para TrackFlow                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| MVC        | Separa modelo, vista y controlador: datos y reglas, presentación y coordinación de solicitudes.                                                         | Es conocido y fácil de entender para interfaces tradicionales.                                    | Las vistas estarán en Next.js; MVC por sí solo no aísla las integraciones con almacenes y transportistas.                           |
| Capas      | Separa responsabilidades como HTTP, lógica de aplicación y acceso a datos.                                                                              | Permite organizar una aplicación pequeña con claridad.                                            | Si las capas de negocio dependen directamente de proveedores o de la base de datos, los cambios externos se propagan hacia ellas.   |
| Hexagonal  | Sitúa el negocio y los casos de uso en el centro; los puertos definen capacidades y los adaptadores conectan sistemas externos y mecanismos de entrada. | Reduce el acoplamiento a tecnologías y proveedores y facilita probar el negocio de forma aislada. | Añade interfaces y coordinación; aplicada sin criterio puede producir demasiados archivos y abstracciones.                          |
| Serverless | Ejecuta funciones o servicios en infraestructura gestionada y bajo demanda.                                                                             | Puede reducir tareas de administración y ajustar recursos a la demanda.                           | Es una opción de despliegue, no una organización del negocio; sus límites, costes y dependencia del proveedor requieren evaluación. |

Estas opciones no son excluyentes: una aplicación hexagonal puede organizarse en capas y desplegarse, si se justifica, en un entorno serverless. MVC describe otra separación de responsabilidades, especialmente relacionada con la presentación.

### Elección y consecuencias

Se propone una sola aplicación FastAPI con dominios separados y dependencias orientadas hacia el negocio. Las reglas y los casos de uso no deben depender de FastAPI, de la base de datos ni de las interfaces de los transportistas. Los adaptadores implementan los puertos que el negocio necesita para comunicarse con el exterior.

Esta elección responde a necesidades concretas:

- **Almacenes:** los dos sistemas existentes pueden conectarse mediante adaptadores distintos para una capacidad de consulta de inventario acordada.
- **Última milla:** los adaptadores de transportistas pueden traducir sus formatos y estados a conceptos comprensibles para TrackFlow.
- **Devoluciones:** el estado y las reglas de revisión humana permanecen en el dominio, independientemente de las herramientas externas.
- **Tecnología:** el ERP y las integraciones heredadas pueden cambiar sin exigir necesariamente cambios en todos los casos de uso.

Un puerto representa una capacidad, no necesariamente una marca o proveedor. Las diferencias reales entre proveedores pueden requerir capacidades adicionales: no debe suponerse que todos ofrecen las mismas operaciones.

La contrapartida es que el equipo debe mantener límites claros y asumir el coste de los adaptadores. La aplicación se despliega conjuntamente, por lo que un fallo puede afectar a varios dominios. Se aplicarán puertos y adaptadores donde aporten valor, sin crear una interfaz por cada función sencilla.

## Estructura propuesta

La ubicación sigue la organización de [servicios del repositorio](../services/README.es.md). Es un mapa orientativo: se crearán los dominios y archivos cuando existan casos de uso aprobados.

```text
services/
└── api/
    ├── pyproject.toml               # Proyecto Python y configuración de uv
    ├── uv.lock                      # Versiones resueltas de dependencias
    ├── README.md                    # Documentación del servicio
    ├── app/
    │   ├── __init__.py              # Paquete Python de la aplicación
    │   ├── main.py                  # Aplicación FastAPI y registro de routers
    │   ├── core/                    # Configuración, seguridad y errores comunes
    │   ├── db/                      # Conexión y sesiones de base de datos
    │   └── domains/
    │       ├── auth/                # Registro y sesión
    │       ├── users/               # Usuarios y perfiles
    │       ├── organizations/       # Marcas o cuentas empresariales
    │       ├── orders/              # Pedidos
    │       ├── inventory/           # Inventario y almacenes
    │       ├── shipments/           # Envíos y seguimiento
    │       └── returns/             # Devoluciones
    ├── migrations/                  # Evolución del esquema de datos
    └── tests/                       # Pruebas agrupadas por dominio
```

La guía oficial de FastAPI muestra una aplicación principal, paquetes Python y routers distribuidos en varios archivos. Esta propuesta sigue esas convenciones y añade la organización hexagonal por dominios; FastAPI no impone una única estructura de carpetas. Los demás archivos `__init__.py` de los paquetes se omiten del esquema por brevedad.

Las áreas de atención al cliente, comercial, Personas e informes también aparecen en el briefing, pero sus módulos se definirán cuando se acuerden sus casos de uso. `core/` debe contener solo responsabilidades realmente comunes, no acumular reglas de negocio de todos los dominios.

### Ejemplo: dominio de envíos

```text
shipments/
├── domain/
│   ├── entities.py                 # Conceptos y entidades del negocio
│   └── rules.py                    # Reglas de envíos
├── application/
│   ├── services.py                 # Casos de uso
│   └── ports.py                    # Capacidades necesarias para esos casos
└── infrastructure/
    ├── api/
    │   ├── router.py               # Adaptador HTTP de FastAPI
    │   └── schemas.py              # Entrada y salida de la API
    ├── persistence/
    │   ├── models.py               # Representación en base de datos
    │   └── repository.py           # Adaptador de acceso a datos
    └── carriers/
        ├── carrier_a.py            # Ejemplo de adaptador de transportista
        └── carrier_b.py            # Ejemplo de otro adaptador
```

`domain/` expresa conceptos y reglas sin depender de la infraestructura. `application/services.py` coordina casos de uso y utiliza las capacidades definidas en `ports.py`. El router recibe HTTP y llama a esos casos; los esquemas de Pydantic definen y validan los datos del contrato HTTP. Los modelos de persistencia representan datos almacenados y no tienen por qué coincidir con las entidades del dominio. Los repositorios y adaptadores de transportistas implementan los puertos que correspondan.

Por ejemplo, una consulta de seguimiento entra por el router, llega al caso de uso y utiliza un puerto de seguimiento. El adaptador seleccionado consulta al transportista y traduce su respuesta. La aplicación conoce el puerto; no necesita conocer los detalles del proveedor.

## Dominios, routers y endpoints

La guía oficial de FastAPI describe el uso de `APIRouter` para agrupar rutas y de `include_router` para incorporarlas a la aplicación principal en `main.py`. Cada dominio puede tener su propio router, con prefijos, etiquetas y dependencias comunes. FastAPI puede generar documentación OpenAPI a partir de las rutas y sus esquemas. Las dependencias ayudan a aplicar autenticación, pero no sustituyen la comprobación de permisos sobre cada recurso.

Se propone el prefijo `/api/v1`. Las siguientes rutas son candidatas, no un contrato definitivo. Los listados deben prever filtros y paginación cuando corresponda.

**Permisos:** «marca» significa un usuario autorizado para la cuenta empresarial; «personal» significa un empleado con permisos para el dominio. El backend debe comprobar también el acceso a la marca y al recurso concreto; conocer un identificador no concede acceso.

| Dominio        | Ruta                                        | Método  | Descripción                                       | Autenticación y permisos                                  |
| -------------- | ------------------------------------------- | ------- | ------------------------------------------------- | --------------------------------------------------------- |
| Autenticación  | `/api/v1/auth/register`                     | `POST`  | Solicitar el registro de una cuenta.              | No; registrarse no concede acceso automático a una marca. |
| Autenticación  | `/api/v1/auth/login`                        | `POST`  | Iniciar sesión.                                   | No; requiere credenciales válidas.                        |
| Autenticación  | `/api/v1/auth/logout`                       | `POST`  | Cerrar la sesión actual.                          | Sí, usuario autenticado.                                  |
| Usuarios       | `/api/v1/users/me`                          | `GET`   | Consultar el perfil propio.                       | Sí, usuario autenticado.                                  |
| Usuarios       | `/api/v1/users/me`                          | `PATCH` | Modificar los datos permitidos del perfil propio. | Sí; no permite modificar los propios permisos.            |
| Marcas         | `/api/v1/organizations`                     | `GET`   | Listar marcas accesibles.                         | Sí; solo las marcas autorizadas.                          |
| Marcas         | `/api/v1/organizations/{id}`                | `GET`   | Consultar una marca.                              | Sí; acceso a esa marca.                                   |
| Pedidos        | `/api/v1/orders`                            | `GET`   | Listar pedidos.                                   | Sí; marca o personal autorizado, limitado a su ámbito.    |
| Pedidos        | `/api/v1/orders`                            | `POST`  | Registrar un pedido para una marca.               | Sí; permiso para crear pedidos de esa marca.              |
| Pedidos        | `/api/v1/orders/{id}`                       | `GET`   | Consultar un pedido y su estado.                  | Sí; acceso al pedido y su marca.                          |
| Inventario     | `/api/v1/warehouses`                        | `GET`   | Listar almacenes accesibles.                      | Sí; limitado a su ámbito autorizado.                      |
| Inventario     | `/api/v1/inventory`                         | `GET`   | Consultar existencias por SKU o almacén.          | Sí; marca o personal autorizado, limitado a su ámbito.    |
| Transportistas | `/api/v1/carriers`                          | `GET`   | Listar transportistas disponibles.                | Sí; personal de logística autorizado.                     |
| Envíos         | `/api/v1/shipments`                         | `GET`   | Listar envíos.                                    | Sí; marca o personal autorizado, limitado a su ámbito.    |
| Envíos         | `/api/v1/shipments/{id}`                    | `GET`   | Consultar un envío.                               | Sí; acceso al envío y su marca.                           |
| Envíos         | `/api/v1/shipments/{id}/tracking`           | `GET`   | Consultar eventos de seguimiento.                 | Sí; acceso al envío y su marca.                           |
| Envíos         | `/api/v1/shipments/{id}/carrier-assignment` | `PUT`   | Asignar o cambiar el transportista.               | Sí; personal de logística con permiso de asignación.      |
| Devoluciones   | `/api/v1/returns`                           | `GET`   | Listar devoluciones.                              | Sí; marca o personal autorizado, limitado a su ámbito.    |
| Devoluciones   | `/api/v1/returns`                           | `POST`  | Solicitar una devolución vinculada a un pedido.   | Sí; permiso sobre el pedido correspondiente.              |
| Devoluciones   | `/api/v1/returns/{id}`                      | `GET`   | Consultar una devolución.                         | Sí; acceso a la devolución y su marca.                    |
| Devoluciones   | `/api/v1/returns/{id}/review`               | `POST`  | Registrar una aprobación o rechazo humano.        | Sí; personal de devoluciones con permiso de revisión.     |

El briefing plantea un portal público de seguimiento, pero su endpoint no se define hasta acordar cómo verificar el acceso del destinatario y qué información puede mostrarse. Los detalles de formatos, códigos de error, permisos y cambios de estado deben acordarse antes de implementar cada ruta.

## Comunicación entre frontend y backend

Next.js y FastAPI viven en el mismo repositorio, pero son aplicaciones independientes: el frontend presenta la interfaz y el backend valida los datos, aplica permisos y ejecuta los casos de uso. La validación del navegador no sustituye la del backend.

Se propone publicar ambos bajo un mismo origen y dirigir las solicitudes a `/api/` hacia FastAPI mediante Next.js o un proxy. Así, el navegador utiliza rutas relativas como `/api/v1/orders`, sin necesitar la dirección interna del backend:

```text
Navegador → Next.js o proxy (/api/...) → FastAPI (/api/...)
```

### API REST y fetch

El frontend utilizará `fetch` para llamar a la API REST. FastAPI devolverá JSON y códigos HTTP coherentes: por ejemplo, `200` para una consulta correcta, `401` cuando falte autenticación y `403` cuando no exista permiso. `fetch` está disponible en Next.js y en el navegador, por lo que no se necesita otra biblioteca para comenzar.

Las llamadas realizadas desde el servidor de Next.js requieren la dirección interna del backend. Para peticiones autenticadas, el servidor debe reenviar únicamente la cookie necesaria al backend de confianza; las respuestas privadas no deben compartirse mediante caché entre usuarios.

### Autenticación mediante JWT

FastAPI comprobará las credenciales al iniciar sesión y emitirá un JWT de corta duración. Se propone entregarlo en una cookie `HttpOnly`, para que el navegador la envíe en las solicitudes sin exponer el token al código JavaScript. Esta propuesta sustituye la alternativa anterior de sesiones gestionadas por el servidor.

- FastAPI debe validar la firma y caducidad del JWT en cada solicitud protegida, además de comprobar los permisos y la pertenencia a la marca.
- La cookie debe usar `Secure` en producción y una política `SameSite` adecuada al despliegue. Las operaciones que modifican datos requieren también protección CSRF.
- Cerrar sesión elimina la cookie, pero no invalida por sí solo un JWT ya emitido. Para su invalidación inmediata se necesitaría un mecanismo de revocación; la caducidad y la renovación de tokens están pendientes de definición.

### Variables de entorno

Las direcciones y secretos deben configurarse por entorno, sin subir sus valores al repositorio:

| Variable propuesta                         | Uso                                                                                                 |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `BACKEND_URL`                              | Dirección interna utilizada por Next.js o el proxy para conectar con FastAPI.                       |
| `JWT_SECRET` u otra configuración de firma | Clave o configuración que FastAPI utiliza para emitir y validar tokens; debe mantenerse en secreto. |
| `CORS_ALLOWED_ORIGINS`                     | Orígenes del navegador permitidos si hay llamadas directas a otro origen.                           |

En Next.js, las variables con prefijo `NEXT_PUBLIC_` se exponen al navegador y no deben contener secretos. Los nombres definitivos y el mecanismo de gestión de secretos se acordarán al implementar.

### CORS

CORS determina si un navegador puede leer respuestas de otro origen, es decir, uno con distinto protocolo, dominio o puerto. Con el proxy propuesto, las llamadas del navegador usan el mismo origen y no necesitan CORS.

Si el navegador llama directamente a FastAPI desde otro origen, habrá que permitir explícitamente los orígenes, métodos y cabeceras necesarios. Si se envían credenciales, también deben habilitarse y no deben usarse comodines para esas listas. Hay que comprobar las solicitudes previas `OPTIONS` y el comportamiento de las cookies en el despliegue real.

CORS no autentica ni autoriza a los usuarios. Las llamadas entre servidores no están sujetas a la política CORS del navegador.

### Desarrollo y producción

| Aspecto       | Desarrollo                                                                                | Producción                                                                                                  |
| ------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Aplicaciones  | Next.js en `localhost:3000` y FastAPI en `localhost:8000`.                                | Aplicaciones desplegadas por separado, con sus direcciones configuradas.                                    |
| Navegador     | Llama a `/api/...` en Next.js; el proxy reenvía a FastAPI.                                | Llama a `/api/...` en el dominio público; el proxy reenvía a FastAPI.                                       |
| Variables     | Valores locales y secretos fuera del repositorio.                                         | Valores y secretos proporcionados por el entorno de despliegue.                                             |
| JWT y cookies | Se prueban con una configuración adaptada a HTTP local.                                   | HTTPS, cookie `Secure` y comprobación de CSRF y permisos.                                                   |
| CORS          | No es necesario para el navegador con el proxy; sí para llamadas directas al puerto 8000. | No es necesario para el navegador bajo el mismo origen; sí para llamadas directas entre orígenes distintos. |

## Decisiones técnicas iniciales

- **Identidad:** usar JWT con la cookie y las precauciones descritas en la sección de comunicación. Quedan por definir la duración, renovación y revocación de los tokens.
- **Autorización:** verificar identidad, permisos y pertenencia a la marca en el backend. Debe acordarse quién puede registrarse y cómo se verifica su relación con una marca.
- **Persistencia:** una base de datos relacional es una opción inicial razonable por las relaciones entre usuarios, marcas, pedidos y envíos. El producto concreto y el modelo de datos están pendientes. La nueva base de datos no será automáticamente la fuente de verdad de todos los sistemas.
- **Integraciones:** aislar los sistemas externos, registrar el origen y la fecha de actualización cuando sea posible, y contemplar errores, reintentos controlados y duplicados. No prometer inventario o seguimiento en tiempo real antes de verificar los sistemas de origen.
- **Operación:** gestionar la configuración por entorno y los secretos fuera del repositorio; prever registros sin datos sensibles, monitorización, copias de seguridad y restauración. El briefing pide disponibilidad continua para algunos servicios, pero no establece un SLA.
- **Verificación:** probar reglas de negocio, permisos entre marcas y adaptadores, además de las rutas que los exponen. Mantener migraciones y un contrato de errores coherente a medida que se construya la API.

## Riesgos y puntos de atención

| Riesgo concreto                                                                          | Consecuencia                                                                         | Prevención                                                                                                                                |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Inventario desactualizado entre los dos almacenes.                                       | Se pueden aceptar pedidos sin existencias o asignarlos al almacén equivocado.        | Acordar la fuente de verdad, registrar la fecha de actualización y señalar los datos desactualizados.                                     |
| Acceso de una marca a pedidos o envíos de otra.                                          | Se exponen datos comerciales o personales.                                           | Comprobar la pertenencia a la marca en cada operación y probar accesos indebidos.                                                         |
| Un transportista lento consume recursos de la API compartida.                            | El seguimiento puede afectar a pedidos o devoluciones.                               | Limitar el tiempo de espera, aislar fallos y comunicar que el seguimiento no está disponible.                                             |
| Reintento de una operación cuyo resultado es incierto.                                   | Pueden duplicarse asignaciones o recogidas.                                          | Usar identificadores y claves de idempotencia cuando el proveedor las admita; reconciliar el resultado antes de reintentar.               |
| JWT en cookie sin protección CSRF, o permisos revocados mientras el token sigue vigente. | Un usuario podría ejecutar operaciones no deseadas o conservar acceso temporalmente. | Aplicar protección CSRF y políticas de cookie adecuadas; usar tokens de corta duración, comprobar permisos vigentes y definir revocación. |
| Caché compartida de respuestas privadas en Next.js.                                      | Una marca podría recibir datos de otra.                                              | Evitar caché compartida para respuestas autenticadas y probar solicitudes de distintas marcas.                                            |
| Reglas de negocio en routers o formatos del transportista filtrados a otros dominios.    | Los estados pueden interpretarse mal y los cambios de proveedor propagarse.          | Mantener reglas en el dominio, traducir estados en los adaptadores y probar cada integración.                                             |
| Acoplamiento entre dominios o abstracciones innecesarias.                                | Los cambios se propagan y el equipo tarda más en mantener el sistema.                | Acordar la propiedad de los datos e introducir puertos solo cuando aíslen dependencias o protejan reglas.                                 |

## Preguntas abiertas

- ¿Quién puede registrarse y cómo se confirma su pertenencia a una marca?
- ¿Qué perfiles y permisos necesita cada dominio? ¿Qué puede consultar un destinatario sin cuenta?
- ¿Qué casos de uso y endpoints entran en la primera entrega?
- ¿Qué sistema es fuente de verdad para pedidos, inventario y seguimiento? ¿Con qué frecuencia puede actualizar cada dato?
- ¿Qué requisitos de privacidad, conservación de datos y disponibilidad se aplican en cada mercado?

## Fuentes

- [Contexto empresarial](../CONTEXT.es.md) y [briefing](../BRIEFING.md): operaciones, departamentos y sistemas existentes.
- [Contexto técnico](../memory-bank/techContext.md) y [servicios del repositorio](../services/README.es.md): estado y ubicación prevista del backend.
- [FastAPI: aplicaciones grandes y routers](https://fastapi.tiangolo.com/tutorial/bigger-applications/): organización mediante `APIRouter` e inclusión de routers.
- [FastAPI: CORS](https://fastapi.tiangolo.com/tutorial/cors/): orígenes, credenciales y solicitudes previas.
- [Next.js: variables de entorno](https://nextjs.org/docs/app/guides/environment-variables): configuración y variables públicas `NEXT_PUBLIC_`.
- [Next.js: obtención de datos](https://nextjs.org/docs/app/getting-started/fetching-data): uso de `fetch` desde componentes del servidor y del cliente.
