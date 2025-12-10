/**
 * Get the recommendation for a specific food item based on baby's age and country
 * @param {string} foodId - The food item ID
 * @param {number} babyAgeMonths - Baby's age in months
 * @param {string} countryId - Country code (NO, DK, UK, US)
 * @param {object} guidelinesData - The full guidelines data object
 * @returns {object|null} - The matching guideline or null
 */
export function getRecommendation(foodId, babyAgeMonths, countryId, guidelinesData) {
  const food = guidelinesData.foods.find(f => f.id === foodId);
  if (!food || !food.guidelines[countryId]) return null;

  const countryGuidelines = food.guidelines[countryId];

  // Sort by min_age_months descending to get most specific match first
  const sorted = [...countryGuidelines].sort((a, b) =>
    (b.min_age_months || 0) - (a.min_age_months || 0)
  );

  // Find the guideline that applies to this age
  return sorted.find(g =>
    (g.min_age_months === null || g.min_age_months <= babyAgeMonths) &&
    (g.max_age_months === null || g.max_age_months > babyAgeMonths)
  );
}

/**
 * Calculate baby's age in months from birth date
 * @param {Date} birthDate - Baby's birth date
 * @returns {number} - Age in months (floored)
 */
export function calculateAgeInMonths(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);

  let months = (today.getFullYear() - birth.getFullYear()) * 12;
  months += today.getMonth() - birth.getMonth();

  // If we haven't reached the day of the month yet, subtract one month
  if (today.getDate() < birth.getDate()) {
    months--;
  }

  return Math.max(0, months);
}

/**
 * Search foods by name or alias
 * @param {string} query - Search query
 * @param {array} foods - Array of food items
 * @returns {array} - Matching food items
 */
export function searchFoods(query, foods) {
  if (!query || query.trim().length === 0) return [];

  const lowerQuery = query.toLowerCase().trim();

  return foods.filter(food => {
    // Check main name
    if (food.name_en.toLowerCase().includes(lowerQuery)) return true;

    // Check aliases
    if (food.common_aliases && food.common_aliases.some(alias =>
      alias.toLowerCase().includes(lowerQuery)
    )) return true;

    return false;
  });
}

/**
 * Get recommendation status info (for display)
 * @param {string} recommendation - The recommendation type
 * @param {object} recommendationTypes - Mapping of types to display info
 * @returns {object} - Display info with label, color, isSafe flags
 */
export function getRecommendationStatus(recommendation, recommendationTypes) {
  const info = recommendationTypes[recommendation] || {
    label: 'Unknown',
    color: 'gray',
    icon: 'question'
  };

  const isSafe = ['allowed', 'recommended'].includes(recommendation);
  const isLimited = ['allowed_limited', 'caution'].includes(recommendation);
  const isUnsafe = ['prohibited', 'avoid'].includes(recommendation);

  return {
    ...info,
    recommendation,
    isSafe,
    isLimited,
    isUnsafe
  };
}

/**
 * Find when a food becomes safe for a given country
 * @param {object} food - Food item with guidelines
 * @param {string} countryId - Country code
 * @returns {number|null} - Age in months when safe, or null if never safe
 */
export function findSafeAge(food, countryId) {
  if (!food.guidelines[countryId]) return null;

  const guidelines = food.guidelines[countryId];
  const safeGuideline = guidelines.find(g =>
    ['allowed', 'recommended', 'allowed_limited'].includes(g.recommendation)
  );

  return safeGuideline ? safeGuideline.min_age_months : null;
}
