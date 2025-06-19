import React from 'react';

interface Props {
  victimName: string;
  victimStory: string;
}

export default function EmpathyCheckpoint({ victimName, victimStory }: Props) {
  return (
    <div className="p-4 my-4 bg-gray-800 text-gray-100 rounded" role="alert">
      <h3 className="font-semibold mb-2">{victimName}</h3>
      <p className="mb-2 text-sm">{victimStory}</p>
      <a
        href="https://www.unrwa.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-300 underline"
      >
        Support humanitarian relief
      </a>
    </div>
  );
}
