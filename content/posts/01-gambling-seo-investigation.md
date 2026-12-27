---
title: "Black Hat SEO: apostando con la confianza de las instituciones dominicanas - Capítulo I"
date: 2026-12-26
draft: false
description: "Capítulo I — El negocio de la confianza ajena"
cover: "https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/Gambling SEO_ La trampa institucional.png?raw=true"
categories: ["Serie de Investigación"]
tags: ["Gambling SEO", "Black Hat SEO", "SEO Cloaking", "Ciberseguridad", "República Dominicana"]
readtime: "15"
featured: false
---

# Capítulo I — El negocio de la confianza ajena

Parece que algunas instituciones educativas de República Dominicana decidieron diversificar su oferta académica. Ahora, además de aprender matemáticas, informática e idiomas, aparentemente también puedes aprender a ganar el jackpot. Y todo sin salir de un dominio institucional xd.

## Todo comenzó con el Instituto Politécnico Loyola

Entramos en `secundaria.ipl.edu.do`, como cualquier usuario que busca información sobre el Instituto Politécnico Loyola. Es el dominio de su servicio de educación secundaria. Hasta aquí, nada fuera de lo normal.

Pero en lugar de información académica, lo que encontramos es una página inundada de contenido de apuestas bajo la marca ZONA66: máquinas tragamonedas, promociones y referencias a juegos en línea, todo ello en un idioma distinto al habitual de la institución (indonesio).

![Página web de Secundaria](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/01.webp?raw=true)

¿Qué hace entonces una página de apuestas dentro de un dominio institucional? ¿Será acaso un caso aislado?

Justo a tiempo: el café acaba de estar listo. Parece que tenemos algo que investigar.

Empezamos por revisar el código fuente para entender qué contenido entregaba el sitio y hacia dónde apuntaban sus enlaces.

### Secundaria: ZONA66

En el código fuente de Secundaria encontramos lo siguiente:

```html
<title>ZONA66: Link Daftar Slot Hoki 777 Games Apk Gratis Download Versi 6.6 Terbaru</title>
<link rel="canonical" href="https://secundaria.ipl.edu.do/">
<link rel="amphtml" href="https://secundaria.ipl.edu.do/zona66/" />
```

El título del documento promociona apuestas y una descarga. La etiqueta `rel="canonical"` señala como URL de referencia principal la del servicio educativo, mientras la etiqueta AMP hace referencia a otra ruta del mismo dominio. El código, por tanto, no solo contiene publicidad: vincula el contenido promocional con la dirección de la institución.

{{< alert type="tip" title="Nota técnica: Perspectiva Forense" >}}
En cada análisis se conservarán enlaces de referencia, evidencias y snapshots del estado observado. El contenido web puede cambiar o desaparecer. Conservar archivos HTML, capturas y escaneos, junto con su fecha, URL y hash, permite documentar lo observado.
{{< /alert >}}

**Escaneo de Secundaria:** <https://urlscan.io/result/01a2a5f9-ac71-736e-a08d-d5814306516d/> 

El código fuente analizado contiene recursos propios de una plantilla de comercio adaptada y una referencia a `zona66[.]com`. La marca, el contenido y los metadatos constituyen evidencias de una sustitución del contenido esperado. Un recurso de terceros no demuestra que su titular haya sufrido el mismo compromiso.

No conocemos el mecanismo de acceso inicial ni el alcance interno, pero lo que sí sabemos es que esto no es para nada normal xd. Nos limitaremos a analizar lo que está expuesto públicamente. Desde una perspectiva forense, el acceso autorizado a los servidores afectados y sus bitácoras (logs) podría ayudar a determinar el alcance, el método de acceso inicial y cuándo se introdujeron las modificaciones.

### Portal: otra marca de apuestas

Al ampliar la revisión a otros servicios del IPL, encontramos un segundo documento promocional, esta vez bajo la marca LANCARTOTO.

![Página web del Portal](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/02.webp?raw=true)


En el portal, la etiqueta `amphtml` indicaba una ubicación externa, bajo `ingatamp[.]online/lancartoto/portal.html`. Su título declaraba LANCARTOTO y la URL indicada como principal correspondía al servicio legítimo.

```html
<title>LANCARTOTO | Tempat Belajar Dengan Materi Lengkap Untuk Persiapan Ujian Nasional</title>
<link rel="canonical" href="https://portal.ipl.edu.do/">
```

**Escaneo del Portal:** <https://urlscan.io/result/01a2b4ba-4e87-75af-975c-f1ee40f13e18/>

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

Si encuentra una coincidencia, el script termina sin ejecutar la redirección. En caso contrario, programa la ejecución de `go()` después de 1.200 milisegundos (1,2 segundos). Esta función utiliza `window.location.replace(target)` para navegar hacia el dominio externo, sustituyendo la entrada actual del historial del navegador. Por eso, el botón de retroceso no necesariamente devuelve al usuario a la página institucional.

![Flujo de redirección selectiva](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/flujo-idiomas.webp?raw=true)

*Flujo reconstruido a partir del script original.*

Este comportamiento es consistente con una técnica conocida como **SEO Cloaking**. La posible intención es aprovechar la reputación del dominio institucional para obtener visibilidad en buscadores mientras los visitantes convencionales son enviados hacia contenido de apuestas. El código demuestra la lógica selectiva, pero no que Google haya sido efectivamente engañado.

#### ¿A dónde nos lleva la redirección?

Al acceder al destino definido en `target`, encontramos nuevamente contenido promocional asociado a LANCARTOTO.

![Página externa de destino](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/03.webp?raw=true)

*Página externa indicada por el script de Idiomas.*

En el HTML de esta segunda página identificamos 13 enlaces hacia `pusatrestaurant[.]com/lancartoto/`. Esto establece una relación documental entre ambas páginas, pero no permite atribuir la modificación institucional a los operadores del dominio externo.

Lo interesante es que no era necesario reemplazar completamente el contenido institucional. Bastaba con añadir un script que controlara el destino del visitante. No estamos ante una redirección HTTP tradicional, sino ante una navegación ejecutada del lado del cliente mediante JavaScript, después de recibir el HTML.

{{< alert type="info" title="Nota técnica: Perspectiva del Defensor" >}}
Un monitor que solo comprueba el status HTTP o una prueba de disponibilidad no está buscando este comportamiento. Para este caso, el control útil es la integridad del documento: comparar título, `rel="canonical"`, `amphtml`, scripts inline, dominios externos y destinos de navegación contra una línea base autorizada. Los cambios deben contrastarse con las modificaciones autorizadas. Un script inesperado que combina lógica de User-Agent y `window.location.replace` merece revisión aunque la página siga devolviendo HTTP 200.
{{< /alert >}}

**Escaneo de Idiomas:** <https://urlscan.io/result/01a2b4ba-c3d0-751e-b211-2467cd96cfaa/>

### Sistemas: otra sorpresa en Google

Continuando con la búsqueda de otros servicios del Loyola, encontramos algo curioso. Entre los resultados de Google aparecía `sistemas.ipl.edu.do`, pero esta vez asociado a una marca de apuestas diferente: NAGATOTO.

![Resultado de Google asociado al servicio de Sistemas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/F20-sistemas-montecristi.webp?raw=true)

Sin embargo, al acceder directamente a la página, encontramos contenido aparentemente normal. A diferencia de los casos anteriores, no pudimos identificar contenido de apuestas dentro de la página ni confirmar la existencia de algún mecanismo de redirección.

Es posible que Google todavía conservara información de una modificación anterior o que existiera algún mecanismo de ocultamiento que no logramos identificar durante nuestra revisión. Por el momento, lo dejaremos como un hallazgo sospechoso.

**Escaneo de Sistemas (pendiente de revalidación):** <https://urlscan.io/result/01a2b4bb-467e-7585-a497-bedca18a3b54/>

### Una misma institución, diferentes escenarios

Hasta este punto, habíamos encontrado cuatro servicios de una misma institución relacionados, de alguna manera, con contenido de apuestas en línea.

En Secundaria y Portal encontramos páginas promocionales que se mostraban directamente bajo los dominios institucionales. En Idiomas, por el contrario, se conservaba la página legítima, pero se utilizaba JavaScript para redirigir selectivamente a los visitantes. Finalmente, en Sistemas encontramos referencias a apuestas en Google, aunque no pudimos confirmar su origen.

Lo interesante es que, aunque los mecanismos observados son diferentes, todos presentan un elemento en común: la asociación de contenido de apuestas con dominios que poseen una identidad y reputación institucional.

Y es precisamente aquí donde nuestra investigación comienza a tomar otro rumbo. Quizás lo más valioso para quienes están detrás de estas modificaciones no sea el contenido de las páginas ni la información que almacenan, sino algo que la institución ha construido durante años: **su reputación y la confianza asociada a sus dominios.**

## La confianza como objetivo

Las tres páginas con contenido de apuestas tienen algo en común: conservan referencias a direcciones institucionales. ¿Qué podría obtener un tercero al asociar su contenido con ellas?

Un dominio institucional acumula presencia digital, enlaces y visibilidad con el tiempo. También tiene una reputación ante quienes lo utilizan.

La hipótesis de esta investigación es que **la actividad intenta aprovechar la reputación digital de sitios legítimos para mejorar la exposición de contenido de apuestas en motores de búsqueda y conseguir tráfico hacia destinos comerciales**. No hablamos de una transferencia automática de confianza o de un mejor posicionamiento garantizado: los buscadores utilizan múltiples señales y pueden detectar y penalizar estas prácticas.

Este comportamiento se conoce como *Gambling SEO Spam*. Google documenta técnicas similares en sus [políticas de spam](https://developers.google.com/search/docs/essentials/spam-policies). Las etiquetas de referencia principal y AMP son legítimas; lo anómalo es su asociación con contenido de apuestas ([URL de referencia principal](https://developers.google.com/search/docs/crawling-indexing/canonicalization), [AMP](https://developers.google.com/search/docs/crawling-indexing/amp/enhance-amp)).

![Modelo conceptual del aprovechamiento de la confianza digital](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/D01-seo-modelo.png?raw=true)

*Interpretación del objetivo comercial probable: se observa el contenido y sus vínculos, no se han medido rankings, visitas ni conversiones.*

{{< alert type="danger" title="Nota técnica: Perspectiva del Atacante" >}}
El posible objetivo no es desfigurar la página, sino aprovechar la reputación y visibilidad del dominio institucional. El contenido promocional y la navegación selectiva observados son compatibles con un intento de captar tráfico hacia destinos comerciales. No sabemos si se consiguió mejorar el posicionamiento, generar ingresos o quién realizó las modificaciones.
{{< /alert >}}

{{< alert type="info" title="Nota técnica: Perspectiva del Defensor" >}}
Los dominios institucionales deben tratarse como activos de alta reputación. Controles útiles: monitorización de integridad del HTML (título, `canonical`, `amphtml`, scripts inline y dominios externos), allowlist de scripts/CSP, revisión de cambios en CMS, plugins, plantillas y cuentas administrativas, y correlación con Search Console para detectar consultas, páginas o acciones manuales inesperadas. Para distinguir bots reales de spoofing de User-Agent, usar verificación de Googlebot por IP/rDNS cuando sea necesario; no bloquear por cadena de User-Agent sola.
{{< /alert >}}

{{< alert type="tip" title="Nota técnica: Perspectiva Forense" >}}
Preservar respuestas HTTP completas, DOM renderizado, HAR, capturas, URLScan, Wayback Machine, registros DNS/certificados, historial de revisiones del CMS y logs de acceso/despliegue. La pregunta clave no es solo "¿hay apuestas?", sino "¿cuándo y mediante qué cambio se introdujo el contenido, y qué versión recibió Googlebot?". Los hashes y snapshots permiten reconstruir la línea temporal sin depender de una captura visual que puede omitir enlaces ocultos o scripts.
{{< /alert >}}



## ¿Fue Loyola el único?

La investigación comenzó el miércoles 23 de diciembre de 2026. Al momento de escribir estas líneas, sábado 26, han pasado tres días y, según nuestra última revisión, todavía observamos contenido anómalo en Loyola.

¿Realmente se está vigilando la seguridad de estos servicios? ¿Habrá pasado desapercibido? ¿Se habrá detectado y estará pendiente de remediación? Son preguntas que surgen naturalmente, pero desde fuera no podemos saber qué alertas recibió la institución ni qué acciones está tomando.

Nuestro trabajo aquí es investigar lo que podemos observar, no auditar al equipo de seguridad ni repartir culpables desde la comodidad de una taza de café. El café ya se está enfriando, pero todavía queda una pregunta: ¿y si Loyola no fuera el único?

En el segundo capítulo revisaremos los demás sitios dominicanos que encontramos, sus evidencias y las diferencias entre sus técnicas. Porque una página disponible no necesariamente es una página íntegra.

## Indicadores de compromiso (IOC) y observables

Los siguientes indicadores permiten orientar una revisión defensiva. Los dominios externos se presentan como texto neutralizado para evitar accesos accidentales. Su presencia debe evaluarse en contexto, esto no implica que todo el dominio sea malicioso ni identifica al responsable.

| Tipo | Indicador | Contexto |
|---|---|---|
| URL externa | https://ingatamp[.]online/lancartoto/loyola.html | Destino definido en el script de Idiomas. |
| URL externa | https://ingatamp[.]online/lancartoto/portal.html | Referencia AMP del Portal. |
| URL externa | https://pusatrestaurant[.]com/lancartoto/ | Destino de 13 enlaces en la página externa de Idiomas. |
| Dominio | zona66[.]com | Referencia asociada al contenido de Secundaria. |
| Dominio | zona66a24[.]lol | Destino asociado a ZONA66 en un escaneo histórico; relación directa con Secundaria no revalidada. |

**Observables para búsqueda en HTML:** `data-lp-id-redirect="1"`, `isGooglebot`, `window.location.replace`, `LANCARTOTO`, `ZONA66` y `NAGATOTO`. Los tres primeros deben correlacionarse entre sí y con destinos no autorizados; por separado pueden aparecer en código legítimo. NAGATOTO es únicamente una pista de búsqueda en este capítulo.

**Activos institucionales revisados (no son dominios maliciosos):**

- https://secundaria.ipl.edu.do/
- https://secundaria.ipl.edu.do/zona66/
- https://portal.ipl.edu.do/
- https://idiomas.ipl.edu.do/
- https://sistemas.ipl.edu.do/medios — hallazgo sospechoso, no confirmado.

## Tácticas, técnicas y procedimientos (TTP)

| Técnica observada | Descripción | Alcance de la conclusión |
|---|---|---|
| Modificación de contenido web | Sustitución del contenido institucional por páginas de apuestas. | Observada en Secundaria y Portal. |
| Redirección selectiva mediante JavaScript | El script de Idiomas evita redirigir a visitantes cuyo User-Agent coincide con identificadores de Google. | Lógica observada; efecto sobre Google no verificado. |
| Gambling SEO Spam | Asociación de marcas de apuestas con direcciones institucionales y referencias AMP. | Contenido observado; objetivo comercial inferido. |

**MITRE ATT&CK:** la modificación visible de páginas públicas es compatible con External Defacement (T1491.002): <https://attack.mitre.org/techniques/T1491/002/>. Es una correspondencia descriptiva, no una atribución ni una confirmación de la táctica de impacto como objetivo del operador. El SEO Cloaking no tiene una equivalencia directa demostrada en este caso. No se asignan técnicas de acceso inicial, persistencia o exfiltración sin evidencia.

## Evidencias públicas y referencias

**Escaneos históricos (URLScan)**

- Secundaria: <https://urlscan.io/result/01a2a5f9-ac71-736e-a08d-d5814306516d/>
- Portal: <https://urlscan.io/result/01a2b4ba-4e87-75af-975c-f1ee40f13e18/>
- Idiomas: <https://urlscan.io/result/01a2b4ba-c3d0-751e-b211-2467cd96cfaa/>
- Sistemas (pendiente de revalidación): <https://urlscan.io/result/01a2b4bb-467e-7585-a497-bedca18a3b54/>
- Destino asociado a ZONA66: <https://urlscan.io/result/019e200b-d255-73af-ba35-9338ea0db546/>

**Referencias técnicas**

- Google — Políticas de spam: <https://developers.google.com/search/docs/essentials/spam-policies>
- Google — URL de referencia principal: <https://developers.google.com/search/docs/crawling-indexing/canonicalization>
- Google — AMP: <https://developers.google.com/search/docs/crawling-indexing/amp/enhance-amp>

**Alcance de la investigación:** análisis externo de material recopilado durante la revisión. No se realizaron pruebas de explotación ni se tuvo acceso a los sistemas internos. Los escaneos documentan observaciones históricas y no garantizan el estado actual de los sitios.
