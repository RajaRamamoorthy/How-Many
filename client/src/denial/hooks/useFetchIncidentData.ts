import { useState, useEffect } from 'react';
import type { Incident } from '../types';

export function useFetchIncidentData() {
  const [incidents, setIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    fetch('/src/denial/api/incidents.json')
      .then((r) => r.json())
      .then(setIncidents)
      .catch((err) => {
        console.error('Failed to load incidents', err);
      });
  }, []);

  return incidents;
}
