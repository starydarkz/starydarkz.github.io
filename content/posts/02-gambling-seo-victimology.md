---
title: "Black Hat SEO: apostando con la confianza de las instituciones dominicanas - Capítulo II"
date: 2026-12-26
draft: false
description: "Capítulo II — Comprometidos a plena vista"
cover: "https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/black_hat_SEO.webp?raw=true"
categories: ["Serie de Investigación"]
tags: ["Gambling SEO", "Black Hat SEO", "SEO Cloaking", "Ciberseguridad", "República Dominicana"]
readtime: "10"
featured: false
---

# Capítulo II — Comprometidos a plena vista

En el capítulo anterior nos hicimos una pregunta: ¿y si Loyola no fuera el único? Pues bien, el café volvió a estar listo y decidimos ampliar la búsqueda.

Lo que encontramos no se limitaba a instituciones educativas. Portales gubernamentales y empresas privadas entregaban contenido que poco tenía que ver con sus servicios. En este capítulo vamos a recorrer los casos donde la publicidad de apuestas o una navegación inesperada eran perceptibles para el visitante.

## Una búsqueda que no terminó en Loyola

Las coincidencias en los resultados de Google sirvieron como punto de partida, no como prueba de compromiso. Contrastamos los indicios con el código fuente, las capturas y los registros de navegación. Así fue posible distinguir páginas promocionales, modificaciones del contenido legítimo y redirecciones externas.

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

## Alarmtech: el mismo código, otra puerta de entrada

![Resultado indexado de Alarmtech](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/alarmtech-google.webp?raw=true)

La página de contacto de Alarmtech, una empresa dedicada a soluciones de seguridad, aparecía en Google asociada a apuestas. El HTML confirmó la presencia de palabras clave ocultas y una redirección selectiva.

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

El destino externo está en `target`. El script establece un retardo de 1,2 segundos y examina el *User-Agent* del navegador:

```javascript
      var ua = String(navigator.userAgent || '').toLowerCase();
```

En esa función se buscan cadenas asociadas con Google. No es una verificación de identidad del rastreador. Las siguientes tres líneas del mismo script muestran la decisión y el cambio de ubicación:

```javascript
  function go(){ try { window.location.replace(target); } catch (e) {} }
  if (isGooglebot()) return;
  setTimeout(go, delay);
```

El código interrumpe la redirección cuando identifica al visitante como un rastreador de Google. Para los demás, programa el cambio de ubicación del navegador.

Esto constituye evidencia directa de una **redirección selectiva del lado del cliente**, compatible con *SEO Cloaking*. El buscador y un visitante convencional pueden presenciar comportamientos diferentes. El hallazgo se sustenta en el JavaScript recopilado y en la navegación registrada, no únicamente en un título indexado.

### La cadena de redirecciones confirmada

La pestaña **Redirects** del escaneo de URLScan del 26 de diciembre de 2026 documenta el recorrido completo. La primera navegación externa coincide con el destino declarado en el JavaScript de Alarmtech: `superjaya[.]io/wintowin`.

Desde ese intermediario se produjeron varias respuestas HTTP 302 y 307, alternando entre `www.alexis17oats[.]com`, `www.alexis17yao[.]com` y el propio intermediario. La URL efectiva fue `www.alexis17oats[.]com/register`. Las rutas de registro incluían el mismo parámetro de referencia, omitido en el diagrama.

![Cadena de redirecciones confirmada de Alarmtech](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/alarmtech-flujo-confirmado.webp?raw=true)

*Flujo observado en el historial de navegación y la cadena HTTP de URLScan. Las direcciones externas están neutralizadas.*

El código y el tráfico registrado se corroboran: primero se desvían visitantes mediante JavaScript y después intervienen las respuestas HTTP del destino externo.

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

La coincidencia ofrece una correlación técnica entre dos sitios de sectores distintos, compatible con la reutilización de una plantilla. En el tercer capítulo retomaremos esta relación junto con los enlaces promocionales y la infraestructura observada.

{{< alert type="tip" title="Nota técnica: Perspectiva Forense" >}}
Un resultado indexado es una pista; el JavaScript conservado permite demostrar el mecanismo. Comparar los bloques de código entre casos, preservar el HTML original y contrastar el destino declarado con el historial de navegación proporciona una base más sólida que atribuir por similitud de palabras clave.
{{< /alert >}}

{{< alert type="info" title="Nota técnica: Perspectiva del Defensor" >}}
En sitios propios o autorizados, conviene revisar scripts añadidos, cambios en plantillas, bloques de texto ocultos y destinos externos inesperados. Ante un hallazgo como este, retirar la publicidad visible no basta: debe investigarse el origen de las modificaciones y verificarse la restauración de la integridad.
{{< /alert >}}

**Evidencia pública:**

https://urlscan.io/result/01a2b4c8-7242-73f0-a134-ead8140b7da2/

## Patagonia Grill: una redirección fuera del patrón de apuestas

![Historial de redirecciones](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/patagonia-redirects.webp?raw=true)

La captura de URLScan muestra dos respuestas HTTP 301 consecutivas. A diferencia de Idiomas en Loyola, aquí la navegación cambia por respuestas HTTP, no por el script JavaScript que analizamos en el capítulo anterior. La secuencia observada fue Patagonia Grill → `tatraforell[.]ee/index.html?/el-restaurant/` → `whitepages[.]ee/linkedin/`. El dominio intermediario conserva la ruta original como parte de su URL.

![Cadena de redirección](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/redirect-chain.png?raw=true)

**Evidencia:** URLScan de Patagonia Grill: <https://urlscan.io/result/01a2b4c9-013d-71ff-b82d-cd45c3fc52fb/>. La IP observada fue `188.114.97.3`; una IP compartida de CDN no identifica al operador. La evidencia acredita una redirección externa. Como no incluye contenido de apuestas ni otro indicador de Gambling SEO, este caso queda fuera del conjunto de nueve entidades documentadas por ese patrón. Se presenta por separado como un hallazgo de navegación anómala.

## Alcance de la investigación

Los hallazgos se basan en HTML conservado, capturas y escaneos históricos, obtenidos mediante observación externa. Describen el contenido entregado en el momento de la recopilación; no implican acceso a los servidores ni atribución de responsabilidad.

## Cuando una página legítima deja de ser garantía

Las cinco entidades documentadas en este capítulo presentan publicidad de apuestas mediante cambios visibles en páginas legítimas o navegación externa asociada al contenido promocional. Alarmtech combina además texto oculto y redirección selectiva. Patagonia Grill queda fuera de ese conjunto: es un hallazgo independiente de navegación anómala.

Hasta aquí, un visitante tiene posibilidades de percibir que algo no está bien. Pero ¿qué ocurre cuando la página mantiene su apariencia habitual y el contenido de apuestas ni siquiera aparece en pantalla?

En el **Capítulo III — Backlinks, apuestas y reputación prestada**, examinaremos tres casos de enlaces ocultos y seguiremos las referencias encontradas hasta el ecosistema promocional de las marcas. Cerramos allí la investigación con el análisis transversal de las nueve entidades, los IOC y las TTP.
