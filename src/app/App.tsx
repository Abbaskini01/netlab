import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { LearnPage } from '../features/learn/LearnPage.tsx';
import { TopicLessonPage } from '../features/learn/TopicLessonPage.tsx';
import { PracticePage } from '../features/practice/PracticePage.tsx';
import { AppShell } from './AppShell.tsx';
import { HomePage } from './HomePage.tsx';
import { SectionStubPage } from './SectionStubPage.tsx';

export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:module/:topic" element={<TopicLessonPage />} />
          <Route
            path="/labs"
            element={
              <SectionStubPage
                title="Labs"
                subtitle="Deterministic, interactive protocol simulations."
                emptyTitle="Simulations arrive in Phases 3 and 4"
                emptyDescription="Eight core simulations (TCP, DNS, CRC, ARQ, Subnetting, DVR, LSR, Encapsulation) will run here."
              />
            }
          />
          <Route
            path="/real-world"
            element={
              <SectionStubPage
                title="Real World"
                subtitle="How syllabus protocols appear in production systems."
                emptyTitle="Engineering notes arrive with each simulation"
                emptyDescription="Short practical notes connecting each protocol to real-world systems will appear here."
              />
            }
          />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
