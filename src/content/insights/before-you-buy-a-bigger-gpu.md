---
title: "Before you buy a bigger GPU, measure these five things"
seoTitle: "Slow AI Model? Measure This Before a Bigger GPU"
description: "A slow open-source model isn’t always short of GPU power. Five measurements that show whether storage, batching, caching or the queue is the real limit."
category: "Lab"
published: "2026-12-10"
service: "ai-infrastructure"
---

A bigger GPU fixes a slow AI model only when GPU compute is the limit. Often the time goes somewhere else: loading weights from a slow disk, running one request at a time, or repeating work that could have been cached. Measure five things first: load time, real GPU use, batch size, repeated work and cost per output.

## 1. How long does the model take to load?

Load time decides how quickly a restart recovers and how quickly new capacity helps. It depends mostly on storage speed, not on the GPU.

The arithmetic is simple. Take a model with 24 GB of weights. An [AWS gp3 volume](https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html) has a baseline throughput of 125 MiB/s, so reading those weights takes about three minutes. At 1,000 MiB/s, the same read takes about 23 seconds. The GPU is billed for all of that time and does nothing during it.

**What to check:** time from process start to first usable output, and disk throughput while the weights load.

## 2. Is the GPU busy, or does it only look busy?

The utilisation figure in `nvidia-smi` is easy to misread. [NVIDIA defines it](https://docs.nvidia.com/deploy/nvidia-smi/index.html) as the percentage of time in which one or more kernels was running. It doesn’t say how much of the GPU those kernels used. A single small job can show a figure near 100% and leave most of the card’s capacity idle.

**What to check:** utilisation together with power draw, memory in use and, most usefully, outputs per minute. If utilisation is high and outputs per minute are low, the GPU has more to give.

## 3. What happens when you change the batch size?

Many default setups process one request at a time. Batching lets the GPU work on several together, which usually raises throughput. It can also make each individual request slower, and it uses more VRAM.

There is no universal best value. An overnight job that makes thousands of images should use the largest batch that fits. A person waiting at a screen needs a smaller one.

**What to check:** throughput and latency at several batch sizes, at the precision you plan to use in production. Compare output quality as well, because lower precision can change results.

## 4. How much work are you repeating?

Generative pipelines repeat more than people expect. The same prompt prefix, text embedding or reference image can be processed thousands of times a day.

**What to check:** log a hash of each expensive input for a week and count the duplicates. If a meaningful share repeats, a cache may help more than new hardware.

## 5. What does one output cost?

Cost per hour describes the machine. Cost per output describes the business. To get it, divide the hourly price by the number of good outputs in that hour.

As an illustration, a GPU at $4 an hour that makes 60 videos costs about 6.7 cents per video. If better batching and caching bring that to 100 videos, the cost falls to 4 cents, with the same card and the same model. Count idle hours too, since you pay for them.

**What to check:** total GPU spend for a week divided by the outputs people kept. Rejected and failed outputs belong in the cost, not in the count.

## Which result points to which fix?

| What you see | Likely limit | Try first |
| --- | --- | --- |
| Long start-up, fast once running | Storage | Faster disk or local NVMe for weights |
| High utilisation, few outputs per minute | Batch size or precision | Batching tests |
| Busy GPU, many repeated inputs | Missing cache | Cache embeddings and shared inputs |
| Fine at low traffic, failures in a spike | No queue | Queue jobs and scale on queue length |
| Full batches, high power draw, still slow | GPU compute | Now consider a bigger or newer GPU |

## When is a bigger GPU the right answer?

Buy the bigger GPU when the model doesn’t fit in memory at acceptable quality, or when batches are full, power draw is high and the queue is still growing. At that point you know what you are paying for, and you have a baseline to compare the new card against.
