# Regreso Seguro · Scrollytelling para el inversor
## 03 · Plan de construcción

> Estado: **Fases 0 a 7 completas.** El archivo final está en `regreso-seguro/regreso-seguro.html`. Pendiente solo el ensayo cronometrado y la prueba en una videollamada real (ver `04-guia-de-presentacion.md`).
>
> La sección 6 quedó como registro histórico de lo que se necesitaba para arrancar.

---

## 1. Qué se va a entregar

| Entregable | Descripción |
|---|---|
| `regreso-seguro/` | Carpeta del sitio (código fuente, `story.json`, imágenes) |
| `regreso-seguro/regreso-seguro.html` | **El archivo final**: un solo HTML autocontenido (imágenes y tipografías incluidas), que se abre con doble clic y funciona sin internet |
| `docs/` | Estos documentos |
| `docs/04-guia-de-presentacion.md` | Guion de 5 minutos y respaldo para el Q&A (se arma al final) |

## 2. Cómo se va a ver y comportar

| Aspecto | Decisión |
|---|---|
| Estructura | Una página. Escenario fijo a pantalla completa con la **imagen de cada escena** y, encima, el texto que avanza con el scroll nativo. Sin scroll-jacking |
| Cámara | Zoom y paneo suaves sobre cada foto, atados al progreso del scroll. Cambio de escena con fundido |
| Gate | Único cambio global: la noche azul se convierte en amanecer cálido (fundido de IMG-06 a IMG-07 y cambio de paleta) |
| Espejo | El paso 13 repite la composición del paso 1, ahora cálida |
| Paleta | Noche `#0B1020` · texto `#E8ECF4` · acento ámbar `#F2A33A` · amanecer crema `#F6EFE3` |
| Tipografía | Serif editorial para el texto (p. ej. *Fraunces*) y sans humanista para etiquetas y header (p. ej. *Inter*). Ambas libres (OFL) e incrustadas en el archivo final |
| Texto | Panel translúcido (vidrio esmerilado) abajo a la izquierda, máx. ~34 rem, tamaño grande para videollamada |
| Header | Fijo, 48 px: **Regreso Seguro** en negrita + " - " + "Que volver a casa no signifique elegir entre la seguridad y el auto". Se corta con "…" en pantallas chicas. Barra de progreso ámbar debajo |
| Rótulos | "Escenas ilustrativas, generadas con IA" (esquina inferior derecha). En el paso 1: "Nicolás es un personaje basado en nuestro user persona" |
| Escenas especiales | **Paso 11:** Reporte de Jira (53 historias por sprints) sube sobre IMG-11 desenfocada. **Paso 12:** 3 capturas reales del MVP suben sobre IMG-11 desenfocada. **Pasos 14 y 15:** barra de fondeo (21.810 llena, 10.000 por completar) |
| Accesibilidad | Contraste AA, `alt` por escena, navegación por teclado, `prefers-reduced-motion` (sin zoom ni fundidos largos), texto siempre legible |
| Responsive | Optimizado para 16:9 (1920×1080 y 1366×768). Funciona en celular (390 px) |

### Cámara por paso (valores iniciales, se ajustan viendo las imágenes reales)

| Paso | Imagen | Zoom (inicio → fin) | Foco | Efecto extra |
|---|---|---|---|---|
| 1 | IMG-01 | 1,00 → 1,10 | 60 % / 55 % | Dolly-in lento |
| 2 | IMG-02 | 1,10 → 1,35 | 65 % / 60 % (llaves) | — |
| 3 | IMG-03 | 1,30 → 1,00 | 55 % / 50 % | El auto se aleja |
| 4 | IMG-04 | 1,05 → 1,15 | 60 % / 55 % | Oscurece y desenfoca (0 → 3 px) |
| 5 | IMG-05 | 1,10 → 1,40 | 62 % / 62 % (llaves) | Zoom lento |
| 6 | IMG-06 | 1,15 → 1,00 | 50 % / 60 % | — |
| 7 | IMG-07 | 1,00 → 1,10 | 60 % / 55 % | Fundido cálido, leve giro (orbita) |
| 8 | IMG-08 | 1,10 → 1,20 | Paneo −3 % → +3 % | — |
| 9 | IMG-09 | 1,05 → 1,25 | 60 % / 55 % | — |
| 10 | IMG-10 | 1,10 → 1,40 | 55 % / 55 % | Zoom al detalle |
| 11 | IMG-11 | 1,10 | — | Desenfocada y atenuada; sube el gráfico de Jira |
| 12 | IMG-11 | 1,10 | — | Desenfocada y atenuada; suben las capturas del MVP |
| 13 | IMG-12 | 1,10 → 1,00 | 60 % / 55 % | Espejo del paso 1 (que va de 1,00 a 1,10) |
| 14 | IMG-12 | 1,00 | — | Aparece la barra de fondeo |
| 15 | IMG-12 | 1,00 | — | La barra se completa |

## 3. Cómo se construye

La plantilla del skill está pensada para un mundo SVG plano, con estilo IBM Carbon y header "IBM". Para lo que pediste hay que **adaptarla**. Los archivos del skill no se tocan: se copia la plantilla al proyecto y se modifica ahí.

```
scrolly-RS/
├── docs/                         estos documentos
├── Materials/                    pitch y Excel (sin cambios)
└── regreso-seguro/
    ├── index.html                header + escenario con fotos + historia
    ├── story.json                15 pasos en español, afirmaciones, imagen y cámara por paso
    ├── assets/
    │   ├── img/                  IMG-01…12 y capturas MVP (las provee Pablo)
    │   └── fonts/                tipografías libres (OFL)
    ├── styles/                   estilo propio (reemplaza Carbon)
    ├── engine/                   scroll, cámara de fotos, tema por acto
    ├── tools/
    │   ├── validate-story.mjs    validador ajustado a este proyecto
    │   └── export-standalone.mjs exportador ajustado (header Regreso Seguro, fotos y fuentes incrustadas)
    └── regreso-seguro.html       archivo final
```

### Ajustes a las herramientas del skill (copiadas al proyecto)

| Herramienta | Qué hay que cambiar | Por qué |
|---|---|---|
| Plantilla | Reemplazar escenario SVG por capas de fotos con cámara por CSS; quitar Carbon, IBM Plex y header "IBM" | D08, D09, D10 |
| Validador | Permitir los beats `friction` ×3, `solution-in-context` ×3 y `next-step` ×2; aceptar varias afirmaciones por paso (`claimRefs`); aceptar horas como "23:40" sin pedir fuente; prohibir "Regreso Seguro" en el texto del Acto I; verificar que las imágenes existan y que cada síntoma tenga su espejo (`mirrors`) | La lista de términos prohibidos es de IBM y el chequeo de espejo solo cuenta pasos |
| Exportador | Header "Regreso Seguro - …", título del documento, fotos y fuentes en base64, sin enlaces a Google Fonts, `lang="es"` | El original fija "IBM" y el SVG de la plantilla |

## 4. Fases

| Fase | Qué se hace | Quién | Criterio de aceptación |
|---|---|---|---|
| **0 · Documentación** | Decisiones, brief, prompts, plan | Bob | ✔ Hecha (este documento) |
| **1 · Insumos** | Generar IMG-01 a IMG-12 y juntar 3 capturas del MVP, con los nombres del doc 02 | Pablo | Lista de control del doc 02 completa |
| **2 · Andamiaje y estilo** | Copiar la plantilla, reemplazar Carbon, armar escenario de fotos, header, paleta, tipografías, rótulos. Usar imágenes de reemplazo si todavía no están las reales | Bob | La página abre, el header es correcto y se ve el estilo noche/amanecer |
| **3 · Contenido** | Escribir `story.json` con los 15 pasos exactos del doc 01, afirmaciones, `alt` por escena | Bob | Los textos coinciden palabra por palabra con el doc 01 |
| **4 · Movimiento y escenas especiales** | Cámara por paso, gate, espejo del paso 13, capturas del MVP (paso 11), barra de fondeo (pasos 14–15) | Bob | Cada movimiento tiene un significado (columna "Significado" del doc 01) y nada se mueve por decoración |
| **5 · Validación automática** | Correr el validador ajustado y arreglar lo que falle | Bob | 15 pasos, ninguno con más de 45 palabras, ningún nombre de producto antes del gate, cada síntoma con su espejo, cada número con su afirmación |
| **6 · QA y ensayo** | Revisión en navegador a 1920×1080, 1366×768 y 390×844; teclado; movimiento reducido; contraste; peso del archivo; cronometrar el recorrido | Bob (y Pablo para el ensayo) | Recorrido completo ≤ 5 min a ritmo de charla, sin saltos ni textos cortados, archivo ≤ ~8 MB |
| **7 · Entrega** | Generar `regreso-seguro.html`, abrirlo localmente, armar `docs/04-guia-de-presentacion.md` | Bob | Abre con doble clic sin internet y respeta todas las decisiones del doc 00 |

## 5. Definición de "terminado"

- [ ] Los 15 pasos coinciden con el doc 01 (texto, orden e imagen).
- [ ] El header dice exactamente "Regreso Seguro - Que volver a casa no signifique elegir entre la seguridad y el auto".
- [ ] Ningún texto del Acto I menciona "Regreso Seguro".
- [ ] Todas las cifras del texto están en el registro de afirmaciones del doc 01.
- [ ] El validador pasa sin errores ni advertencias sin justificar.
- [ ] El archivo abre con doble clic, sin internet y sin servidor.
- [ ] Sin Carbon, sin IBM Plex y sin la palabra "IBM" en ningún lado.
- [ ] El rótulo "Escenas ilustrativas" está visible.
- [ ] Se probó en pantalla compartida de videollamada (16:9, sin elementos cortados).

## 6. Qué necesito de vos para arrancar

1. **Confirmar el inicio de la Fase 2** (la construcción).
2. **Imágenes:** pasame IMG-01 a 12 y las 3 capturas del MVP cuando las tengas. Si querés que arranque antes, construyo con imágenes de reemplazo.
3. **Tipografías:** salvo que me digas otra cosa, uso *Fraunces* (texto) e *Inter* (etiquetas y header), ambas libres.
4. **Publicación:** por defecto entrego solo el archivo HTML. Si querés un link público, lo definimos aparte. No publico nada sin tu confirmación.
