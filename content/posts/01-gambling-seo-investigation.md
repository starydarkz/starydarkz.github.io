---
title: "Gambling SEO: apostando con la confianza de las instituciones dominicanas - Cap 1"
date: 2026-12-26
draft: false
description: "Capítulo I — El negocio de la confianza ajena"
cover: ""
categories: ["Serie de Investigación"]
tags: [""]
readtime: "15"
featured: false
---

# Capítulo I — El negocio de la confianza ajena

Parece que algunas instituciones educativas de República Dominicana decidieron diversificar su oferta académica. Ahora, además de aprender matemáticas, informática e idiomas, aparentemente también puedes aprender a ganar el jackpot. Y todo sin salir de un dominio institucional xd.

## Todo comenzó con el instituto Loyola

Entramos en `secundaria.ipl.edu.do`, como cualquier usuario que busca información sobre el Instituto Politécnico Loyola. Es el dominio de su servicio de educación secundaria. Hasta aquí, nada fuera de lo normal.

Pero en lugar de información académica, lo que encontramos es una página inundada de contenido de apuestas bajo la marca ZONA66... máquinas tragamonedas, promociones y referencias a juegos en línea, todo ello en un idioma distinto al habitual de la institución (en indonesio).

![F14 — Pagina web secundaria.ipl.edu.do](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/01.webp?raw=true)

¿Qué hace entonces una página de apuestas dentro de un dominio institucional? ¿Sera acaso un caso aislado?

Justo a tiempo* en ese justo momento el  café acaba de estar listo. Parece que tenemos algo que investigar.

Empezamos por revisar el código fuente y qué contenido entregaba el sitio y hacia dónde apuntaban sus enlaces.

### Secundaria: ZONA66

**Evidencia E01 — HTML de Secundaria** (`secundaria.html`, original preservado):

```html
<title>ZONA66: Link Daftar Slot Hoki 777 Games Apk Gratis Download Versi 6.6 Terbaru</title>
<link rel="canonical" href="https://secundaria.ipl.edu.do/">
<link rel="amphtml" href="https://secundaria.ipl.edu.do/zona66/" />
```

El título del documento promociona apuestas y una descarga. La etiqueta `rel="canonical"` señala como URL de referencia principal la del servicio educativo, mientras la etiqueta AMP hace referencia a otra ruta del mismo dominio. El código, por tanto, no solo contiene publicidad: vincula el contenido promocional con la dirección de la institución.

Nota: Por su puesto en cada analisis realizado se dejara links de referencia y las evidencias analizadas, lo bueno del internet es que no borra y se crearon snapshots de los estados actuales al momento d erealizar la investigacion.

**Evidencia U01:** [URLScan de Secundaria](https://urlscan.io/result/01a2a5f9-ac71-736e-a08d-d5814306516d/). 

El codifo fuente analizado contiene recursos propios de una plantilla de comercio adaptada y una referencia a `zona66[.]com`. La marca, el contenido y los metadatos constituyen evidencias de una sustitución del contenido esperado. Un recurso de terceros no demuestra que su titular haya sufrido el mismo compromiso.

El mecanismo de acceso inicial y el alcance interno no están determinados, lo que si sabemos es que esto no es para nada normal xd. Nos limitaremos solo a analizar lo que esta expuesto publicamente, desde un punto de vista forense, tener acceso a los equipos afectados y a las bitacoras (logs) pueden ayudar a deterner el alcance, metodo de acceso inicial, desde donde y cuando se realizo esta intrusion o ataque web.

### Portal: otra marca de apuestas

Al ampliar la revisión a otros servicios del IPL, encontramos un segundo documento promocional, esta vez bajo la marca LANCARTOTO.

![F14 — Pagina web secundaria.ipl.edu.do](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/02.webp?raw=true)


En el portal, la etiqueta `amphtml` indicaba una ubicación externa, bajo `ingatamp[.]online/lancartoto/portal.html`. Su título declaraba LANCARTOTO y la URL indicada como principal correspondía al servicio legítimo.

```html
<title>LANCARTOTO | Tempat Belajar Dengan Materi Lengkap Untuk Persiapan Ujian Nasional</title>
<link rel="canonical" href="https://portal.ipl.edu.do/">
```

**E02:** `portal.html`. [U02: URLScan](https://urlscan.io/result/01a2b4ba-4e87-75af-975c-f1ee40f13e18/).

### Idiomas: una página que aparentemente funciona

El resultado indexado conservaba las referencias a Educación Continuada del IPL, pero incluía LANCARTOTO en el título y la descripción. A diferencia de Secundaria y Portal, encontramos una página que conservaba elementos legítimos. La anomalía no era tan evidente a primera vista.

![F14 — Resultado de Google para Idiomas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/F14-idiomas-google.webp?raw=true)

*F14. Resultado indexado que combina identidad institucional y marca de apuestas.*

 Un único fragmento es suficiente para identificarla al revisar el código:

```html
<script data-lp-id-redirect="1">
```

Estos son los elementos que identificamos en E03:

| Artefacto de E03 | Interpretación |
|---|---|
| `data-lp-id-redirect="1"` | Marcador de un script inyectado o añadido |
| `isGooglebot` | Identificación de rastreadores a partir de información del navegador |
| `window.location.replace` | API del navegador usada para cambiar de ubicación |
| `delay=1200` | Retardo declarativo de 1.2 s |
| Destino externo bajo `ingatamp[.]online` | Página AMP asociada a LANCARTOTO |

El código comprueba el tipo de visitante antes de cambiar su ubicación. Es evidencia de una lógica de ocultamiento selectivo, conocida como SEO Cloaking; no confirma qué recibió Google ni que todos los visitantes fueran redirigidos.

![D02 — Flujo de navegación observado en el análisis de Idiomas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/D02-cloaking.png?raw=true)

*D02. Interpretación de E03–E04; no prueba el comportamiento de todos los visitantes.*

**Forensic Note —** Conservar el HTML y el contenido renderizado, junto con fecha y registros HTTP, permite contrastar la lógica del código con lo que realmente se observó.

#### La página de destino

Recopilamos también `loyola.html` (E04), un documento AMP (un formato web usado para publicar páginas) con título LANCARTOTO y una URL de referencia principal que volvía al sitio institucional.

```html
<title>LANCARTOTO - Educación Continuada | IPL</title>
<link rel="canonical" href="https://idiomas.ipl.edu.do/">
```

Al contar los elementos `a[href]` de ese archivo, aparecen **13 enlaces** hacia `pusatrestaurant[.]com/lancartoto/`. El pie de página promocional y el enlace mostrado al pasar el puntero son visibles en la captura.

![F15 — Enlace de la página promocional](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/F15-idiomas-destino.webp?raw=true)

*F15. El navegador muestra una ruta promocional externa en el enlace del pie de página. E04 permite verificar que no se trata únicamente de un texto de la captura.*

La coincidencia de la URL de referencia, la marca y el enlace comercial sostiene una relación documental entre las dos páginas. No demuestra que el titular administrativo del dominio externo sea el autor de la modificación institucional.

**U03:** [escaneo de Idiomas](https://urlscan.io/result/01a2b4ba-c3d0-751e-b211-2467cd96cfaa/).

> [!TIP]
> **Defender's Note —** Un monitor que solo verifica el status HTTP o una prueba de disponibilidad no está buscando este comportamiento. Un control de integridad podría vigilar el título, la URL declarada como principal, los dominios externos y scripts añadidos, comparándolos con una línea base autorizada; un cambio legítimo debe quedar asociado a una solicitud de cambio del propietario.

### Sistemas: un indicio, no una confirmación

En los resultados de búsqueda encontramos referencias a NAGATOTO bajo el servicio de Sistemas. Sin embargo, al navegar directamente se reportó contenido normal. No conservamos un HTML anómalo de esa ruta, por lo que no la contamos como un compromiso confirmado.

![F20 — Resultado indexado de Sistemas y Montecristi](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/F20-sistemas-montecristi.webp?raw=true)

*F20. El resultado indexado de Sistemas muestra NAGATOTO. El caso municipal se desarrolla en el capítulo II.*

**Evidencia U04:** [URLScan de Sistemas](https://urlscan.io/result/01a2b4bb-467e-7585-a497-bedca18a3b54/), pendiente revalidar el contenido.

### Resultados de la revisión de Loyola

| Servicio | Hallazgo | Evidencia |
|---|---|---|
| Secundaria | Documento promocional ZONA66 con referencia al dominio institucional | E01, U01 |
| Portal | Documento LANCARTOTO y referencia externa AMP | E02, U02 |
| Idiomas | Metadatos promocionales, lógica de navegación diferenciada y documento de destino | E03, E04, F14, F15, U03 |
| Sistemas | Texto NAGATOTO indexado; sin HTML anómalo corroborado | F20, U04 |

Los tres primeros servicios muestran evidencia documental de contenido ajeno a la institución. En los HTML de Secundaria, Portal e Idiomas aparece también el mismo valor de Google Site Verification. Este dato no permite atribuir el cambio a una cuenta de terceros: puede ser un valor legítimo de la propia institución.

## La confianza como objetivo

Las tres páginas con contenido de apuestas tienen algo en común: conservan referencias a direcciones institucionales. ¿Qué podría obtener un tercero al asociar su contenido con ellas?

Un dominio institucional acumula presencia digital, enlaces y visibilidad con el tiempo. También tiene una reputación ante quienes lo utilizan.

La hipótesis de esta investigación es que **la actividad intenta aprovechar la reputación digital de sitios legítimos para mejorar la exposición de contenido de apuestas en motores de búsqueda y conseguir tráfico hacia destinos comerciales**. No hablamos de una transferencia automática de confianza o de un mejor posicionamiento garantizado: los buscadores utilizan múltiples señales y pueden detectar y penalizar estas prácticas.

Este comportamiento se conoce como *Gambling SEO Spam*. Google documenta técnicas similares en sus [políticas de spam (R01)](https://developers.google.com/search/docs/essentials/spam-policies). Las etiquetas de referencia principal y AMP son legítimas; lo anómalo es su asociación con contenido de apuestas ([R02](https://developers.google.com/search/docs/crawling-indexing/canonicalization), [R03](https://developers.google.com/search/docs/crawling-indexing/amp/enhance-amp)).

![D01 — Modelo conceptual del aprovechamiento de la confianza digital](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/D01-seo-modelo.png?raw=true)

*D01. Interpretación del objetivo comercial probable: se observa el contenido y sus vínculos, no se han medido rankings, visitas ni conversiones.*

> **Attacker's Note — La confianza también tiene valor.** Nada en los documentos permite confirmar un robo de información. En cambio, la exposición comercial es una hipótesis sustentada por las marcas, los metadatos y los enlaces observados. La reputación preexistente de un dominio puede ser un activo de interés para el operador, aunque no conozcamos sus decisiones ni el resultado real de la actividad.

## Siguiendo los enlaces, no las suposiciones

La asociación más fuerte que encontramos no fue un apodo ni una dirección IP compartida: fue una relación entre artefactos.

![D03 — Correlación documental de infraestructura y marcas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/D03-correlacion.png?raw=true)

*Las flechas sólidas representan vínculos documentales observados; las punteadas, correlaciones promocionales que no equivalen a identidad de operador.*

En el caso ZONA66, `secundaria.html` incluye una referencia a la marca bajo el dominio `zona66[.]com`. Durante la investigación se registró además un resultado de URLScan relativo a una página bajo `zona66a24[.]lol` ([U15](https://urlscan.io/result/019e200b-d255-73af-ba35-9338ea0db546/)). La segunda referencia es una pista histórica, no un flujo completo revalidado a partir del archivo de Secundaria.

En los documentos de LANCARTOTO encontramos `ingatamp[.]online` y `pusatrestaurant[.]com`; la asociación documental está respaldada por E02–E04 y las 13 referencias de la segunda por E04. No todos los recursos externos constituyen indicadores de compromiso.

## El ecosistema promocional en Telegram

Durante el seguimiento de la infraestructura se identificaron espacios promocionales en Telegram cuyo contenido incluía publicidad de LANCARTOTO, enlaces alternativos, promociones, conversaciones de soporte y menciones de ZONA66. En las capturas se observa uso del idioma indonesio. Nos interesaba comprobar la coincidencia comercial de las marcas y destinos, no identificar a personas privadas.

> **Figura F01–F02 — estructura del grupo.** Insertar versiones revisadas de las capturas originales 221052 y 221108. Se observa una agrupación temática y un espacio para bonos. Ocultar cuentas personales, avatares y datos identificativos innecesarios.
>
> **Figura F03–F04 — mensajes promocionales y soporte.** Insertar derivados revisados de 221117 y 221124. No publicar nombres de usuarios, transacciones o identificadores de cuentas.
>
> **Figura F05–F08 — promoción y URLs alternativas.** Insertar derivados de 221157, 221217, 221224 y 221239 con los enlaces visibles neutralizados. Mantener fechas si son legibles.

Las capturas 221239 y otras publicaciones hacen referencia a enlaces de acceso alternativos de la marca, un aspecto coherente con la necesidad comercial de mantener un acceso a destinos que pueden cambiar. Los mensajes son testimonios/publicidad de los propios participantes: no verificamos los pagos, premios, saldos ni resultados que anuncian.

En F09 se observan mensajes con fechas de 2025 y advertencias/promoción de enlaces en el grupo. Esto indica que existía actividad promocional previa a nuestra revisión, no que el IPL estuviese comprometido desde 2025.

> **Figura F09–F12 — contexto temporal y búsqueda interna.** Véanse el índice privado y las capturas 221244, 222509, 222834 y 223043. No utilizar conversaciones o transacciones individuales como prueba técnica de un compromiso.

En el contexto de la investigación se señaló la existencia de numerosas menciones de ZONA66 en búsquedas dentro de un grupo LANCARTOTO. No utilizaremos un conteo exacto hasta recuperar y validar la pantalla correspondiente. Una mención puede ser una promoción, una comparación o un reenvío.

**Forensic Note —** La coincidencia de marca, enlaces promocionales o funciones administrativas en un canal es una relación comercial observable. Un administrador de Telegram no es necesariamente el intruso que alteró una web; no tenemos acceso a registros internos que prueben esa identidad.

## El contexto dominicano y el modus operandi

Mientras se discuten los casinos sospechosos promocionados en redes sociales dominicanas, también conviene distinguir esa actividad del abuso técnico de sitios institucionales. El 23 de enero de 2026, la Dirección de Casinos y Juegos de Azar publicó una [advertencia sobre publicidad engañosa en plataformas digitales (R06)](https://www.casinos.gob.do/wp-content/uploads/2026/01/MHE-2026-001917-Aviso-de-Advertencia-Publicidad-enganosa-en-plataformas-digitales.pdf). No tenemos pruebas de que dicha publicidad y nuestros hallazgos compartan operadores, aunque ambos fenómenos pueden aprovechar la confianza de terceros.

Un estudio de ADEX sobre el abuso de dominios de confianza en campañas iGaming documenta páginas promocionales en dominios gubernamentales y educativos de Indonesia ([R04](https://adex.com/blog/abuse-of-trusted-domains-in-igaming/)). Un documento de trabajo del Banco de Indonesia sobre las apuestas en línea describe también la inserción de contenido de apuestas en portales oficiales y educativos ([R05, WP-14-2025, PDF](https://www.bi.go.id/id/publikasi/kajian/Documents/WP-14-2025.pdf)).

Estos ejemplos externos ofrecen un contexto coherente con nuestro modus operandi observado. No identifican a nuestras víctimas dominicanas ni atribuyen estos documentos al mismo operador investigado.

| Patrón comparativo | Evidencia local |
|---|---|
| Uso de entornos institucionales | IPL, Museo, MSP, Montecristi, UASD y El Café |
| Inserción de enlaces y contenido | HTML preservados E05–E12 |
| Respuesta anómala no necesariamente evidente al usuario | E03 y E07 |
| Comercialización mediante páginas de apuestas | E01, E02, E04, E05 y publicaciones promocionales |
| Relación técnica con el estudio externo | No establecida |

El caso dominicano merece ser contado por sí mismo, no como si ya se conociera una campaña internacional única.

## ¿Fue Loyola el único?

La investigación comenzó el miércoles 23 de diciembre de 2026. Al momento de escribir estas líneas, sábado 26, han pasado tres días y, según nuestra última revisión, todavía observamos contenido anómalo en Loyola.

¿Realmente se está vigilando la seguridad de estos servicios? ¿Habrá pasado desapercibido? ¿Se habrá detectado y estará pendiente de remediación? Son preguntas que surgen naturalmente, pero desde fuera no podemos saber qué alertas recibió la institución ni qué acciones está tomando.

Nuestro trabajo aquí es investigar lo que podemos observar, no auditar al equipo de seguridad ni repartir culpables desde la comodidad de una taza de café. El café ya se está enfriando, pero todavía queda una pregunta: ¿y si Loyola no fuera el único?

En el [segundo capítulo](02-gambling-seo-victimology.md) revisaremos los demás sitios dominicanos que encontramos, sus evidencias y las diferencias entre sus técnicas. Porque una página disponible no necesariamente es una página íntegra.

## Evidencias y referencias del capítulo

- [Inventario E01–E15, U01–U16 y F01–F29](evidence-index.md) — documento de trabajo privado, no publicar los originales sin revisión.
- U01 [Secundaria](https://urlscan.io/result/01a2a5f9-ac71-736e-a08d-d5814306516d/); U02 [Portal](https://urlscan.io/result/01a2b4ba-4e87-75af-975c-f1ee40f13e18/); U03 [Idiomas](https://urlscan.io/result/01a2b4ba-c3d0-751e-b211-2467cd96cfaa/); U04 [Sistemas](https://urlscan.io/result/01a2b4bb-467e-7585-a497-bedca18a3b54/); U15 [destino asociado a ZONA66](https://urlscan.io/result/019e200b-d255-73af-ba35-9338ea0db546/).
- [Indicadores contextualizados](iocs.csv) y [hashes SHA-256](sha256.txt).
- [Fuentes y referencias](references.md).

**Nota editorial:** investigación de observación externa sobre material recopilado y aportado por el investigador. No se realizaron pruebas de explotación ni se verificaron sistemas internos. Las capturas de Telegram requieren revisión de privacidad antes de publicación. No afirmar falta de aviso institucional ni ausencia de remediación sin verificarlas.
