import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CourseHome } from './CourseHome';
import { LessonPage } from './LessonPage';

// The PM → AI PM course, laid out like the 45-day course: a course home with lesson cards, and one page per day.
// Live by default; VITE_AI_PM_COURSE_ENABLED=false switches it off (see lib/featureFlags.ts).

// Pages open at the top when you move between them (the app scrolls inside <main>, not the window).
const ScrollTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    document.querySelector('main')?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
};

const AiPmCourse: React.FC = () => (
  <>
    <ScrollTop />
    <Routes>
      <Route index element={<CourseHome />} />
      <Route path="day/:day" element={<LessonPage />} />
      {/* Old Level 1 / Level 2 URLs and anything else go to the course home. */}
      <Route path="*" element={<Navigate to="/ai-pm" replace />} />
    </Routes>
  </>
);

export default AiPmCourse;
