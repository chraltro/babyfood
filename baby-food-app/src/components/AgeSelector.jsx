import { useState } from 'react';
import { calculateAgeInMonths } from '../utils/getRecommendation';

export default function AgeSelector({ value, onChange }) {
  const [inputType, setInputType] = useState('months'); // 'months' or 'birthdate'
  const [birthDate, setBirthDate] = useState('');
  const [months, setMonths] = useState(value || '');

  const handleMonthsChange = (e) => {
    const val = e.target.value;
    setMonths(val);
    if (val && !isNaN(val)) {
      onChange(parseInt(val, 10));
    }
  };

  const handleBirthDateChange = (e) => {
    const date = e.target.value;
    setBirthDate(date);
    if (date) {
      const age = calculateAgeInMonths(new Date(date));
      setMonths(age);
      onChange(age);
    }
  };

  // Calculate max date (today) for birth date picker
  const today = new Date().toISOString().split('T')[0];
  // Calculate min date (5 years ago) for reasonable range
  const fiveYearsAgo = new Date();
  fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5);
  const minDate = fiveYearsAgo.toISOString().split('T')[0];

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-center">
        <button
          type="button"
          onClick={() => setInputType('months')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            inputType === 'months'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Age in months
        </button>
        <button
          type="button"
          onClick={() => setInputType('birthdate')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            inputType === 'birthdate'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Birth date
        </button>
      </div>

      {inputType === 'months' ? (
        <div className="flex items-center justify-center gap-2">
          <input
            type="number"
            min="0"
            max="60"
            value={months}
            onChange={handleMonthsChange}
            placeholder="0"
            className="w-20 px-4 py-3 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
          />
          <span className="text-gray-600 text-lg">months old</span>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <input
            type="date"
            value={birthDate}
            onChange={handleBirthDateChange}
            max={today}
            min={minDate}
            className="px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
          />
          {birthDate && (
            <p className="text-gray-600">
              That's <span className="font-semibold text-blue-600">{months} months</span> old
            </p>
          )}
        </div>
      )}
    </div>
  );
}
