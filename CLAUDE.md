# Cortes caninos: guía para hacer las fichas

App para el móvil, usada en una peluquería canina para consultar cortes de pelo paso a paso.
Está publicada en https://frantrax14.github.io/cortes-caninos/ (GitHub Pages, rama `main`,
carpeta raíz) y funciona sin internet después de abrirla una vez.

**La ficha del schnauzer (`#schnauzer`) es el modelo aprobado por la dueña.** Le gustan el diseño,
la configuración y las fotos. Cada ficha nueva tiene que ser igual: misma estructura, mismo nivel
de detalle, mismo estilo de fotos y mismas reglas. Habla con ella en español, sin tecnicismos.

## Reglas que no se negocian

1. **No inventar nada.** Cada instrucción sale de una fuente profesional y lleva su cita `[n]`.
   Las fuentes buenas son estándares de raza (FCI, Royal Kennel Club, AKC) y los fabricantes de
   máquinas (Andis y sus tablas de corte). También valen las guías de peluquería profesional
   (Learn2GroomDogs, GroomBoard y similares) y los clubes o criadores de la raza.
2. **Si las fuentes no coinciden** (por ejemplo, en qué cuchilla usar), se dice en la ficha con un
   recuadro de aviso, citando quién recomienda cada opción. Nunca se elige una en silencio.
3. **Lo que no se pueda confirmar no se pone.** Se anota en el recuadro «Qué no se ha incluido»
   de la pestaña Fuentes. Lo que sea de salud (oídos por dentro, piel, heridas) se manda al
   veterinario.
4. **No saltarse ningún paso y que cada paso tenga su foto.** También van los pasos de
   preparación: cepillado, baño y secado, uñas y almohadillas, oídos (solo la parte visible),
   zona higiénica y repaso final.
6. **Orden de los pasos (lo pidió la dueña):** 1) uñas y almohadillas, 2) limpieza de oídos,
   3) zona higiénica; después cepillado, baño y secado, y el resto del corte. Las fotos de estos
   tres pasos deben mostrar al perro todavía sin cortar (pelo largo).
7. **Ninguna foto lleva marca de IA (lo pidió la dueña el 22 dic. 2026).** Ni etiqueta «Foto IA» ni sello
   encima de la foto, ni un aviso debajo de cada una, ni frases sobre la IA en la portada de la ficha o en
   el pie (`foot`), tampoco en las fichas nuevas. Los números, flechas y líneas que explican el corte
   sí se mantienen.
5. **Primero el móvil.** Se comprueba a 390 px de ancho, sin desplazamiento horizontal.

## Estructura de una ficha (copiar la del schnauzer)

- **Portada:** título, razas, comparador antes/después que se desliza con el dedo y
  tres datos rápidos (cuchilla del cuerpo, cuchilla de la cabeza
  y cada cuántas semanas repetir).
- **Pestañas fijas al bajar:** Antes y después · Paso a paso · Seguridad · Variantes · Cuchillas ·
  Herramientas · Fuentes.
- **Antes y después:** las dos fotos con sus marcas numeradas y la explicación de cada número.
  Debajo van las zonas cortas y largas, lo que dice el estándar de la raza y el aviso si las
  fuentes no coinciden.
- **Paso a paso:** una tarjeta por paso, en el orden real de trabajo. Cada tarjeta lleva:
  - la foto con marcas numeradas y, si ayuda, flechas (dirección de la máquina) o líneas
    discontinuas (línea de corte);
  - la leyenda de los números;
  - las indicaciones con su cita;
  - unas etiquetas con la herramienta o cuchilla;
  - la casilla «Hecho».
- **Modo «voy cortando»:** barra de progreso fija («n de N pasos»), botón Reiniciar y salto
  automático al siguiente paso al marcar uno. Se guarda en `localStorage`; cada ficha necesita
  su propia clave (`<id>-pasos-hechos`).
- **Seguridad, Variantes, Cuchillas** (barras con los mm de cada número y un glosario),
  **Herramientas y Fuentes.**
- **Foto ampliable:** se toca la foto y se abre a pantalla completa con fondo opaco. El icono ⤢
  va arriba a la izquierda y no puede tapar ninguna marca.

## Diseño

- **Colores:**
  - Ciruela `#3d1a52`: cabecera, portada, números de paso y color del tema.
  - Coral `#ff5a5f`: marcas, flechas, pestaña activa y enlaces de cita.
  - Fondo blanco, con modo oscuro automático: las variables `--bg`, `--ink`, `--soft`, `--plum2`,
    `--line`, `--card` y `--done` usan `light-dark()`.
- **Letras:** Fredoka (títulos) e Inter (texto), guardadas en `fonts/`. No usar Google Fonts
  enlazado, porque sin internet no carga.
- **Fotos:** 1280×720 en JPG de calidad 78–80. Las marcas son un SVG encima de la foto, con
  coordenadas sobre 1280×720: marcas `[x, y, 'texto']`, flechas y líneas `[x1, y1, x2, y2]`.
- **Icono de la app:** bichón habanero dibujado, de frente, sonriendo, sobre ciruela
  (`bichon-192.png`, `bichon-512.png` y `bichon-180.png`). Original en `peluqueria-canina/img/raw/icono/b.png`
  si se conserva esa carpeta.

## Código: dónde está cada cosa (`index.html`, todo en un archivo)

- `cuts`: la galería de la portada. Los cortes sin `img` salen como «Foto pendiente» y su ficha como
  «En preparación». Pendientes: cachorro y león (genéricos, de varias razas).
- `FICHAS[id]`: una entrada por ficha con el texto hecho. Con fotos: `schnauzer`, `maltes` y `maltes-asiatico` (este aprovecha 5 fotos `m-*.jpg` del corte cachorro). Sin fotos todavía
  (la dueña lo pidió así el 22 dic. 2026): `habanero`, `osito` (caniche, corte Teddy),
  `caniche-asiatico`, `yorkshire`, `yorkshire-asiatico`, `westie` y nueve del caniche gigante (`gigante-cordero`, `-teddy`,
  `-deportivo`, `-cachorro`, `-moderno`, `-aleman`, `-holandes`, `-continental`, `-ingles`; la dueña elegirá cuáles usa),
  y las razas más habituales: `shihtzu`, `bichon`, `lhasa`, `pomerania`, `cavalier`, `cocker-americano`, `cocker-ingles`, `perro-agua`, `golden` y `doodle`
  (comparten `rsrc`, `rfig`, `rUnas`, `rOidos`, `rHig`, `rCep`, `rSec` y `rTools`).
  Las del gigante comparten `GS` (fuentes), `GFIG`/`GCARA`/`GCOLA` (fotos) y `gPrep`, `gCara`, `gPies`, `gColaBase` (pasos). Una foto sin `img` sale como «Foto pendiente»;
  `pf(alt, …marcas)` la prepara y, al tenerla, se cambia por `{img, alt, m:[[x,y,'texto'],…]}`. `COMUN`, `GL` y `SEG` guardan las
  fuentes, el glosario y los avisos que comparten las fichas nuevas. Cada una lleva sus
  propias fuentes `src` (`t` título, `u` enlace, `d` qué aporta), fotos `fig` (`alt`, marcas `m` y, si
  las tiene, `arrows` y `lines`), `steps`, `tools`, `blades` (cuchillas en mm), la clave del
  `localStorage` (`<id>-pasos-hechos`), las dos fotos del comparador `ba`, los tres datos rápidos
  `facts` y los textos de cada pestaña (`s1` … `s5`, `gl` glosario, `nota` «Qué no se ha incluido»,
  `foot`). Dentro de cada ficha, `ref('clave', …)` pone las citas `[n]` según el orden de sus fuentes.
- **Varios cortes de un mismo perro (lo pidió la dueña):** los `cuts` con el mismo texto en `b` salen en una sola tarjeta de la
  portada, con un desplegable justo debajo del nombre que abre el corte elegido; dentro de la ficha hay otro para cambiar de corte. Para añadir otro corte a un perro, usar
  exactamente el mismo `b` y un nombre `n` con la forma «Perro: corte tal». Cada corte guarda sus propios pasos hechos.
- `ficha(x)` pinta cualquier ficha con el mismo aspecto; `route()` elige según el `#` de la dirección.
- **Estado en las tarjetas de la portada (lo pidió la dueña):** «Ficha completa» va en verde (`--ok`). Si un perro tiene solo algunos
  cortes con fotos, no se pone cuántos: queda solo el desplegable con el número de cortes.
- **Para añadir una ficha:** copiar el bloque `FICHAS.maltes=(()=>{…})();`, cambiar los datos y añadir
  su entrada en `cuts` con el mismo `id` y la foto final en `img`.
- Al reorganizar el código (dic. 2026) se comprobó que la ficha del schnauzer sale idéntica.

## Fotos con IA (ElevenLabs) — receta que funcionó

- **Modelo:** `gpt-image-2.5-sunburst`, una variación por foto (`generations_count: 1`).
- **Primero la foto final:** el perro con el corte terminado, de perfil, sobre la mesa de
  peluquería, fondo gris claro liso y luz de estudio, sin personas ni texto.
- **Mismo perro en todas:** se fija la foto final como referencia (`creative_add_flow_asset_node`)
  y se conecta con `connect_from` a todas las demás. Cada prompt empieza con «Use the reference
  image for the dog's identity: the exact same <raza y color> (same face, colours, size)».
- **Foto «antes»:** con la referencia, misma pose, fondo y luz, pero con el pelo largo y sin
  arreglar.
- **Pasos con el pelo largo** (uñas, oídos, higiénica, cepillado, secado): usar como referencia la foto
  «antes», no la final, y decir «identity AND coat». Con la final, el perro sale ya cortado.
- **Fotos de los pasos:** «Photorealistic photo in a professional grooming salon», qué hace
  exactamente la peluquera, con qué herramienta, en qué dirección y qué partes ya están cortadas o
  siguen largas. Terminan con «Sharp detail, soft background. No text.»
- **Zona higiénica:** encuadre discreto («Modest framing, nothing explicit shown»).
- **Oídos:** «Nothing is inserted into the ear canal».
- **Revisión:** se revisa cada foto. Si no muestra bien la dirección, se añade una flecha en vez
  de repetir la foto.
- **Coste aproximado:** unos 190 créditos por foto sin referencia y unos 433 con referencia, a
  precio completo. Una ficha de unas 18 fotos con referencia cuesta unos 7.000–8.000. **Antes de
  generar, decirle a la dueña cuántas fotos y cuántos créditos**, y comprobarlo con
  `estimate_only`. No repetir una generación para reintentar: cobra otra vez.
- **Archivos:** los PNG originales van fuera del repositorio. Aquí solo van los JPG en `img/`,
  con nombres `<prefijo>-<paso>.jpg` (schnauzer: `s-*.jpg` y `schnauzer-final.jpg`; maltés: `m-*.jpg` y
  `maltes-final.jpg`; maltés asiático: `ma-*.jpg`). Los prompts de cada ficha están en `docs/prompts-fotos-<raza>.md`.

## Funcionar sin internet y publicar

- `sw.js` guarda en el teléfono todos los archivos de la lista. **Lo genera `build-sw.py`: no se
  edita a mano.** Después de cambiar o añadir cualquier archivo, ejecutar `python3 build-sw.py`.
  Si no, los móviles no descargan lo nuevo.
- El script solo incluye las fotos JPG de `img/` y las letras de `fonts/`. Si se añade otro tipo de
  archivo, hay que añadirlo a su lista.
- GitHub Pages guarda los archivos 10 minutos en el navegador. Si un archivo cambia de aspecto,
  como el icono, cambiarle el nombre para que el móvil no siga usando el viejo.
- **Probar antes de subir:**
  1. `python3 -m http.server` y Playwright con iPhone 13 (`reducedMotion: 'reduce'`).
  2. Abrir una vez y comprobar que no hay errores ni desplazamiento horizontal.
  3. Pasar a sin conexión (`setOffline(true)`), recargar y comprobar que salen la ficha, las
     fotos y las letras.
- **Subir:** commit directo a `main`, sin pull request. Los móviles se actualizan la próxima vez
  que abran la app con internet.
- Existe también una copia antigua como artefacto de Claude, que solo funciona con internet. La
  dirección buena para compartir es la de GitHub.
