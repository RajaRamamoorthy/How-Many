import React from 'react';

interface Props {
  onDeny: () => void;
  onAccept: () => void;
  disabled?: boolean;
}

export default function ActionButtons({ onDeny, onAccept, disabled }: Props) {
  return (
    <div className="flex gap-4 mt-4">
      <button
        className="flex-1 px-4 py-2 bg-gray-600 text-white rounded disabled:opacity-50"
        onClick={onDeny}
        disabled={disabled}
      >
        Maintain Denial
      </button>
      <button
        className="px-3 py-2 bg-red-700 text-white rounded"
        onClick={onAccept}
      >
        Classify as Genocide
      </button>
    </div>
  );
}
