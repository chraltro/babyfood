export default function Disclaimer({ onAccept }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl">
        <div className="text-center mb-6">
          <span className="text-4xl">⚕️</span>
          <h2 className="text-xl font-bold text-gray-800 mt-2">Important Notice</h2>
        </div>

        <div className="space-y-4 text-gray-600 text-sm mb-6">
          <p>
            This app provides general information about baby food guidelines based on official
            health authority recommendations from various countries.
          </p>

          <p className="font-medium text-gray-800">
            This is NOT medical advice.
          </p>

          <ul className="list-disc pl-5 space-y-2">
            <li>
              Always consult your pediatrician or healthcare provider before introducing
              new foods to your baby.
            </li>
            <li>
              Every baby is different. Some may have allergies, sensitivities, or special
              needs that require individualized guidance.
            </li>
            <li>
              Guidelines may change over time. We strive to keep information current but
              cannot guarantee real-time accuracy.
            </li>
            <li>
              When in doubt, always err on the side of caution and seek professional advice.
            </li>
          </ul>
        </div>

        <button
          onClick={onAccept}
          className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors"
        >
          I understand, continue
        </button>
      </div>
    </div>
  );
}

export function FooterDisclaimer() {
  return (
    <div className="mt-8 pt-6 border-t text-center text-xs text-gray-500 px-4">
      <p className="mb-2">
        <strong>Disclaimer:</strong> This app provides general information only and is not medical advice.
        Always consult your healthcare provider.
      </p>
      <p>
        Data sourced from official health authorities.{' '}
        <a href="#" className="text-blue-600 hover:underline">View sources</a>
      </p>
    </div>
  );
}
