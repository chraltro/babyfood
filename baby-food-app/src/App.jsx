import { useState, useEffect } from 'react';
import { useGuidelines, useBabyProfile } from './hooks/useGuidelines';
import AgeSelector from './components/AgeSelector';
import CountrySelector from './components/CountrySelector';
import FoodSearch from './components/FoodSearch';
import FoodResult from './components/FoodResult';
import Disclaimer, { FooterDisclaimer } from './components/Disclaimer';

function App() {
  const { data, loading, error } = useGuidelines();
  const { profile, saveProfile } = useBabyProfile();

  const [step, setStep] = useState(profile ? 'search' : 'age');
  const [babyAge, setBabyAge] = useState(profile?.age || null);
  const [country, setCountry] = useState(profile?.country || null);
  const [selectedFood, setSelectedFood] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showDisclaimer, setShowDisclaimer] = useState(() => {
    return !localStorage.getItem('disclaimerAccepted');
  });

  // Update step when profile is loaded
  useEffect(() => {
    if (profile && profile.age !== null && profile.country) {
      setBabyAge(profile.age);
      setCountry(profile.country);
      setStep('search');
    }
  }, [profile]);

  const handleAcceptDisclaimer = () => {
    localStorage.setItem('disclaimerAccepted', 'true');
    setShowDisclaimer(false);
  };

  const handleAgeNext = () => {
    if (babyAge !== null) {
      setStep('country');
    }
  };

  const handleCountryNext = () => {
    if (country) {
      saveProfile({ age: babyAge, country });
      setStep('search');
    }
  };

  const handleEditProfile = () => {
    setStep('age');
    setSelectedFood(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">🍼</div>
          <p className="text-gray-600">Loading guidelines...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md text-center">
          <span className="text-4xl mb-4 block">&#10060;</span>
          <h2 className="text-lg font-semibold text-red-800 mb-2">Failed to load data</h2>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {showDisclaimer && <Disclaimer onAccept={handleAcceptDisclaimer} />}

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍼</span>
            <h1 className="text-lg font-bold text-gray-800">Baby Food Guide</h1>
          </div>

          {step === 'search' && (
            <button
              onClick={handleEditProfile}
              className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <span className="font-medium">{babyAge}mo</span>
              <span className="text-gray-400">|</span>
              <span>{data.countries[country]?.name}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-lg mx-auto px-4 py-6">
        {/* Age selection step */}
        {step === 'age' && (
          <div className="space-y-8">
            <div className="text-center">
              <span className="text-5xl mb-4 block">👶</span>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">How old is your baby?</h2>
              <p className="text-gray-600">We'll show recommendations based on their age</p>
            </div>

            <AgeSelector value={babyAge} onChange={setBabyAge} />

            <button
              onClick={handleAgeNext}
              disabled={babyAge === null}
              className="w-full bg-blue-600 text-white font-semibold py-4 px-6 rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Continue
            </button>
          </div>
        )}

        {/* Country selection step */}
        {step === 'country' && (
          <div className="space-y-8">
            <div className="text-center">
              <span className="text-5xl mb-4 block">🌍</span>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Where do you live?</h2>
              <p className="text-gray-600">Guidelines vary by country</p>
            </div>

            <CountrySelector
              countries={data.countries}
              value={country}
              onChange={setCountry}
            />

            <div className="flex gap-3">
              <button
                onClick={() => setStep('age')}
                className="flex-1 bg-gray-100 text-gray-700 font-semibold py-4 px-6 rounded-xl hover:bg-gray-200 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleCountryNext}
                disabled={!country}
                className="flex-1 bg-blue-600 text-white font-semibold py-4 px-6 rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Search step */}
        {step === 'search' && (
          <div className="space-y-6">
            {selectedFood ? (
              <FoodResult
                food={selectedFood}
                babyAgeMonths={babyAge}
                countryId={country}
                guidelinesData={data}
                onClose={() => setSelectedFood(null)}
              />
            ) : (
              <>
                <div className="text-center mb-2">
                  <h2 className="text-xl font-bold text-gray-800">What can my baby eat?</h2>
                  <p className="text-gray-600 text-sm">Search for any food or drink</p>
                </div>

                <FoodSearch
                  foods={data.foods}
                  categories={data.categories}
                  onSelectFood={setSelectedFood}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                />

                {/* Quick access foods */}
                <div className="mt-8">
                  <h3 className="text-sm font-medium text-gray-500 mb-3">Common questions</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {['honey', 'cows_milk_drink', 'eggs', 'fruit_juice', 'whole_nuts', 'water'].map(foodId => {
                      const food = data.foods.find(f => f.id === foodId);
                      if (!food) return null;
                      return (
                        <button
                          key={food.id}
                          onClick={() => setSelectedFood(food)}
                          className="text-left px-4 py-3 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                        >
                          <span className="font-medium text-gray-800 text-sm">{food.name_en}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <FooterDisclaimer />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
