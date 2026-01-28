### Llama.cpp (llama.cpp)

**Category:** ML Servers / Local LLM

**Summary:** Lightweight C++ implementation for running LLM inference locally (via `llama.cpp` and friends).

![Compatibility](https://img.shields.io/badge/Compatibility-Local-blue)

---

## Quick-Start

| Compatibility | Install                                                    | Run                                 | Notes                                                                   |
| ------------- | ---------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------------- |
| Linux, macOS  | `git clone https://github.com/ggerganov/llama.cpp && make` | `./main -m ./models/your-model.bin` | Ensure you have sufficient RAM and CPU or GPU support via `ggml` builds |

## Security Profile

| Scope      |   Risk | Mitigation                                               |
| ---------- | -----: | -------------------------------------------------------- |
| Filesystem | Medium | Protect model files and weights; restrict dataset access |

## Configuration Example

```json
{
  "command": "git",
  "args": ["clone", "https://github.com/ggerganov/llama.cpp"],
  "env": {}
}
```

## Notes

- Suggested category: ML Servers — local-first LLM inference for privacy-sensitive workloads.
- Security rating: Medium.

_Last updated: 2026-01-28_
