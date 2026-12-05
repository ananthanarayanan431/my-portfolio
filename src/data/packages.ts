// Open-source packages I publish.
// `summary` supports `backtick` (code) and **double-asterisk** (bold) spans.

export interface Package {
  name: string;
  tagline: string;
  /** One or two sentences: the problem, then what the package does about it. */
  summary: string;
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
    summary:
      'Providers retire LLM models with little warning. endofmodel **flags deprecated models on live calls**, **catches silent redirects**, and **blocks retired model IDs in CI**.',
    install: 'pip install endofmodel',
    repoUrl: 'https://github.com/Agentdrops/endofmodel',
    registryUrl: 'https://pypi.org/project/endofmodel/',
    logo: '/logos/packages/endofmodel.svg',
    tags: ['OpenAI', 'Anthropic', 'LiteLLM', 'LangChain'],
  },
  {
    name: 'redactllm',
    tagline: 'Keep personal data out of LLM APIs',
    summary:
      'AI apps send phone numbers, Aadhaar, PAN and API keys straight to LLM providers. One line, `redactllm.install()`, **masks them before they leave your server** and **restores them in the reply**.',
    install: 'pip install redactllm',
    repoUrl: 'https://github.com/Agentdrops/redactllm',
    registryUrl: 'https://pypi.org/project/redactllm/',
    logo: '/logos/packages/redactllm.png',
    tags: ['OpenAI', 'Anthropic', 'Gemini', 'Google ADK'],
  },
];
