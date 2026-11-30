import { useEffect } from 'react';
import { useWonderLabStore } from './store/useWonderLabStore';
import { Navbar } from './components/Navbar';
import { ScienceUniverseView } from './components/ScienceUniverseView';
import { VirtualLabView } from './components/VirtualLabView';
import { RealLabView } from './components/RealLabView';
import { MissionsView } from './components/MissionsView';
import { ScienceJournalView } from './components/ScienceJournalView';
import { ParentDashboardView } from './components/ParentDashboardView';

export function App() {
  const { theme, activeSection, setOnlineStatus } = useWonderLabStore();

  // Sync Day / Night mode class onto <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'night') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Monitor online / offline connectivity for offline-first status
  useEffect(() => {
    const handleOnline = () => setOnlineStatus(true);
    const handleOffline = () => setOnlineStatus(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setOnlineStatus]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/70 via-white to-indigo-50/50 text-slate-900 transition-colors duration-300 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/40 dark:text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 pb-16">
        {activeSection === 'universe' && <ScienceUniverseView />}
        {activeSection === 'virtual-lab' && <VirtualLabView />}
        {activeSection === 'real-lab' && <RealLabView />}
        {activeSection === 'missions' && <MissionsView />}
        {activeSection === 'journal' && <ScienceJournalView />}
        {activeSection === 'parent' && <ParentDashboardView />}
      </main>
    </div>
  );
}

export default App;
