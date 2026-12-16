---
title: "CliffordNet-Nano: geometric-algebra vision with Triton kernels"
description: "A CliffordNet reimplementation pretrained on the full ImageNet-1k: with 4.9M parameters it beats a ResNet-18 trained with the same recipe."
status: "completed"
startDate: 2026-12-15T12:00:00-05:00
publicationDate: 2026-12-15T12:00:00-05:00
category: "Products"
tags: ["Vision", "Geometric algebra", "Triton", "ImageNet", "Hugging Face"]
lang: "en"
translationKey: "cliffordnet-nano-in1k"
projectType: "Open model"

highlights:
  - "60.92% top-1 and 82.82% top-5 on ImageNet-1k (validation, 128 px) with 4.89M parameters and 0.28 GMACs"
  - "Beats a ResNet-18 (11.7M parameters) trained with the same recipe: 60.90% vs 58.99% top-1"
  - "Fused Triton kernels for the Clifford interaction: +20% training throughput and −27% memory versus torch.compile"
  - "Pretrained for 30 epochs on a single 12 GB RTX 3060 in 3.9 hours"

publications:
  - title: "CliffordNet: All You Need is Geometric Algebra"
    authors: ["Zhongping Ji"]
    venue: "arXiv"
    arxiv: "2601.06793"
    url: "https://arxiv.org/abs/2601.06793"
    type: "preprint"

resources:
  - name: "Model on Hugging Face"
    description: "EMA weights, model code, Triton kernels, training scripts and logs"
    url: "https://huggingface.co/simg-un/cliffordnet-nano-in1k"
    type: "model"
  - name: "Original CliffordNet code"
    description: "Reference repository for the paper"
    url: "https://github.com/ParaMind2025/CAN"
    type: "code"

collaborators:
  - name: "SIMG · Generative Models Research Group"
    affiliation: "Universidad Nacional de Colombia"
    url: "https://huggingface.co/simg-un"
---

## What it is

CliffordNet-Nano is a reimplementation of **CliffordNet / Clifford Algebra Network (CAN)**, the architecture from *CliffordNet: All You Need is Geometric Algebra* (Z. Ji, 2026). Each block mixes features with the inner and wedge products of Clifford algebra instead of an FFN. The released version is hierarchical, with 4 stages of 48, 96, 192 and 288 channels.

The model was pretrained on the full ImageNet-1k at 128 px. The geometric interaction runs on **fused Triton kernels** that never materialize the intermediate tensor.

## ImageNet-1k results

Same recipe for both models: 30 epochs, AdamW, label smoothing 0.1, EMA and progressive resolution from 96 to 128 px.

| Model | Parameters | GMACs | Top-1 | Top-5 |
|---|---:|---:|---:|---:|
| **CliffordNet-Nano** | **4.9M** | **0.28** | **60.90** | **82.80** |
| ResNet-18 | 11.7M | 0.59 | 58.99 | 81.66 |

These numbers are not comparable with published 224 px, 300-epoch results: the valid comparison is this table, with an identical recipe.

## Transfer

With fine-tuning and linear probing, CliffordNet-Nano beats ResNet-18 on the fine-grained datasets (Flowers-102, Oxford Pets and DTD). ResNet-18 wins when fine-tuned on CIFAR. Pretraining adds +12.8 points on CIFAR-100 and +26.3 on Flowers-102 compared with training from scratch.

## License

The weights derive from ImageNet, whose terms restrict use to non-commercial research. The Triton kernels need an NVIDIA GPU; on CPU the model falls back to the PyTorch reference implementation, with identical results.
