export interface Participant {
  name: string;
  role: string;
  influence: 'High' | 'Medium' | 'Low';
  sentiment: 'Positive' | 'Neutral' | 'Negative';
}

export interface Call {
  id: string;
  title: string;
  date: string;
  duration: string;
  rep: string;
  account: string;
  source: 'Gong' | 'Zoom' | 'Meet';
}

export const MOCK_CALLS: Call[] = [
  { id: 'c1', title: 'Snowflake Q3 Expansion Sync', date: '2024-05-15', duration: '42m', rep: 'Sarah Jenkins', account: 'Snowflake', source: 'Gong' },
  { id: 'c2', title: 'Snowflake Pricing Deep Dive', date: '2024-05-18', duration: '28m', rep: 'Sarah Jenkins', account: 'Snowflake', source: 'Gong' },
  { id: 'c3', title: 'Snowflake Technical Validation', date: '2024-05-20', duration: '55m', rep: 'Sarah Jenkins', account: 'Snowflake', source: 'Gong' },
  { id: 'c4', title: 'Datadog CFO Signoff Call', date: '2024-05-10', duration: '15m', rep: 'Michael Chen', account: 'Datadog', source: 'Gong' },
  { id: 'c5', title: 'Ramp Early Discovery', date: '2024-05-02', duration: '45m', rep: 'Elena Rodriguez', account: 'Ramp', source: 'Gong' },
  { id: 'c6', title: 'Ramp Competitor Discussion', date: '2024-05-05', duration: '32m', rep: 'Elena Rodriguez', account: 'Ramp', source: 'Gong' },
];

export interface TranscriptLine {
  speaker: string;
  text: string;
  timestamp: string;
  evidenceId?: string; // Links to a specific risk or suggest update
}

export interface TimelineEvent {
  stage: string;
  date: string;
  status: 'Completed' | 'Current' | 'Pending';
  description: string;
}

export interface Opportunity {
  id: string;
  name: string;
  account: string;
  rep: string;
  amount: number;
  stage: string;
  suggestedStage?: string;
  forecastCategory: string;
  suggestedForecastCategory?: string;
  closeDate: string;
  suggestedCloseDate?: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  confidence: number;
  driftScore: number; // 0-100, higher means more drift from SF data
  lastAudit: string;
  status: 'Complete' | 'Action Needed' | 'Pending';
  forecastComments: string;
  suggestedForecastComments?: string;
  managerAction?: string;
  transcript: TranscriptLine[];
  timeline: TimelineEvent[];
  committee: Participant[];
  risks: {
    id: string;
    title: string;
    description: string;
    severity: 'High' | 'Medium' | 'Low';
    evidenceIds: string[];
  }[];
}

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: "1",
    name: "Enterprise Expansion - Snowflake",
    account: "Snowflake",
    rep: "Sarah Jenkins",
    amount: 250000,
    stage: "Negotiation",
    suggestedStage: "Negotiation",
    forecastCategory: "Commit",
    suggestedForecastCategory: "Best Case",
    closeDate: "2024-06-30",
    suggestedCloseDate: "2024-07-25",
    riskLevel: "High",
    confidence: 68,
    driftScore: 82,
    lastAudit: "2 hours ago",
    status: "Action Needed",
    forecastComments: "Contract is with legal. Expecting signature by EOM.",
    suggestedForecastComments: "Deal likely to slip into Q3. Legal review delayed until mid-July per customer contact.",
    managerAction: "Verify legal timeline with Champion. Transcript suggests a procurement delay not mentioned in CRM. Strategic review needed for Q4 pipeline gap.",
    timeline: [
      { stage: "Discovery", date: "2024-03-12", status: "Completed", description: "Initial pain points identified regarding data silos." },
      { stage: "Demo", date: "2024-04-05", status: "Completed", description: "Technical validation successful with engineering lead." },
      { stage: "Negotiation", date: "2024-05-10", status: "Current", description: "Pricing agreed, moved to master service agreement phase." },
      { stage: "Closed", date: "2024-06-30", status: "Pending", description: "Final signature goal." }
    ],
    committee: [
      { name: "Mark Thompson", role: "Ops Lead", influence: "High", sentiment: "Positive" },
      { name: "Susan Rice", role: "General Counsel", influence: "High", sentiment: "Neutral" },
      { name: "David Chen", role: "Engineering VP", influence: "Medium", sentiment: "Positive" }
    ],
    transcript: [
      { speaker: "Sarah Jenkins", text: "Hi Mark, thanks for jumping on. I wanted to check in on the MSA status.", timestamp: "00:00" },
      { speaker: "Mark Thompson", text: "Hey Sarah. Honestly, our legal team is swamped with the end of their quarter too. I don't think they'll get back to us until mid-July.", timestamp: "00:45", evidenceId: "risk-1" },
      { speaker: "Sarah Jenkins", text: "Understood. Is there anything we can do to expedite?", timestamp: "01:10" },
      { speaker: "Mark Thompson", text: "Our GC is out next week. I'd slate this for the last week of July to be safe.", timestamp: "01:30", evidenceId: "date-slip" }
    ],
    risks: [
      { id: "risk-1", title: "Procurement Bottleneck", description: "Customer explicitly stated legal won't review until mid-July.", severity: "High", evidenceIds: ["00:45"] },
      { id: "risk-2", title: "Champion Vacation", description: "GC is out on vacation during critical signature window.", severity: "Medium", evidenceIds: ["01:30"] },
      { id: "risk-3", title: "No Economic Buyer", description: "Direct communication with CFO has not been established.", severity: "Medium", evidenceIds: [] }
    ]
  },
  {
    id: "2",
    name: "Platform Integration - Datadog",
    account: "Datadog",
    rep: "Michael Chen",
    amount: 120000,
    stage: "Proposal",
    suggestedStage: "Closed Won",
    forecastCategory: "Best Case",
    suggestedForecastCategory: "Won",
    closeDate: "2024-05-15",
    riskLevel: "Low",
    confidence: 94,
    driftScore: 12,
    lastAudit: "5 hours ago",
    status: "Complete",
    forecastComments: "Verbal agreement received. Awaiting paper.",
    timeline: [
      { stage: "Discovery", date: "2024-01-15", status: "Completed", description: "Pain points identified." },
      { stage: "Demo", date: "2024-02-10", status: "Completed", description: "Demo successful." },
      { stage: "Proposal", date: "2024-03-20", status: "Completed", description: "Proposal delivered." },
      { stage: "Closed", date: "2024-05-15", status: "Current", description: "Paperwork incoming." }
    ],
    committee: [
      { name: "Lisa Grant", role: "Procurement", influence: "Medium", sentiment: "Positive" },
      { name: "Jim Beam", role: "CFO", influence: "High", sentiment: "Positive" }
    ],
    transcript: [
      { speaker: "Michael Chen", text: "So we are all set on the pricing restructure?", timestamp: "00:00" },
      { speaker: "Lisa Grant", text: "Yes, the CFO signed off this morning. I just sent the Docusign back to you.", timestamp: "00:15" },
    ],
    risks: []
  },
  {
    id: "3",
    name: "Global Security Suite - Ramp",
    account: "Ramp",
    rep: "Elena Rodriguez",
    amount: 450000,
    stage: "Discovery",
    suggestedStage: "Qualification",
    forecastCategory: "Pipeline",
    closeDate: "2024-09-30",
    riskLevel: "Medium",
    confidence: 72,
    driftScore: 45,
    lastAudit: "Yesterday",
    status: "Action Needed",
    forecastComments: "Discovery went well. Scheduling demo next week.",
    timeline: [
      { stage: "Discovery", date: "2024-05-01", status: "Current", description: "Discovery calls ongoing." },
    ],
    committee: [
      { name: "David Wu", role: "Security Director", influence: "High", sentiment: "Neutral" }
    ],
    transcript: [
      { speaker: "Elena", text: "What is the primary driver for this project?", timestamp: "00:10" },
      { speaker: "David Wu", text: "We're looking at you and competitors. Budget hasn't been finalized yet.", timestamp: "02:00" }
    ],
    risks: [
      { id: "risk-4", title: "Competitive Threat", description: "Customer explicitly mentioned evaluating competitors.", severity: "Medium", evidenceIds: ["02:00"] },
      { id: "risk-5", title: "Budget Uncertainty", description: "Budget not yet secured for this fiscal year.", severity: "High", evidenceIds: ["02:00"] }
    ]
  }
];

export const HYGIENE_DATA = [
  { rep: "Sarah Jenkins", score: 82, risk: 15, confidence: 91, lastActivity: "1h ago", updateLag: "2.5d", pushFreq: 4, missingMeddpicc: 2 },
  { rep: "Michael Chen", score: 94, risk: 5, confidence: 88, lastActivity: "3h ago", updateLag: "0.8d", pushFreq: 1, missingMeddpicc: 0 },
  { rep: "Elena Rodriguez", score: 65, risk: 42, confidence: 76, lastActivity: "5m ago", updateLag: "5.2d", pushFreq: 8, missingMeddpicc: 5 },
  { rep: "David Wu", score: 78, risk: 20, confidence: 84, lastActivity: "2h ago", updateLag: "3.1d", pushFreq: 3, missingMeddpicc: 3 },
  { rep: "Jessica Knight", score: 89, risk: 10, confidence: 93, lastActivity: "10m ago", updateLag: "1.2d", pushFreq: 2, missingMeddpicc: 1 },
];

