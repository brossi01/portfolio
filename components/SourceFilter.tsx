'use client';

interface SourceFilterProps {
  selectedSources: string[];
  onSourceChange: (sources: string[]) => void;
}

const AVAILABLE_SOURCES = [
  { id: 'the-wall-street-journal', name: 'WSJ' },
  { id: 'the-new-york-times', name: 'NYT' },
  { id: 'bloomberg', name: 'Bloomberg' },
  { id: 'reuters', name: 'Reuters' },
  { id: 'associated-press', name: 'AP' },
  { id: 'cnn', name: 'CNN' },
  { id: 'bbc-news', name: 'BBC' },
  { id: 'the-washington-post', name: 'Washington Post' },
  { id: 'financial-times', name: 'FT' },
  { id: 'cnbc', name: 'CNBC' }
];

export default function SourceFilter({ selectedSources, onSourceChange }: SourceFilterProps) {
  const toggleSource = (sourceId: string) => {
    if (selectedSources.includes(sourceId)) {
      onSourceChange(selectedSources.filter(s => s !== sourceId));
    } else {
      onSourceChange([...selectedSources, sourceId]);
    }
  };

  const selectAll = () => {
    onSourceChange(AVAILABLE_SOURCES.map(s => s.id));
  };

  const clearAll = () => {
    onSourceChange([]);
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-700">Filter by Source</h3>
        <div className="flex gap-2">
          <button
            onClick={selectAll}
            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            Select All
          </button>
          <span className="text-gray-300">|</span>
          <button
            onClick={clearAll}
            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {AVAILABLE_SOURCES.map(source => (
          <button
            key={source.id}
            onClick={() => toggleSource(source.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedSources.includes(source.id)
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {source.name}
          </button>
        ))}
      </div>
    </div>
  );
}
