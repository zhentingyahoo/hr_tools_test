
import React, { useState, useEffect } from 'react';
import { ShuffleIcon, DownloadIcon } from './icons';

interface GroupingProps {
  names: string[];
}

const Grouping: React.FC<GroupingProps> = ({ names }) => {
  const [groupSize, setGroupSize] = useState(5);
  const [groups, setGroups] = useState<string[][]>([]);

  useEffect(() => {
    setGroups([]);
  }, [names]);
  
  const handleGenerateGroups = () => {
    if (names.length === 0 || groupSize <= 0) {
      setGroups([]);
      return;
    }

    // Fisher-Yates shuffle
    const shuffledNames = [...names];
    for (let i = shuffledNames.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledNames[i], shuffledNames[j]] = [shuffledNames[j], shuffledNames[i]];
    }

    const newGroups: string[][] = [];
    for (let i = 0; i < shuffledNames.length; i += groupSize) {
      newGroups.push(shuffledNames.slice(i, i + groupSize));
    }
    setGroups(newGroups);
  };

  const handleDownloadCSV = () => {
    if (groups.length === 0) return;

    let csvContent = "data:text/csv;charset=utf-8,Group,Member\n";

    groups.forEach((group, index) => {
        const groupName = `Group ${index + 1}`;
        group.forEach(memberName => {
            csvContent += `${groupName},"${memberName}"\n`;
        });
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "groups.csv");
    document.body.appendChild(link); 
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-slate-900 rounded-lg border border-slate-700">
        <div className="flex items-center gap-2">
            <label htmlFor="group-size" className="font-medium text-slate-300 whitespace-nowrap">
            Members per Group:
            </label>
            <input
            type="number"
            id="group-size"
            value={groupSize}
            onChange={(e) => setGroupSize(Math.max(1, parseInt(e.target.value, 10) || 1))}
            min="1"
            className="w-20 bg-slate-800 border border-slate-600 rounded-md py-2 px-3 text-white text-center focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
        </div>
        <button
          onClick={handleGenerateGroups}
          disabled={names.length === 0}
          className="w-full sm:w-auto flex-grow sm:flex-grow-0 flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed"
        >
          <ShuffleIcon className="h-5 w-5" />
          Generate Groups
        </button>
        <button
          onClick={handleDownloadCSV}
          disabled={groups.length === 0}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-700 text-slate-300 font-semibold py-2 px-6 rounded-lg hover:bg-slate-600 transition-colors disabled:bg-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed"
        >
          <DownloadIcon className="h-5 w-5" />
          Download CSV
        </button>
      </div>

      {groups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((group, index) => (
            <div key={index} className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 transform transition-transform hover:scale-105 hover:border-indigo-500">
              <h3 className="text-lg font-bold text-indigo-400 mb-3">Group {index + 1}</h3>
              <ul className="space-y-2">
                {group.map((name, nameIndex) => (
                  <li key={nameIndex} className="text-slate-300 bg-slate-800 px-3 py-1.5 rounded-md">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
         <div className="text-center py-10 text-slate-500">
            <p>Provide a list of names and click "Generate Groups" to see the results here.</p>
         </div>
      )}
    </div>
  );
};

export default Grouping;
