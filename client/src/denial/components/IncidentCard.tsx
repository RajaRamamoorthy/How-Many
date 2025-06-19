import React from 'react';
import type { Incident } from '../types';

interface Props {
  incident: Incident;
  classification?: string;
}

export default function IncidentCard({ incident, classification }: Props) {
  return (
    <div className="p-4 bg-gray-700 text-gray-100 rounded shadow mb-4">
      <p className="font-semibold" aria-label="incident-description">{incident.description}</p>
      <p className="text-sm" aria-label="civilian-impact">{incident.civilianImpact}</p>
      {classification && (
        <p className="mt-2 text-red-300" aria-live="polite">{classification}</p>
      )}
    </div>
  );
}
