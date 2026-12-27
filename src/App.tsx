import { useState } from 'react';
import { BookOpen, FileText, History, Settings, Sparkles } from 'lucide-react';

export default function App() {
  const [page, setPage] = useState('Home');

  const pages = [
    { name: 'Home', icon: BookOpen },
    { name: 'Create Notes', icon: Sparkles },
    { name: 'Library', icon: FileText },
    { name: 'History', icon: History },
    { name: 'Settings', icon: Settings }
  ];

  return (
    <main className="app">
      <header className="header">
        <h1>🐨 Study Koala</h1>
        <span>AI Notes Maker</span>
      </header>

      <nav className="nav">
        {pages.map(({ name, icon: Icon }) => (
          <button key={name} onClick={() => setPage(name)}>
            <Icon size={18} /> {name}
          </button>
        ))}
      </nav>

      <section className="content">
        <p className="tag">YOUR SMART STUDY COMPANION</p>
        <h2>{page === 'Home' ? 'Every Lecture. Better Notes.' : page}</h2>
        <p>Transform lecture transcripts into organized study notes.</p>

        {page === 'Create Notes' && (
          <textarea placeholder="Paste your lecture transcript here..." />
        )}

        <button className="primary" onClick={() => setPage('Create Notes')}>
          <Sparkles size={18} /> Create AI Notes
        </button>
      </section>
    </main>
  );
}
