import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { AppShell } from './AppShell.tsx';
import { HomePage } from './HomePage.tsx';
import { SectionStubPage } from './SectionStubPage.tsx';

export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/learn"
            element={
              <SectionStubPage
                title="Learn"
                subtitle="Five-module VTU Computer Networks syllabus."
                emptyTitle="Syllabus lessons arrive in Phase 2"
                emptyDescription="All 50 topics and their notes, diagrams, and checks will appear here."
              />
            }
          />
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
          <Route
            path="/practice"
            element={
              <SectionStubPage
                title="Practice"
                subtitle="Multiple-choice and numeric questions with instant explanations."
                emptyTitle="Practice quizzes arrive in Phase 2"
                emptyDescription="Per-topic quizzes and numeric checks will be available here."
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
