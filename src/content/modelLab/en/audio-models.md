---
title: "Audio and music models"
description: "Record source-level rights, dataset restrictions and evaluation for audio experiments."
lang: en
section: briefs
order: 50
translationKey: audio-models
model:
  status: planned
---

## Dataset licenses and copyright

Record the source, version, rights holder, license and required attribution for each dataset. Document restrictions covering recordings, underlying compositions and voice consent where relevant. Check permitted uses separately for training, evaluation, redistribution, generated outputs and model weights. Keep restricted files and unclear sources out of distributable artifacts.

## Evaluation plan

Preserve the sample rate, preprocessing and split details. Where appropriate, split by speaker, artist or recording source to reduce leakage. Report task metrics and include listening tests or error review across the genres, accents or recording conditions relevant to the intended use.

## Reference model from SIMG

[SeparaVoz](/en/research/separavoz) is a 26M-parameter U-Net that SIMG trained from scratch on MUSDB18-HQ to separate vocals from a song. Its [weights on Hugging Face](https://huggingface.co/simg-un/separavoz-unet) show how to document a research-only license and report SDR with museval.
