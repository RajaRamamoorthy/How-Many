// Enhanced satirical message system with progressive stage mechanics

// Stage-based button text for progressive mechanics
export function getStageButtonText(currentCount: number, maxClicks: number = 20, t?: any): string {
  const progress = currentCount / maxClicks;
  
  if (!t) {
    // Fallback to English if no translation function provided
    if (progress < 0.1) {
      return "Still Not Genocide";
    } else if (progress < 0.3) {
      return "Keep Dismissing";
    } else if (progress < 0.6) {
      return "Almost Acceptable";
    } else if (progress < 1.0) {
      return "One More Mass Grave?";
    } else {
      return "CLASSIFICATION COMPLETE";
    }
  }
  
  if (progress < 0.1) {
    return t('denialConsole.buttons.stillNot');
  } else if (progress < 0.3) {
    return t('denialConsole.buttons.keepDismissing');
  } else if (progress < 0.6) {
    return t('denialConsole.buttons.almostAcceptable');
  } else if (progress < 1.0) {
    return t('denialConsole.buttons.oneMassGrave');
  } else {
    return t('denialConsole.buttons.complete');
  }
}

// Get stage-based visual effects
export function getStageEffects(currentCount: number, maxClicks: number = 20): {
  stage: number;
  darkeningLevel: number;
  glowEffect: boolean;
  crackEffect: boolean;
  sirenSound: boolean;
  bloodRedToast: boolean;
} {
  const progress = currentCount / maxClicks;
  
  if (progress >= 1.0) {
    return { stage: 6, darkeningLevel: 9, glowEffect: true, crackEffect: true, sirenSound: true, bloodRedToast: true };
  } else if (progress >= 0.9) {
    return { stage: 5, darkeningLevel: 8, glowEffect: true, crackEffect: true, sirenSound: true, bloodRedToast: true };
  } else if (progress >= 0.6) {
    return { stage: 4, darkeningLevel: 6, glowEffect: true, crackEffect: true, sirenSound: false, bloodRedToast: false };
  } else if (progress >= 0.3) {
    return { stage: 3, darkeningLevel: 3, glowEffect: true, crackEffect: false, sirenSound: false, bloodRedToast: false };
  } else if (progress >= 0.1) {
    return { stage: 2, darkeningLevel: 1, glowEffect: true, crackEffect: false, sirenSound: false, bloodRedToast: false };
  } else {
    return { stage: 1, darkeningLevel: 0, glowEffect: false, crackEffect: false, sirenSound: false, bloodRedToast: false };
  }
}

export async function getSatiricalMessage(currentCount: number, maxClicks: number = 20): Promise<string> {
  // Static messages with stage progression
  const progression = currentCount / maxClicks;
  const staticMessages = getStaticFallbackMessages();
  
  if (progression >= 1) {
    return staticMessages[staticMessages.length - 1];
  } else if (progression > 0.9) {
    // Exclude the last two (ERROR/ALERT) lines: they belong to the collapse only
    const endMessages = staticMessages.slice(-5, -2);
    return endMessages[Math.floor(Math.random() * endMessages.length)];
  } else if (progression > 0.6) {
    const midMessages = staticMessages.slice(10, 15);
    return midMessages[Math.floor(Math.random() * midMessages.length)];
  } else if (progression > 0.3) {
    const earlyMessages = staticMessages.slice(5, 10);
    return earlyMessages[Math.floor(Math.random() * earlyMessages.length)];
  } else {
    const initialMessages = staticMessages.slice(0, 5);
    return initialMessages[Math.floor(Math.random() * initialMessages.length)];
  }
}

function getStaticFallbackMessages(): string[] {
  return [
    // 0-4: bureaucratic doubt
    "Source: the Hamas-run health ministry. Figure marked unverified.",
    "We are deeply concerned. Concern has been logged.",
    "This is a complex conflict. Please avoid oversimplifying.",
    "Every state has the right to defend itself. Filed under defence.",
    "We do not comment on ongoing operations.",
    // 5-9: deflection
    "Human shields. Evidence to follow.",
    "Famine reclassified as 'food insecurity'. Much less alarming.",
    "Intent statements were taken out of context. Context pending.",
    "The people doing the counting are now under investigation.",
    "Let's not get into numbers. Numbers are divisive.",
    // 10-14: open absurdity
    "We investigated ourselves and found no wrongdoing. Again.",
    "Every hospital is a command centre. Evidence still to follow.",
    "Not genocide. A large number of isolated incidents.",
    "'Genocide' has been sent to legal for a softer word.",
    "Ceasefire renamed 'humanitarian pause'. Pause also paused.",
    // 15-17: last click before collapse
    "It's complicated. It will stay complicated for as long as needed.",
    "The dead are now 'unverified'. The ledger balances.",
    "Is it genocide? History will decide, once it is safely over.",
    // 18-19: collapse only
    "ERROR: No euphemism remaining. Classification threshold exceeded.",
    "ALERT: Denial protocol has failed. Nothing left to reclassify."
  ];
}