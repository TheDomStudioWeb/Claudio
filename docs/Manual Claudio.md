# Manual de Claudio — asistente personal de voz

Claudio es un asistente de voz con inteligencia artificial (Claude, de Anthropic), inspirado en J.A.R.V.I.S. Habla y escucha en español, recuerda a las personas y, en el teléfono, puede manejar la agenda, los mensajes y las llamadas. Lo desarrolla The DOM Studio Web.

## Dónde funciona

| Versión | Cómo se instala | Qué incluye |
|---|---|---|
| Teléfono Android | APK desde GitHub Releases ("Claudio — última versión") | Todo: voz, activación diciendo "Claudio", asistente del teléfono (agenda, contactos, WhatsApp, SMS, llamadas, alarmas, apps) |
| Windows | Instalador `Claudio-Setup.exe` desde GitHub Releases ("Claudio para Windows") | Círculo flotante sobre cualquier ventana, activación diciendo "Claudio", atajo de teclado, memoria y manuales |
| Navegador (PC o iPhone) | Enlace web de GitHub Pages | Conversación por voz o texto, memoria y manuales |

La clave de API, la memoria y los manuales se guardan en cada dispositivo por separado.

## Primer uso

1. Abrir Claudio y entrar a **⚙ Protocolos**.
2. Pegar la **clave de API de Anthropic** (console.anthropic.com → API Keys). Es obligatoria.
3. Completar **Su nombre** (para que Claudio sepa cuándo habla el dueño) y **¿Cómo debo llamarlo a usted?**.
4. Elegir el **núcleo de IA**: Haiku (rápido y económico, recomendado para el día a día), Sonnet (equilibrado) u Opus (máximo razonamiento).
5. Opcional: contexto personal, voz, velocidad y tono.
6. Tocar **Guardar**.

## Cómo hablarle

- **Tocar el círculo** (o el micrófono) y hablar después del bip.
- **Decir "Claudio"** si la activación por voz está encendida. Conviene hacer una pausa breve antes de la pregunta.
- **Escribir** en el cuadro de texto.
- **En Windows:** Ctrl + Mayús + Espacio desde cualquier programa.
- Para **interrumpirlo** mientras habla, tocar el círculo o el micrófono.
- Con **Conversación continua** activada, vuelve a escuchar solo al terminar de responder. Si no se dice nada en unos segundos, deja de escuchar.

## Ajustes (⚙ Protocolos)

- **Clave de API, núcleo de IA, nombre del asistente, su nombre, cómo llamarlo.**
- **Contexto personal:** datos que Claudio tiene siempre presentes.
- **Voz, velocidad y tono.** Con "Probar voz" se escucha cómo suena.
- **Conversación continua** y **Búsqueda web** (para noticias, clima o precios; cuesta un centavo por búsqueda).
- **Activación por voz:** escuchar el nombre sin internet. **Sensibilidad:** más alta lo escucha mejor pero puede activarse solo; más baja, al revés.
- **Asistente del teléfono** (solo Android): botones "Dar permisos" y "Leer notificaciones".
- **Borrar conversación:** vacía el registro, sin tocar personas ni manuales.

## Personas y memoria (botón de las dos siluetas)

- **Presentar a alguien:** "Claudio, te presento a Laura, mi esposa. Tuteala." Queda guardada su ficha.
- **Cuando habla otra persona:** debe decir "Hola Claudio, te habla Laura". Arriba aparece "Hablando con Laura". Para volver al dueño: "vuelvo yo" o tocar ese cartel. A los 20 minutos sin uso vuelve solo al dueño.
- Claudio **no reconoce voces**: confía en quien dice ser.
- **Datos sueltos:** "acordate de que…" y "olvidate de…".
- Lo que el dueño guardó sobre otra persona es confidencial; solo el dueño puede pedir borrar o cambiar fichas.
- En la pantalla de Personas se ven y se borran las fichas y los datos.

## Manuales

En **Personas → Manuales → Subir manual** se cargan manuales de cualquier app (PDF, TXT o MD). Claudio los consulta solo cuando alguien pregunta cómo funciona esa app y explica paso a paso según el manual; si algo no está, lo dice. Conviene ponerle al archivo un nombre claro, por ejemplo "Hub Comercial X5.pdf".

## Asistente del teléfono (Android)

Ejemplos: "¿Qué tengo mañana?", "Agendame el jueves a las 10 una reunión", "Pasá la reunión de las 16 a las 18", "¿Tengo mensajes nuevos?", "Respondele a Laura que llego en diez minutos", "Mandale un WhatsApp a mi jefe…", "Llamá a Laura", "Prepará un mail para…", "Poneme una alarma a las 7", "Temporizador de 20 minutos", "Abrí Spotify", "Llevame a la agencia", "Poné música de…".

Seguridad:
- **Siempre confirma** antes de enviar, llamar o modificar la agenda, y solo actúa con un "sí".
- **Bancos y billeteras bloqueados:** nunca abre ni lee Banco Macro, Galicia, Mercado Pago, Banco del Sol, Pago Fácil, Prex, Brubank, MODO ni ninguna app con "banco", "billetera" o "wallet" en el nombre.
- Con el teléfono **bloqueado** solo responde consultas y la agenda; para lo demás pide desbloquear.
- WhatsApp a un contacto nuevo abre el chat con el mensaje escrito; el usuario toca enviar. Las respuestas desde notificaciones se envían directo.

Instalación en Android: Play Protect puede bloquear la APK por el permiso de leer notificaciones. Se instala desde la PC con `adb install -r Claudio.apk`, o desactivando Play Protect solo durante la instalación y volviéndolo a activar. Si un permiso aparece gris: Ajustes → Apps → Claudio → ⋮ → "Permitir configuración restringida".

Para que la escucha del nombre no se duerma: Ajustes → Apps → Claudio → Batería → "Sin restricciones", y desactivar "Administrar la app si no se usa". La notificación indica el estado: "Claudio está atento" o "Claudio está conversando". Después de reiniciar el teléfono hay que abrir Claudio una vez.

## Claudio para Windows

- Queda como un **círculo flotante** sobre todas las ventanas. Se arrastra desde el anillo exterior a cualquier lugar de la pantalla y recuerda la posición.
- **Tocar el centro** del círculo: hablar.
- **Botón que aparece al pasar el mouse** (esquina del círculo): abre el panel completo. En el panel, el primer botón de arriba lo vuelve a reducir a círculo.
- **Ícono junto al reloj de Windows:** abrir panel, hablar, ocultar o mostrar, "Iniciar con Windows" y salir.
- **Atajo global:** Ctrl + Mayús + Espacio.
- Arranca solo al encender la PC (se puede desactivar desde el ícono).
- El reconocimiento de voz funciona **sin internet** con un modelo en español incorporado; la IA sí necesita conexión.
- Instalación: Windows puede mostrar "Windows protegió su PC" porque la app no tiene firma comercial: tocar **Más información → Ejecutar de todas formas**. Si no escucha, revisar Configuración → Privacidad → Micrófono → permitir apps de escritorio.

### Que no se active con cualquier charla (Windows y teléfono)
- **Después de responder, en el teléfono** Claudio sigue escuchando sin límite de repreguntas (conversación continua real). La charla sigue hasta que se diga «gracias», «chau», «listo» o «deja de escuchar», o se toque el círculo; si pasa cerca de un minuto sin que nadie hable, también se cierra y vuelve a esperar su nombre.
- **Apagar y volver a encender la escucha por nombre, con la voz:** «Claudio, dejá de escuchar» (también «no me escuches», «apagá la escucha») apaga la activación por nombre; para volver a prenderla, tocar el círculo y decir «**reactivá la escucha por nombre**» (también «activá la escucha», «volvé a escuchar mi nombre»). Es lo mismo que la opción de Protocolos.
- **En Windows** escucha como máximo **2 repreguntas seguidas**, con una ventana corta (5 segundos), para no engancharse con cualquier conversación de fondo.
- **Cerrar la charla:** decirle «gracias», «listo», «chau», «eso es todo» o «silencio» corta la conversación sin respuesta y sin seguir escuchando.
- **Apagar la escucha por nombre:** decirle «dejá de escuchar» (o «no me escuches»), o desmarcar **Escuchar mi nombre** en el menú del ícono junto al reloj. Para llamarlo después: atajo Ctrl + Mayús + Espacio o tocar el círculo. Se vuelve a activar marcando de nuevo esa opción.
- **Detección del nombre más estricta (Windows):** el nombre tiene que decirse al comienzo de la frase, bien pronunciado y con buena confianza; palabras parecidas como «claro» o «audio» ya no lo activan.
- **Si todavía se activa solo:** subir el valor de **Sensibilidad** en Protocolos lo vuelve más exigente (menos falsos avisos). Si no lo escucha a usted, bajarlo un poco.
- **Cuidado en reuniones o videollamadas:** si hay gente hablando cerca, conviene desmarcar **Escuchar mi nombre**.

## Modo reunión (solo teléfono Android)

Graba una reunión en segundo plano, solo audio, en archivos de unos 25 minutos guardados en Música > Claudio Reuniones, para transcribirlos después con Gemini. Se inicia diciendo "Claudio, empezá la reunión" o con el botón del círculo con punto. Mientras graba, Claudio no escucha ni habla; se termina desde la notificación, la barra roja o el panel. No graba llamadas ni videollamadas. Ver el manual aparte "Manual Modo Reunion".

## Mensajes de error frecuentes

- **Se agotó el crédito:** cargar saldo en la consola de Anthropic (Billing).
- **La clave de API no es válida:** revisarla en Protocolos.
- **La conexión está muy lenta o se cortó:** reintentar o pasar a Wi-Fi.
- **Falla la búsqueda web:** desactivarla en Protocolos.
- Debajo de cada error aparece un "Detalle técnico" útil para soporte.

## Costos de uso (referencia)

Con el núcleo Haiku, cada interacción cuesta menos de un décimo de centavo de dólar; con uso intenso, menos de un dólar por mes. Sonnet cuesta unas 20 veces más y Opus unas 40.

## Juntar archivos en una sola carpeta (APK)

Claudio puede juntar en una carpeta los archivos de un tema (por ejemplo FINANCO y DOMINO de las últimas 3 semanas), quedarse con la última versión y limpiar los lugares viejos. Se le pide por voz: "Claudio, juntá todo lo de FINANCO y DOMINO de las últimas tres semanas".

**Primera vez:** Android abre la pantalla "Acceso a todos los archivos". Hay que activar Claudio y volver a la app.

**Paso a paso (siempre con tu confirmación):**
1. **Buscar** (no toca nada). Busca por el *nombre* del archivo y la fecha de modificación (no mira el contenido). Cuenta cuántos encuentra, cuántos son repetidos y cuántas son versiones anteriores.
2. **Copiar.** Crea `Documentos/FINANCO-DOMINO` y copia ahí lo que se conserva. Cada copia se compara con el original. Los originales siguen en su lugar.
3. **Limpiar.** Solo si la copia salió perfecta y decís que sí, los originales y los repetidos se mueven a `Documentos/_papelera_claudio`. Quedan 7 días y después se borran solos.
4. **Deshacer.** "Claudio, restaurá los archivos" los devuelve a su lugar original (último lote).

**Cómo elige la última versión:** si dos archivos son idénticos, deja uno. Si tienen nombres de la misma familia (`GUIA_v2`, `GUIA (3)`, `GUIA_final`) y contenido distinto, deja el más nuevo. Si son muy distintos en tamaño, los marca como dudosos y te pregunta; no los toca.

**Límites:** no busca dentro del contenido de los archivos, no entra a carpetas privadas de otras apps (Android/data) y nunca toca apps bancarias.

## Clasificador de fotos de X5 (APK)

Claudio puede revisar la galería completa del teléfono (cámara, WhatsApp, ediciones, descargas) y separar las fotos históricas de X5 en carpetas, para armar videos o presentaciones. Se le pide por voz: "Claudio, clasificá las fotos de X5" (para una prueba: "con 100 fotos").

**Primera vez:** necesita el mismo permiso "Acceso a todos los archivos" que "Juntar archivos".

**Qué busca:**
- **Entregas:** una persona con llaves de vehículo en la mano, o una persona junto a un auto o una moto. Un vehículo solo NO alcanza: las fotos de stock o de catálogo se descartan.
- **Planes:** una persona con la carpeta de contrato en la mano (generalmente blanca, con el logo de X5) o firmándola.
- **Revisar logo X5:** se ve el logo de X5 pero no hay entrega ni contrato claros (por ejemplo, el salón). Quedan aparte para que las mires vos.
- Todo lo demás se descarta: fotos familiares o de grupos sin vehículo, llaves ni carpeta, vehículos solos, paisajes, capturas, memes.

**Cómo trabaja:**
1. Recorre la galería y salta las repetidas: las idénticas y también las casi idénticas (las que WhatsApp recomprime). No borra nada.
2. Achica cada foto y la mira con IA (modelo Haiku, con la clave de API cargada en Protocolos). Corre en segundo plano, puede tardar varios minutos y avisa con la voz al terminar. "Claudio, ¿cómo va el clasificador?" cuenta el avance.
3. **Copia** (no mueve) las fotos a `Imágenes/X5-Historia/Entregas`, `Planes` y `Revisar_logo_X5`, con la fecha al inicio del nombre. Los originales quedan donde estaban.
4. Guarda `indice.csv` en `X5-Historia` con fecha, categoría, origen y motivo de cada foto, para ordenarlas en una línea de tiempo.

**Costo:** cada foto analizada consume una consulta de IA con imagen (centavos de dólar cada varios cientos de fotos con Haiku). Por eso conviene empezar con la prueba de 100 y recién después pedir toda la galería ("cantidad 0"; Claudio te avisa antes).

**Privacidad:** son fotos de clientes y se envían achicadas a la IA para analizarlas.

**Límites:** puede equivocarse (por ejemplo, tomar por entrega una foto de un cliente con un auto que no es de una entrega); por eso existe la carpeta de revisión y todo se copia sin tocar originales. No lee fotos dentro de carpetas privadas de otras apps (Android/data).

## Cámara: fotos y videos directos (APK)
Claudio puede sacar fotos y grabar videos **sin abrir la app de cámara**. Todo queda en la galería, en la carpeta **Claudio** (fotos en Pictures/Claudio, videos en Movies/Claudio).
- **Foto:** "Claudio, sacame una foto", "una selfie", "una foto en 5 segundos", "con flash". Por defecto usa la cámara trasera; "selfie" o "de frente" usa la frontal.
- **Video:** "Claudio, grabá un video". Para terminar: tocar el círculo y decir "detener video". Corta solo a los 10 minutos si se olvida.
- **Video con tiempo:** "grabá un video de 30 segundos": se corta solo y Claudio avisa al terminar.
- **Mientras graba, Claudio no habla** (para que su voz no quede en el video): ni antes ni después de empezar. Recién habla al terminar.
- La primera vez Android pide permiso de cámara (y micrófono para el sonido del video); después hay que repetir el pedido.
- **Siempre suena el obturador y Android muestra el indicador de cámara en uso**; Claudio no lo oculta.
- **Claudio tiene que estar abierto en pantalla.** Android no deja usar la cámara desde segundo plano ni con la pantalla apagada.
- Mientras graba un video no escucha su nombre; al detener el video vuelve a escucharlo.
- Claudio no ve las fotos: confirma que las sacó, pero no las describe.

## La imagen de Claudio
En pantalla Claudio se muestra con su imagen holográfica animada: el anillo azul gira alrededor de la carita cuando escucha (más rápido) o habla (la carita late con la voz). Al pensar, el anillo se vuelve dorado, gira como una moneda y se convierte en una esfera de alambre con ojos y órbitas doradas girando; en rojo si hubo un error.

## Parte del día (anticipación, estilo JARVIS)
Si está activado (⚙ Protocolos → "Parte del día al abrir"), al abrir la app en el teléfono Claudio saluda una vez y da un resumen hablado del día: próximos eventos de la agenda y mensajes sin responder que parezcan importantes. Lo hace una sola vez por día; si no hay nada para destacar, lo dice en una frase. Solo en el teléfono (usa agenda y mensajes). Para apagarlo, destildá esa opción en Protocolos.

**Con el Hub Comercial X5:** si en ⚙ Protocolos cargás la clave de solo lectura del Hub (la misma del widget del launcher), el parte del día también incluye cuántas entrevistas hay hoy y cuál es la próxima, los leads vencidos más atrasados con su asesor y si hubo alguna venta en las últimas 48 horas. Durante el día podés preguntarle "¿qué tengo hoy en el Hub?", "¿qué leads están vencidos?" o "¿hubo ventas?". Claudio solo lee el Hub: no carga ni modifica nada. Sin la clave, el parte sigue como antes (agenda y mensajes).

## Encender y apagar la escucha por voz hablando
Se le puede pedir de viva voz: "Claudio, volvé a escuchar" / "activá la escucha" para que vuelva a escuchar su nombre, o "dejá de escuchar" / "pausá la escucha" para que deje de hacerlo. Antes solo entendía frases muy exactas; ahora lo resuelve con cualquier forma de pedirlo.

## Si se activaba solo con cualquier palabra (arreglado)
En el teléfono, la activación por nombre se afinó: suma palabras señuelo que absorben los sonidos parecidos, exige que el nombre se pronuncie completo y al principio de la frase, y pide más confianza antes de despertarse. Si aun así se activa de más, bajá la Sensibilidad en Protocolos; si no te escucha, subila.

## Memoria de largo plazo (recordar charlas de días atrás)
Claudio guarda una bitácora local de las conversaciones (mucho más que las últimas charlas). Si le preguntás por algo que hablaron antes —"¿qué te dije sobre tal cosa?", "retomá lo de ayer", "lo que hablamos la semana pasada"— busca en esa bitácora y te lo recuerda con la fecha. Todo queda en el teléfono; no se envía a ningún lado. Para borrarla, usá "Borrar memoria de conversación" en Protocolos (también borra la bitácora).

## Nube: memoria compartida entre tus dispositivos (opcional y gratis)
Claudio puede guardar su memoria en la nube para que la misma información aparezca en el teléfono y en la PC: las personas que conoce, los datos que guardaste, la bitácora de conversaciones y los manuales cargados. Es opcional y gratis (usa el plan Spark de Firebase, sin costo para el uso personal).

Importante: **la clave de API de Anthropic nunca sube a la nube.** Vive solo en el dispositivo donde la cargaste. Lo mismo con las demás claves (Gemini, AssemblyAI, token de GitHub). Eso mantiene a Claudio gratis para vos más allá del costo de Anthropic.

**Cómo se activa.** En `www/config.js` se pega la configuración de un proyecto de Firebase (pasos dentro del propio archivo). Mientras `config.js` tenga `null`, Claudio funciona igual que siempre, con la memoria solo en el teléfono. Con la configuración puesta, aparece en Protocolos una tarjeta "Nube" con el botón **Conectar con Google**. Al iniciar sesión, Claudio baja lo que haya en la nube, lo fusiona con lo local y, desde ahí, mantiene todo sincronizado al instante entre tus dispositivos.

**Cómo inicia sesión en cada equipo.**
- **Teléfono (APK):** al tocar *Conectar con Google* aparece el selector de cuentas de Google del propio teléfono (login nativo), sin abrir el navegador. Si falla con un mensaje sobre la "huella SHA-1", falta cargar la huella de la APK en Firebase o el archivo `google-services.json` quedó viejo.
- **Windows:** Google no permite iniciar sesión dentro de apps de escritorio, así que Claudio abre tu navegador en una página propia («Claudio · Nube»). Tocás **Entrar con Google**, elegís la cuenta y el navegador te devuelve a Claudio, que queda conectado. Después podés cerrar esa pestaña.
- **Navegador (PWA):** ventana emergente de Google; el dominio `thedomstudioweb.github.io` tiene que estar autorizado en Firebase.
- **Salir de la nube** cierra la sesión; en el teléfono, la próxima vez vuelve a preguntar qué cuenta usar.

**Separación por cliente (base de la versión comercial).** Cada usuario que inicia sesión guarda su memoria bajo `clientes/{su-uid}`. Las reglas de seguridad (`firestore.rules`) hacen que nadie pueda leer ni escribir el árbol de otro usuario: la separación la garantiza el servidor, no solo la app. Tu cuenta es tu UID; un cliente futuro tiene el suyo y nunca ve tu memoria. Por eso esta misma base sirve después para vender Claudio con memoria separada por cliente.

## Modo radio (entrevistas y presentaciones en vivo)
- **Para qué sirve:** que Claudio hable al aire con el conductor y la audiencia sin exponer nada personal. Contesta en dos o tres oraciones y explica qué es una PWA, qué hace The DOM Studio Web, en qué rubros trabajan sus aplicaciones, cómo se compara con Duet y qué desarrollos vienen.
- **Cómo se activa:** diciendo «Claudio, activá el modo radio» (o «modo radio»), o en Protocolos → «Modo radio». Arriba aparece el cartel rojo «EN EL AIRE · MODO RADIO».
- **Cómo se apaga:** «salí del modo radio» (o «apagá el modo radio»), o el mismo interruptor en Protocolos. Vuelve todo a la normalidad.
- **Qué deja afuera mientras está activo:** la memoria de personas y datos, el contexto del usuario, las conversaciones anteriores, la agenda, los mensajes, los contactos, las llamadas, la cámara, los archivos, la búsqueda en internet y el parte del día. Aunque se lo pidan al aire, no puede leerlos: no tiene esas herramientas.
- **Qué sabe decir:** sale de la guía incorporada (docs/Manual Modo Radio.md). Para cambiarla sin tocar la app, se carga en Manuales un archivo con el título «Modo radio» y Claudio usa ese.
- **Reglas al aire:** no da precios, fechas de lanzamiento ni nombres de clientes; no habla de la vida privada de Daniel; no critica otros productos; si no sabe, le pasa la pregunta a Daniel. Sobre la IA en el desarrollo, solo si preguntan: Daniel diseña cada herramienta y usa la inteligencia artificial como asistente, igual que un arquitecto usa su programa de diseño.
- **Antes de salir al aire:** probar el sonido del teléfono con el operador, tener buena conexión (Wi-Fi del estudio o datos) y llevar un audio grabado de Claudio por si falla.

## Dirección de arte usada
Claudio (asistente de voz JARVIS): concepto núcleo/orbe de IA, estructura de consola oscura con orbe central reactivo, gesto = el orbe que responde al estado (escuchando / procesando / hablando). La tarjeta de nube reusa el estilo de campos existente, sin gesto nuevo.
