import { useState, useEffect, useRef } from 'react';
import { searchFoods } from '../utils/getRecommendation';

const CATEGORY_ICONS = {
  dairy: '🥛',
  drinks: '🥤',
  proteins: '🥩',
  grains: '🌾',
  fruits: '🍎',
  vegetables: '🥬',
  sweeteners: '🍯',
  nuts_seeds: '🥜',
  allergens: '⚠️',
  other: '📦'
};

export default function FoodSearch({ foods, categories, onSelectFood, selectedCategory, onCategoryChange }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  useEffect(() => {
    if (query.length > 0) {
      let filtered = searchFoods(query, foods);
      if (selectedCategory) {
        filtered = filtered.filter(f => f.category === selectedCategory);
      }
      setResults(filtered);
      setShowResults(true);
    } else {
      setResults([]);
      setShowResults(false);
    }
  }, [query, foods, selectedCategory]);

  // Close results when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target) &&
        resultsRef.current &&
        !resultsRef.current.contains(event.target)
      ) {
        setShowResults(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (food) => {
    onSelectFood(food);
    setQuery('');
    setShowResults(false);
  };

  return (
    <div className="space-y-4">
      {/* Search input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 0 && setShowResults(true)}
          placeholder="Search for a food or drink..."
          className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none shadow-sm"
        />

        {/* Results dropdown */}
        {showResults && results.length > 0 && (
          <div
            ref={resultsRef}
            className="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-lg border border-gray-200 max-h-80 overflow-y-auto"
          >
            {results.map((food) => (
              <button
                key={food.id}
                onClick={() => handleSelect(food)}
                className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 text-left"
              >
                <span className="text-2xl">{CATEGORY_ICONS[food.category] || '🍽️'}</span>
                <div>
                  <div className="font-medium text-gray-800">{food.name_en}</div>
                  <div className="text-sm text-gray-500">{getCategoryName(food.category, categories)}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {showResults && query.length > 0 && results.length === 0 && (
          <div className="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-lg border border-gray-200 p-4 text-center text-gray-500">
            No foods found matching "{query}"
          </div>
        )}
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          onClick={() => onCategoryChange(null)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            !selectedCategory
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <span>{CATEGORY_ICONS[cat.id] || '📦'}</span>
            <span className="hidden sm:inline">{cat.name_en}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function getCategoryName(categoryId, categories) {
  const cat = categories.find(c => c.id === categoryId);
  return cat ? cat.name_en : categoryId;
}
