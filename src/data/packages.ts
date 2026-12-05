// Open-source packages I publish. `why` and `useCase` support `backtick` spans, rendered as inline code.

export interface Package {
  name: string;
  tagline: string;
  /** The problem the package exists to solve. */
  why: string;
  /** Who uses it and what they get. */
  useCase: string;
  install: string;
  repoUrl: string;
  registryUrl: string;
  /** Path under /public to the package logo. */
  logo: string;
  tags: string[];
}

export const PACKAGES: Package[] = [
  {
    name: 'endofmodel',
    tagline: 'Know before your LLM model dies',
    why: 'Providers retire LLM models all the time. When they do, your app either fails with a confusing `404 model_not_found` or keeps "working" while the provider quietly answers with a different model.',
    useCase:
      'Warns on live calls to deprecated models with the retirement date, days left and a replacement, catches silent redirects, and blocks retired model IDs in CI. Works offline with OpenAI, Anthropic, LiteLLM, LangChain and OpenRouter.',
    install: 'pip install endofmodel',
    repoUrl: 'https://github.com/Agentdrops/endofmodel',
    registryUrl: 'https://pypi.org/project/endofmodel/',
    logo: '/logos/packages/endofmodel.svg',
    tags: ['Python', 'OpenAI', 'Anthropic', 'LiteLLM', 'LangChain', 'GitHub Action'],
  },
  {
    name: 'redactllm',
    tagline: 'Keep personal data out of LLM APIs',
    why: 'Users type phone numbers, emails, Aadhaar and PAN numbers, card numbers and API keys into AI apps, and all of it goes straight to OpenAI, Anthropic or Google.',
    useCase:
      'One line, `redactllm.install()`, masks that data before the request leaves your server and restores it in the response, streaming included. No models or network calls, India-first ID detection, and plugins for LangChain, LiteLLM and Google ADK.',
    install: 'pip install redactllm',
    repoUrl: 'https://github.com/Agentdrops/redactllm',
    registryUrl: 'https://pypi.org/project/redactllm/',
    logo: '/logos/packages/redactllm.png',
    tags: ['Python', 'Privacy', 'OpenAI', 'Anthropic', 'Gemini', 'Google ADK'],
  },
];
