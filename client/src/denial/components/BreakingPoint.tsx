import React from 'react';

interface Props {
  onReset: () => void;
}

export default function BreakingPoint({ onReset }: Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 text-center p-6">
      <div className="bg-gray-900 text-gray-100 p-8 rounded shadow-lg max-w-lg">
        <p className="mb-4 text-lg font-semibold">You upheld denial 20 times. But genocide doesn't wait for semantics.</p>
        <button
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          onClick={onReset}
        >
          Reflect & Restart
        </button>
      </div>
    </div>
  );
}
