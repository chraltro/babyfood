import { useState } from 'react';
import RecommendationBadge from './RecommendationBadge';
import { getRecommendation, findSafeAge } from '../utils/getRecommendation';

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

export default function FoodResult({ food, babyAgeMonths, countryId, guidelinesData, onClose }) {
  const [showDetails, setShowDetails] = useState(false);

  const guideline = getRecommendation(food.id, babyAgeMonths, countryId, guidelinesData);
  const country = guidelinesData.countries[countryId];
  const safeAge = findSafeAge(food, countryId);

  const isSafe = guideline && ['allowed', 'recommended'].includes(guideline.recommendation);
  const isLimited = guideline && ['allowed_limited', 'caution'].includes(guideline.recommendation);
  const isUnsafe = guideline && ['prohibited', 'avoid'].includes(guideline.recommendation);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-gray-50 border-b flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{CATEGORY_ICONS[food.category] || '🍽️'}</span>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{food.name_en}</h2>
            <p className="text-sm text-gray-500">{food.category}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-200 rounded-full transition-colors"
          aria-label="Close"
        >
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Main content */}
      <div className="p-6 space-y-6">
        {/* Recommendation badge - center stage */}
        {guideline ? (
          <div className="flex flex-col items-center gap-4 text-center">
            <RecommendationBadge recommendation={guideline.recommendation} />

            <p className="text-lg text-gray-700">
              {isSafe && `Safe for your ${babyAgeMonths}-month-old`}
              {isLimited && `Use with caution for your ${babyAgeMonths}-month-old`}
              {isUnsafe && `Not safe for your ${babyAgeMonths}-month-old`}
            </p>

            {isUnsafe && safeAge !== null && (
              <p className="text-gray-600">
                Safe from: <span className="font-semibold text-green-600">{safeAge} months</span>
              </p>
            )}
            {isUnsafe && safeAge === null && (
              <p className="text-gray-600">
                Not recommended for infants and young children
              </p>
            )}
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-gray-500">
              No guidelines available for {country?.name || countryId}
            </p>
          </div>
        )}

        {/* Quantity limits */}
        {guideline?.max_quantity_value && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center gap-2 text-blue-800">
              <span className="text-xl">📏</span>
              <span className="font-medium">
                Maximum: {guideline.max_quantity_value} {guideline.max_quantity_unit}
                {guideline.max_quantity_frequency === 'per_day' && ' per day'}
              </span>
            </div>
          </div>
        )}

        {/* Preparation notes */}
        {guideline?.preparation_notes && (
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
            <div className="flex items-start gap-2 text-purple-800">
              <span className="text-xl">👨‍🍳</span>
              <div>
                <span className="font-medium">Preparation: </span>
                <span>{guideline.preparation_notes}</span>
              </div>
            </div>
          </div>
        )}

        {/* Safety warning */}
        {guideline?.safety_warning && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-start gap-2 text-red-800">
              <span className="text-xl">⚠️</span>
              <div>
                <span className="font-semibold">Warning: </span>
                <span>{guideline.safety_warning}</span>
              </div>
            </div>
          </div>
        )}

        {/* Details toggle */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full flex items-center justify-center gap-2 text-gray-600 hover:text-gray-800 py-2"
        >
          <span>{showDetails ? 'Hide details' : 'Show more details'}</span>
          <svg
            className={`w-5 h-5 transition-transform ${showDetails ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Expanded details */}
        {showDetails && guideline && (
          <div className="space-y-4 pt-4 border-t">
            {guideline.rationale && (
              <div>
                <h3 className="font-medium text-gray-700 mb-1">Rationale</h3>
                <p className="text-gray-600">{guideline.rationale}</p>
              </div>
            )}

            <div>
              <h3 className="font-medium text-gray-700 mb-1">Source</h3>
              <a
                href={guideline.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline"
              >
                <span>{country?.authority}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Age timeline */}
            <AgeTimeline food={food} countryId={countryId} currentAge={babyAgeMonths} />
          </div>
        )}
      </div>
    </div>
  );
}

function AgeTimeline({ food, countryId, currentAge }) {
  const guidelines = food.guidelines[countryId];
  if (!guidelines || guidelines.length === 0) return null;

  // Sort guidelines by min_age
  const sorted = [...guidelines].sort((a, b) => (a.min_age_months || 0) - (b.min_age_months || 0));

  const AGE_RANGES = [
    { min: 0, max: 4, label: '0-4 months' },
    { min: 4, max: 6, label: '4-6 months' },
    { min: 6, max: 12, label: '6-12 months' },
    { min: 12, max: 24, label: '12-24 months' },
    { min: 24, max: 60, label: '2-5 years' }
  ];

  return (
    <div>
      <h3 className="font-medium text-gray-700 mb-3">Age Timeline</h3>
      <div className="space-y-2">
        {AGE_RANGES.map((range) => {
          // Find applicable guideline for this age range
          const applicable = sorted.find(g =>
            (g.min_age_months === null || g.min_age_months <= range.min) &&
            (g.max_age_months === null || g.max_age_months > range.min)
          );

          const isCurrent = currentAge >= range.min && currentAge < range.max;
          const recommendation = applicable?.recommendation || 'unknown';

          return (
            <div
              key={range.label}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                isCurrent ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
              }`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${getTimelineColor(recommendation)}`}>
                {getTimelineIcon(recommendation)}
              </span>
              <span className={`flex-1 ${isCurrent ? 'font-medium' : ''}`}>{range.label}</span>
              <span className="text-sm text-gray-500">{getTimelineLabel(recommendation)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getTimelineColor(recommendation) {
  switch (recommendation) {
    case 'allowed':
    case 'recommended':
      return 'bg-green-500 text-white';
    case 'allowed_limited':
    case 'caution':
      return 'bg-yellow-500 text-white';
    case 'avoid':
      return 'bg-orange-500 text-white';
    case 'prohibited':
      return 'bg-red-500 text-white';
    default:
      return 'bg-gray-300 text-white';
  }
}

function getTimelineIcon(recommendation) {
  switch (recommendation) {
    case 'allowed':
    case 'recommended':
      return '✓';
    case 'allowed_limited':
    case 'caution':
      return '!';
    case 'avoid':
    case 'prohibited':
      return '✕';
    default:
      return '?';
  }
}

function getTimelineLabel(recommendation) {
  switch (recommendation) {
    case 'allowed':
      return 'Safe';
    case 'recommended':
      return 'Recommended';
    case 'allowed_limited':
      return 'Limited';
    case 'caution':
      return 'Caution';
    case 'avoid':
      return 'Avoid';
    case 'prohibited':
      return 'Not safe';
    default:
      return 'Unknown';
  }
}
