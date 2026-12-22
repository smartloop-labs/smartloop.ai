---
description: The models Docent and Docent Studio support — local models that run on your own hardware, and cloud models available with a Pro plan.
---

# Supported Models

:::note[In Docent and Docent Studio]
Both draw from the same model catalog, with a few Docent-only exceptions noted below. Enable the models you want with `/models` (or `Ctrl+O`) in Docent, and with `Ctrl+Shift+M` (or **Auto** in the prompt box) in Studio. The [orchestrator](./model-orchestration.md) picks between the enabled models for each step of a request.
:::

Smartloop supports two kinds of models:

- **Local models** run on your own hardware. Inference happens on the device and your documents never leave it. They are free to use.
- **Cloud models** run on Smartloop's hosted infrastructure at `api.smartloop.ai` for tasks that need frontier-level capability. The larger cloud models require a **Pro** plan.

In addition, the orchestration model **`sl-mini`** is always loaded when the agent starts. It plans each request and routes steps to the models below — you don't select it directly. See [Model Orchestration](./model-orchestration.md).

<!-- models:updated:start -->
*Last updated: 2026-12-10 — generated from the Docent agent's model list.*
<!-- models:updated:end -->

## Local models (free)

These run entirely on your machine, quantized (generally `Q4_K_M`) so they fit on everyday laptops and desktops. Which ones your machine can run depends on available memory — see [Local AI](./local-ai.md#hardware).

<!-- models:local:start -->
| Model | Based on | Parameters | Context | Text | Reasoning | Vision | Tools |
|---|---|---|---|---|---|---|---|
| `qwen4-35b-a3b` | Qwen4-35B-A3B (Alibaba) | 55.5B | 1M | ✓ | ✓ | ✓ | ✓ |
| `qwen3-coder-30b-a3b` | Qwen3-Coder-30B-A3B-Instruct (Alibaba) | 30.5B | 256K | ✓ | ✓ | — | ✓ |
| `qwen3.8-27b` | Qwen3.8-27B (Alibaba) | 27.3B | 256K | ✓ | ✓ | ✓ | ✓ |
| `inkling-2-mini` | Inkling-2-Mini (Thinking Machines) | 26.1B | 1M | ✓ | ✓ | ✓ | ✓ |
| `gemma-4-12b` | gemma-4-12B-it (Google DeepMind) | 11.9B | 256K | ✓ | ✓ | ✓ | ✓ |
| `gemma4-e4b` | gemma-4-e4b-it (Google DeepMind) | 4B effective | — | ✓ | — | ✓ | ✓ |
| `qwen3.5-4b` ⭐ | Qwen3.5-4B (Alibaba) | 4B | — | ✓ | ✓ | ✓ | ✓ |
| `ministral3-3b` | Ministral-3-3B-Instruct-2512 (Mistral AI) | 3B | — | ✓ | — | ✓ | ✓ |
| `qwen2-vl-2b` | Qwen2-VL-2B-Instruct (Alibaba) | 2B | — | — | — | ✓ | — |
| `gemma4-e2b` | gemma-4-e2b-it (Google DeepMind) | 2B effective | — | ✓ | — | ✓ | ✓ |
| `qwen3.5-2b` | Qwen3.5-2B (Alibaba) | 2B | — | ✓ | ✓ | ✓ | ✓ |

⭐ Recommended.
<!-- models:local:end -->

| Capability | What it's used for |
|---|---|
| **Text** | General chat, writing answers, skills, and document processing |
| **Reasoning** | Multi-step questions and planning |
| **Vision** | Reading and understanding images |
| **Tools** | Calling tools such as [web search](./web-search.md) and [connections](./mcp-servers.md) |

`qwen2-vl-2b` is used exclusively for image processing by the orchestrator: it reads an image first, then hands its output to the model best able to analyze it — see the [ID card example](./model-orchestration.md#example-reading-an-id-card).

`qwen4-35b-a3b` is available in **Docent only**. `inkling-2-mini` is available in both Docent and Docent Studio.

## Cloud models

Cloud models run on Smartloop's hosted service. They are useful when a task needs more capability than your hardware can run locally.

<!-- models:cloud:start -->
| Model | Based on | Parameters | Context | Text | Reasoning | Vision | Tools | Plan |
|---|---|---|---|---|---|---|---|---|
| `glm-5.3` | GLM 5.3 (Z.ai) | 744B (40B active) | 1M | ✓ | ✓ | — | ✓ | Pro |
| `minimax-m3` | MiniMax M3 (MiniMax) | 428B (23B active) | 1M | ✓ | ✓ | ✓ | ✓ | Pro |
| `qwen4-max` | Qwen4 Max (Smartloop) | 2400B (71B active) | 1M | ✓ | ✓ | ✓ | ✓ | Pro |
<!-- models:cloud:end -->

## Keeping the list current

The set of models grows as new ones are added, so the tables above may lag behind the latest release. To see exactly which models your installed version supports:

- **In Docent:** type `/models` (or press `Ctrl+O`). The list is live — it shows each model's capabilities, whether it fits your machine, and whether it's enabled.
- **In Studio:** press `Ctrl+Shift+M`, or click **Auto** in the prompt box.

To get the same list programmatically, ask the local agent's API:

```bash
docent agent status                      # prints the agent's endpoint
curl http://localhost:38540/v1/models    # use the endpoint shown above
```

Each entry gives the model's name, description, capabilities, context length, and access level. See [Local AI → Available models](./local-ai.md#available-models).

To request a model that isn't listed, contact us at [support@smartloop.ai](mailto:support@smartloop.ai).
