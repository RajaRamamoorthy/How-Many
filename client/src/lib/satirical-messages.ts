// Dark comedy messages for the denial counter
const satiricalMessages = [
  "53,946? Let's not be dramatic...",
  "Just a statistical blip—keep going.",
  "Remember: labels have consequences for investors.",
  "The focus group found 'genocide' too emotionally charged.",
  "Compliance suggests 'Involuntary Population Redistribution.'",
  "Internal memo: Replace 'killing' with 'lifecycle completion.'",
  "HR recommends sensitivity training for threshold awareness.",
  "Risk Management categorizes this as 'Tuesday Normal.'",
  "The board voted 7-2 to table the classification motion.",
  "Actuarial tables don't account for this level of... efficiency.",
  "Legal precedent suggests we need at least 100,000 more.",
  "The UN definition is from 1948. Have they updated it?",
  "Customer satisfaction surveys show mixed results.",
  "Perhaps 'ethnic cleansing' is more palatable to shareholders?",
  "The quarterly report shows we're trending toward... something.",
  "Consultant recommendations pending regulatory approval.",
  "This exceeds normal operational parameters by 547%.",
  "Quality metrics suggest systematic process improvement.",
  "Management retreat scheduled to discuss threshold optimization.",
  "The intern suggests we rebrand as 'Population Efficiency.'",
  "Analytics show this is within 3 standard deviations of... whatever.",
  "The flowchart loops back to 'Insufficient Data Available.'",
  "Legal counsel recommends linguistic substitution protocols.",
  "Performance indicators show remarkable consistency in outcomes.",
  "The algorithm lacks sufficient training data for classification.",
  "Regulatory compliance team is 'reviewing options.'",
  "This quarter's KPIs are trending toward concerning territory.",
  "The methodology paper is still under peer review.",
  "Internal audit suggests we're approaching a threshold of... concern.",
  "The data visualization team can't find appropriate chart types.",
  "Escalation protocols require supervisor approval for this category.",
  "The machine learning model returns 'CLASSIFICATION_ERROR.'",
  "Interesting data point. Let's gather more samples.",
  "That's oddly specific. Must be Tuesday numbers.",
  "Perhaps we need a committee to discuss the committee.",
  "Have we tried turning the definition off and on again?",
  "This falls under 'Workplace Incident' Category 7B.",
  "Legal says we need 12% more data for actionable insights.",
  "The algorithm suggests 'insufficient parameters.'",
  "Marketing prefers 'Enhanced Demographic Transition.'",
  "Stakeholder feedback indicates threshold recalibration needed.",
  "Quality Assurance flagged this as 'statistically anomalous.'",
  "System failure detected. Moral parameters exceeded. Classification override initiated..."
];

// Reality ticker facts about Gaza crisis
const realityFacts = [
  "35+ hospitals damaged or destroyed",
  "Healthcare system in complete collapse", 
  "60+ schools bombed, education system destroyed",
  "2.3 million people displaced from homes",
  "Water treatment facilities systematically targeted",
  "Medical personnel killed while treating patients",
  "Refugee camps bombed multiple times",
  "Children comprise 40% of all casualties",
  "Telecommunications infrastructure deliberately severed",
  "Ambulances targeted while evacuating wounded",
  "Journalists killed at rate of 1 per day",
  "Food distribution centers repeatedly bombed",
  "UN shelters attacked despite protected status",
  "Power grid destroyed, leaving territory in darkness",
  "Surgical procedures performed without anesthesia",
  "Maternity wards bombed during active births",
  "Newborns dying in incubators without power",
  "Mass graves discovered in hospital courtyards",
  "Doctors forced to operate by phone flashlight",
  "Children found buried alive in rubble days later"
];

export function getSatiricalMessage(currentCount: number, totalCasualties: number): string {
  const progression = currentCount / totalCasualties;
  
  // Use increasingly absurd messages as we approach the threshold
  if (progression >= 1) {
    return satiricalMessages[satiricalMessages.length - 1]; // Final system failure message
  } else if (progression > 0.9) {
    // Most absurd corporate denial messages near the end
    const endMessages = satiricalMessages.slice(-8);
    return endMessages[Math.floor(Math.random() * endMessages.length)];
  } else if (progression > 0.7) {
    // Corporate euphemism messages
    const midMessages = satiricalMessages.slice(15, 30);
    return midMessages[Math.floor(Math.random() * midMessages.length)];
  } else if (progression > 0.4) {
    // Bureaucratic process messages
    const earlyMessages = satiricalMessages.slice(5, 20);
    return earlyMessages[Math.floor(Math.random() * earlyMessages.length)];
  } else {
    // Initial "professional" responses
    const startMessages = satiricalMessages.slice(0, 10);
    return startMessages[Math.floor(Math.random() * startMessages.length)];
  }
}

export function getRandomRealityFact(): string {
  return realityFacts[Math.floor(Math.random() * realityFacts.length)];
}

export function getInfrastructureFact(infrastructureData?: any): string {
  if (!infrastructureData) {
    return getRandomRealityFact();
  }
  
  const facts = [
    `${infrastructureData.schools.toLocaleString()} schools destroyed`,
    `${infrastructureData.hospitals.toLocaleString()} hospitals damaged or destroyed`,
    `${infrastructureData.mosques.toLocaleString()} mosques targeted`,
    `${infrastructureData.churches.toLocaleString()} churches damaged`,
    `${infrastructureData.homes.toLocaleString()} homes reduced to rubble`,
  ];
  
  return facts[Math.floor(Math.random() * facts.length)];
}