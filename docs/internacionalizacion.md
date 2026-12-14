# Internacionalización de Mate con Mauricio

## Portal internacional · Consolidación local V2.0

Se conservan `/` (español de Costa Rica) y `/pt-br/` (portugués brasileño). Las otras catorce portadas usan el código común en minúsculas, por ejemplo `/zh-hans/`.
La URL determina el contenido. El selector contiene enlaces HTML a las versiones
disponibles. Funciona aunque el navegador bloquee el almacenamiento.

El módulo opcional `assets/js/language.js` expone `window.MateLanguages`.
El registro `languages` asocia cada uno de los 16 códigos comunes con los valores
de los selectores de Geometría, Funciones y Estadística, y con la dirección de
escritura. Por ejemplo, `find('pt-BR')` devuelve `pt`, `POR` y `pt` para
esos tres laboratorios. `fromLocale` identifica el idioma de una etiqueta de
navegador. El único chino disponible en los laboratorios es el simplificado.

- `remember(code)` guarda una elección explícita válida en
  `mateconmauricio.language`. Devuelve `false` si el código es inválido o no se puede escribir.
- `read()` devuelve el código común o `undefined` si no hay preferencia válida accesible.
- Una visita directa conserva la preferencia. Si corresponde a otra portada disponible,
  se ofrece un enlace para volver a ella. Sin preferencia se busca la primera opción
  compatible del navegador. Ninguna sugerencia cambia la URL por sí sola.

Para incorporar otra portada, traducir el HTML, sus textos accesibles y metadatos.
Añadir los enlaces del selector y las referencias recíprocas en todas las portadas,
actualizar el sitemap y probar la navegación. Mientras solo exista una versión de
español y una de portugués, `es` y `es-CR` comparten la raíz, y `pt` y `pt-BR`
comparten la ruta brasileña. Revisar los códigos genéricos si se agregan variantes.
La raíz también es el destino de `x-default`.

## Revisión 2 · Identidad, textos y accesibilidad

Las dos portadas piloto mantienen sus rutas. La bandera civil de Costa Rica, en
`assets/img/costa-rica.svg`, identifica el origen del proyecto en los 16 idiomas.
Las franjas horizontales tienen alturas relativas 1, 1, 2, 1 y 1 en un rectángulo de
5 por 3. Se usan azul #001489, blanco #FFFFFF y rojo #DA291C. El texto contiguo
ya identifica el país, por eso la imagen tiene alternativa vacía. El selector
conserva el globo y los nombres de idiomas.

El monograma M² está trazado en blanco sobre #15374E en `favicon.svg`, sin
fuentes externas. `favicon.ico` contiene mapas de 16, 32 y 48 px. El PNG de
180 px sirve de icono táctil de Apple. Las rutas relativas funcionan desde
todas las carpetas. Los tres laboratorios comparten estos recursos. Algunos navegadores
pueden buscar el ICO de la raíz por su cuenta. Las pruebas por HTTP pueden
repetirse con un servidor estático sin compilación. Al abrir archivos locales,
el soporte de almacenamiento y de iconos depende del navegador.

Los dos apartados de presentación académica reproducen el texto aprobado.
Se incluyen la educación secundaria y la superior en las descripciones HTML,
Open Graph y JSON-LD. La propiedad `honorificPrefix` guarda «Master» y
`name` conserva el nombre personal. Tanto la línea visible de autor como
el metadato de autor dicen «Master Mauricio Brenes Catalán».

En portugués se aplicaron «no seu próprio ritmo», «medidas geométricas» y
«Prova Nacional Padronizada da Costa Rica (PNE, na sigla em espanhol)».
La abreviatura conserva «Prueba Nacional Estandarizada» como expansión
en español. Se escribió en minúscula el nombre del idioma en la etiqueta
«Mudar idioma, português do Brasil». Las descripciones localizadas enumeran
los tres niveles educativos brasileños. Se mantuvo «imagens» para los
conjuntos imagen de las funciones, el nombre Mate con Mauricio, las leyendas
de contacto y los mensajes «Idioma do navegador» e «Idioma salvo».

## Descarte temporal

Al cerrar el aviso se guarda el último contexto descartado en
`mateconmauricio.languageSuggestionDismissed`. El valor JSON contiene
`from` (idioma de la portada), `to` (idioma sugerido), `source`
(`browser` o `saved`) y `expiresAt` (milisegundos desde la época Unix).
La vigencia es de 604 800 000 ms contados desde el cierre. Recargar no
extiende el plazo. Se ignoran valores inválidos, vencidos o con más de
siete días restantes. No se guarda la lista de idiomas del navegador.
Un registro vencido deja de tener efecto y el siguiente cierre lo sustituye.

La sugerencia se vuelve a evaluar al mostrar la página, al vencer el plazo
y si otra pestaña cambia una de las dos claves. Cambiar el origen de la
sugerencia o invertir el par de idiomas permite mostrar un aviso pertinente.
El descarte nunca escribe en la preferencia explícita ni en las claves de
los laboratorios. Sin espacio o permiso para guardar, el cierre funciona
en la vista actual y el aviso puede reaparecer al recargar. No se usan
cookies ni geolocalización. El selector sigue disponible incluso sin
JavaScript en el sitio servido por HTTP.

## Paquetes de revisión

Incluir en cada ZIP de revisión una copia íntegra de AGENTS.md y documentar
su SHA-256 antes y después de la intervención y frente a la revisión de
GitHub correspondiente. Verificar la extracción y las diferencias sobre
copias aisladas antes de entregar el paquete privado.

## Laboratorios y preferencias

El sitio se sirve tal como está, sin compilación ni recursos remotos. Los enlaces
de cada portada incluyen `?lang=` y el código común. En un laboratorio el orden
de prioridad es el siguiente.

1. Parámetro `lang` válido del enlace abierto.
2. Preferencia común explícita.
3. Preferencia propia anterior de Geometría (`geoSpatialLangV13`) o Estadística
   (`lang` de `mate-estadistica-v31`, con lectura de `mate-estadistica-v3`).
4. Primera opción compatible de la lista del navegador. En último caso, español.

Solo un cambio manual actualiza la preferencia común y la específica cuando
existe. Estadística conserva el idioma histórico al guardar los datos tras una
visita con otro idioma. No se cambian las claves de datos al subir la versión.
El cambio manual actualiza el parámetro del documento actual con `replaceState`,
sin recargarlo. El enlace de Mate con Mauricio en Acerca de permite volver
a la portada correspondiente. El botón Atrás conserva la URL original y puede
mostrar la sugerencia. El contacto usa `mailto:mateconmauricio@gmail.com`.

Sin almacenamiento persisten únicamente los cambios en memoria o en la URL.
Con el HTML aislado, sin los recursos contiguos, se mantienen los motores,
selectores y traducciones internas. Para el registro común, las rutas de regreso y
los iconos se debe conservar el árbol del sitio. JavaScript es necesario para
los laboratorios, pero las portadas exponen los textos y enlaces en HTML.

| Código | Portada | Geometría y Estadística | Funciones |
|---|---|---|---|
| es-CR | / | es | SPA |
| en | /en/ | en | ENG |
| pt-BR | /pt-br/ | pt | POR |
| fr | /fr/ | fr | FRA |
| it | /it/ | it | ITA |
| de | /de/ | de | DEU |
| ru | /ru/ | ru | RUS |
| zh-Hans | /zh-hans/ | zh | ZHO |
| ja | /ja/ | ja | JPN |
| ko | /ko/ | ko | KOR |
| ar | /ar/ | ar | ARA |
| hi | /hi/ | hi | HIN |
| id | /id/ | id | IND |
| tr | /tr/ | tr | TUR |
| vi | /vi/ | vi | VIE |
| pl | /pl/ | pl | POL |

## Indexación

Cada portada declara su canonical, 16 alternativas recíprocas, dos alias
genéricos y `x-default`. El sitio raíz conserva el tipo WebSite y las demás
portadas WebPage. Cada laboratorio mantiene una URL canónica sin parámetros.
La lista inLanguage describe los idiomas de la aplicación. No se crean
alternativas indexables artificiales. El mapa contiene 19 URL.

## Importación de Estadística V3.2

Cada importación requiere confirmar la vista previa. Ante varias lecturas se exige
seleccionar una. Las filas numéricas deben tener el mismo ancho. Es posible usar
una cabecera textual inicial. Se ignoran líneas vacías y se comprueban el tamaño
y los valores antes de sustituir la serie. Al confirmar se reinician los pesos.
Las series canceladas o inválidas no se aplican. No se envían datos al servidor.
