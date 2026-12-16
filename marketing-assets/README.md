# Edición y lanzamiento de BACKPROP

Los borradores en español están en [luma.es.md](luma.es.md), [email.es.md](email.es.md) e [instagram.es.md](instagram.es.md). Usa el enlace de cada pieza para atribuir las inscripciones en Luma. La web solo reenvía fuentes de campaña conocidas y usa `utm_campaign=backprop-2026`. [Enlace para WhatsApp](https://wsimg-un.vercel.app/es/events/backprop-hackathon-2026?utm_source=whatsapp&utm_campaign=backprop-2026)

## Archivos para Robert

| Contenido | Archivo |
| --- | --- |
| Horario, sede, registro, agenda, áreas de preparación, comunidades y contactos | [src/data/hackathon.ts](../src/data/hackathon.ts) |
| Experimento inicial | [Español](../src/content/modelLab/es/quickstart.md) · [English](../src/content/modelLab/en/quickstart.md) |
| Entrenamiento y evaluación | [Español](../src/content/modelLab/es/evaluation.md) · [English](../src/content/modelLab/en/evaluation.md) |
| Entrega y ficha de modelo | [Español](../src/content/modelLab/es/submission.md) · [English](../src/content/modelLab/en/submission.md) |
| IA en salud | [Español](../src/content/modelLab/es/health-ai.md) · [English](../src/content/modelLab/en/health-ai.md) |
| Audio y música | [Español](../src/content/modelLab/es/audio-models.md) · [English](../src/content/modelLab/en/audio-models.md) |
| Alineación cultural | [Español](../src/content/modelLab/es/cultural-alignment.md) · [English](../src/content/modelLab/en/cultural-alignment.md) |
| Benchmarks públicos, rúbrica y resultados finales aprobados | [src/data/backprop-results.ts](../src/data/backprop-results.ts) |

Para añadir una guía o ficha, crea archivos Markdown en las carpetas de idioma con el mismo `translationKey` y un `order` para el menú. Las fichas aceptan `model.repository`, `model.checkpoint`, `model.architecture`, `model.license`, `model.data`, `model.compute` y `model.protocol`. Publica los campos a medida que estén aprobados. `model.status: planned` muestra que la ficha está en preparación.

## Información pendiente

- **Sede.** El campo de ubicación de Luma indica Centro de Innovación Bogotá, Cra. 37 #24-24. Su descripción indica que la sede está por confirmar y el afiche dice Universidad ECCI – Sede Centro. La web y los calendarios indican Bogotá. El registro abre Luma directamente hasta resolver la discrepancia. Para restaurar el registro integrado, confirma la sede, actualiza la ficha en Luma y activa `showRegistrationEmbed`.
- **Nombre y retos.** El título de Luma aún contiene «Modelos Sobranos de AI». El afiche usa AI for Good, AI for Bad y AI for Science, y la descripción presenta salud, música y alineación cultural. La web usa BACKPROP y presenta las tres áreas técnicas como preparación mientras se confirma el formato de los retos.
- **Operación.** Faltan los horarios por actividad, los enlaces de inscripción técnica y de entrega, el plazo de entrega y el repositorio de la competencia.
- **Modelos y evaluación.** Faltan repositorios y checkpoints aprobados, arquitecturas y revisiones base, licencias, fuentes de datos autorizadas, requisitos de cómputo, métricas y protocolos públicos. Los dos resultados permanecen vacíos hasta contar con cifras aprobadas. Mantén los conjuntos de evaluación reservados en un entorno privado.

[Ficha pública en Luma](https://luma.com/lzhekof4)

## Arte y vista previa de enlaces

La [carpeta de BACKPROP](../public/images/events/backprop-hackathon-2026) contiene `artwork.webp` y `og-image.png` de 1200 × 630 px. Ambas composiciones usan la tortuga del afiche publicado en Luma. Para la portada definitiva, añade `cover.webp` o las variantes `cover.es.webp` y `cover.en.webp`. Conserva las dimensiones de OpenGraph al reemplazar `og-image.png`. Los logos se cargan como `claude-code-community.png`, `aimedic.png` y `jikanle.png`.

## Cambios del sitio

- [BackpropEvent.astro](../src/components/BackpropEvent.astro) y los nuevos enlaces bilingües controlan la página pública y OpenGraph. Las rutas anteriores redirigen a BACKPROP y ambos archivos de calendario conservan el identificador anterior.
- [HackathonPage.astro](../src/components/HackathonPage.astro), [BackpropResults.astro](../src/components/BackpropResults.astro) y [BackpropShare.astro](../src/components/BackpropShare.astro) presentan el evento, la evaluación y los enlaces compartibles.
- [ModelLab.astro](../src/components/ModelLab.astro), la colección [modelLab](../src/content/modelLab) y [su ruta estática](../src/pages/%5Blang%5D/model-lab/%5B...slug%5D.astro) presentan las guías y fichas con un menú reutilizable.
- [backprop-links.ts](../src/utils/backprop-links.ts) concentra el dominio público y las fuentes UTM. La atribución viaja en el enlace a Luma, sin formularios ni almacenamiento de campaña en la web de SIMG.
