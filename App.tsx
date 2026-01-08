
import React, { useState } from 'react';
import NameInput from './components/NameInput';
import Lottery from './components/Lottery';
import Grouping from './components/Grouping';
import { UsersIcon, TicketIcon, GroupIcon } from './components/icons';

type ActiveTab = 'lottery' | 'grouping';

const App: React.FC = () => {
  const [names, setNames] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('lottery');

  const handleNamesUpdate = (newNames: string[]) => {
    setNames(newNames);
  };

  const TabButton = ({
    tabName,
    label,
    icon,
  }: {
    tabName: ActiveTab;
    label: string;
    icon: React.ReactNode;
  }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-slate-900 ${
        activeTab === tabName
          ? 'bg-indigo-600 text-white'
          : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <header className="bg-slate-800/50 border-b border-slate-700 shadow-md">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <UsersIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">HR Tools</h1>
          </div>
          <p className="text-slate-400 text-sm sm:text-base">Lucky Draw & Random Grouping</p>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
             <NameInput onNamesUpdate={handleNamesUpdate} />
          </div>

          <div className="lg:col-span-2 bg-slate-800 rounded-xl shadow-lg overflow-hidden">
            <div className="flex border-b border-slate-700">
              <TabButton tabName="lottery" label="Lucky Draw" icon={<TicketIcon className="h-5 w-5" />} />
              <TabButton tabName="grouping" label="Auto Grouping" icon={<GroupIcon className="h-5 w-5" />} />
            </div>
            <div className="p-6 md:p-8">
              {activeTab === 'lottery' ? (
                <Lottery names={names} />
              ) : (
                <Grouping names={names} />
              )}
            </div>
          </div>
        </div>
      </main>
      <footer className="text-center py-6 text-slate-500 text-sm">
        <p>Built for HR professionals with ♥</p>
      </footer>
    </div>
  );
};

export default App;
