import type { QuizQuestion } from './lessons/types';
import { DAY0_TEXT, DAY1_TEXT, DAY2_TEXT, DAY3_TEXT, DAY4_TEXT, DAY5_TEXT } from './lessons/text';
import { DAY6_TEXT, DAY7_TEXT, DAY8_TEXT, DAY9_TEXT, DAY10_TEXT } from './lessons/text2';
import { DAY0_QUIZ, DAY1_QUIZ, DAY2_QUIZ, DAY3_QUIZ, DAY4_QUIZ, DAY5_QUIZ } from './lessons/quizzes';
import { DAY6_QUIZ, DAY7_QUIZ, DAY8_QUIZ, DAY9_QUIZ, DAY10_QUIZ } from './lessons/quizzes2';

// PM → AI PM course (owner's "AI PM - 90 days" document). Laid out like the 45-day course: one lesson per day,
// grouped into weeks. The first 4 weeks are live (2026-12-15); the owner adds the rest later.
// To add a day: put its text in lessons/, its quiz next to it, and add one line to AIPM_LESSONS below.

export interface AiPmWeek {
  n: number;
  title: string;
  goal: string;
}

export interface AiPmLesson {
  day: number;
  week: number;
  title: string;
  preview: string; // one line on the lesson card
  body: string; // article text, see components/aipm/Article.tsx
  quiz?: QuizQuestion[];
  minutes: number; // reading time, videos extra
}

export const AIPM_TOTAL_DAYS = 90;

export const AIPM_WEEKS: AiPmWeek[] = [
  { n: 1, title: 'AI PM foundations', goal: 'What an AI PM does, and how AI, machine learning and deep learning fit together.' },
  { n: 2, title: 'LLMs and prompting', goal: 'How large language models and transformers work, and how to write and test prompts.' },
  { n: 3, title: 'MCP and AI agents', goal: 'How AI connects to tools and data with MCP, and how agents plan, act and loop.' },
  { n: 4, title: 'RAG, system design and observability', goal: 'How to ground answers in your own data, design a production AI system, and see what it is doing.' },
];

// About 200 words a minute, rounded up to 5 minutes.
const readMinutes = (text: string) => Math.max(5, Math.ceil(text.split(/\s+/).length / 200 / 5) * 5);

const lesson = (day: number, week: number, title: string, preview: string, body: string, quiz?: QuizQuestion[]): AiPmLesson => ({
  day, week, title, preview, body, quiz, minutes: readMinutes(body),
});

export const AIPM_LESSONS: AiPmLesson[] = [
  lesson(0, 1, 'What Is AI Product Management?', 'The four kinds of AI PM, what they do, and why AI products are managed differently.', DAY0_TEXT, DAY0_QUIZ),
  lesson(1, 1, 'What is AI?', 'AI, machine learning, deep learning and generative AI, and how they nest.', DAY1_TEXT, DAY1_QUIZ),
  lesson(2, 1, 'What is Machine Learning and Deep Learning?', 'Supervised, unsupervised and reinforcement learning, and why a PM needs them.', DAY2_TEXT, DAY2_QUIZ),
  lesson(3, 2, 'What Is a Large Language Model (LLM)?', 'Next-token prediction, why answers vary, and what LLMs are good and bad at.', DAY3_TEXT, DAY3_QUIZ),
  lesson(4, 2, 'How Large Language Models and Transformers Work', 'Tokens, embeddings, attention, training and the quality, cost and speed trade-off.', DAY4_TEXT, DAY4_QUIZ),
  lesson(5, 2, 'What Is a Prompt and Prompt Engineering?', 'Few-shot examples, structure, output formats and the prompt testing loop.', DAY5_TEXT, DAY5_QUIZ),
  lesson(6, 3, 'Model Context Protocol (MCP): The Universal Connector for AI', 'Hosts, clients and servers; tools, resources and prompts; MCP vs function calling and APIs.', DAY6_TEXT, DAY6_QUIZ),
  lesson(7, 3, "What Is an AI Agent? A Beginner's Guide to Agentic AI", 'Agentic loops, the four design patterns, multi-agent architectures and when not to use an agent.', DAY7_TEXT, DAY7_QUIZ),
  lesson(8, 4, "RAG Explained: A Beginner's Guide to Retrieval-Augmented Generation", 'Search, embeddings, vector databases, chunking and measuring RAG quality.', DAY8_TEXT, DAY8_QUIZ),
  lesson(9, 4, 'AI System Design for Product Managers', 'The 5-layer framework, KARC, blast radius, evals and the six core agentic concepts.', DAY9_TEXT, DAY9_QUIZ),
  lesson(10, 4, 'Agent Observability and Evals', 'Traces and spans, evals and release gates, gateway metering, memory and tooling.', DAY10_TEXT, DAY10_QUIZ),
];

export const lessonByDay = (day: number) => AIPM_LESSONS.find((l) => l.day === day);
