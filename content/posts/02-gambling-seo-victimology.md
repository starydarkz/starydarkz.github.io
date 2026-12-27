---
title: "Black Hat SEO: apostando con la confianza de las instituciones dominicanas - Capítulo II"
date: 2026-12-26
draft: false
description: "Capítulo II — Comprometidos a plena vista"
cover: "https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/black_hat_SEO.webp?raw=true"
categories: ["Serie de Investigación"]
tags: ["Gambling SEO", "Black Hat SEO", "SEO Cloaking", "Ciberseguridad", "República Dominicana"]
readtime: "20"
featured: false
---

# Capítulo II — Comprometidos a plena vista

En el capítulo anterior terminamos con una pregunta: ¿y si Loyola no fuera el único? Pues bien, el café volvió a estar listo y decidimos ampliar la búsqueda. Lo que encontramos no se limitaba a instituciones educativas: también había portales gubernamentales y empresas privadas con contenido que poco tenía que ver con sus servicios.

Ampliamos la revisión a otros dominios dominicanos mediante resultados indexados, código fuente y escaneos externos. No buscamos explotar los servidores: buscamos inconsistencias entre la finalidad de cada página y el contenido que entregaba. El resultado fue una colección de casos con técnicas diferentes, pero con un patrón comercial recurrente.

## Una búsqueda que no terminó en Loyola

Los términos `slot gacor`, `togel` y `situs slot` aparecían repetidamente en contenido promocional indonesio. Los utilizamos como señales de búsqueda y posteriormente contrastamos los resultados con el HTML. Una coincidencia en Google no basta para declarar comprometida una institución. Por eso, después de encontrar cada resultado, revisamos la página y su código fuente para comprobar si el contenido realmente estaba allí. En algunos casos era visible; en otros, había que mirar detrás de la página.

## Museo Nacional de Historia Natural

![Resultado indexado](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/museo-google.webp?raw=true)

La ruta destinada a planificar una visita al museo aparecía asociada a DEWASULTAN. La copia del HTML de esa página confirma que el título promocional no estaba únicamente en Google:

```html
<title>DEWASULTAN: Panduan Slot Gacor Terlengkap 2026 Slot Online Slot88 Slot777 Jackpot Terpercaya</title>
```

El título habla de tragamonedas, juegos y premios, no de una visita al museo. En el mismo documento encontramos estas referencias originales:

```html
<link rel="amphtml" href="https://mnhn.gob.do/slotgacor/">
<link rel="canonical" href="https://mnhn.gob.do/planea-tu-visita">
```

La segunda etiqueta indica la dirección de referencia principal. La primera vincula una ruta adicional del mismo dominio. Ambas son tecnologías legítimas; lo anómalo es su asociación con el contenido de apuestas que observamos.

![Contenido promocional](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/museo-casino.webp?raw=true)

![Página de apuestas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/museo-amp.webp?raw=true)

**Evidencias públicas:**

Ruta de visita: <https://urlscan.io/result/01a2b4bc-5569-7180-83c1-b800820d4d5f/>

Ruta AMP: <https://urlscan.io/result/01a2b4bc-697d-70ea-847e-6489eead7bc1/>. 

{{< alert type="danger" title="Nota técnica: Perspectiva del Atacante" >}}
La asociación de contenido comercial con una dirección institucional puede buscar exposición en buscadores. El patrón es compatible con *parasite SEO* o *doorway pages*: el atacante no necesita controlar el servidor si logra publicar contenido en un CMS, plantilla o campo editable; el dominio institucional aporta rastreo, enlaces y entidad. La finalidad comercial que sugiere el patrón es atraer tráfico hacia marcas de apuestas aprovechando un dominio institucional.
{{< /alert >}}

## Ayuntamiento Municipal de Montecristi

![Publicación GACOR 4D](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/montecristi.webp?raw=true)

En este caso no desapareció el portal de transparencia. El menú institucional permanecía y, dentro de él, encontramos una publicación titulada GACOR 4D. El código fuente conserva el título y enlaces promocionales hacia un dominio académico indonesio. Aquí el contenido de apuestas aparece como una publicación más del portal, sin necesidad de sustituir todo el sitio.

```html
<title>  GACOR 4D : Ayuntamiento Municipal de Montecristi</title>
```

El cuerpo de la publicación también incluye este fragmento literal:

```html
<p>SLOT GACOR 4D GAMPANG MENANG TERBARU DAN TERPERCAYA 2024!</p>
<blockquote>
<p>&gt;&gt; <a href="https://aicollim.uin-malang.ac.id/css/gc4d/">GACOR 4D</a> &lt;&lt;</p>
<p>&gt;&gt; <a href="https://aicollim.uin-malang.ac.id/css/gc4d/">GACOR4D</a> &lt;&lt;</p>
<p>&gt;&gt; <a href="https://aicollim.uin-malang.ac.id/css/gc4d/">SLOT GACOR 4D</a> &lt;&lt;</p>
</blockquote>
```

La misma dirección de un dominio académico indonesio aparece tres veces, con textos de enlace diferentes que promocionan GACOR 4D. Es evidencia directa de contenido de apuestas dentro de la publicación municipal. El dominio académico externo se registra como una referencia observada, no como una víctima adicional.

La ruta observada fue `ayuntamientomontecristi.gob.do/transparencia/attacker-by-cyb3ranon_vx/`. Su nombre se conserva como parte del artefacto, no como prueba de la identidad del responsable.

La conclusión de este caso se sustenta en la captura y el HTML conservados. El escaneo externo fue impedido por Cloudflare; la investigación respetó ese control.

## Ministerio de Salud Pública: lo que no se ve

![Resultado de Google](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/msp-google.webp?raw=true)

Al acceder a la Revista Dominicana de Salud Pública encontramos una página aparentemente normal. Su contenido científico, los menús y la información institucional permanecían disponibles. Sin embargo, Google mostraba referencias a sitios de apuestas. ¿De dónde estaba obteniendo esa información si no aparecía en la página?

Al revisar el código fuente identificamos que la plataforma utilizaba Open Journal Systems (OJS) 3.4.0.3. Dentro del pie de página, en el contenedor `pkp_footer_content`, encontramos varios bloques de contenido oculto.

Estos fragmentos se han extraído literalmente del HTML original; se muestran por separado para no reproducir el bloque completo.

```html
<div style="display: none;"><a style="color: transparent;" title="toto slot terpercaya" href="https://toto803.com/" target="_blank" rel="dofollow noopener"><span style="color: #ffffff;">toto803.com</span></a>
```

Más adelante, dentro del mismo contenido del pie de página, aparecen estos párrafos:

```html
<p>situs gacor terkenal dengan beragam permainan <a style="color: transparent;" href="https://www.americanpurewhey.com/">slot gacor gampang menang</a> hari ini dengan bonus besar menanti anda disini.</p>
<p>Raih kemenangan besar bermain situs <a style="color: transparent;" href="https://smartypantscafe.com/">slot gacor hari ini</a> dengan peluang menang besar.</p>
```

El atributo `title="toto slot terpercaya"` hace referencia a sitios de apuestas confiables. Los párrafos en indonesio promocionan tragamonedas supuestamente fáciles de ganar, grandes premios y bonos. Incluso encontramos enlaces hacia dominios cuyos nombres no parecen relacionados con apuestas, pero cuyo texto promocional sí lo está.

Definitivamente, nada relacionado con la salud pública.

El contenido oculto no terminaba ahí. Encontramos otro bloque que utilizaba una técnica diferente:

```html
<div style="width: 1px; height: 1px; overflow: hidden;">
```

Entre los enlaces contenidos en ese bloque aparecen los siguientes fragmentos originales:

```html
<a href="http://slotthailand.site/">http://slotthailand.site/</a>
```

```html
<a href="http://dewaslot.online/">http://dewaslot.online/</a>
```

Mientras el primer bloque utiliza `display: none` para desaparecer visualmente, el segundo reduce su tamaño a un píxel de ancho y alto y oculta el contenido que excede esas dimensiones. También aparecen enlaces con `color: transparent` y texto blanco. Estas propiedades CSS son legítimas por sí mismas; lo anómalo es su combinación con publicidad de apuestas ajena a la revista.

### ¿Qué se busca conseguir con esto?

A diferencia de Loyola, aquí no era necesario sustituir la página institucional ni redirigir al visitante hacia un casino. El posible objetivo era insertar enlaces externos y palabras clave relacionadas con apuestas dentro de un dominio gubernamental, intentando aprovechar su reputación y visibilidad en los motores de búsqueda.

Esta práctica se conoce como **Hidden Link Injection**, una modalidad de SEO Spam que consiste en introducir enlaces ocultos dentro de páginas legítimas.

![Contenido visible frente al HTML](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/hidden-links.png?raw=true)

En total, identificamos **43 enlaces asociados a mecanismos de ocultamiento**, incluyendo dos direcciones malformadas. Algunos apuntaban hacia sitios comerciales y otros hacia dominios de instituciones extranjeras. Los destinos se documentan como referencias externas de la página alterada, sin clasificarlos como víctimas adicionales.

El riesgo de este mecanismo es que una inspección visual rutinaria puede pasar por alto los enlaces ocultos. En el momento de la observación, la página conservaba su apariencia institucional mientras entregaba el contenido promocional en su HTML.

{{< alert type="tip" title="Nota técnica: Perspectiva Forense" >}}
Comparar el HTML recibido con el contenido visible permite identificar alteraciones que una captura de pantalla no revela. Conviene preservar el documento original y revisar los cambios en el pie de página y los componentes compartidos del CMS.
{{< /alert >}}

{{< alert type="info" title="Nota técnica: Perspectiva del Defensor" >}}
La monitorización de disponibilidad no basta. Es necesario complementar estos controles con verificaciones de integridad del contenido web, revisión de enlaces externos y detección de cambios no autorizados en plantillas y componentes compartidos del CMS.
{{< /alert >}}

**Evidencia pública:**

https://urlscan.io/result/01a2b4bd-d2eb-75fc-b194-2df3b3ad99ac/

## UASD: una recuperación de contraseña con enlaces inesperados

![Resultado indexado de UASD](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/uasd-google.webp?raw=true)

¿Qué tienen que ver las tragamonedas con recuperar la contraseña de un servicio de admisiones universitarias? Aparentemente, nada. Sin embargo, entre los resultados de Google asociados a `citasadmisiones.uasd.edu.do/web/user/password` encontramos términos como `slot gacor`, `hiatoto` y `nobu 99`.

Al acceder a la página, el formulario de recuperación de contraseña seguía presente. Al igual que en el Ministerio de Salud Pública, la anomalía se encontraba en el código fuente y no necesariamente en lo que veía el usuario.

El HTML identificaba Drupal 8 y, justo después del encabezado `ADMISIONES`, encontramos una serie de listas ocultas dentro de un campo de contenido de Drupal. Veamos el comienzo del bloque original:

```html
<div class="field field--name-body field--type-text-with-summary field--label-hidden field--item"><h1>ADMISIONES</h1>
<ul style="display:none">
<li style="color: #000000;"><a href="https://filven.com/">sulebet</a></li>
</ul>
<ul style="display:none">
<li style="color: #000000;"><a href="https://www.readygypsetgo.com/visitor-centre/">ArahTogel</a></li>
</ul>
<ul style="display:none">
<li style="color: #000000;"><a href="https://www.4clubeportugal.net/know-your-neighborhood-auto-repair-center/">ArahTogel</a></li>
</ul>
```

*Fragmento original del HTML, abreviado al final.*

La propiedad `display:none` impide que las listas aparezcan visualmente, pero los enlaces siguen formando parte del documento. Cada etiqueta `a` contiene una dirección de destino (`href`) y un texto de enlace (*anchor text*), en este caso asociado a marcas de apuestas.

Lo curioso es que una misma marca aparece vinculada a páginas de dominios completamente diferentes. Por ejemplo, encontramos estos otros dos fragmentos del mismo documento:

```html
<ul style="display:none">
<li style="color: #000000;"><a href="https://gym-lefkop-new.koz.sch.gr/">gampangtoto</a></li>
</ul>
```

```html
<ul style="display:none">
<li style="color: #000000;"><a href="https://fced.unh.edu.pe/">gampangtoto</a></li>
</ul>
```

Aquí tenemos referencias a dominios educativos de Grecia y Perú utilizando exactamente el mismo texto promocional. También encontramos un enlace cuyo nombre resulta especialmente llamativo en una investigación de SEO:

```html
<ul style="display:none">
<li style="color: #000000;"><a href="https://boostbacklinks.id/">https://boostbacklinks.id/</a></li>
</ul>
```

La dirección aparece como referencia externa dentro del contenido promocional oculto de UASD.

### ¿Qué encontramos al revisar todos los enlaces?

Al contar los elementos `a[href]` contenidos en bloques con `display:none`, encontramos **68 enlaces ocultos**. Entre los textos más repetidos aparecen RASA4D (15), GAMPANGTOTO (9) y WINSORTOTO (8). Estas cantidades corresponden a enlaces, no a dominios únicos.

El patrón es compatible con *Hidden Link Injection* y manipulación de textos de enlace: insertar referencias promocionales dentro de páginas legítimas para intentar aprovechar su reputación en los buscadores. Los destinos internacionales y la repetición de textos promocionales muestran el patrón de enlaces observado en el documento.

A diferencia de Idiomas del Loyola, el mecanismo documentado en UASD consiste en enlaces ocultos dentro de una página que conserva su formulario de recuperación de contraseña.

{{< alert type="tip" title="Nota Técnica: Perspectiva Forense" >}}
La ubicación del bloque dentro de `field--name-body` orienta la revisión defensiva hacia los campos de contenido de Drupal y su historial de cambios. El hallazgo documentado es spam oculto en la página: el material analizado no contiene evidencia de captura de contraseñas.
{{< /alert >}}

**Evidencia pública:**

https://urlscan.io/result/01a2b4c6-62a2-73b3-8618-4406ab6d7189/

## Centro Comunitario El Café

![Aula virtual](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/elcafe.webp?raw=true)

En Moodle encontramos el mismo encabezado promocional BEM4D en el listado de cursos y en la recuperación de contraseña. Al comparar sus HTML, este fragmento aparece literalmente en los dos documentos:

```html
<div class="page-context-header"><div class="page-header-headings"><h1>BEM4D - Link Situs Slot Gacor Malam Ini Akses Game Tanpa Gangguan</h1></div></div>
```

El mensaje promociona el acceso a juegos de tragamonedas. Lo relevante es su ubicación: permanece dentro del encabezado de contexto de Moodle, mientras el resto de la plataforma continúa mostrando contenido legítimo. En el listado de cursos también encontramos el siguiente título:

```html
<title>BEM4D: Categorías</title>
```

La recuperación de contraseña, en cambio, conserva `<title>Contraseña olvidada</title>`. La misma publicidad se repite en componentes de dos rutas diferentes, una señal compatible con cambios en una configuración o un elemento compartido. El hallazgo corresponde a alteración de contenido, no a compromiso demostrado de cuentas estudiantiles.

**Evidencias públicas:**

Escaneo del dominio: <https://urlscan.io/result/01a2b4c6-7750-734d-8b7a-3874733e7129/>

Recuperación de contraseña: <https://urlscan.io/result/01a2b4c7-9b5c-776a-b2f0-d6b592720d5a/>.

## Alarmtech: el mismo código, otra puerta de entrada

![Resultado indexado de Alarmtech](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/alarmtech-google.webp?raw=true)

Al revisar la sección de contacto de Alarmtech, una empresa dedicada a soluciones de seguridad, encontramos que Google asociaba su página con contenido de apuestas. Pero el resultado de búsqueda era solo la primera pista: el HTML conservado de `https://alarmtech.com.do/contactanos-2/` contenía tanto publicidad de casinos como un mecanismo de redirección selectiva.

El título del documento ya no correspondía a una página de contacto:

```html
<title>SLOT GACOR ONLINE Ulas Pola provider resmi Amanah 2026 Ternyata</title>
```

### Lo que estaba oculto en la página

Dentro del cuerpo del documento encontramos un bloque que comenzaba así:

```html
<div data-lp-listkw="1" data-nosnippet="true" style="display: none;">
  <a href="https://alarmtech.com.do/contactanos-2/">live casino deposit gopay</a>
  <a href="https://alarmtech.com.do/contactanos-2/">keluaran judi bola indonesia</a>
  <a href="https://alarmtech.com.do/contactanos-2/">pengeluaran slot gacor 2026</a>
```

*Extracto literal del HTML. El bloque continúa después de estas líneas.*

El atributo `style="display: none;"` mantiene el bloque fuera de la presentación visual. Lo interesante es que los textos de los enlaces hacen referencia a casinos, tragamonedas y apuestas en indonesio, pero las direcciones apuntan a la propia página de contacto de Alarmtech.

En la copia conservada contamos **702 etiquetas de apertura de enlaces**, todas con la misma dirección; 701 están completas y la última quedó cortada al final de la copia conservada. No son 702 dominios externos ni 702 backlinks. Lo que encontramos es una acumulación masiva de palabras clave asociadas a una misma URL, un patrón compatible con *keyword stuffing* y spam SEO oculto.

El patrón es compatible con el intento de asociar la reputación de la página legítima con búsquedas relacionadas con apuestas. El hallazgo documentado es la inserción de las palabras clave, no la medición de su impacto en el posicionamiento.

### ¿Cómo se producía la redirección?

En el mismo HTML encontramos un bloque JavaScript con un marcador conocido. Estas son sus primeras líneas, tal como aparecen en la fuente:

```html
<script data-lp-id-redirect="1">
(function(){
  var target="https://superjaya.io/wintowin";
  var delay=1200;
```

La variable `target` contiene un destino externo y `delay=1200` establece un retardo de 1,2 segundos. El script también incluye una función llamada `isGooglebot()`, que examina la identificación que declara el navegador (*User-Agent*):

```javascript
      var ua = String(navigator.userAgent || '').toLowerCase();
```

En esa función se buscan cadenas asociadas con Google. No es una verificación de identidad del rastreador. Las siguientes tres líneas del mismo script muestran la decisión y el cambio de ubicación:

```javascript
  function go(){ try { window.location.replace(target); } catch (e) {} }
  if (isGooglebot()) return;
  setTimeout(go, delay);
```

Si la función identifica al visitante como un rastreador de Google, el código interrumpe su propia redirección. Para los demás visitantes, programa el cambio de ubicación del navegador. `window.location.replace(target)` sustituye la página actual por el destino declarado.

Esto constituye evidencia directa de una **redirección selectiva del lado del cliente**, compatible con *SEO Cloaking*. El buscador y un visitante convencional pueden presenciar comportamientos diferentes. El hallazgo se sustenta en el JavaScript recopilado y en la navegación registrada, no únicamente en un título indexado.

### La cadena de redirecciones confirmada

La pestaña **Redirects** del escaneo de URLScan del 26 de diciembre de 2026 documenta el recorrido completo. La primera navegación externa coincide con el destino declarado en el JavaScript de Alarmtech: `superjaya[.]io/wintowin`.

Desde ese intermediario se produjeron varias respuestas HTTP 302 y 307, alternando entre `www.alexis17oats[.]com`, `www.alexis17yao[.]com` y el propio intermediario. La URL efectiva fue `www.alexis17oats[.]com/register`. Las rutas de registro incluían el mismo parámetro de referencia, omitido en el diagrama.

![Cadena de redirecciones confirmada de Alarmtech](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/alarmtech-flujo-confirmado.webp?raw=true)

*Flujo observado en el historial de navegación y la cadena HTTP de URLScan. Las direcciones externas están neutralizadas.*

El hallazgo muestra dos mecanismos combinados: la redirección selectiva que comienza en el JavaScript incrustado en la página legítima, y los saltos HTTP que suceden después. El código y el tráfico registrado se corroboran entre sí. El dominio de Alarmtech aporta la reputación de partida; el recorrido termina en una página externa de registro.

**Historial de navegación:** <https://urlscan.io/result/01a2b4c8-7242-73f0-a134-ead8140b7da2/#redirects>

### Una coincidencia que nos devuelve a Loyola

Al comparar el bloque de Alarmtech con el que encontramos en Idiomas del Instituto Politécnico Loyola, aparece una relación más concreta que la coincidencia de palabras como `slot gacor`.

Los dos bloques tienen el mismo marcador `data-lp-id-redirect="1"`, las mismas funciones y el mismo retardo. Comparamos ambos scripts completos como texto: **la única diferencia es la dirección asignada a la variable `target`**.

- En Idiomas, el destino declarado es `ingatamp[.]online/lancartoto/loyola.html`.
- En Alarmtech, el destino declarado es `superjaya[.]io/wintowin`.

El valor original de `target` en Idiomas era el siguiente:

```javascript
  var target="https://ingatamp.online/lancartoto/loyola.html";
```

Escaneo de Idiomas: https://urlscan.io/result/01a2b4ba-c3d0-751e-b211-2467cd96cfaa/

Esta coincidencia establece una correlación técnica entre dos sitios de sectores distintos: ambos contienen el mismo código de redirección, con destinos diferentes. La reutilización de código es compatible con una plantilla común, independientemente de la identidad de sus operadores.

{{< alert type="tip" title="Nota técnica: Perspectiva Forense" >}}
Un resultado indexado es una pista; el JavaScript conservado permite demostrar el mecanismo. Comparar los bloques de código entre casos, preservar el HTML original y contrastar el destino declarado con el historial de navegación proporciona una base más sólida que atribuir por similitud de palabras clave.
{{< /alert >}}

{{< alert type="info" title="Nota técnica: Perspectiva del Defensor" >}}
En sitios propios o autorizados, conviene revisar scripts añadidos, cambios en plantillas, bloques de texto ocultos y destinos externos inesperados. Ante un hallazgo como este, retirar la publicidad visible no basta: debe investigarse el origen de las modificaciones y verificarse la restauración de la integridad.
{{< /alert >}}

**Evidencia pública:**

https://urlscan.io/result/01a2b4c8-7242-73f0-a134-ead8140b7da2/

## Control Engineering: publicidad fuera de la pantalla

En `https://ce.com.do/servicios/`, la página mantenía el título legítimo de Control Engineering y presentaba sus servicios. Sin embargo, al revisar el final del HTML encontramos un bloque después de la etiqueta de cierre del cuerpo (`</body>`).

La apertura del contenedor contiene las siguientes propiedades:

```html
<div class="penal" style="position: absolute; left: -6222px; top: -6261px; width: 1px; height: 1px;">
```

La posición absoluta y las coordenadas negativas desplazan el bloque varios miles de píxeles fuera de la pantalla. Su tamaño está reducido a un píxel de ancho y alto. La evidencia de la anomalía no está solamente en esas propiedades CSS, sino en qué contenido se ocultaba allí.

Encontramos ocho enlaces. Estos son tres extractos literales del bloque:

```html
<a title="toto slot" href="https://leaders.moe.gov.bn/" rel="dofollow">toto slot</a>
```

```html
<a title="situs toto" href="https://gsmoh.gm.gov.ng/" rel="dofollow">situs toto</a>
```

```html
<a title="situs toto slot" href="https://campus.usel.jedu.pe/" rel="dofollow">situs toto slot</a>
```

Los textos promocionan apuestas y apuntan a dominios de gobierno y educación de otros países. Son referencias externas contenidas en el bloque oculto, no víctimas adicionales del conjunto documentado.

A diferencia de Alarmtech, que acumula enlaces hacia su propia página, aquí el bloque contiene ocho enlaces hacia destinos externos. El patrón es compatible con `Hidden Link Injection`: intentar aprovechar una página legítima como fuente de referencias promocionales sin que el visitante las perciba. La presencia de `rel="dofollow"` no garantiza que Google les otorgue valor.

**Evidencia pública:**

https://urlscan.io/result/01a2b4c9-1b6f-733c-bc2f-983ab09c4fbd/

## CBC: cuando el casino ocupa la página

Al revisar el subdominio `sch.cbc.edu.do`, encontramos una página de apuestas de la marca SDTOTO. A diferencia de los casos donde el contenido permanece oculto, aquí la publicidad es completamente visible: el sitio presenta un banner de casino, juegos de azar y botones de acceso y registro.

![SDTOTO mostrado durante el escaneo de CBC](https://urlscan.io/screenshots/01a2b4c7-ef0d-776a-bbc9-c83a84dc36b4.png)

El código fuente recopilado contiene un documento AMP en indonesio, con este título y una referencia principal a otro dominio:

```html
<html amp lang="id">
```

```html
<title>SDTOTO : Trend Situs Toto Togel Online 4D Resmi & Link Bebas Akses Terpercaya</title>
```

```html
<link rel="canonical" href="https://thevantageschool.com/about/" />
```

Pero lo más importante no está únicamente en el encabezado del HTML. El contenido principal utiliza una imagen promocional externa y ofrece enlaces para acceder o registrarse. Estos fragmentos originales muestran ambos elementos:

```html
<amp-img layout="responsive" title="SDTOTO" src="https://gojosatoruuu.xyz/gambar/bannerku135.png" alt="SITUS SLOT GACOR" width="550" height="500"></amp-img>
```

```html
<a href="https://gojosatoruuu.xyz/link-seo/julian22/" target="_blank" rel="nofollow" class="login1-button ; link-gacor">LOGIN</a>
<a href="https://gojosatoruuu.xyz/link-seo/julian22/" target="_blank" rel="nofollow" class="register1-button">DAFTAR</a>
```

*DAFTAR* significa registrarse. Ambos botones apuntan a la misma dirección externa. Esto evidencia una página promocional diseñada para atraer visitantes hacia un servicio de apuestas, no simplemente la presencia de palabras clave en Google.

### ¿Se trata de una redirección?

Para resolver esta duda revisamos el escaneo de URLScan del 26 de diciembre de 2026. La solicitud principal a `sch.cbc.edu.do/` obtuvo una respuesta **HTTP 200 OK**, de tipo `text/html`. El título registrado coincide con el documento SDTOTO y, entre los recursos solicitados, figura el mismo banner alojado bajo `gojosatoruuu[.]xyz`.

El escaneo no registra una cadena de redirecciones HTTP. En ese momento el navegador recibió y presentó el contenido de apuestas directamente bajo el subdominio educativo. La etiqueta `canonical` remite a otro dominio, pero no constituye una redirección.

El hallazgo es compatible con una sustitución de contenido y spam SEO que aprovecha la reputación de un sitio educativo. El contenido de apuestas fue entregado directamente bajo el subdominio de CBC durante el escaneo.

{{< alert type="tip" title="Nota técnica: Perspectiva Forense" >}}
La respuesta HTTP del documento principal, el título registrado, la captura del contenido renderizado y el banner solicitado coinciden. Esta correlación permite confirmar la entrega de contenido de apuestas bajo el subdominio educativo en el momento del escaneo, sin depender únicamente del resultado de Google.
{{< /alert >}}

**Evidencias públicas:**

- Escaneo y captura: <https://urlscan.io/result/01a2b4c7-ef0d-776a-bbc9-c83a84dc36b4/>
- Transacciones HTTP: <https://urlscan.io/result/01a2b4c7-ef0d-776a-bbc9-c83a84dc36b4/#transactions>
- Respuesta conservada del documento principal: <https://urlscan.io/responses/004e7fd44807cfa35cc4aa7900d3bd3595c1de4e412c03643bc67faf16bc9e3d/>

## Patagonia Grill: una redirección fuera del patrón de apuestas

![Historial de redirecciones](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/patagonia-redirects.webp?raw=true)

La captura de URLScan muestra dos respuestas HTTP 301 consecutivas. A diferencia de Idiomas en Loyola, aquí la navegación cambia por respuestas HTTP, no por el script JavaScript que analizamos en el capítulo anterior. La secuencia observada fue Patagonia Grill → `tatraforell[.]ee/index.html?/el-restaurant/` → `whitepages[.]ee/linkedin/`. El dominio intermediario conserva la ruta original como parte de su URL.

![Cadena de redirección](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/redirect-chain.png?raw=true)

**Evidencia:** URLScan de Patagonia Grill: <https://urlscan.io/result/01a2b4c9-013d-71ff-b82d-cd45c3fc52fb/>. La IP observada fue `188.114.97.3`; una IP compartida de CDN no identifica al operador. La evidencia acredita una redirección externa. Como no incluye contenido de apuestas ni otro indicador de Gambling SEO, este caso queda fuera del conjunto de nueve entidades documentadas por ese patrón. Se presenta por separado como un hallazgo de navegación anómala.

## Siguiendo los enlaces, no las suposiciones

Hasta aquí tenemos varias formas de presentar publicidad de apuestas dentro de páginas legítimas. Pero encontrar el mismo tipo de contenido no significa necesariamente que estemos siguiendo al mismo atacante. Para acercarnos a esa pregunta, volvimos a los enlaces que encontramos en Loyola.

![Correlación documental de infraestructura y marcas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/D03-correlacion.png?raw=true)

*Las conexiones representan relaciones observadas o coincidencias promocionales, no una atribución de identidad.*

En Secundaria encontramos referencias a ZONA66 y a `zona66[.]com`. Durante la revisión también identificamos una página externa bajo `zona66a24[.]lol`, cuyo contenido incluía canales de soporte y enlaces alternativos de la marca. El escaneo histórico está disponible en:

<https://urlscan.io/result/019e200b-d255-73af-ba35-9338ea0db546/>

En Portal e Idiomas encontramos referencias a `ingatamp[.]online`. La página de destino de Idiomas incluía 13 enlaces hacia `pusatrestaurant[.]com/lancartoto/`. Esta relación es más concreta que una coincidencia de nombres: está presente en el código fuente. Es una correlación documental, no una atribución de autoría.

## De los sitios web a Telegram

En la captura de Portal del capítulo anterior aparecía una invitación a un grupo de Telegram de LANCARTOTO. Decidimos seguir esa pista. Encontramos un grupo promocional con conversaciones de soporte, anuncios de bonos y enlaces alternativos, principalmente en indonesio. También identificamos un canal denominado LANCARTOTO RESMI.

Lo curioso fue encontrar menciones repetidas de ZONA66 dentro del grupo de LANCARTOTO. Algunas publicaciones automatizadas utilizaban el nombre de una marca en el encabezado y el de la otra en el texto. Además, un mismo identificador de soporte aparecía asociado a ambas marcas en el material recopilado.

Las coincidencias documentan relaciones promocionales entre las marcas, compatibles con infraestructura comercial o servicios de soporte compartidos. La identidad de los administradores no se utiliza como atribución de los compromisos web.

También encontramos publicaciones de 2025 con enlaces alternativos y advertencias sobre cuentas que suplantaban a los operadores. Es una señal de que el ecosistema promocional existía antes de nuestra investigación, no de que los sitios dominicanos estuvieran afectados desde entonces. Los anuncios de premios, depósitos y pagos se citan únicamente como material promocional, no como operaciones financieras acreditadas.

{{< alert type="tip" title="Nota técnica: Perspectiva forense" >}}
Una coincidencia entre marcas, cuentas de soporte o enlaces permite orientar una investigación, pero no sustituye los registros de acceso, cambios de contenido y administración de los sistemas afectados. Es importante distinguir al operador comercial, al responsable de la campaña SEO y a quien obtuvo acceso al sitio: pueden ser personas o grupos diferentes.
{{< /alert >}}

## El contexto dominicano y el modus operandi

El fenómeno tampoco es exclusivo de República Dominicana. ADEX documenta el abuso de dominios educativos y gubernamentales en campañas de iGaming, y un documento de trabajo del Banco de Indonesia describe la inserción de contenido de apuestas en portales oficiales y educativos. Son antecedentes comparables, no evidencia de una conexión directa con los casos que encontramos.

En nuestro país, la Dirección de Casinos y Juegos de Azar publicó el 23 de enero de 2026 una advertencia sobre publicidad engañosa en plataformas digitales. La advertencia aporta contexto local sobre el abuso de confianza digital; se mantiene separada de la evidencia técnica de estos incidentes.

## ¿Una campaña o varias?

El conjunto documentado reúne nueve entidades con contenido promocional o manipulaciones compatibles con SEO Spam: Loyola, el Museo Nacional de Historia Natural, el Ayuntamiento de Montecristi, el Ministerio de Salud Pública, UASD, Centro Comunitario El Café, Alarmtech, Control Engineering y CBC. Patagonia Grill se presenta por separado como hallazgo de redirección. La unidad de recuento es la entidad, no cada subdominio o ruta.

En Loyola, el Museo y CBC encontramos páginas promocionales y documentos o referencias AMP; en Montecristi, una publicación dentro del portal; en Salud Pública, UASD y Control Engineering, enlaces ocultos; en El Café, un encabezado promocional repetido; y en Alarmtech, contenido oculto y navegación anómala. No todos los mecanismos son iguales, pero el patrón comercial se repite. Una coincidencia especialmente sólida es la reutilización del mismo bloque JavaScript en Alarmtech e Idiomas de Loyola, con destinos declarados distintos; permite relacionar técnicamente los casos sin atribuirlos a un responsable común.

El idioma, las marcas y las referencias a servicios de pago en rupias apuntan a un mercado indonesio. Se trata de una caracterización del mercado de destino, no de la nacionalidad o ubicación del responsable. La evidencia documenta un patrón de abuso de reputación digital y relaciones comerciales específicas. El conjunto se presenta como una investigación de modus operandi, sin asignarlo a un actor único ni a una vulnerabilidad común.

{{< alert type="info" title="Nota técnica: Perspectiva del Defensor" >}}
Disponibilidad no es integridad: un monitor HTTP puede devolver 200 mientras el título, los enlaces o el contenido ya fueron alterados. Para activos autorizados, comparar periódicamente HTML, destinos de redirección, `rel="canonical"`, `amphtml`, scripts inline y dominios externos contra una línea base. Las palabras clave `slot gacor`, `togel`, `situs slot`, `BEM4D` y `GACOR 4D` sirven como señales de revisión, no como reglas de bloqueo aisladas. Ante una detección, preservar respuestas HTTP, HTML, capturas y registros de cambios; revisar cuentas administrativas, plugins, plantillas, base de datos y despliegues; corregir el acceso inicial si se identifica y solicitar revisión del índice de búsqueda tras remediar. No eliminar únicamente el texto visible sin investigar su origen.
{{< /alert >}}

## Indicadores y observables (IOC)

Los siguientes indicadores sirven para contextualizar búsquedas defensivas. Los destinos externos de esta lista están neutralizados para evitar visitas accidentales; los extractos de código anteriores conservan sus valores originales como evidencia. Su presencia no demuestra por sí sola que el dominio completo sea malicioso.

| Indicador | Contexto |
|---|---|
| `ingatamp[.]online/lancartoto/loyola.html` | Destino del script de Idiomas |
| `ingatamp[.]online/lancartoto/portal.html` | Referencia AMP de Portal |
| `pusatrestaurant[.]com/lancartoto/` | Destino de enlaces promocionales |
| `zona66[.]com` / `zona66a24[.]lol` | Referencias asociadas a ZONA66 |
| `seomythos[.]com` | Enlace oculto en la revista de Salud Pública |
| `boostbacklinks[.]id` | Referencia en contenido oculto de UASD |
| `thevantageschool[.]com/about/` | Referencia principal del HTML SDTOTO entregado en CBC; no demuestra control del dominio externo |
| `gojosatoruuu[.]xyz/gambar/bannerku135.png` | Recurso promocional solicitado en el escaneo de CBC |
| `gojosatoruuu[.]xyz/link-seo/julian22/` | Destino de los botones de acceso y registro en CBC |
| `superjaya[.]io/wintowin` | Destino declarado en el JavaScript e intermediario confirmado en URLScan |
| `alexis17oats[.]com/register` | Destino final registrado en el escaneo de Alarmtech |
| `alexis17yao[.]com/register` | Destino intermedio registrado en la misma cadena de Alarmtech |
| `tatraforell[.]ee` / `whitepages[.]ee` | Observables de Patagonia; caso de navegación anómala fuera del conjunto de Gambling SEO |

**Observables de contenido:** `slot gacor`, `togel`, `situs slot`, `ZONA66`, `LANCARTOTO`, `DEWASULTAN`, `GACOR 4D`, `BEM4D`, `SDTOTO`, `data-lp-id-redirect`, `data-lp-listkw`, `isGooglebot`, `window.location.replace`, `display:none` y coordenadas CSS negativas. Son señales de revisión contextual, no reglas de bloqueo por sí solas. Los dominios institucionales afectados son activos legítimos, no IOC maliciosos. No incluimos la IP compartida de CDN como indicador de bloqueo.

## Tácticas, técnicas y procedimientos (TTP)

| Técnica o comportamiento | Aplicación observada |
|---|---|
| External Defacement — [T1491.002](https://attack.mitre.org/techniques/T1491/002/) | Alteración visible de contenido institucional; correspondencia descriptiva, no prueba de intención de impacto |
| SEO Cloaking | Redirección selectiva por User-Agent en Idiomas y Alarmtech |
| Hidden links / hidden text | Enlaces ocultos mediante CSS en MSP, UASD, Alarmtech y Control Engineering |
| Keyword stuffing | Acumulación de términos y enlaces promocionales en Alarmtech |
| JavaScript redirection | Navegación del lado del cliente en Idiomas y Alarmtech |
| HTTP redirection | Respuestas 302 y 307 en la cadena de Alarmtech; respuestas 301 en el hallazgo independiente de Patagonia |
| Gambling SEO Spam | Asociación de publicidad de apuestas con páginas institucionales |

Las TTP se limitan a los comportamientos observados externamente. La investigación no incluye conclusiones sobre acceso inicial, persistencia interna, exfiltración o ejecución de código en los servidores; tampoco asigna técnicas ATT&CK sin correspondencia directa.

## Referencias y alcance

- Políticas de spam de Google: <https://developers.google.com/search/docs/essentials/spam-policies>
- Problemas de seguridad en Search Console: <https://support.google.com/webmasters/answer/9044101?hl=es>
- ADEX, abuso de dominios de confianza en iGaming: <https://adex.com/blog/abuse-of-trusted-domains-in-igaming/>
- Banco de Indonesia, WP-14-2025: <https://www.bi.go.id/id/publikasi/kajian/Documents/WP-14-2025.pdf>
- Advertencia dominicana sobre publicidad engañosa: <https://www.casinos.gob.do/wp-content/uploads/2026/01/MHE-2026-001917-Aviso-de-Advertencia-Publicidad-enganosa-en-plataformas-digitales.pdf>

La investigación se circunscribe a observación externa, HTML conservado, capturas y escaneos históricos. No se realizaron pruebas de explotación ni se accedió a registros internos. Los hallazgos describen el estado observado en las fechas de recopilación; no representan una evaluación del estado actual de los servicios ni una atribución de responsabilidad.

## Conclusión

El problema no es que todas estas páginas hayan dejado de funcionar. Es que varias conservaban su apariencia y sus servicios mientras entregaban contenido ajeno a su propósito. Una revisión externa permitió encontrar alteraciones que los servicios de disponibilidad por sí solos podían pasar por alto. La reputación digital merece ser protegida con el mismo cuidado que la disponibilidad de los servicios. Al final, un HTTP 200 OK nos dice que el servidor respondió, no que todo esté bien. Y parece que esta vez el café nos duró menos que la investigación.
