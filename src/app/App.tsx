import { BrowserRouter, Route, Routes } from 'react-router';

function PlaceholderHome() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-12">
      <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
        NetLab — Phase 0 Skeleton
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        Don&apos;t memorize the network. Run it.
      </h1>
      <p className="mt-4 text-base text-slate-600">
        Interactive Computer Networks laboratory for the VTU syllabus. Project
        foundation is active.
      </p>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<PlaceholderHome />} />
      </Routes>
    </BrowserRouter>
  );
}
