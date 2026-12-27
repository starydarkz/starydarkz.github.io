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

El codigo fuente analizado contiene recursos propios de una plantilla de comercio adaptada y una referencia a `zona66[.]com`. La marca, el contenido y los metadatos constituyen evidencias de una sustitución del contenido esperado. Un recurso de terceros no demuestra que su titular haya sufrido el mismo compromiso.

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

A diferencia de Secundaria y Portal, en `idiomas.ipl.edu.do` encontramos una página que todavía conservaba su contenido institucional. Sin embargo, detrás de esta aparente normalidad existía un mecanismo de redirección bastante interesante.

Al revisar el código fuente encontramos el siguiente script:

```html
<script data-lp-id-redirect="1">
(function(){
  var target="https://ingatamp.online/lancartoto/loyola.html";
  var delay=1200;
  function isGooglebot(){
    try {
      var ua = String(navigator.userAgent || '').toLowerCase();
      return ua.indexOf('googlebot') !== -1
        || ua.indexOf('google-inspectiontool') !== -1
        || ua.indexOf('adsbot-google') !== -1
        || ua.indexOf('apis-google') !== -1
        || ua.indexOf('mediapartners-google') !== -1
        || ua.indexOf('storebot-google') !== -1
        || ua.indexOf('google-extended') !== -1
        || ua.indexOf('googleother') !== -1;
    } catch (e) { return false; }
  }
  function go(){ try { window.location.replace(target); } catch (e) {} }
  if (isGooglebot()) return;
  setTimeout(go, delay);
})();
</script>
```

Lo primero que llama nuestra atención es la función `isGooglebot()`. Esta obtiene el User-Agent del navegador mediante `navigator.userAgent` y busca ocho identificadores asociados a servicios de Google. No verifica la identidad real del visitante: simplemente compara cadenas de texto.

Pero ¿por qué una plataforma de educación continua necesitaría identificar específicamente a los rastreadores de Google antes de redirigir a sus visitantes?

La respuesta está en estas dos líneas:

```javascript
if (isGooglebot()) return;
setTimeout(go, delay);
```

Si encuentra una coincidencia, el script termina sin ejecutar la redirección. En caso contrario, programa la ejecución de `go()` después de 1,200 milisegundos. Esta función utiliza `window.location.replace(target)` para navegar hacia el dominio externo, sustituyendo la entrada actual del historial del navegador. Por eso, el botón de retroceso no necesariamente devuelve al usuario a la página institucional.

![Flujo de redirección selectiva](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/flujo-idiomas.webp?raw=true)

*Flujo reconstruido a partir del script original.*

Este comportamiento es consistente con una técnica conocida como **SEO Cloaking**. La posible intención es aprovechar la reputación del dominio institucional para obtener visibilidad en buscadores mientras los visitantes convencionales son enviados hacia contenido de apuestas. El código demuestra la lógica selectiva, pero no que Google haya sido efectivamente engañado.

#### ¿A dónde nos lleva la redirección?

Al acceder al destino definido en `target`, encontramos nuevamente contenido promocional asociado a LANCARTOTO.

![Página externa de destino](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/03.webp?raw=true)

*Página externa indicada por el script de Idiomas.*

En el HTML de esta segunda página identificamos 13 enlaces hacia `pusatrestaurant[.]com/lancartoto/`. Esto establece una relación documental entre ambas páginas, pero no permite atribuir la modificación institucional a los operadores del dominio externo.

Lo interesante es que no era necesario reemplazar completamente el contenido institucional. Bastaba con añadir un script que controlara el destino del visitante. No estamos ante una redirección HTTP tradicional, sino ante una navegación ejecutada del lado del cliente mediante JavaScript, después de recibir el HTML.

**Defender's Note —** Un monitor que únicamente comprueba respuestas HTTP 200 podría pasar por alto este comportamiento. Resulta importante vigilar la integridad del contenido, los cambios en scripts y las conexiones hacia dominios externos no autorizados.

[Escaneo de Idiomas en URLScan](https://urlscan.io/result/01a2b4ba-c3d0-751e-b211-2467cd96cfaa/).



**U03:** [escaneo de Idiomas](https://urlscan.io/result/01a2b4ba-c3d0-751e-b211-2467cd96cfaa/).

> [!TIP]
> **Defender's Note —** Un monitor que solo verifica el status HTTP o una prueba de disponibilidad no está buscando este comportamiento. Un control de integridad podría vigilar el título, la URL declarada como principal, los dominios externos y scripts añadidos, comparándolos con una línea base autorizada; un cambio legítimo debe quedar asociado a una solicitud de cambio del propietario.

### Sistemas: otra sorpresa en Google

Continuando con la búsqueda de otros servicios del Loyola, encontramos algo curioso. Entre los resultados de Google aparecía `sistemas.ipl.edu.do`, pero esta vez asociado a una marca de apuestas diferente: NAGATOTO.

![Resultado de Google asociado al servicio de Sistemas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/F20-sistemas-montecristi.webp?raw=true)

Sin embargo, al acceder directamente a la página, encontramos contenido aparentemente normal. A diferencia de los casos anteriores, no pudimos identificar contenido de apuestas dentro de la página ni confirmar la existencia de algún mecanismo de redirección.

Es posible que Google todavía conservara información de una modificación anterior o que existiera algún mecanismo de ocultamiento que no logramos identificar durante nuestra revisión. Por el momento, lo dejaremos como un hallazgo sospechoso.

### Una misma institución, diferentes escenarios

Hasta este punto, habíamos encontrado cuatro servicios de una misma institución relacionados, de alguna manera, con contenido de apuestas en línea.

En Secundaria y Portal encontramos páginas promocionales que se mostraban directamente bajo los dominios institucionales. En Idiomas, por el contrario, se conservaba la página legítima, pero se utilizaba JavaScript para redirigir selectivamente a los visitantes. Finalmente, en Sistemas encontramos referencias a apuestas en Google, aunque no pudimos confirmar su origen.

Lo interesante es que, aunque los mecanismos observados son diferentes, todos presentan un elemento en común: la asociación de contenido de apuestas con dominios que poseen una identidad y reputación institucional.

Y es precisamente aquí donde nuestra investigación comienza a tomar otro rumbo. Quizás lo más valioso para quienes están detrás de estas modificaciones no sea el contenido de las páginas ni la información que almacenan, sino algo que la institución ha construido durante años: **su reputación y la confianza asociada a sus dominios.**

## La confianza como objetivo

Las tres páginas con contenido de apuestas tienen algo en común: conservan referencias a direcciones institucionales. ¿Qué podría obtener un tercero al asociar su contenido con ellas?

Un dominio institucional acumula presencia digital, enlaces y visibilidad con el tiempo. También tiene una reputación ante quienes lo utilizan.

La hipótesis de esta investigación es que **la actividad intenta aprovechar la reputación digital de sitios legítimos para mejorar la exposición de contenido de apuestas en motores de búsqueda y conseguir tráfico hacia destinos comerciales**. No hablamos de una transferencia automática de confianza o de un mejor posicionamiento garantizado: los buscadores utilizan múltiples señales y pueden detectar y penalizar estas prácticas.

Este comportamiento se conoce como *Gambling SEO Spam*. Google documenta técnicas similares en sus [políticas de spam (R01)](https://developers.google.com/search/docs/essentials/spam-policies). Las etiquetas de referencia principal y AMP son legítimas; lo anómalo es su asociación con contenido de apuestas ([R02](https://developers.google.com/search/docs/crawling-indexing/canonicalization), [R03](https://developers.google.com/search/docs/crawling-indexing/amp/enhance-amp)).

![D01 — Modelo conceptual del aprovechamiento de la confianza digital](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/D01-seo-modelo.png?raw=true)

*D01. Interpretación del objetivo comercial probable: se observa el contenido y sus vínculos, no se han medido rankings, visitas ni conversiones.*

> **Attacker's Note — La confianza también tiene valor.** Nada en los documentos permite confirmar un robo de información. En cambio, la exposición comercial es una hipótesis sustentada por las marcas, los metadatos y los enlaces observados. La reputación preexistente de un dominio puede ser un activo de interés para el operador, aunque no conozcamos sus decisiones ni el resultado real de la actividad.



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
