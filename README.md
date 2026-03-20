# Paper Copilot

MVP skeleton for a management empirical research copilot focused on:

- topic ideation
- PROCESS-style model construction
- Chinese core journal-oriented candidate ranking

## Current scope

- classify input topic into strong-support or general mode
- generate 8 research candidates
- expand one candidate into a theory model with hypotheses
- export a markdown outline

## Strong-support domains

- Digital / AI / algorithmic management
- Organizational support / stress
- Innovation / knowledge sharing / voice

## Commands

```bash
npm install
npm run dev
```

## LLM Provider

This project supports OpenAI-compatible APIs.

Examples:

- OpenAI
  - base URL: `https://api.openai.com/v1`
  - model: `gpt-4o-mini`
- DeepSeek
  - base URL: `https://api.deepseek.com/v1`
  - model: `deepseek-chat`
- Qwen-compatible gateway
  - base URL: your deployed OpenAI-compatible endpoint
  - model: provider-specific model id

If no API key is provided, the app falls back to deterministic local stub generation.

## API Key Configuration

The API key can be configured in two ways:

- `.env.local` as a server-provided default
- directly in the frontend settings panel

Frontend-entered settings are stored in browser `localStorage`, so users can override the default provider without editing server env files.

## Settings UX

- Homepage keeps the LLM settings panel for quick edits
- `/settings` provides a dedicated settings page
- API key field supports show/hide
- "Test connection" calls `/api/test-llm` to verify the configured provider
