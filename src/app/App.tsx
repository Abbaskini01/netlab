import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Button } from '../ui/Button.tsx';
import { Sheet } from '../ui/Sheet.tsx';

function PlaceholderHome() {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-12">
      <p className="text-sm font-medium uppercase tracking-wide text-text-muted">
        NetLab — Phase 1 Primitives Preview
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-text">
        Don&apos;t memorize the network. Run it.
      </h1>
      <p className="mt-4 text-base text-text-muted">
        Interactive Computer Networks laboratory for the VTU syllabus.
      </p>
      <div className="mt-6">
        <Button variant="primary" onClick={() => setSheetOpen(true)}>
          Open inspector preview
        </Button>
      </div>
      <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Packet Inspector Preview">
        <p className="text-sm text-text-muted">
          Header fields and computed values will appear here in Phase 3.
        </p>
        <div className="mt-4">
          <Button variant="secondary" onClick={() => setSheetOpen(false)}>
            Acknowledge
          </Button>
        </div>
      </Sheet>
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
