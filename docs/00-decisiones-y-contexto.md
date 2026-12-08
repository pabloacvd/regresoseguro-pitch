# Regreso Seguro · Scrollytelling para el inversor
## 00 · Decisiones y contexto

> Documento de referencia. Resume qué estamos construyendo, para quién, y todas las decisiones tomadas hasta ahora. Si algo cambia, se actualiza acá primero.

---

## 1. Qué es

Una historia web de una sola página, de scroll, para presentar **Regreso Seguro** a **un inversor individual** en una **reunión virtual**.

| Dato | Valor |
|---|---|
| Presenta | Pablo Acevedo (comparte pantalla y hace scroll) |
| Audiencia | Un inversor, persona física |
| Qué le importa | 1.º retorno, 2.º riesgo |
| Duración | 5 min de historia + 15 min de discusión del proyecto (20 min en total) |
| Objetivo | Que el inversor decida aportar **10.000 USD** |
| Idioma y tono | Español rioplatense · humano, cálido, serio, orientado a inversor |
| Entregable | Un único archivo HTML autocontenido (doble clic, sin servidor, sin internet) |
| Formato | Escritorio 16:9 (videollamada). Debe verse bien también en un celular |

## 2. El producto, en una frase

Un servicio tipo Uber que, además de llevar a la persona a casa, **lleva también su auto**. Un conductor validado maneja el auto del cliente, que va de acompañante. Los dos llegan juntos al destino.

## 3. La oferta al inversor

| Concepto | Valor | Fuente |
|---|---|---|
| Necesidad para operar el primer año | **31.810 USD** | `costos_x_q.xlsx`, hoja *Optimista*, suma de egresos Q1–Q4 = 31.810,4 |
| Ya conseguido | **21.810 USD** | Confirmado por el equipo |
| Pedido a este inversor | **10.000 USD** | Confirmado por el equipo |
| Contrapartida | **20 % del resultado neto acumulado** durante los primeros 2 años | Confirmado por el equipo |
| Salida | El inversor sale después del 2.º año (no se menciona en la historia) | Confirmado por el equipo |
| Proyección de retorno | 20 % × 58.006,1 USD = **~11.600 USD** en 2 años (escenario optimista) | `costos_x_q.xlsx`, hoja *Optimista*, resultado acumulado Q8 |

## 4. Registro de decisiones

| # | Decisión | Quién | Fecha |
|---|---|---|---|
| D01 | Modo **específico**: audiencia concreta (inversor principal). | Pablo | 03/12/2026 |
| D02 | El lector es el inversor; Nicolás González es el personaje que vive la noche. | Pablo / Bob | 03/12/2026 |
| D03 | Se usa solo el **escenario optimista**. | Pablo | 04/12/2026 |
| D04 | Ya hay 21.810 USD conseguidos; se piden 10.000 USD. | Pablo | 04/12/2026 |
| D05 | "Ganancia" = resultado neto acumulado. Después del año 2 el inversor sale; no se habla de eso. | Pablo | 04/12/2026 |
| D06 | Modelo de ingresos = **comisión por viaje** (más membresía *Pack Fin de Semana*). **1 conductor por viaje**, sin tarifa fija. | Pablo | 04/12/2026 |
| D07 | No se encontró competencia directa. Se redacta como "en nuestra investigación no encontramos…", nunca como "no existe". | Pablo | 04/12/2026 |
| D08 | Header: **"Regreso Seguro - Que volver a casa no signifique elegir entre la seguridad y el auto"**. Sin IBM. | Pablo | 04/12/2026 |
| D09 | **Sin estilo Carbon.** Estilo propio, cinematográfico y editorial (ver doc 03). | Pablo | 04/12/2026 |
| D10 | Imágenes **photoreal generadas por Pablo** a partir de los prompts de Bob (doc 02). | Pablo | 03/12/2026 |
| D11 | Texto del test de alcoholemia, **neutro** ("test de alcoholemia registrado"). | Pablo | 04/12/2026 |
| D12 | Cierre de la historia: "Ahora tenemos 15 minutos para revisar todo el proyecto. ¿Seguimos?". | Pablo | 04/12/2026 |
| D13 | Se aprueba la historia de 15 pasos (doc 01) y los prompts (doc 02). | Pablo | 04/12/2026 |

## 5. Fuentes de datos

| Fuente | Qué aporta |
|---|---|
| `Materials/ThePitch (2).pptx` | Encuesta (375 respuestas, 211 del segmento objetivo), user persona, funcionalidades, 4 sprints, MVP, próximos pasos |
| `Materials/costos_x_q.xlsx` | Costos e ingresos por trimestre en 2 escenarios (se usa *Optimista*) |
| ANSV · Informe de siniestralidad vial fatal, 1.er semestre 2026 (preliminar) | 1.938 víctimas fatales, unas 11 por día. No incluye CABA ni separa por alcohol. <https://www.argentina.gob.ar/sites/default/files/informe_preliminar_de_siniestralidad_fatal_1er_semestre_2026_0.pdf> |
| Ley 27.714 (Alcohol Cero) · Decreto 254/2023 · Boletín Oficial 03/05/2023, aviso 285605 | Prohíbe conducir con alcoholemia superior a cero. <https://www.boletinoficial.gob.ar/detalleAviso/primera/285605/20230503> |

## 6. Riesgos y puntos abiertos

| # | Tema | Qué hacemos |
|---|---|---|
| R01 | **Coherencia del Excel con el modelo real.** El Excel trata la tarifa completa (26 USD) como ingreso y usa 2 conductores. El modelo definido es comisión y 1 conductor. | Se usa el Excel optimista por decisión de Pablo (D03). Preparar respuesta para el Q&A: ¿qué comisión, cómo cambian los números? |
| R02 | **Ley 27.714 en CABA.** No se verificó cómo aplica en CABA. | El texto dice "la ley nacional de Alcohol Cero", sin mencionar CABA. |
| R03 | **Dato de siniestralidad.** El informe de la ANSV no incluye CABA ni separa por alcohol. | Se usa solo como contexto general y sin atribuirlo al alcohol. |
| R04 | **Encuesta propia.** 375 respuestas, anónimas y online: no es una muestra representativa. | En pantalla se dice "nuestra encuesta" y se verifica en el Q&A. |
| R05 | **Competencia.** Un inversor puede preguntar por servicios de "conductor designado". | Pablo prepara la respuesta de diferenciación. La historia solo dice que en la investigación no se encontró nada que lleve a la persona y a su auto juntos. |
| R06 | **Imágenes generadas por IA.** Pueden verse como "irreales" o inconsistentes. | Rótulo visible: "Escenas ilustrativas". Se usa una imagen de referencia para mantener a Nicolás y al auto iguales. |
| R07 | **Marca "Uber".** Se menciona en el beat 3 como referencia de mercado. | Se mantiene porque el pitch ya lo usa. Alternativa neutra: "una app de viajes". |
| R08 | **Publicación.** El skill sugiere GitHub Enterprise Pages (interno de IBM), que un inversor externo no puede abrir. | Entrega por archivo HTML. Si querés un link público, se define aparte (no se publica nada sin confirmación). |
