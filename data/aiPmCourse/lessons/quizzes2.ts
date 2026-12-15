import type { QuizQuestion } from './types';

// Day 6 to 10 quizzes. The questions and options are the owner's own (from the "AI PM - 90 days 3" document, 2026-12-15).
// The document did not mark the correct answers, so Claude picked them and wrote the explanations. The owner should review.

const opt = (text: string, why: string) => ({ text, why });

export const DAY6_QUIZ: QuizQuestion[] = [
  {
    q: 'In an AI system architecture, how does the Model Context Protocol (MCP) differ from LLM function calling?',
    options: [
      opt('MCP acts as a proprietary tool store, whereas function calling is an open-source standard created by the Linux Foundation.', 'MCP is an open standard, not a proprietary store, and function calling is a model capability, not a Linux Foundation standard.'),
      opt('Function calling handles process execution over local STDIO channels, whereas MCP is exclusively dedicated to cloud HTTP routing.', 'STDIO and HTTP are both MCP transports (local and remote servers). Function calling is not a transport.'),
      opt("Function calling is the model's capability to decide on a tool, whereas MCP is the transport protocol that delivers the request to the tool and returns the response.", 'Right. Function calling is dialling the number; MCP is the standard line that carries the call to the tool and back.'),
      opt("MCP replaces the model's internal reasoning capability for tool selection with hardcoded rules.", 'The model still decides which tool it needs. MCP standardises access; it does not replace the reasoning.'),
    ],
    answer: [2],
  },
  {
    q: "An MCP server can expose three core capabilities to an AI model: Tools, Resources, and Prompts. What is the specific purpose of 'Resources'?",
    options: [
      opt('Reusable instruction templates for standard operating workflows.', 'That describes Prompts.'),
      opt('Automated security filters that block unauthorized API requests.', 'Security comes from authentication and permissions, not from Resources.'),
      opt('Executable software functions that allow the model to perform real-world actions.', 'That describes Tools, which are actions.'),
      opt('Read-only data sources and documentation that the AI model can access and read.', 'Right. Resources are readable information, such as files, documents or records, that give the AI context.'),
    ],
    answer: [3],
  },
  {
    q: "Within a complete AI agent architecture, what primary responsibility belongs to the 'Agent Harness'?",
    options: [
      opt('Generating natural language tokens and performing abstract reasoning.', 'That is the model, the brain.'),
      opt('Managing memory, tracking state, executing the control loop, and routing intents to the MCP client.', 'Right. The harness is the workstation: memory, state, planning, the decision loop, retries and orchestration.'),
      opt('Authenticating third-party user credentials using OAuth 2.0 flows.', 'OAuth matters for remote MCP servers, but it is not the harness’s main job.'),
      opt('Exposing local database tables through standard JSON schemas.', 'Exposing data in a standard format is the job of an MCP server.'),
    ],
    answer: [1],
  },
  {
    q: 'Which architecture pattern is recommended for safely deploying MCP servers at an enterprise team scale?',
    options: [
      opt('Placing MCP servers behind a central internal gateway, scoping credentials to read-only by default, and requiring human approval for sensitive actions.', 'Right. Central control, least privilege and human approval for risky actions keep the blast radius small.'),
      opt('Disabling JSON RPC validation to optimize tool discovery performance.', 'Turning off validation makes the system less safe, not more.'),
      opt('Converting all remote HTTP servers into local STDIO scripts distributed via email attachments.', 'This makes servers harder to secure, update and audit.'),
      opt('Granting write-access credentials to all MCP servers to avoid execution failures.', 'Broad write access increases the damage a mistake or attack can do.'),
    ],
    answer: [0],
  },
];

export const DAY7_QUIZ: QuizQuestion[] = [
  {
    q: 'What fundamental operational difference distinguishes a non-agentic workflow from an agentic workflow when interacting with Large Language Models?',
    options: [
      opt('Non-agentic workflows require external tools, whereas agentic workflows rely entirely on pre-trained LLM memory.', 'It is the other way round: agentic workflows are the ones that use tools.'),
      opt('Non-agentic workflows use multi-agent subroutines, while agentic workflows restrict processing to a single model instance.', 'Multi-agent systems are one kind of agentic design, not a feature of non-agentic workflows.'),
      opt('Non-agentic workflows process unstructured prompt text, whereas agentic workflows accept only structured JSON vector embeddings.', 'Both kinds of workflow can work with ordinary text.'),
      opt('Non-agentic workflows follow a direct one-shot prompt-to-output path, while agentic workflows employ an iterative, circular process of thinking, acting, and revising.', 'Right. Input → LLM → Output versus Goal → Reason → Act → Observe → Evaluate → Repeat.'),
    ],
    answer: [3],
  },
  {
    q: 'In multi-agent system architectures, which pattern operates like an assembly line where the output of one specialized agent is directly passed to serve as the input for the next agent?',
    options: [
      opt('Asynchronous pattern', 'Asynchronous agents work in the background and trigger workflows when something happens.'),
      opt('Sequential pattern', 'Right. Each agent receives the output of the previous one, like an assembly line.'),
      opt('Parallel pattern', 'Parallel agents work at the same time and their results are combined.'),
      opt('Hierarchical pattern', 'In a hierarchy, a manager agent delegates work to specialist agents.'),
    ],
    answer: [1],
  },
  {
    q: 'Why do conventional keyword-based database searches often fail when querying internal business documents, whereas vector embeddings successfully retrieve relevant information?',
    options: [
      opt('Vector embeddings transform text into numerical vectors that represent semantic meaning, enabling matches based on conceptual intent rather than exact word overlap.', 'Right. "How do I reset my password?" and "I forgot my login password." share meaning, not words.'),
      opt("SQL searches require custom model fine-tuning, whereas vector embeddings expand an LLM's physical context window memory.", 'Neither is true. Embeddings do not change the context window.'),
      opt('SQL databases can only process integer columns, while vector databases store plain text strings.', 'SQL databases store text too, and vector databases store vectors.'),
      opt('Vector databases automatically summarize 500 gigabytes of documents into prompt text without needing chunking or similarity scoring.', 'Vector databases search by similarity; they do not summarise documents.'),
    ],
    answer: [0],
  },
];

export const DAY8_QUIZ: QuizQuestion[] = [
  {
    q: 'What precision issue arises when an entire 50-page document is stored as a single entry in a vector database without chunking?',
    options: [
      opt('Queries retrieve the complete handbook, overwhelming the LLM prompt with irrelevant context.', 'Right. The model gets the whole handbook for every question, which raises cost and latency and makes it harder to find the right answer.'),
      opt('The system limits generated answers to predefined static persona templates.', 'Chunking has nothing to do with persona templates.'),
      opt('The embedding model automatically converts all text content into zero scores.', 'Embeddings are not zeroed out; one vector simply represents too much text to be precise.'),
      opt('The vector database rejects the document due to mathematical limits on vector dimensions.', 'The vector has the same number of dimensions whatever the text length; the problem is precision.'),
    ],
    answer: [0],
  },
  {
    q: 'What is the primary operational benefit of setting a character overlap (e.g., 50 characters) between text chunks?',
    options: [
      opt('It significantly minimizes the overall quantity of vectors stored inside the index.', 'Overlap adds duplicate text, so it needs more storage, not less.'),
      opt('It translates dynamic document updates into multiple languages prior to embedding.', 'Overlap has nothing to do with translation.'),
      opt('It prevents splitting crucial context or key phrases directly down the middle across chunk boundaries.', 'Right. Repeating a little text between neighbouring chunks keeps sentences like "approved by their... manager" whole.'),
      opt('It guarantees that keyword search algorithms ignore duplicate terms automatically.', 'Overlap does not change how keyword search treats duplicates.'),
    ],
    answer: [2],
  },
  {
    q: 'How does semantic search mathematically compare two text embeddings to evaluate their conceptual similarity?',
    options: [
      opt('It calculates normalized dot products between vectors to measure proximity in high-dimensional space.', 'Right. A normalised dot product is cosine similarity: the closer the vectors, the more similar the meaning.'),
      opt('It counts the exact frequency overlap of unique words present in both text snippets.', 'Counting shared words is keyword search, such as TF-IDF or BM25.'),
      opt('It runs regular expression matching commands across raw text files in real time.', 'Regular expressions match exact patterns, not meaning.'),
      opt('It retrains the underlying embedding model on the query text during the retrieval phase.', 'The embedding model is not retrained at query time.'),
    ],
    answer: [0],
  },
];

export const DAY9_QUIZ: QuizQuestion[] = [
  {
    q: "When defining the scope of an AI agent system during initial design, what is the primary purpose of establishing the 'agency-control trade-off'?",
    options: [
      opt('Choosing between storing context in a vector database or using traditional relational tables.', 'That is a knowledge-architecture choice, not the agency-control trade-off.'),
      opt('Calculating the total token budget allocated to each prompt loop in production.', 'Token budgets are an optimisation concern.'),
      opt('Determining how much autonomy the AI system has to take actions versus requiring deterministic checks or human approval.', 'Right. Assistive, human-approved or autonomous: the PM decides which actions the AI may take alone.'),
      opt('Deciding whether the architecture must use a multi-agent topology rather than a single agent.', 'That is an orchestration choice, made later.'),
    ],
    answer: [2],
  },
  {
    q: "In the KARC architecture framework (Know, Act, Remember, Coordinate), what does the 'Act' component specifically govern?",
    options: [
      opt('How single or multiple agents orchestrate sequence loops and fallback routines.', 'That is Coordinate.'),
      opt('How the agent executes external functions and interacts with third-party APIs using defined tools.', 'Right. Act is the tool architecture: what actions the agent can take, with what permissions and blast radius.'),
      opt('How unstructured policy documents are chunked and retrieved via hybrid semantic search.', 'That is Know.'),
      opt('How working, semantic, and episodic details are stored across execution steps.', 'That is Remember.'),
    ],
    answer: [1],
  },
  {
    q: 'A customer support AI agent needs to access persistent facts about a customer, such as their communication preferences and historical account attributes. Which memory type is designed for this purpose?',
    options: [
      opt('Working memory', 'Working memory holds what the current task needs, such as the active order ID.'),
      opt('Episodic memory', 'Episodic memory records past events, such as a damaged product reported last month.'),
      opt('Semantic memory', 'Right. Semantic memory holds persistent facts, such as a preferred delivery address.'),
      opt('Procedural memory', 'Procedural memory holds how to do tasks, such as "refunds above ₹5,000 need approval".'),
    ],
    answer: [2],
  },
];

export const DAY10_QUIZ: QuizQuestion[] = [
  {
    q: 'Which three main operational pillars pass through or are tracked by the agent harness metering proxy?',
    options: [
      opt('Model calls, tool calls, and memory interactions.', 'Right. These are the three traffic pillars a gateway meters to get the full cost of a task.'),
      opt('Local file systems, GPU clock speeds, and network bandwidth limits.', 'These are infrastructure details, not the traffic an agent sends.'),
      opt('GitHub CI runs, pull requests, and automated release gates.', 'These belong to the release process, not to agent traffic.'),
      opt('Prompt templates, user permissions, and dataset annotations.', 'These are configuration and data, not metered traffic.'),
    ],
    answer: [0],
  },
  {
    q: "What is a 'trace' in the context of LLM Ops and agent observability?",
    options: [
      opt('A final report generated by an agent to present synthesized research findings to the user.', 'That is the agent’s output, not a trace.'),
      opt('The raw log detailing every step, timestamp, and span of how the machine and tools executed.', 'Right. A trace is the complete journey of one execution, made up of spans.'),
      opt('An API key manager used to consolidate access to third-party endpoints.', 'That describes a gateway or tool router.'),
      opt('A predefined benchmark test suite used by human judges to score model accuracy.', 'That describes an evaluation suite.'),
    ],
    answer: [1],
  },
  {
    q: 'During the demo research run, how did the evaluation system handle an error from a failed tool call (e.g., X/Twitter search)?',
    options: [
      opt('It aborted the entire session immediately and refunded all credit meter usage.', 'Evals check behaviour; they do not abort sessions or refund usage.'),
      opt('It flagged the trace log as invalid and wiped the memory report from Waku.', 'Evals do not delete traces or memory.'),
      opt('It passed an error-handling check by verifying the failure was retried or explicitly noted in the final response.', 'Right. The error-handling eval checks that failed tool calls were retried or clearly communicated.'),
      opt('It automatically switched the underlying model from Sonnet to Haiku to force the API call to work.', 'Changing the model would not fix a failed search tool, and evals do not change the model.'),
    ],
    answer: [2],
  },
];
