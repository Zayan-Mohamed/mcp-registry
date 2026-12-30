### Altworthy

**Category** Knowledge Retrieval

**Summary** Compare alternatives to Big Tech apps by ownership, price and license. Each verified fact includes its source and the date it was checked.

![Compatibility](https://img.shields.io/badge/Compatibility-Streamable%20HTTP-blue)

## Quick-Start

| Compatibility | Install | Run | Notes |
| --- | --- | --- | --- |
| Clients with Streamable HTTP | Add the remote endpoint | `https://altworthy.com/mcp` | Ten lookup tools work without an account or API key. |
| Desktop clients with stdio only | Install Node.js and npm | Use the optional bridge below | The bridge runs locally and forwards requests to Altworthy. |

## Security Profile

| Scope | Risk | Mitigation |
| --- | --- | --- |
| Network | Medium | Search terms go to the hosted service. Use public app names and omit confidential project details. |
| Local files | Low | The server offers no file tools. A client with direct HTTP support can connect without installing a bridge. |
| Product submissions | Medium | Use OAuth only when submitting a product, suggesting a correction or checking submission status. Review the details before sending them. |

## Claude Desktop Configuration

If your client can connect to a remote server directly, use the [hosted connector](https://altworthy.com/agents). For a client that requires a local command, the following server entry uses the third-party [mcp-remote bridge](https://github.com/punkpeye/mcp-remote).

```json
{
  "command": "npx",
  "args": ["-y", "mcp-remote@0.21.1", "https://altworthy.com/mcp", "--transport", "http-only"]
}
```

## Installation

1. Add the remote endpoint or place the configuration above under the `altworthy` key in your client's `mcpServers` object.
2. Connect and ask for alternatives to Gmail that offer a free plan.
3. Pick up to four results and compare ownership, price and license. Follow the dated sources to check the details.

## Notes

- Knowledge Retrieval fits because the server searches a software directory and returns evidence for each comparison.
- Language support is independent of the client programming language. The server uses MCP over Streamable HTTP.
- The suggested risk rating is medium for network requests and optional account actions. These ratings describe the integration scope and reflect the submitter's assessment.
- The daily limit is 1,000 product results per person or address. See the [tool reference and client configurations](https://github.com/robertkeus/altworthy-mcp).

_Last updated 2026-12-30_
