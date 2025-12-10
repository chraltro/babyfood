const FLAGS = {
  NO: '🇳🇴',
  DK: '🇩🇰',
  UK: '🇬🇧',
  US: '🇺🇸'
};

export default function CountrySelector({ countries, value, onChange }) {
  if (!countries) return null;

  const countryList = Object.values(countries);

  return (
    <div className="grid grid-cols-2 gap-3">
      {countryList.map((country) => (
        <button
          key={country.id}
          type="button"
          onClick={() => onChange(country.id)}
          className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
            value === country.id
              ? 'border-blue-500 bg-blue-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
          <span className="text-3xl mb-1">{FLAGS[country.id] || '🏳️'}</span>
          <span className="font-medium text-gray-800">{country.name}</span>
          <span className="text-xs text-gray-500">{country.authority}</span>
        </button>
      ))}
    </div>
  );
}
