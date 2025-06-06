const satiricalMessages = [
  "Interesting data point. Let's gather more samples.",
  "54,607? That's oddly specific. Must be Tuesday numbers.",
  "Perhaps we need a committee to discuss the committee.",
  "Have we tried turning the definition off and on again?",
  "This falls under 'Workplace Incident' Category 7B.",
  "Legal says we need 12% more data for actionable insights.",
  "The algorithm suggests 'insufficient parameters.'",
  "Marketing prefers 'Enhanced Demographic Transition.'",
  "Stakeholder feedback indicates threshold recalibration needed.",
  "Quality Assurance flagged this as 'statistically anomalous.'",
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
  "System failure detected. Moral parameters exceeded. Classification override initiated..."
];

export function getSatiricalMessage(currentCount: number, threshold: number): string {
  const progression = currentCount / threshold;
  
  // Use different messages based on progression to increase intensity
  if (progression >= 1) {
    return satiricalMessages[satiricalMessages.length - 1]; // Final message
  } else if (progression > 0.9) {
    // Use the most absurd messages near the end
    const endMessages = satiricalMessages.slice(-10, -1);
    return endMessages[Math.floor(Math.random() * endMessages.length)];
  } else if (progression > 0.7) {
    // Use middle-tier absurd messages
    const midMessages = satiricalMessages.slice(-20, -10);
    return midMessages[Math.floor(Math.random() * midMessages.length)];
  } else {
    // Use earlier, more "corporate" messages
    const startMessages = satiricalMessages.slice(0, -20);
    return startMessages[Math.floor(Math.random() * startMessages.length)];
  }
}
