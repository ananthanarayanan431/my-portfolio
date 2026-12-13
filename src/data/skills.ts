export interface SkillGroup {
  category: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'C/C++', 'SQL', 'HTML/CSS', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'LLMs & APIs',
    items: ['Anthropic Claude', 'OpenAI API', 'Groq', 'Transformers', 'Claude Skills'],
  },
  {
    category: 'Agent frameworks',
    items: ['LangChain', 'LangGraph', 'LlamaIndex', 'CrewAI', 'Google ADK'],
  },
  {
    category: 'Agent protocols',
    items: ['MCP', 'A2A', 'AG-UI'],
  },
  {
    category: 'RAG & evaluation',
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
    category: 'Web',
    items: ['React', 'Vue.js', 'FastAPI', 'Tailwind CSS', 'Pinia', 'WebRTC'],
  },
  {
    category: 'Databases & vector stores',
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
    items: ['AWS', 'Docker', 'Dev Containers', 'Git/GitHub'],
  },
  {
    category: 'AI dev tools',
    items: ['Claude Code', 'Cursor', 'Antigravity'],
  },
  {
    category: 'Data & testing',
    items: ['pandas', 'NumPy', 'Matplotlib', 'pytest'],
  },
];
