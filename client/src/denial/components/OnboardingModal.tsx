import React from 'react';

interface Props {
  onContinue: () => void;
}

export default function OnboardingModal({ onContinue }: Props) {
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70">
      <div className="bg-gray-800 text-gray-100 p-6 rounded shadow max-w-md">
        <h2 className="text-xl font-semibold mb-4">Denial Simulator</h2>
        <p className="mb-4 text-sm">
          This interactive experience demonstrates how language can obscure violence. All incidents are fictionalized but based on real reports. Data sourced from Tech for Palestine.
        </p>
        <button onClick={onContinue} className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Begin
        </button>
      </div>
    </div>
  );
}
