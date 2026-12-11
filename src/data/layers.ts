// The homepage diagram: the layers under an open-source model, top to bottom,
// and what each one does to speed, quality and cost.

export interface Layer {
  id: string;
  name: string;
  held: string;
  change: string;
  effect: string;
}

export const LAYERS: Layer[] = [
  {
    id: "access",
    name: "Access and guardrails",
    held: "An open endpoint, shared keys and no check on what goes in or comes out.",
    change: "Identity for every caller, network isolation, input and output checks, and logs that can be audited.",
    effect: "Fewer ways in, and an answer ready when a client or auditor asks who used what.",
  },
  {
    id: "serving",
    name: "Model serving",
    held: "Requests run one at a time, at whatever precision the sample code used.",
    change: "Batching, precision and concurrency set for the model and the traffic it really gets.",
    effect: "More requests from the same GPU, with output quality checked at each setting.",
  },
  {
    id: "cache",
    name: "Cache",
    held: "The same prompt, embedding or reference image is computed again and again.",
    change: "Cache what repeats, close to the GPU, with clear rules for when it expires.",
    effect: "Repeat work becomes close to free.",
  },
  {
    id: "gpu",
    name: "GPU and VRAM",
    held: "The biggest card available, idle most of the day, or one too small that keeps running out of memory.",
    change: "Match the instance type and VRAM to the model, then measure how much of it is in use.",
    effect: "You pay for compute that is working.",
  },
  {
    id: "storage",
    name: "Storage and IOPS",
    held: "Model weights load from slow disks, so every restart and scale-up leaves a GPU waiting.",
    change: "Fast NVMe for weights, with separate storage for finished outputs.",
    effect: "Shorter cold starts, and new capacity that arrives in time to matter.",
  },
  {
    id: "data",
    name: "Database and queue",
    held: "Long generation jobs held open in a web request, lost when something restarts.",
    change: "Queued jobs, with state and assets tracked in a database designed for them.",
    effect: "Traffic spikes wait their turn instead of failing.",
  },
];
