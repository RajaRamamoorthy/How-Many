import React, { useState } from 'react';
import { useFetchIncidentData } from '../denial/hooks/useFetchIncidentData';
import { fetchEuphemism } from '../denial/utils/GeminiApi';
import OnboardingModal from '../denial/components/OnboardingModal';
import IncidentCard from '../denial/components/IncidentCard';
import EmpathyCheckpoint from '../denial/components/EmpathyCheckpoint';
import BreakingPoint from '../denial/components/BreakingPoint';
import ActionButtons from '../denial/components/ActionButtons';
import type { Incident } from '../denial/types';

export default function DenialSimulator() {
  const incidents = useFetchIncidentData();
  const [index, setIndex] = useState(0);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showBreaking, setShowBreaking] = useState(false);
  const [classification, setClassification] = useState<string>('');

  const current: Incident | undefined = incidents[index];

  const handleDeny = async () => {
    if (!current) return;
    const line = await fetchEuphemism();
    setClassification(line);
    setTimeout(() => {
      setClassification('');
      const next = index + 1;
      if (next >= 20) {
        setShowBreaking(true);
      } else {
        setIndex(next);
      }
    }, 1200);
  };

  const handleAccept = () => {
    setShowBreaking(true);
  };

  const reset = () => {
    setIndex(0);
    setShowBreaking(false);
    setClassification('');
    setShowOnboarding(true);
  };

  if (showOnboarding) {
    return <OnboardingModal onContinue={() => setShowOnboarding(false)} />;
  }

  if (showBreaking) {
    return <BreakingPoint onReset={reset} />;
  }

  if (!current) {
    return <div className="p-4 text-center text-gray-100">No incidents available.</div>;
  }

  const showCheckpoint = (index + 1) % 5 === 0;

  return (
    <div className="p-4 text-gray-100 max-w-xl mx-auto">
      <IncidentCard incident={current} classification={classification} />
      {showCheckpoint && (
        <EmpathyCheckpoint victimName="Real Victim" victimStory="Data from Tech for Palestine." />
      )}
      <ActionButtons onDeny={handleDeny} onAccept={handleAccept} />
    </div>
  );
}
