---
title: "Black Hat SEO: apostando con la confianza de las instituciones dominicanas - Capítulo I"
date: 2026-12-26
draft: true
description: "Capítulo I"
cover: "https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/black_hat_SEO.webp?raw=true"
categories: ["Serie de Investigación"]
tags: ["Gambling SEO", "Black Hat SEO", "SEO Cloaking", "Ciberseguridad", "República Dominicana"]
readtime: "15"
featured: false
---

# HTTP 200 OK: todo bien, excepto la seguridad

En el [capítulo anterior](01-gambling-seo-investigation.md) vimos cómo la reputación digital de Loyola podía ser aprovechada para promocionar apuestas. Nos quedamos con una pregunta: ¿era el único caso?

Ampliamos la revisión a otros dominios dominicanos mediante resultados indexados, código fuente y escaneos externos. No buscamos explotar los servidores: buscamos inconsistencias entre la finalidad de cada página y el contenido que entregaba. El resultado fue una colección de casos con técnicas diferentes, pero con un patrón comercial recurrente.

## Una búsqueda que no terminó en Loyola

Los términos `slot gacor`, `togel` y `situs slot` aparecían repetidamente en contenido promocional indonesio. Los utilizamos como señales de búsqueda y posteriormente contrastamos los resultados con el HTML. Una coincidencia en Google no basta para declarar comprometida una institución.

## Museo Nacional de Historia Natural

![Resultado indexado](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/museo-google.webp?raw=true)

La ruta destinada a planificar una visita al museo aparecía asociada a DEWASULTAN. El HTML preservado (`Texto pegado(1).txt`) contiene estas referencias:

```html
<link rel="amphtml" href="https://mnhn.gob.do/slotgacor/">
<link rel="canonical" href="https://mnhn.gob.do/planea-tu-visita">
```

La segunda etiqueta indica la dirección de referencia principal. La primera vincula una ruta adicional del mismo dominio. Ambas son tecnologías legítimas; lo anómalo es su asociación con el contenido de apuestas que observamos.

![Contenido promocional](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/museo-casino.webp?raw=true)

![Página de apuestas](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/museo-amp.webp?raw=true)

**Evidencias:** [Ruta de visita](https://urlscan.io/result/01a2b4bc-5569-7180-83c1-b800820d4d5f/) y [ruta AMP](https://urlscan.io/result/01a2b4bc-697d-70ea-847e-6489eead7bc1/). Los identificadores se conservaron durante la investigación; su contenido completo requiere revisión antes de publicar.

{{< alert type="danger" title="Nota Tecnica: Perspectiva del Atacante" >}}
La asociación de contenido comercial con una dirección institucional puede buscar exposición en buscadores. El patrón es compatible con *parasite SEO* o *doorway pages*: el atacante no necesita controlar el servidor si logra publicar contenido en un CMS, plantilla o campo editable; el dominio institucional aporta rastreo, enlaces y entidad. La monetización esperada es tráfico hacia marcas de apuestas, pero no hay mediciones de ranking, conversión ni identidad del operador.
{{< /alert >}}

## Ayuntamiento Municipal de Montecristi

![Publicación GACOR 4D](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/montecristi.webp?raw=true)

En este caso no desapareció el portal de transparencia. El menú institucional permanecía y, dentro de él, encontramos una publicación titulada GACOR 4D. El archivo `montecristi.html` conserva el título y tres enlaces promocionales hacia una ruta de un dominio académico indonesio.

```html
<title>  GACOR 4D : Ayuntamiento Municipal de Montecristi</title>
```

La ruta observada fue `ayuntamientomontecristi.gob.do/transparencia/attacker-by-cyb3ranon_vx/`. El texto de la ruta no permite atribuir el incidente a un alias. Tampoco podemos determinar si la publicación se creó mediante una cuenta comprometida, una vulnerabilidad o una modificación directa del contenido.

Cloudflare impidió completar el escaneo externo; conservamos la captura y el HTML como evidencia principal. No intentamos evadir ese control.

## Ministerio de Salud Pública: lo que no se ve

![Resultado de Google](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/msp-google.webp?raw=true)

La Revista Dominicana de Salud Pública conservaba su contenido científico. Sin embargo, Google mostraba términos de apuestas. El archivo `msp.html` identifica Open Journal Systems 3.4.0.3 y contiene 43 enlaces en bloques ocultos del pie de página, incluyendo dos direcciones malformadas.

```html
<div style="display: none;">
```

```html
<div style="width: 1px; height: 1px; overflow: hidden;">
```

También aparecen enlaces con texto transparente. Entre los destinos figuran dominios comerciales y nombres asociados a instituciones extranjeras. No son automáticamente víctimas ni infraestructura controlada por un mismo operador.

![Contenido visible frente al HTML](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/hidden-links.png?raw=true)

{{< alert type="tip" title="Nota Tecnica: Perspectiva Forense" >}}
El contenido oculto sigue formando parte del documento recibido. Comparar la respuesta HTTP con lo que muestra el navegador permite identificar diferencias que una captura visual no revela. En este caso, la evidencia útil es el HTML crudo: `display:none`, `overflow:hidden`, texto transparente y enlaces descendientes, no solo el DOM renderizado o la captura.
{{< /alert >}}

**Evidencia:** [URLScan de la revista](https://urlscan.io/result/01a2b4bd-d2eb-75fc-b194-2df3b3ad99ac/), HTML original y captura indexada.

## UASD: una recuperación de contraseña con enlaces inesperados

![Resultado indexado de UASD](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/uasd-google.webp?raw=true)

El servicio de citas de admisiones conservaba su formulario de recuperación de contraseña. El HTML `uasd.html` declara Drupal 8 y contiene enlaces ocultos mediante listas con `display:none`, dentro de un campo de contenido.

```html
<ul style="display:none">
```

El recuento preliminar de 58 enlaces fue revisado: al contar todos los enlaces descendientes de elementos con `display:none` se obtienen 68. Aparecen marcas como RASA4D, GAMPANGTOTO y WINSORTOTO. La ubicación del contenido sugiere una modificación de un campo de Drupal, pero no prueba el mecanismo de acceso inicial.

**Evidencia:** [URLScan de recuperación](https://urlscan.io/result/01a2b4c6-62a2-73b3-8618-4406ab6d7189/) y HTML preservado. No existe evidencia de captura de contraseñas.

## Centro Comunitario El Café

![Aula virtual](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/elcafe.webp?raw=true)

En Moodle encontramos el mismo encabezado promocional BEM4D en el listado de cursos y en la recuperación de contraseña:

```html
<h1>BEM4D - Link Situs Slot Gacor Malam Ini Akses Game Tanpa Gangguan</h1>
```

Los archivos `elcafe_cursos.html` y `elcafe_password.html` muestran que el contenido legítimo seguía presente. La repetición del encabezado en dos rutas sugiere una configuración o plantilla compartida alterada. No demuestra acceso a las cuentas de estudiantes.

**Evidencias:** [Escaneo del dominio](https://urlscan.io/result/01a2b4c6-7750-734d-8b7a-3874733e7129/) y [recuperación de contraseña](https://urlscan.io/result/01a2b4c7-9b5c-776a-b2f0-d6b592720d5a/). Los HTML originales contienen valores de sesión y no deben publicarse íntegros.

## Alarmtech: publicidad y navegación inesperada

![Resultado indexado](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/alarmtech-google.webp?raw=true)

El archivo `Markdown pegado(2).md` contiene un título promocional y un bloque oculto con 702 elementos de enlace, muchos dirigidos a la propia ruta institucional. No son 702 dominios externos ni necesariamente backlinks independientes. Es una señal de acumulación de palabras clave.

```html
<div style="display: none;">
```

![Resultado de navegación externa](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/alarmtech-urlscan.webp?raw=true)

La captura y el código sustentan la investigación de una navegación anómala y contenido SEO. La respuesta diferencial a rastreadores debe distinguirse de una redirección ordinaria; no extrapolamos el comportamiento a todos los visitantes.

**Evidencia:** [URLScan de Alarmtech](https://urlscan.io/result/01a2b4c8-7242-73f0-a134-ead8140b7da2/).

## Control Engineering: fuera de la pantalla

En `Texto pegado(2).txt` encontramos ocho enlaces dentro de un contenedor desplazado fuera de la pantalla, después del cierre del cuerpo HTML. El título legítimo de WordPress permanece.

```html
<div class="penal" style="position: absolute; left: -6222px; top: -6261px; width: 1px; height: 1px;">
```

La ubicación y las dimensiones del bloque, junto con textos de apuestas, constituyen evidencia de ocultamiento deliberado. El atributo `rel="dofollow"` presente en los enlaces no garantiza que Google les otorgue valor.

**Evidencia:** [URLScan de servicios](https://urlscan.io/result/01a2b4c9-1b6f-733c-bc2f-983ab09c4fbd/) y HTML preservado.

## CBC: una evidencia que requiere contexto

El archivo `cbc.html` contiene una página AMP de SDTOTO y una referencia principal hacia `thevantageschool[.]com/about/`. No contiene el dominio CBC como referencia principal. Por ello, el archivo por sí solo no permite determinar si el dominio institucional entregó directamente ese contenido o redirigió al visitante.

**Evidencia:** [URLScan de CBC](https://urlscan.io/result/01a2b4c7-ef0d-776a-bbc9-c83a84dc36b4/). Caso pendiente de confirmar procedencia; no lo contamos como compromiso confirmado.

## Patagonia Grill: dos saltos HTTP

![Historial de redirecciones](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/patagonia-redirects.webp?raw=true)

La captura de URLScan demuestra dos respuestas HTTP 301 consecutivas. El dominio intermediario conserva la ruta original como parte de su URL.

![Cadena de redirección](https://github.com/starydarkz/starydarkz.github.io/blob/main/static/images/redirect-chain.png?raw=true)

**Evidencia:** [URLScan de Patagonia Grill](https://urlscan.io/result/01a2b4c9-013d-71ff-b82d-cd45c3fc52fb/). La IP observada fue `188.114.97.3`; una IP compartida de CDN no identifica al operador. La cadena está confirmada, pero su relación con apuestas no está demostrada. No la clasificamos como SEO Spam confirmado.

## ¿Una campaña o varias?

| Caso | Comportamiento observado | Evaluación |
|---|---|---|
| Loyola | Sustitución y lógica de ocultamiento selectivo | Ver capítulo I; Sistemas no confirmado |
| Museo | Contenido DEWASULTAN y referencia AMP | Evidencia de contenido anómalo |
| Montecristi | Publicación GACOR 4D | Evidencia de contenido anómalo |
| MSP | 43 enlaces ocultos | Confirmado en HTML |
| UASD | 68 enlaces bajo elementos ocultos | Confirmado en HTML |
| El Café | Encabezado BEM4D compartido | Confirmado en HTML |
| Alarmtech | Palabras clave ocultas y navegación anómala | Evidencia documental |
| Control Engineering | 8 enlaces fuera de pantalla | Confirmado en HTML |
| CBC | HTML promocional SDTOTO | Procedencia pendiente |
| Patagonia Grill | Dos HTTP 301 | Redirección confirmada; vínculo con apuestas no demostrado |

La diversidad de CMS y mecanismos no respalda por sí sola una atribución común. El idioma indonesio y las marcas permiten caracterizar el mercado aparente; no establecen el país de residencia del intruso. Los estudios de [ADEX](https://adex.com/blog/abuse-of-trusted-domains-in-igaming/) y del [Banco de Indonesia](https://www.bi.go.id/id/publikasi/kajian/Documents/WP-14-2025.pdf) ofrecen contexto comparativo, no una conexión operativa demostrada.

{{< alert type="info" title="Nota Tecnica: Perspectiva del Defensor" >}}
Disponibilidad no es integridad: un monitor HTTP puede devolver 200 mientras el título, los enlaces o el contenido ya fueron alterados. Para activos autorizados, comparar periódicamente HTML, destinos de redirección, `rel="canonical"`, `amphtml`, scripts inline y dominios externos contra una línea base. Las palabras clave `slot gacor`, `togel`, `situs slot`, `BEM4D` y `GACOR 4D` sirven como señales de revisión, no como reglas de bloqueo aisladas. Ante una detección, preservar respuestas HTTP, HTML, capturas y registros de cambios; revisar cuentas administrativas, plugins, plantillas, base de datos y despliegues; corregir el acceso inicial si se identifica y solicitar revisión del índice de búsqueda tras remediar. No eliminar únicamente el texto visible sin investigar su origen.
{{< /alert >}}

## Evidencias y límites

Los enlaces URLScan se incluyen junto a cada caso. El inventario de hashes del paquete permite comprobar los archivos originales conservados, sin publicar sesiones ni datos de terceros. Los escaneos no sustituyen los registros internos ni prueban la fecha inicial de compromiso. Antes de publicar, corresponde notificar responsablemente a las entidades y verificar el estado actual y las capturas públicas.

Referencias técnicas: [Políticas de spam de Google](https://developers.google.com/search/docs/essentials/spam-policies), [problemas de seguridad en Search Console](https://support.google.com/webmasters/answer/9044101?hl=es) y [documentación de URLScan](https://urlscan.io/docs/).

## Conclusión

El problema no es que todas estas páginas hayan dejado de funcionar. Es que varias conservaban su apariencia y sus servicios mientras entregaban contenido ajeno a su propósito. No sabemos qué instituciones habían detectado el problema, pero sí sabemos que una revisión externa permitió encontrarlo. La reputación digital merece ser protegida con el mismo cuidado que la disponibilidad de los servicios.
