import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Bookmark, CalendarDays, CheckCircle2, Clock, Hourglass, ListChecks, Sparkles } from 'lucide-react';
import { AIPM_LESSONS, AIPM_TOTAL_DAYS, AIPM_WEEKS, type AiPmLesson } from '../../data/aiPmCourse/course';
import { RocketIllustration } from '../RocketIllustration';
import { useAiPmProgress } from './progress';

// Course home, laid out like the 45-day course dashboard (components/Dashboard.tsx): dark hero with four stat boxes,
// filter pills, then lesson cards in the DayCard style, grouped by week.

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

export const dayPath = (day: number) => `/ai-pm/day/${day}`;

type Filter = 'all' | 'completed' | 'bookmarked' | `week-${number}`;

const pill = (active: boolean) =>
  `tap-target h-9 px-3.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all duration-150 cursor-pointer ${
    active ? 'bg-[#111827] text-white shadow-2xs' : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90'
  }`;

const StatBox: React.FC<{ icon: React.ReactNode; label: string; tone?: string; children: React.ReactNode }> = ({ icon, label, tone, children }) => (
  <div className="p-3 sm:p-3.5 rounded-2xl bg-white/4 border border-white/8 flex items-center gap-2.5 sm:gap-3.5">
    <div className={`max-[379px]:hidden w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 border shadow-inner ${tone ?? 'bg-[#064E3B] border-brand-500/30'}`}>
      {icon}
    </div>
    <div className="min-w-0">
      <div className="text-[11px] font-extrabold uppercase tracking-normal sm:tracking-wider text-slate-400">{label}</div>
      {children}
    </div>
  </div>
);

const LessonCard: React.FC<{ lesson: AiPmLesson; current: boolean }> = ({ lesson, current }) => {
  const navigate = useNavigate();
  const { isDone, isBookmarked, quizPassed, toggleDone, toggleBookmark } = useAiPmProgress();
  const done = isDone(lesson.day);
  const bookmarked = isBookmarked(lesson.day);
  const open = () => navigate(dayPath(lesson.day));
  return (
    <div
      role="link"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => { if (e.key === 'Enter') open(); }}
      className="group relative rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 h-full flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="px-2.5 py-1 rounded-lg text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5 border bg-brand-50 text-brand-600 border-brand-100 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Week {lesson.week}</span>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); toggleBookmark(lesson.day); }}
              title={bookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
              aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
              className={`tap-target p-1 rounded-md transition-colors cursor-pointer ${bookmarked ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
            </button>
            <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{lesson.minutes}m</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider text-white bg-[#111827] shadow-2xs">
            Day {lesson.day}
          </span>
          {done ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">Completed</span>
          ) : current ? (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-brand-50 text-brand-700 border border-brand-100">Up next</span>
          ) : (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200/80">Not started</span>
          )}
          {lesson.quiz && quizPassed(lesson.day) && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-violet-50 text-violet-700 border border-violet-100">
              <ListChecks className="w-3 h-3" /> Quiz passed
            </span>
          )}
        </div>

        <h3 className="font-bold text-[17px] sm:text-[18px] leading-snug text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-2 tracking-tight mb-2">
          {lesson.title}
        </h3>
        <p className="text-xs sm:text-[13px] text-slate-500 font-normal leading-relaxed line-clamp-2 mb-5">{lesson.preview}</p>
      </div>

      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); toggleDone(lesson.day); }}
          className={`tap-target inline-flex items-center gap-2 text-xs transition-colors cursor-pointer group/btn ${
            done ? 'font-semibold text-emerald-700 hover:text-emerald-800' : 'font-medium text-slate-500 hover:text-slate-900'
          }`}
          title={done ? 'Mark incomplete' : 'Mark complete'}
        >
          {done ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100 shrink-0" />
          ) : (
            <span className="w-4 h-4 rounded-full border border-slate-300 group-hover/btn:border-slate-500 shrink-0" />
          )}
          <span>{done ? 'Completed' : 'Mark complete'}</span>
        </button>
        <span
          className={`inline-flex items-center gap-1 text-xs font-bold transition-colors ${
            done ? 'text-emerald-700 group-hover:text-emerald-800' : current ? 'text-brand-600 group-hover:text-brand-700' : 'text-slate-900 group-hover:text-brand-600'
          }`}
        >
          <span>{done ? 'Review' : current ? 'Continue' : 'Start'}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  );
};

export const CourseHome: React.FC = () => {
  const navigate = useNavigate();
  const { progress, isDone, isBookmarked } = useAiPmProgress();
  const [filter, setFilter] = useState<Filter>('all');

  const doneCount = AIPM_LESSONS.filter((l) => isDone(l.day)).length;
  const bookmarkedCount = AIPM_LESSONS.filter((l) => isBookmarked(l.day)).length;
  const quizzesPassed = AIPM_LESSONS.filter((l) => l.quiz && progress.quizPassed[String(l.day)]).length;
  const quizCount = AIPM_LESSONS.filter((l) => l.quiz).length;
  const next = AIPM_LESSONS.find((l) => !isDone(l.day));
  const currentWeek = (next ?? AIPM_LESSONS[AIPM_LESSONS.length - 1]).week;
  const pct = Math.round((doneCount / AIPM_LESSONS.length) * 100);

  const shown = AIPM_LESSONS.filter((l) => {
    if (filter === 'completed') return isDone(l.day);
    if (filter === 'bookmarked') return isBookmarked(l.day);
    if (filter.startsWith('week-')) return l.week === Number(filter.slice(5));
    return true;
  });
  // Grouped by week, except for the Completed and Bookmarked views.
  const grouped = filter === 'all' || filter.startsWith('week-');
  const weeks = AIPM_WEEKS.filter((w) => shown.some((l) => l.week === w.n));

  const grid = (lessons: AiPmLesson[]) => (
    <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      {lessons.map((l) => (
        <motion.div key={l.day} variants={item} className="h-full">
          <LessonCard lesson={l} current={l.day === next?.day} />
        </motion.div>
      ))}
    </motion.div>
  );

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10 pb-20 relative px-4 md:px-8 max-w-7xl mx-auto">
      <header className="relative bg-[#043C2C] rounded-3xl p-6 sm:p-8 lg:p-10 text-white overflow-hidden shadow-2xl border border-[#065F46]/60">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <motion.div variants={item} className="space-y-3 max-w-xl text-left">
            <p className="text-[11px] font-black uppercase tracking-widest text-[#6EE7B7]">AI PM in {AIPM_TOTAL_DAYS} days</p>
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-black tracking-tight leading-tight text-white">
              PM <span className="text-[#6EE7B7]">→</span> AI PM
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
              Learn how AI products work and how to build them: LLMs, prompting, MCP, agents, RAG, system design and evals. One lesson a day, with videos and an optional quiz.
            </p>
            {next && (
              <button
                type="button"
                onClick={() => navigate(dayPath(next.day))}
                className="tap-target inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#6EE7B7] text-[#043C2C] text-sm font-black hover:bg-[#A7F3D0] transition-colors"
              >
                {doneCount === 0 ? 'Start Day 0' : `Continue: Day ${next.day}`} <ArrowRight className="size-4" />
              </button>
            )}
          </motion.div>
          <div className="hidden md:flex justify-end shrink-0">
            <RocketIllustration className="w-72 lg:w-88 h-48 lg:h-56" />
          </div>
        </div>

        <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-white/10 relative z-10">
          <StatBox icon={<BookOpen className="w-5 h-5 text-emerald-400" />} label="Lessons">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-xl font-black text-white tracking-tight">{doneCount} / {AIPM_LESSONS.length}</span>
              <span className="text-[11px] text-slate-400 font-medium">{pct}% complete</span>
            </div>
          </StatBox>
          <StatBox icon={<CalendarDays className="w-5 h-5 text-brand-400" />} label="Current week">
            <div className="text-xl font-black text-white tracking-tight">Week {currentWeek}</div>
          </StatBox>
          <StatBox icon={<ListChecks className="w-5 h-5 text-violet-300" />} label="Quizzes passed" tone="bg-[#2E1065] border-violet-500/30">
            <div className="text-xl font-black text-white tracking-tight">{quizzesPassed} / {quizCount}</div>
          </StatBox>
          <StatBox icon={<Hourglass className="w-5 h-5 text-amber-400" />} label="Released so far" tone="bg-[#451A03] border-amber-500/30">
            <div className="text-xl font-black text-white tracking-tight">{AIPM_WEEKS.length} weeks</div>
          </StatBox>
        </motion.div>
      </header>

      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-slate-200/80 pb-5">
          <motion.div variants={item}>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Course <span className="text-brand-600">Weeks</span>
            </h2>
          </motion.div>
          <motion.div variants={item} className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setFilter('all')} className={pill(filter === 'all')}>All Lessons</button>
            {AIPM_WEEKS.map((w) => (
              <button key={w.n} type="button" onClick={() => setFilter(`week-${w.n}`)} className={pill(filter === `week-${w.n}`)}>
                Week {w.n}
              </button>
            ))}
            <button type="button" onClick={() => setFilter('completed')} className={pill(filter === 'completed')}>
              <CheckCircle2 className={`w-3.5 h-3.5 ${filter === 'completed' ? 'text-emerald-400' : 'text-slate-500'}`} />
              <span>Completed ({doneCount})</span>
            </button>
            <button type="button" onClick={() => setFilter('bookmarked')} className={pill(filter === 'bookmarked')}>
              <Bookmark className={`w-3.5 h-3.5 ${filter === 'bookmarked' ? 'fill-amber-400 text-amber-400' : 'text-slate-500'}`} />
              <span>Bookmarked ({bookmarkedCount})</span>
            </button>
          </motion.div>
        </div>

        {shown.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-3xl border border-dashed border-zinc-200 space-y-3">
            <p className="text-zinc-500 font-bold text-base">
              {filter === 'bookmarked' ? 'No bookmarked lessons yet. Click the bookmark icon on any lesson to save it here!' : 'No completed lessons yet.'}
            </p>
            <button type="button" onClick={() => setFilter('all')} className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl">
              View All Lessons
            </button>
          </div>
        ) : grouped ? (
          <div className="space-y-10" key={filter}>
            {weeks.map((w) => (
              <section key={w.n} className="space-y-4" aria-labelledby={`aipm-week-${w.n}`}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-[11px] font-black uppercase tracking-widest text-brand-600">Week {w.n}</span>
                  <h3 id={`aipm-week-${w.n}`} className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">{w.title}</h3>
                  <span className="text-xs font-bold text-slate-400">
                    {AIPM_LESSONS.filter((l) => l.week === w.n && isDone(l.day)).length} of {AIPM_LESSONS.filter((l) => l.week === w.n).length} done
                  </span>
                </div>
                <p className="text-sm text-slate-500 -mt-2">{w.goal}</p>
                {grid(shown.filter((l) => l.week === w.n))}
              </section>
            ))}
            {filter === 'all' && (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 p-6 sm:p-8 text-center space-y-1">
                <p className="text-sm font-black text-slate-900">More weeks are on the way</p>
                <p className="text-xs text-slate-500">
                  Weeks 1 to {AIPM_WEEKS.length} are live. The rest of the {AIPM_TOTAL_DAYS}-day course will be added here.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div key={filter}>{grid(shown)}</div>
        )}
      </div>
    </motion.div>
  );
};
