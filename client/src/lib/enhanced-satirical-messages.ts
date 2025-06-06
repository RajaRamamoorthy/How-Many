// Enhanced satirical message system with Gemini AI integration and progressive stage mechanics

// Stage-based button text for progressive mechanics
export function getStageButtonText(currentCount: number, totalCasualties: number): string {
  const progress = currentCount / totalCasualties;
  
  if (progress < 0.1) {
    return "Still *Not* Genocide";
  } else if (progress < 0.3) {
    return "Honestly? Not Yet.";
  } else if (progress < 0.6) {
    return "We'll Need More";
  } else if (progress < 0.9) {
    return "Almost There…";
  } else {
    return "CLASSIFICATION PENDING";
  }
}

// Get stage-based visual effects
export function getStageEffects(currentCount: number, totalCasualties: number): {
  stage: number;
  darkeningLevel: number;
  glowEffect: boolean;
  crackEffect: boolean;
  sirenSound: boolean;
  bloodRedToast: boolean;
} {
  const progress = currentCount / totalCasualties;
  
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

// Fetch AI-generated satirical messages from Gemini API
async function fetchGeminiQuips(): Promise<string[]> {
  try {
    const response = await fetch('/api/quip');
    if (!response.ok) {
      throw new Error('Gemini API unavailable');
    }
    return await response.json();
  } catch (error) {
    console.warn('Falling back to static messages:', error);
    return [];
  }
}

let geminiQuipsCache: string[] = [];
let lastFetchTime = 0;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export async function getSatiricalMessage(currentCount: number, totalCasualties: number): Promise<string> {
  // Try to use fresh Gemini-generated content once per session
  const now = Date.now();
  if (geminiQuipsCache.length === 0 && (now - lastFetchTime) > CACHE_DURATION) {
    try {
      const freshQuips = await fetchGeminiQuips();
      if (freshQuips.length > 0) {
        geminiQuipsCache = freshQuips;
        lastFetchTime = now;
      }
    } catch (error) {
      console.warn('Gemini API failed, using static content');
    }
  }
  
  // Use Gemini content if available, otherwise fallback to static
  if (geminiQuipsCache.length > 0) {
    return geminiQuipsCache[Math.floor(Math.random() * geminiQuipsCache.length)];
  }
  
  // Fallback to static messages with stage progression
  const progression = currentCount / totalCasualties;
  const staticMessages = getStaticFallbackMessages();
  
  if (progression >= 1) {
    return staticMessages[staticMessages.length - 1];
  } else if (progression > 0.9) {
    const endMessages = staticMessages.slice(-5);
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
    "Statistical anomaly detected. Adjusting parameters...",
    "The focus group found 'genocide' too emotionally charged.",
    "Risk Management categorizes this as 'Tuesday Normal.'",
    "Legal precedent suggests we need more data points.",
    "Perhaps 'ethnic cleansing' is more shareholder-friendly?",
    "The quarterly report shows concerning efficiency trends.",
    "Consultant recommendations pending regulatory approval.",
    "Quality metrics suggest systematic process improvement.",
    "Analytics show this is within operational parameters.",
    "The flowchart loops back to 'Insufficient Data Available.'",
    "Performance indicators show remarkable consistency.",
    "The algorithm lacks sufficient training data.",
    "Regulatory compliance team is 'reviewing options.'",
    "This quarter's KPIs are trending toward... territory.",
    "The methodology paper is still under peer review.",
    "Legal counsel recommends linguistic substitution protocols.",
    "Management retreat scheduled for threshold optimization.",
    "The system appears to be functioning as designed.",
    "ERROR: Classification threshold exceeded. System failure.",
    "ALERT: Denial protocol has catastrophically failed."
  ];
}

// Infrastructure damage display with proper units
export function formatInfrastructureData(data: any): Array<{ category: string; count: number; unit: string; tooltip: string }> {
  if (!data) return [];
  
  const items = [
    { category: "Schools", count: data.schools, unit: "schools destroyed", tooltip: `Data: Tech For Palestine, updated ${data.lastUpdated}` },
    { category: "Hospitals", count: data.hospitals, unit: "hospitals destroyed", tooltip: `Data: Tech For Palestine, updated ${data.lastUpdated}` },
    { category: "Homes", count: data.homes, unit: "homes destroyed", tooltip: `Data: Tech For Palestine, updated ${data.lastUpdated}` },
    { category: "Mosques", count: data.mosques, unit: "mosques destroyed", tooltip: `Data: Tech For Palestine, updated ${data.lastUpdated}` },
    { category: "Churches", count: data.churches, unit: "churches destroyed", tooltip: `Data: Tech For Palestine, updated ${data.lastUpdated}` },
  ];
  
  // Sort by count descending and remove duplicates
  return items
    .filter(item => item.count > 0)
    .sort((a, b) => b.count - a.count)
    .filter((item, index, array) => 
      index === array.findIndex(other => other.category === item.category)
    );
}

// Fetch AI-generated infrastructure impact facts
async function fetchInfrastructureFacts(): Promise<string[]> {
  try {
    const response = await fetch('/api/infrastructure-feed');
    if (!response.ok) {
      throw new Error('Infrastructure feed API unavailable');
    }
    return await response.json();
  } catch (error) {
    console.warn('Falling back to static infrastructure facts:', error);
    return [];
  }
}

let infrastructureFactsCache: string[] = [];
let lastInfrastructureFetchTime = 0;
const INFRASTRUCTURE_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export async function getInfrastructureFact(): Promise<string> {
  // Try to use fresh Gemini-generated infrastructure facts
  const now = Date.now();
  if (infrastructureFactsCache.length === 0 && (now - lastInfrastructureFetchTime) > INFRASTRUCTURE_CACHE_DURATION) {
    try {
      const freshFacts = await fetchInfrastructureFacts();
      if (freshFacts.length > 0) {
        infrastructureFactsCache = freshFacts;
        lastInfrastructureFetchTime = now;
      }
    } catch (error) {
      console.warn('Infrastructure feed API failed, using static content');
    }
  }
  
  // Use Gemini content if available, otherwise fallback to static
  if (infrastructureFactsCache.length > 0) {
    return infrastructureFactsCache[Math.floor(Math.random() * infrastructureFactsCache.length)];
  }
  
  // Fallback to static infrastructure facts
  const staticFacts = [
    "200,000 homes destroyed - entire families made homeless",
    "625 schools destroyed - education system systematically dismantled", 
    "36 hospitals destroyed - medical care denied to civilians",
    "600 mosques destroyed - places of worship systematically targeted",
    "3 churches destroyed - religious minorities not spared",
    "Infrastructure destruction leaves 2.3 million without basic services",
    "Civilian buildings targeted despite protected status under international law",
    "Systematic destruction of Gaza's civil society infrastructure"
  ];
  
  return staticFacts[Math.floor(Math.random() * staticFacts.length)];
}