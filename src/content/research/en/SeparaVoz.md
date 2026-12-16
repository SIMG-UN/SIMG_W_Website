---
title: "SeparaVoz: a U-Net that separates vocals from a song"
description: "A 26M-parameter model, trained from scratch on a single consumer GPU, that separates the vocals of a song and also returns the karaoke track."
status: "completed"
startDate: 2026-12-11T12:00:00-05:00
publicationDate: 2026-12-11T12:00:00-05:00
category: "Products"
tags: ["Audio", "Source separation", "U-Net", "PyTorch", "Hugging Face"]
lang: "en"
translationKey: "separavoz-unet"
projectType: "Open model"

highlights:
  - "6-level spectrogram U-Net that predicts a vocal mask: 26.2M parameters"
  - "Vocals SDR of 5.99 dB and karaoke SDR of 12.71 dB (museval, median) on the 50 MUSDB18-HQ test songs"
  - "Trained from scratch on a 12 GB RTX 3060; separates a 3-minute song in under half a second"
  - "Weights are gated for non-commercial research and teaching, following the MUSDB18 license"

resources:
  - name: "Model on Hugging Face"
    description: "Weights, configuration and inference code (you must accept the usage terms)"
    url: "https://huggingface.co/simg-un/separavoz-unet"
    type: "model"
  - name: "MUSDB18-HQ"
    description: "Training and evaluation dataset"
    url: "https://sigsep.github.io/datasets/musdb.html"
    type: "dataset"

collaborators:
  - name: "SIMG · Generative Models Research Group"
    affiliation: "Universidad Nacional de Colombia"
    url: "https://huggingface.co/simg-un"
---

## What it does

SeparaVoz takes a 44.1 kHz stereo song and returns two tracks: the **vocals** and the **karaoke** track (the mix minus the vocals). It is a U-Net, a convolutional autoencoder with skip connections, that works on the spectrogram (STFT 2048, hop 512, 768 bands from 0 to 16.5 kHz) and predicts a vocal mask between 0 and 1.

The model is written and trained from scratch in PyTorch on a single consumer GPU.

## Results

Evaluated on the 50 MUSDB18-HQ test songs. SDR uses BSSEval v4 (museval): median over 1 s windows, then median across songs, following the SiSEC 2018 convention. Higher is better.

| Version | Vocals SDR | Karaoke SDR | Vocals uSDR (test) |
|---|---:|---:|---:|
| A: initial version (magnitude L1, 60k steps) | 5.68 dB | 12.37 dB | 6.02 dB |
| B: + vocals/accompaniment/waveform loss and augmentation (60k steps) | 5.81 dB | 12.56 dB | 6.08 dB |
| **C: recipe B with 120k steps (released model)** | **5.99 dB** | **12.71 dB** | **6.36 dB** |

Version C beats version B on 45 of the 50 songs.

## License and access

MUSDB18-HQ may only be used for non-commercial research, and the weights inherit that restriction. To download them from Hugging Face you must agree to use them only for research or teaching.
