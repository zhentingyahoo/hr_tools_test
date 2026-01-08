
import React, { useState, useRef, useMemo } from 'react';
import { UploadIcon, ClipboardIcon, SparklesIcon, TestTubeIcon, AlertTriangleIcon } from './icons';

interface NameInputProps {
  onNamesUpdate: (names: string[]) => void;
}

const SAMPLE_NAMES = [
  'Olivia Chen', 'Benjamin Carter', 'Sophia Rodriguez', 'Liam Goldberg',
  'Ava Nguyen', 'Noah Patel', 'Isabella Martinez', 'Lucas Kim',
  'Mia Williams', 'Ethan Jones', 'Amelia Brown', 'Jackson Garcia',
  'Harper Davis', 'Aiden Miller', 'Evelyn Wilson', 'Benjamin Carter'
];


const NameInput: React.FC<NameInputProps> = ({ onNamesUpdate }) => {
  const [text, setText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processedNames = useMemo(() => 
    text
      .split(/[\n,;\s]+/)
      .map(name => name.trim())
      .filter(name => name.length > 0),
    [text]
  );
  
  const { duplicateCount, duplicateNameSet } = useMemo(() => {
    const nameCounts = new Map<string, number>();
    processedNames.forEach(name => {
      nameCounts.set(name, (nameCounts.get(name) || 0) + 1);
    });

    const duplicates = new Set<string>();
    let duplicateEntryCount = 0;
    for (const [name, count] of nameCounts.entries()) {
      if (count > 1) {
        duplicates.add(name);
        duplicateEntryCount++;
      }
    }
    return { duplicateCount: duplicateEntryCount, duplicateNameSet: duplicates };
  }, [processedNames]);


  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
    const newNames = newText.split(/[\n,;\s]+/).map(name => name.trim()).filter(name => name.length > 0);
    onNamesUpdate(newNames);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileText = event.target?.result as string;
        setText(fileText);
        const newNames = fileText.split(/[\n,;\s]+/).map(name => name.trim()).filter(name => name.length > 0);
        onNamesUpdate(newNames);
      };
      reader.readAsText(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveDuplicates = () => {
    const uniqueNames = [...new Set(processedNames)];
    const newText = uniqueNames.join('\n');
    setText(newText);
    onNamesUpdate(uniqueNames);
  }

  const handleUseSampleData = () => {
    const sampleText = SAMPLE_NAMES.join('\n');
    setText(sampleText);
    onNamesUpdate(SAMPLE_NAMES.filter(name => name.trim().length > 0));
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg h-full flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
            <ClipboardIcon className="h-6 w-6 text-indigo-400"/>
            <h2 className="text-xl font-semibold text-white">Name List</h2>
        </div>
        {duplicateCount > 0 && (
            <div className="flex items-center gap-2 text-amber-400 text-sm bg-amber-500/10 px-3 py-1 rounded-full">
                <AlertTriangleIcon className="h-4 w-4" />
                {duplicateCount} duplicate{duplicateCount > 1 ? 's' : ''} found
            </div>
        )}
      </div>

      <p className="text-slate-400 mb-4 text-sm">
        Paste names, or drop a .csv/.txt file anywhere.
      </p>
      
      <textarea
        value={text}
        onChange={handleTextChange}
        placeholder="Alice\nBob, Charlie; David"
        className="w-full h-40 p-3 bg-slate-900 border-2 border-slate-700 rounded-lg text-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-y"
      />

       <div className="flex items-center gap-3 mt-4">
         <button
          onClick={handleUseSampleData}
          className="w-full flex items-center justify-center gap-2 bg-slate-700 text-slate-300 font-semibold py-2 px-4 rounded-lg hover:bg-slate-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-500 focus-visible:ring-offset-slate-900"
        >
          <TestTubeIcon className="h-5 w-5" />
          Sample Data
        </button>
        {duplicateCount > 0 && (
            <button
            onClick={handleRemoveDuplicates}
            className="w-full flex items-center justify-center gap-2 bg-amber-500/80 text-white font-semibold py-2 px-4 rounded-lg hover:bg-amber-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-400 focus-visible:ring-offset-slate-900"
            >
            <SparklesIcon className="h-5 w-5" />
            Remove Duplicates
            </button>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-700 flex flex-col flex-grow min-h-0">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-slate-300">Preview</h3>
            <div className="text-xs font-mono bg-slate-700/50 text-slate-400 px-2 py-1 rounded">
                {processedNames.length} Total Names
            </div>
          </div>
          <div className="flex-grow bg-slate-900 border-2 border-slate-700 rounded-lg p-2 overflow-y-auto">
            {processedNames.length > 0 ? (
                <ul>
                    {processedNames.map((name, index) => {
                        const isDuplicate = duplicateNameSet.has(name);
                        return (
                            <li 
                                key={index} 
                                className={`flex items-center gap-2 px-2 py-1.5 rounded-md ${isDuplicate ? 'text-red-400 bg-red-500/10' : 'text-slate-300'}`}
                            >
                                {isDuplicate && <AlertTriangleIcon className="h-4 w-4 flex-shrink-0" />}
                                <span className="truncate">{name}</span>
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <div className="text-center text-slate-500 text-sm py-4">
                    Your name list will appear here.
                </div>
            )}
          </div>
      </div>


      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".csv, .txt"
        className="hidden"
      />
      <button
        onClick={triggerFileSelect}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-slate-900"
      >
        <UploadIcon className="h-5 w-5" />
        Upload File
      </button>
    </div>
  );
};

export default NameInput;
