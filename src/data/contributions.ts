// Merged pull requests to other people's open-source projects, newest first.
// `summary` supports `backtick` spans, rendered as inline code.

export interface Contribution {
  project: string;
  pr: number;
  url: string;
  summary: string;
}

export const CONTRIBUTIONS: Contribution[] = [
  {
    project: 'google/adk-python',
    pr: 3988,
    url: 'https://github.com/google/adk-python/pull/3988',
    summary:
      'Fixed a `TypeError: \'NoneType\' object is not iterable` crash when an agent used as a tool returned no content parts, which broke multi-agent workflows. Merged into main via Copybara.',
  },
];
