// Merged pull requests to other people's open-source projects, newest first.
// `summary` supports `backtick` spans, rendered as inline code.

export interface Contribution {
  project: string;
  pr: number;
  url: string;
  summary: string;
  /** Path under /public to the project's logo; falls back to the project's initial. */
  logo?: string;
  /** Show this entry in the gold highlight color. */
  highlight?: boolean;
}

export const CONTRIBUTIONS: Contribution[] = [
  {
    project: 'langchain-ai/docs',
    pr: 8464,
    url: 'https://github.com/langchain-ai/docs/pull/8464',
    logo: '/logos/contributions/langchain-ai.png',
    highlight: true,
    summary:
      'Got `endofmodel` listed as an official LangChain callbacks integration: `EndOfModelCallbackHandler` warns when a chat model is deprecated or retired, or when the provider answers with a different model than requested.',
  },
  {
    project: 'drift-ui',
    pr: 111,
    url: 'https://github.com/drift-ui/ui/pull/111',
    logo: '/logos/contributions/drift-ui.png',
    summary:
      'Added an `address-input` component that follows each country’s field order, labels and postal code rules, with built-in layouts for 8 countries.',
  },
  {
    project: 'drift-ui',
    pr: 110,
    url: 'https://github.com/drift-ui/ui/pull/110',
    logo: '/logos/contributions/drift-ui.png',
    summary:
      'Let the `date-time-range` picker accept typed ranges like `last 7 days` or `next fri 3pm`, parsed live with no new dependency.',
  },
  {
    project: 'google/adk-python',
    pr: 3988,
    url: 'https://github.com/google/adk-python/pull/3988',
    logo: '/logos/contributions/google.png',
    highlight: true,
    summary:
      'Fixed a `TypeError: \'NoneType\' object is not iterable` crash when an agent used as a tool returned no content parts, which broke multi-agent workflows. Merged into main via Copybara.',
  },
  {
    project: 'Data Science Materials',
    pr: 24,
    url: 'https://github.com/krishnaik06/The-Grand-Complete-Data-Science-Materials/pull/24',
    summary:
      'Added a LangChain app for chatting with PDFs: upload a file, then ask questions answered from its content.',
  },
];
