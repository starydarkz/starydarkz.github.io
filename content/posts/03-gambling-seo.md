---
title: "Black Hat SEO: apostando con la confianza de las instituciones dominicanas - Capítulo III"
date: 2026-12-26
draft: false
description: "Capítulo III — Backlinks, apuestas y reputación prestada"
cover: "https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/black_hat_SEO.webp?raw=true"
categories: ["Serie de Investigación"]
tags: ["Gambling SEO", "Black Hat SEO", "SEO Cloaking", "Ciberseguridad", "República Dominicana"]
readtime: "12"
featured: false
---

# Capítulo III — Backlinks, apuestas y reputación prestada

El capítulo anterior nos mostró cómo una página educativa, gubernamental o comercial podía terminar promocionando apuestas. Algunos casos eran visibles desde el primer momento; otros desviaban la navegación.

Ahora vamos detrás de la página: enlaces ocultos que conviven con el contenido legítimo, referencias que se repiten entre diferentes sitios y una pista que nos lleva desde el HTML hasta Telegram.

La pregunta ya no es únicamente cómo se alteró una web, sino qué relaciones documentales podemos reconstruir sin atribuir más de lo que muestra la evidencia.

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

El primer bloque desaparece mediante `display: none`; el segundo reduce su tamaño a un píxel y oculta el desbordamiento. Son propiedades CSS legítimas, pero aquí ocultan publicidad de apuestas ajena a la revista.

### ¿Qué se busca conseguir con esto?

A diferencia de Loyola, aquí no era necesario sustituir la página institucional ni redirigir al visitante hacia un casino. El posible objetivo era insertar enlaces externos y palabras clave relacionadas con apuestas dentro de un dominio gubernamental, intentando aprovechar su reputación y visibilidad en los motores de búsqueda.

Este patrón se conoce como **Hidden Link Injection**: SEO Spam mediante enlaces ocultos dentro de páginas legítimas.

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

El formulario de recuperación de contraseña seguía presente. Como en Salud Pública, la anomalía estaba en el código fuente.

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

## Siguiendo los enlaces, no las suposiciones

Tras documentar los casos de los tres capítulos, volvimos a los enlaces encontrados en Loyola. Buscábamos relaciones reproducibles entre las marcas, sus destinos y el código utilizado.

![Correlación documental de infraestructura y marcas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/D03-correlacion.png?raw=true)

*Las conexiones representan relaciones observadas o coincidencias promocionales, no una atribución de identidad.*

En Secundaria encontramos referencias a ZONA66 y a `zona66[.]com`. Durante la revisión también identificamos una página externa bajo `zona66a24[.]lol`, cuyo contenido incluía canales de soporte y enlaces alternativos de la marca. El escaneo histórico está disponible en:

<https://urlscan.io/result/019e200b-d255-73af-ba35-9338ea0db546/>

En Portal e Idiomas encontramos referencias a `ingatamp[.]online`. La página de destino de Idiomas incluía 13 enlaces hacia `pusatrestaurant[.]com/lancartoto/`. Esta relación es más concreta que una coincidencia de nombres: está presente en el código fuente. Es una correlación documental, no una atribución de autoría.

## De los sitios web a Telegram

En el primer capítulo, la página promocional asociada a Loyola nos condujo a espacios de Telegram de LANCARTOTO. Allí encontramos anuncios de apuestas, soporte, enlaces alternativos y publicaciones redactadas principalmente en indonesio.

### El mismo destino, fuera de Loyola

En los HTML analizados, el destino `pusatrestaurant[.]com/lancartoto/` había aparecido repetidamente. Al revisar una publicación promocional en Telegram, encontramos esa misma ruta bajo la marca LANCARTOTO.

![Mensaje promocional de LANCARTOTO con el mismo dominio encontrado en Loyola](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/telegram-enlace-pusatrestaurant.webp?raw=true)

*Captura de un mensaje promocional de Telegram. Se conserva el dominio y la ruta para compararlos con el HTML del primer capítulo; se han ocultado los prefijos de URL y recortado el resto de la conversación.*

Esta coincidencia es significativa: la misma dirección que encontramos en la página promocional de la investigación también era difundida como enlace de registro por una cuenta identificada en Telegram con el rol de administración. Es una relación documental con el ecosistema comercial, no una prueba de quién modificó los sitios dominicanos.

### ¿Qué hacía ZONA66 dentro de LANCARTOTO?

La búsqueda de `zona66` dentro del grupo denominado **GROUP OFFICIAL LANCARTOTO** mostraba **1,681 mensajes encontrados**, según el contador de Telegram en el momento de la captura.

![Búsqueda de ZONA66 en el grupo de LANCARTOTO](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/telegram-zona66-lancartoto.webp?raw=true)

*La captura muestra el contador de resultados y un mensaje que utiliza LANCARTOTO en el encabezado mientras promociona eventos de ZONA66 en el cuerpo. Se ocultó el enlace acortado y se recortaron las conversaciones personales.*

El dato interesante no es solo la cantidad de resultados. En el mismo mensaje aparecen ambas marcas. Esto documenta una coincidencia promocional que es compatible con la reutilización de anuncios o servicios comerciales compartidos. Los resultados del buscador interno pueden contener duplicados y menciones repetidas; **no representan 1,681 ataques ni víctimas diferentes**.

En las capturas también aparecen publicaciones fechadas en 2025, anteriores a nuestra investigación. Esto sitúa la actividad promocional antes de los hallazgos dominicanos, pero no establece desde cuándo estaban afectados los portales. Los premios y pagos anunciados son publicidad de los participantes, no operaciones financieras acreditadas.

{{< alert type="tip" title="Nota técnica: Perspectiva forense" >}}
La coincidencia de un destino web y la publicidad cruzada permiten relacionar artefactos técnicos y promocionales. No identifican al intruso: el responsable del posicionamiento, el operador comercial y quien modificó una página legítima pueden ser distintos.
{{< /alert >}}

## El contexto dominicano y el modus operandi

El fenómeno tampoco es exclusivo de República Dominicana. ADEX documenta el abuso de dominios educativos y gubernamentales en campañas de iGaming, y un documento de trabajo del Banco de Indonesia describe la inserción de contenido de apuestas en portales oficiales y educativos. Son antecedentes comparables, no evidencia de una conexión directa con los casos que encontramos.

En nuestro país, la Dirección de Casinos y Juegos de Azar publicó el 23 de enero de 2026 una advertencia sobre publicidad engañosa en plataformas digitales. La advertencia aporta contexto local sobre el abuso de confianza digital; se mantiene separada de la evidencia técnica de estos incidentes.

## ¿Una campaña o varias?

El conjunto documentado reúne **nueve entidades** con contenido promocional o manipulaciones compatibles con SEO Spam. La unidad de recuento es la entidad, no cada subdominio o ruta.

| Entidad | Evidencia principal | Capítulo |
|---|---|---|
| Instituto Politécnico Loyola | Páginas promocionales, referencias AMP y redirección selectiva | I |
| Museo Nacional de Historia Natural | Contenido de apuestas y referencia AMP | II |
| Ayuntamiento de Montecristi | Publicación de apuestas dentro del portal | II |
| Centro Comunitario El Café | Encabezados promocionales en dos rutas de Moodle | II |
| CBC | Página de SDTOTO servida bajo el dominio educativo | II |
| Alarmtech | Texto oculto, JavaScript y cadena de redirección HTTP | II |
| Ministerio de Salud Pública | Enlaces externos ocultos en el pie de página | III |
| UASD | Enlaces ocultos en una página de recuperación de contraseña | III |
| Control Engineering | Enlaces ocultos fuera de la pantalla | III |

Patagonia Grill se documentó por separado como redirección externa anómala, no como caso demostrado de Gambling SEO.

El mismo bloque JavaScript de Alarmtech e Idiomas de Loyola, con destinos diferentes, aporta una correlación técnica. Los enlaces de Loyola y Telegram aportan una correlación comercial. Consideradas en conjunto, describen mecanismos y relaciones concretas sin identificar a un responsable común.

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
