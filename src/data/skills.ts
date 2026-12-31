/** Pill color, taken from the site theme. Related categories share one, so the loose pile stays readable. */
export type SkillTone = 'neutral' | 'accent' | 'gold' | 'plain' | 'muted';

export interface SkillGroup {
  category: string;
  tone: SkillTone;
  items: string[];
}

// Order matters: the loose pile drops in reverse, so the first groups end up on top.
export const SKILLS: SkillGroup[] = [
  {
    category: 'Languages',
    tone: 'neutral',
    items: ['Python', 'C/C++', 'SQL', 'HTML/CSS', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Web',
    tone: 'neutral',
    items: ['React', 'Vue.js', 'FastAPI', 'Tailwind CSS', 'Pinia', 'WebRTC'],
  },
  {
    category: 'LLMs & APIs',
    tone: 'accent',
    items: ['Anthropic Claude', 'OpenAI API', 'Groq', 'Transformers', 'Claude Skills'],
  },
  {
    category: 'Agent frameworks',
    tone: 'accent',
    items: ['LangChain', 'LangGraph', 'LlamaIndex', 'CrewAI', 'Google ADK'],
  },
  {
    category: 'Agent protocols',
    tone: 'accent',
    items: ['MCP', 'A2A', 'AG-UI'],
  },
  {
    category: 'RAG & evaluation',
    tone: 'accent',
    items: [
      'Custom RAG Pipelines',
      'Advanced RAG',
      'Context Engineering',
      'Knowledge Graphs',
      'RAGAS',
      'NeMo Guardrails',
    ],
  },
  {
    category: 'Databases & vector stores',
    tone: 'gold',
    items: [
      'PostgreSQL',
      'ClickHouse',
      'MySQL',
      'MongoDB',
      'Neo4j',
      'Pinecone',
      'ChromaDB',
      'Qdrant',
    ],
  },
  {
    category: 'Cloud & DevOps',
    tone: 'plain',
    items: ['AWS', 'Docker', 'Dev Containers', 'Git/GitHub'],
  },
  {
    category: 'AI dev tools',
    tone: 'muted',
    items: ['Claude Code', 'Cursor', 'Antigravity'],
  },
  {
    category: 'Data & testing',
    tone: 'muted',
    items: ['pandas', 'NumPy', 'Matplotlib', 'pytest'],
  },
];
