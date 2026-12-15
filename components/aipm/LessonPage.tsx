import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Circle, Clock, ListChecks, Play, PlayCircle } from 'lucide-react';
import { AIPM_LESSONS, AIPM_WEEKS } from '../../data/aiPmCourse/course';
import { Article, articleVideos } from './Article';
import { QuizPanel } from './QuizPanel';
import { LessonNotes } from './LessonNotes';
import { useAiPmProgress } from './progress';
import { dayPath } from './CourseHome';

// One day's lesson. Layout follows the owner's reference (2026-11-14) and the 45-day course (LessonDetail): top bar with
// Bookmark, Mark Done and day arrows; big video player above the text; on the right, Course material (video cards),
// Personal notes, then the optional quiz as a collapsed section.


// Same pattern as the 45-day course (LessonDetail): one big player above the text, and the Course material cards
// pick which video plays in it.
const VideoCard: React.FC<{ id: string; title: string; active: boolean; done: boolean; onPlay: () => void; onToggle: () => void }> = ({ id, title, active, done, onPlay, onToggle }) => (
  <div
    role="button"
    tabIndex={0}
    aria-pressed={active}
    onClick={onPlay}
    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPlay(); } }}
    className={`group w-full flex flex-col gap-2 p-2 rounded-xl border cursor-pointer select-none transition-all ${
      active ? 'bg-brand-50 border-brand-200 ring-2 ring-brand-100' : 'bg-slate-50 border-slate-100 hover:bg-white hover:border-brand-100'
    }`}
  >
    <div className="relative aspect-video rounded-lg overflow-hidden bg-zinc-800">
      <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} className={`w-full h-full object-cover ${active ? 'opacity-80' : 'opacity-60'}`} />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className={`size-8 rounded-full flex items-center justify-center text-white shadow-md transition-all ${active ? 'bg-brand-600 scale-105' : 'bg-black/40 group-hover:bg-brand-600'}`}>
          <Play className="size-3.5 fill-current" />
        </span>
      </span>
      {active && <span className="absolute top-1.5 left-1.5 rounded-md bg-brand-600 px-1.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-white">Now playing</span>}
    </div>
    <p className={`text-xs font-bold leading-tight line-clamp-2 px-0.5 ${active ? 'text-brand-900' : 'text-slate-700'}`}>{title}</p>
    <div className="flex items-center justify-between gap-2 px-0.5">
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Video lesson</span>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onToggle(); }}
        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-bold border ${
          done ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-slate-500 hover:text-brand-600 bg-white border-slate-200'
        }`}
      >
        {done ? <CheckCircle2 className="size-3" /> : <Circle className="size-3" />} {done ? 'Completed' : 'Mark complete'}
      </button>
    </div>
  </div>
);

const VideoPlayer: React.FC<{ id: string; title: string; autoplay: boolean; done: boolean; onToggle: () => void }> = ({ id, title, autoplay, done, onToggle }) => (
  <section aria-label="Video player" className="bg-zinc-900 rounded-2xl overflow-hidden shadow-lg border border-zinc-800">
    <div className="bg-zinc-800/50 px-3 py-2 flex items-center justify-between gap-2 border-b border-zinc-700/50">
      <p className="min-w-0 flex items-center gap-1.5 text-[11px] font-black text-zinc-400 uppercase tracking-widest">
        <span className="size-2 rounded-full bg-red-500 shrink-0" /> <span className="truncate">{title}</span>
      </p>
      <button
        type="button"
        onClick={onToggle}
        className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${
          done ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700'
        }`}
      >
        <CheckCircle2 className="size-3.5" /> {done ? 'Video completed' : 'Mark video complete'}
      </button>
    </div>
    <div className="aspect-video w-full">
      <iframe
        key={id}
        src={`https://www.youtube.com/embed/${id}${autoplay ? '?autoplay=1' : ''}`}
        title={title}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  </section>
);


export const LessonPage: React.FC = () => {
  const { day } = useParams();
  const idx = AIPM_LESSONS.findIndex((l) => String(l.day) === day);
  if (idx < 0) return <Navigate to="/ai-pm" replace />;
  return <Lesson key={idx} idx={idx} />;
};

const Lesson: React.FC<{ idx: number }> = ({ idx }) => {
  const { progress, isDone, isBookmarked, quizPassed, passQuiz, toggleDone, toggleBookmark, toggleVideo } = useAiPmProgress();
  const l = AIPM_LESSONS[idx];
  const week = AIPM_WEEKS.find((w) => w.n === l.week);
  const weekLessons = AIPM_LESSONS.filter((x) => x.week === l.week);
  const prev = AIPM_LESSONS[idx - 1];
  const next = AIPM_LESSONS[idx + 1];
  const done = isDone(l.day);
  const bookmarked = isBookmarked(l.day);
  const passed = quizPassed(l.day);
  const videos = articleVideos(l.body);
  const pos = weekLessons.findIndex((x) => x.day === l.day);
  // First video is loaded (not playing) when the page opens; picking a card plays that one.
  const [current, setCurrent] = useState<{ id: string; autoplay: boolean } | null>(null);
  const active = videos.find((v) => v.id === current?.id) ?? videos[0];
  const play = (id: string) => setCurrent({ id, autoplay: true });
  const videoKey = (id: string) => `${l.day}:${id}`;
  const courseMaterial = (cls: string) =>
    videos.length > 0 && (
      <section aria-label="Course material" className={`rounded-2xl border border-slate-200 bg-white shadow-sm p-4 space-y-3 ${cls}`}>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5"><BookOpen className="size-4 text-brand-600" /> Course Material</h2>
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-100 rounded-md px-1.5 py-0.5">
            {videos.length} {videos.length === 1 ? 'item' : 'items'}
          </span>
        </div>
        {videos.map((v) => (
          <VideoCard key={v.id} id={v.id} title={v.title} active={v.id === active?.id} done={!!progress.videosDone[videoKey(v.id)]} onPlay={() => play(v.id)} onToggle={() => toggleVideo(videoKey(v.id))} />
        ))}
      </section>
    );
  const navBtn = 'size-8 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900';
  return (
    <div className="px-3 md:px-5 py-4 md:py-6 max-w-[1280px] mx-auto space-y-5 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/ai-pm" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900">
          <ArrowLeft className="size-3.5" /> PM → AI PM · Week {l.week}: {week?.title}
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleBookmark(l.day)}
            aria-pressed={bookmarked}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border text-xs font-black ${
              bookmarked ? 'border-amber-300 bg-amber-50 text-amber-800' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            }`}
          >
            <Bookmark className={`size-3.5 ${bookmarked ? 'fill-amber-500 text-amber-600' : ''}`} /> {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
          <button
            type="button"
            onClick={() => toggleDone(l.day)}
            aria-pressed={done}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-black ${
              done ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-[#064E3B] text-white hover:bg-[#065F46]'
            }`}
          >
            <CheckCircle2 className="size-3.5" /> {done ? 'Done' : 'Mark Done'}
          </button>
          <div className="inline-flex items-center h-9 rounded-xl border border-slate-200 bg-white px-0.5">
            {prev ? (
              <Link to={dayPath(prev.day)} className={navBtn} aria-label={`Previous: Day ${prev.day}`}><ChevronLeft className="size-4" /></Link>
            ) : <span className={`${navBtn} opacity-30`}><ChevronLeft className="size-4" /></span>}
            <span className="px-1.5 text-[11px] font-black uppercase tracking-widest text-slate-600">Day {l.day}</span>
            {next ? (
              <Link to={dayPath(next.day)} className={navBtn} aria-label={`Next: Day ${next.day}`}><ChevronRight className="size-4" /></Link>
            ) : <span className={`${navBtn} opacity-30`}><ChevronRight className="size-4" /></span>}
          </div>
        </div>
      </div>

      <header className="space-y-3 max-w-3xl">
        <p className="text-[11px] font-black uppercase tracking-widest text-brand-600">Week {l.week} · Day {l.day}</p>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">{l.title}</h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-slate-500">
          <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> About {l.minutes} min read</span>
          {videos.length > 0 && <span className="inline-flex items-center gap-1"><PlayCircle className="size-3.5" /> {videos.length} {videos.length === 1 ? 'video' : 'videos'}</span>}
          <span>Lesson {pos + 1} of {weekLessons.length} this week</span>
        </div>
        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full bg-brand-600 rounded-full transition-all" style={{ width: `${(weekLessons.filter((x) => isDone(x.day)).length / weekLessons.length) * 100}%` }} />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div className="min-w-0 space-y-4">
          {active && (
            <VideoPlayer
              id={active.id}
              title={active.title}
              autoplay={!!current?.autoplay && current.id === active.id}
              done={!!progress.videosDone[videoKey(active.id)]}
              onToggle={() => toggleVideo(videoKey(active.id))}
            />
          )}
          {courseMaterial('lg:hidden')}
          <article className="rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-8">
            <Article source={l.body} skipHeading={l.title} hideVideos />
          </article>
        </div>
        <aside className="space-y-4">
          {courseMaterial('hidden lg:block')}
          <LessonNotes lessonId={`day-${l.day}`} subtitle={`Day ${l.day} takeaways`} />
          {l.quiz && (
            <details className="group rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <summary className="list-none cursor-pointer px-4 py-3 flex items-center justify-between gap-2 hover:bg-slate-50">
                <span className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <ListChecks className="size-4 text-violet-600" /> Quiz
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">optional</span>
                </span>
                <span className="flex items-center gap-2 text-xs font-bold">
                  <span className={passed ? 'text-emerald-700' : 'text-slate-500'}>{passed ? 'Passed ✓' : `${l.quiz.length} questions`}</span>
                  <ChevronDown className="size-4 text-slate-400 transition-transform group-open:rotate-180" />
                </span>
              </summary>
              <div className="border-t border-slate-100">
                <QuizPanel quiz={l.quiz} passed={passed} onPass={() => passQuiz(l.day)} bare />
              </div>
            </details>
          )}
        </aside>
      </div>

      <nav className="flex items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
        {prev ? (
          <Link to={dayPath(prev.day)} className="text-xs font-bold text-slate-500 hover:text-slate-900 inline-flex items-center gap-1.5">
            <ArrowLeft className="size-3.5" /> Day {prev.day}
          </Link>
        ) : <span />}
        {next ? (
          <Link to={dayPath(next.day)} className="text-xs font-black text-brand-700 hover:text-brand-900 inline-flex items-center gap-1.5">
            Day {next.day}: {next.title} <ArrowRight className="size-3.5" />
          </Link>
        ) : (
          <Link to="/ai-pm" className="text-xs font-black text-brand-700 hover:text-brand-900 inline-flex items-center gap-1.5">
            Back to the course <ArrowRight className="size-3.5" />
          </Link>
        )}
      </nav>
    </div>
  );
};
