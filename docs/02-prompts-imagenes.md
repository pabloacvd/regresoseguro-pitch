# Regreso Seguro · Scrollytelling para el inversor
## 02 · Prompts de imágenes (aprobados el 04/12/2026)

Las imágenes las genera Pablo con la herramienta de IA que prefiera. Los prompts están en inglés porque los generadores de imágenes responden mejor así.

---

## 1. Especificaciones técnicas (valen para todas)

| Parámetro | Valor |
|---|---|
| Formato | Horizontal **16:9** |
| Resolución mínima | **2560 × 1440** (ideal 3840 × 2160). La cámara hace zoom de hasta ~1,35×, así que necesitamos margen |
| Composición | Sujeto principal en los **dos tercios derechos**. El **tercio izquierdo** más despejado: ahí va el texto |
| Contenido prohibido | Texto, logos, marcas de auto, patentes legibles, marcas de agua |
| Archivo final | **JPG o WebP**, calidad ~80, idealmente **≤ 400 KB** cada una |
| Dónde guardarlas | `assets/img/` con los nombres de la tabla de abajo |
| Orden recomendado | Generar primero **IMG-01** y usarla como **imagen de referencia** en todas las demás para mantener a Nicolás y al auto iguales |

## 2. Bloques que se copian en cada prompt

**Estilo común**
> cinematic photorealistic photograph, 35mm lens, shallow depth of field, natural film grain, Buenos Aires Palermo street at night, realistic skin and fabrics

**Descripción fija de Nicolás**
> Nicolás, a 31-year-old Argentine man, short dark brown hair, light stubble, athletic build, navy casual jacket over a white t-shirt, dark jeans, silver wristwatch

**Descripción fija del auto**
> his two-year-old graphite-grey compact hatchback, immaculate, no brand badges, unreadable license plate

**Conductor de Regreso Seguro** (para IMG-08, 09 y 10)
> a professional driver in his 40s, plain dark polo shirt with no logo, short grey-flecked hair, calm and trustworthy expression

**Prompt negativo**
> text, logos, brand badges, readable license plate, watermark, distorted hands, extra fingers, cartoon, illustration

## 3. Prompts por imagen

### Acto I · noche, luz fría, tensa

**IMG-01 · `img-01-calle-noche.jpg` · beat 1**
> Wide shot. Palermo street at 11:40 pm in cool blue tones, with a restaurant terrace glowing warm on the left. Nicolás and four friends are laughing outside, and his car is parked at the curb across the street. Quiet tension, moody, teal shadows. [estilo común + descripción de Nicolás + descripción del auto]

**IMG-02 · `img-02-brindis-llaves.jpg` · beat 2**
> Close shot over a restaurant table at night. A hand holding a half-full glass in the foreground, and Nicolás's other hand resting on car keys. Friends blurred in the background. He looks thoughtful, not drunk. Cool tones. [estilo común + descripción de Nicolás]

**IMG-03 · `img-03-taxi-luneta.jpg` · beat 3**
> Over-the-shoulder shot from the back seat of a taxi at night. Nicolás looks out the rear window at his car, small and alone under a streetlight, getting farther away. Wet pavement, blue and sodium-orange light. [estilo común + descripción de Nicolás + descripción del auto]

**IMG-04 · `img-04-sofa-plan-cancelado.jpg` · beat 4**
> Nicolás sitting alone on the sofa of a modern apartment on Saturday night, phone glowing in his hand, city lights through the window behind him. Quiet, slightly dim and desaturated. [estilo común + descripción de Nicolás]

**IMG-05 · `img-05-llaves-volante.jpg` · beat 5**
> Interior of his car at night. Close shot of Nicolás at the driver's seat with the keys in his hand, face half-lit by streetlight, hesitating. Dark and tense, shallow depth of field on the keys. [estilo común + descripción de Nicolás + descripción del auto]

**IMG-06 · `img-06-auto-solo-multa.jpg` · beat 6**
> Low-angle night shot of his car alone at the curb at 4 am under a sodium streetlight. A paper parking notice sits on the windshield. Empty wet street, cold and lonely. [estilo común + descripción del auto]

### Gate y Acto II · amanecer y luz cálida

**IMG-07 · `img-07-calle-amanecer.jpg` · beat 7 (gate)**
> Same street and framing as IMG-01 but at first light of dawn. Empty, warm golden light replacing the cold blues, soft mist, calm. [estilo común, con IMG-01 como referencia]

**IMG-08 · `img-08-acompanante.jpg` · beat 8**
> Warm interior shot. Nicolás relaxed in the passenger seat of his own car, a professional driver in a plain dark polo at the wheel. City lights glide through the window, golden and amber tones. [estilo común + descripción de Nicolás + conductor]

**IMG-09 · `img-09-entrega-llaves.jpg` · beat 9**
> Warm shot outside a restaurant at night. Nicolás laughing with his friends while handing the car keys to a professional driver in a plain dark polo at the curb. Relaxed, welcoming. [estilo común + descripción de Nicolás + conductor]

**IMG-10 · `img-10-checklist.jpg` · beat 10**
> Close shot of a professional driver in a plain dark polo doing a walk-around check of a graphite-grey car with a phone in hand, and a small handheld breathalyzer on the hood. Warm night light, serious and careful. [estilo común + descripción del auto + conductor]

**IMG-11 · `img-11-ciudad-aerea.jpg` · beat 12**
> Aerial shot of Buenos Aires at night with long-exposure car light trails. Warm golden tones, a sense of a connected network of routes. [estilo común]

### Acto III · amanecer

**IMG-12 · `img-12-llegada-casa.jpg` · beats 13, 14 y 15**
> Same composition as IMG-01, now at 3:10 am outside Nicolás's apartment building. His car is parked at the door, and Nicolás walks in relaxed, key in hand. Warm light, calm. [estilo común + descripción de Nicolás + descripción del auto, con IMG-01 como referencia]

## 4. Capturas del MVP (las provee Pablo)

Del pitch (diapositivas 14 a 17) o directo de <https://regresoseguro.vercel.app>. Formato PNG, vertical (celular), sin datos personales reales.

| Archivo | Qué muestra |
|---|---|
| `assets/img/mvp-01-origen-destino.png` | Pasos 1 y 2: punto de partida y destino |
| `assets/img/mvp-02-resumen.png` | Paso 4: resumen con la tarifa antes de confirmar |
| `assets/img/mvp-03-estado.png` | Estado del servicio: "buscando conductor" |

## 5. Lista de control antes de pasarme las imágenes

- [ ] Nicolás se ve como la misma persona en las IMG-01 a 05, 08, 09 y 12.
- [ ] El auto es el mismo en las IMG-01, 03, 05, 06, 10 y 12 (color, forma, sin marca).
- [ ] No hay texto, logos ni patentes legibles en ninguna.
- [ ] El tercio izquierdo está despejado, o al menos sin detalles importantes.
- [ ] IMG-01, 07 y 12 comparten la misma composición (los tres son la "misma calle").
- [ ] Pesan ≤ 400 KB cada una y miden al menos 2560 × 1440.
- [ ] Están guardadas con los nombres exactos de este documento en `assets/img/`.

**Si todavía no están listas,** puedo construir todo con imágenes de reemplazo (degradados con el color de cada escena) y cambiarlas por las reales cuando las tengas.
