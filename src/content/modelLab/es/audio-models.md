---
title: "Modelos de audio y música"
description: "Documenta licencias por fuente, restricciones de uso y criterios de evaluación para tus experimentos."
lang: es
section: briefs
order: 50
translationKey: audio-models
model:
  status: planned
---

## Licencias y derechos de autor

Registra fuente, versión, titular, licencia y atribución requerida para cada conjunto. Documenta las restricciones aplicables a grabaciones, composiciones y consentimiento de voz cuando corresponda. Revisa por separado permisos para entrenamiento, evaluación, redistribución, resultados generados y pesos. Excluye de los artefactos distribuibles los archivos restringidos y las fuentes cuyos permisos estén pendientes.

## Plan de evaluación

Registra frecuencia de muestreo, preprocesamiento y particiones. Separa por hablante, artista o fuente de grabación cuando corresponda para reducir la fuga de información. Reporta métricas de la tarea y pruebas de escucha o revisión de errores por género, acento o condición de grabación según el uso previsto.

## Modelo de referencia del semillero

[SeparaVoz](/es/research/separavoz) es una U-Net de 26 M de parámetros que SIMG entrenó desde cero sobre MUSDB18-HQ para separar la voz de una canción. Sus [pesos en Hugging Face](https://huggingface.co/simg-un/separavoz-unet) muestran cómo documentar una licencia restringida a investigación y reportar el SDR con museval.
