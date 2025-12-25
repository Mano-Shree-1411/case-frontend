export interface DocumentEntry {
  documentName: string
  caseReference: string
  sourceType: "Law" | "SOP" | "Policy" | "Regulation"
  jurisdiction: string
  stateRegion: string
  claimType: string
  section: string
  clause: string
  pageNumber: number
  paragraphExtract: string
  relevance: string
  lastUpdated: string
  confidenceScore: number
}

export const knowledgeBase: DocumentEntry[] = [
  // Flood Insurance Claims
  {
    documentName: "National Flood Insurance Program (NFIP) Guidelines",
    caseReference: "CASE-FED-FL-001",
    sourceType: "Regulation",
    jurisdiction: "Federal",
    stateRegion: "Florida",
    claimType: "Flood",
    section: "3.2",
    clause: "Coverage Determination",
    pageNumber: 45,
    paragraphExtract:
      "Flood damage is covered when water rises from natural sources and inundates normally dry land. This includes overflow of inland or tidal waters, unusual and rapid accumulation of surface waters from any source, and mudflow. Coverage extends to building property and personal property as defined in the policy.",
    relevance: "Defines flood coverage scope for NFIP policies in Florida",
    lastUpdated: "2024-03-15",
    confidenceScore: 0.95,
  },
  {
    documentName: "Texas Water Code and Flood Plain Management Regulation",
    caseReference: "CASE-TX-FLD-210",
    sourceType: "Regulation",
    jurisdiction: "State",
    stateRegion: "Texas",
    claimType: "Flood",
    section: "16.315",
    clause: "Authority of Political Subdivisions",
    pageNumber: 210,
    paragraphExtract:
      "All political subdivisions in Texas have the authority to adopt and enforce flood plain management regulations to prevent future flood damage. Insurance claims arising from areas without proper management may be subject to additional scrutiny or adjusted rates based on local ordinance compliance.",
    relevance: "Governs flood plain management and claim validity in Texas jurisdictions",
    lastUpdated: "2024-02-15",
    confidenceScore: 0.94,
  },
  {
    documentName: "Florida Flood Claim Processing Manual",
    caseReference: "CASE-FL-SOP-51",
    sourceType: "SOP",
    jurisdiction: "State",
    stateRegion: "Florida",
    claimType: "Flood",
    section: "5.1",
    clause: "Documentation Requirements",
    pageNumber: 78,
    paragraphExtract:
      "All flood claims must include photographic evidence of water levels, sworn proof of loss statement within 60 days, and independent adjuster assessment. Florida-specific requirements include submission of local weather service reports and municipality flood zone verification.",
    relevance: "Outlines mandatory documentation for Florida flood claims",
    lastUpdated: "2024-01-20",
    confidenceScore: 0.92,
  },
  {
    documentName: "Southeast Regional Flood Policy Updates",
    caseReference: "CASE-REG-SE-24",
    sourceType: "Policy",
    jurisdiction: "Regional",
    stateRegion: "Southeast US",
    claimType: "Flood",
    section: "2.4",
    clause: "Hurricane-Related Flooding",
    pageNumber: 32,
    paragraphExtract:
      "When flooding occurs concurrently with hurricane activity, insurers must clearly distinguish between wind damage (covered under homeowners) and flood damage (covered under flood policy). Multi-peril adjusters shall conduct joint inspections and provide separate damage assessments.",
    relevance: "Clarifies coverage boundaries for hurricane-related flood events",
    lastUpdated: "2023-11-10",
    confidenceScore: 0.88,
  },

  // Fire Insurance Claims
  {
    documentName: "Texas Commercial Property Fire Loss Standards",
    caseReference: "CASE-TX-FIRE-123",
    sourceType: "Law",
    jurisdiction: "State",
    stateRegion: "Texas",
    claimType: "Fire",
    section: "12.3",
    clause: "Commercial Property Requirements",
    pageNumber: 156,
    paragraphExtract:
      "Commercial property fire losses exceeding $100,000 require fire marshal investigation report, certified building inspector assessment, and business interruption loss documentation. Claims must be filed within 30 days of loss with preliminary estimates provided within 72 hours.",
    relevance: "Establishes fire claim procedures for Texas commercial properties",
    lastUpdated: "2024-02-01",
    confidenceScore: 0.94,
  },
  {
    documentName: "Georgia State Fire Marshal Rules and Regulations",
    caseReference: "CASE-GA-FIRE-marshal",
    sourceType: "Regulation",
    jurisdiction: "State",
    stateRegion: "Georgia",
    claimType: "Fire",
    section: "120-3-3",
    clause: "State Minimum Fire Safety Standards",
    pageNumber: 54,
    paragraphExtract:
      "Fire safety standards apply to all commercial and residential structures in Georgia. Post-loss investigations must verify compliance with fire alarm, sprinkler, and exit lighting requirements. Failure to comply with these standards at the time of loss can impact coverage limits and liability assessments.",
    relevance: "Specifies fire safety requirements impacting claim adjustments in Georgia",
    lastUpdated: "2024-03-01",
    confidenceScore: 0.92,
  },
  {
    documentName: "Fire Investigation and Claims Adjustment Protocol",
    caseReference: "CASE-NAT-FIRE-SOP",
    sourceType: "SOP",
    jurisdiction: "National",
    stateRegion: "All States",
    claimType: "Fire",
    section: "8.1",
    clause: "Origin and Cause Determination",
    pageNumber: 203,
    paragraphExtract:
      "Fire origin and cause must be determined by certified fire investigator before claim settlement. Adjusters shall document burn patterns, witness statements, electrical system condition, and potential ignition sources. Suspicious fires require fraud investigation unit notification.",
    relevance: "Standard protocol for fire claim investigation nationwide",
    lastUpdated: "2023-12-05",
    confidenceScore: 0.91,
  },
  {
    documentName: "California Wildfire Claims Handling Guide",
    caseReference: "CASE-CA-WFIRE-42",
    sourceType: "Policy",
    jurisdiction: "State",
    stateRegion: "California",
    claimType: "Fire",
    section: "4.2",
    clause: "Wildfire Coverage Extensions",
    pageNumber: 89,
    paragraphExtract:
      "Wildfire claims include coverage for ember damage, smoke infiltration, evacuation expenses, and temporary housing. California law requires insurers to provide advance payments for temporary living expenses within 48 hours of evacuation order.",
    relevance: "Specific provisions for California wildfire-related claims",
    lastUpdated: "2024-01-15",
    confidenceScore: 0.93,
  },

  // Medical Malpractice Claims
  {
    documentName: "Medical Professional Liability Act",
    caseReference: "CASE-NY-MED-MPA",
    sourceType: "Law",
    jurisdiction: "State",
    stateRegion: "New York",
    claimType: "Medical Malpractice",
    section: "6.5",
    clause: "Standard of Care Breach",
    pageNumber: 112,
    paragraphExtract:
      "Medical malpractice claims require demonstration that healthcare provider deviated from accepted standard of care, resulting in patient harm. Expert witness testimony from same specialty is mandatory. New York statute of limitations is 2.5 years from date of incident or continuous treatment end.",
    relevance: "Defines malpractice claim requirements for New York healthcare providers",
    lastUpdated: "2023-09-20",
    confidenceScore: 0.96,
  },
  {
    documentName: "Healthcare Liability Claims Assessment SOP",
    caseReference: "CASE-NAT-MED-SOP",
    sourceType: "SOP",
    jurisdiction: "National",
    stateRegion: "All States",
    claimType: "Medical Malpractice",
    section: "3.3",
    clause: "Medical Record Review",
    pageNumber: 67,
    paragraphExtract:
      "All medical malpractice claims require comprehensive medical record review by qualified medical professional. Review must include pre-incident patient history, treatment timeline, diagnostic imaging, laboratory results, and post-incident care. Documentation gaps must be noted and investigated.",
    relevance: "Standard procedure for medical record evaluation in malpractice claims",
    lastUpdated: "2024-02-10",
    confidenceScore: 0.89,
  },

  // Auto Insurance Claims
  {
    documentName: "Michigan No-Fault Auto Insurance Statute",
    caseReference: "CASE-MI-AUTO-NF",
    sourceType: "Law",
    jurisdiction: "State",
    stateRegion: "Michigan",
    claimType: "Auto",
    section: "9.1",
    clause: "Personal Injury Protection Benefits",
    pageNumber: 134,
    paragraphExtract:
      "Michigan no-fault system provides unlimited personal injury protection (PIP) for medical expenses, subject to recent reforms. Claimants must file with their own insurer regardless of fault. PIP benefits include reasonable medical expenses, wage loss up to three years, replacement services, and survivor benefits.",
    relevance: "Outlines Michigan no-fault PIP benefit structure",
    lastUpdated: "2023-10-12",
    confidenceScore: 0.94,
  },
  {
    documentName: "California Insurance Code - Auto Liability Requirements",
    caseReference: "CASE-CA-AUTO-LIAB",
    sourceType: "Law",
    jurisdiction: "State",
    stateRegion: "California",
    claimType: "Auto",
    section: "11580.1b",
    clause: "Mandatory Coverage Provisions",
    pageNumber: 312,
    paragraphExtract:
      "California law requires specific liability limits and coverage for uninsured motorists unless waived in writing. Claims involving hit-and-run incidents require police report submission within 24 hours to trigger uninsured motorist coverage. Comparative negligence applies to all multi-party collisions.",
    relevance: "Foundational legal requirements for California auto claims and liability",
    lastUpdated: "2024-01-10",
    confidenceScore: 0.95,
  },
  {
    documentName: "Multi-Vehicle Collision Investigation Guide",
    caseReference: "CASE-NAT-AUTO-SOP",
    sourceType: "SOP",
    jurisdiction: "National",
    stateRegion: "All States",
    claimType: "Auto",
    section: "11.2",
    clause: "Liability Apportionment",
    pageNumber: 245,
    paragraphExtract:
      "Multi-vehicle accidents require detailed scene reconstruction, witness statements, police reports, and vehicle damage analysis. Comparative negligence must be assessed for each party. Electronic data recorder (black box) data should be preserved when available.",
    relevance: "Standard investigation procedures for complex auto accidents",
    lastUpdated: "2024-01-08",
    confidenceScore: 0.87,
  },

  // Workers Compensation
  {
    documentName: "Illinois Workers Compensation Act",
    caseReference: "CASE-IL-WCOMP-ACT",
    sourceType: "Law",
    jurisdiction: "State",
    stateRegion: "Illinois",
    claimType: "Workers Compensation",
    section: "7.4",
    clause: "Occupational Disease Claims",
    pageNumber: 178,
    paragraphExtract:
      "Occupational disease claims must demonstrate disease arose from employment conditions and was not ordinary disease of life. Illinois recognizes repetitive trauma injuries, hearing loss, respiratory conditions, and psychological injuries. Notice must be given within statutorily defined timeframes.",
    relevance: "Establishes criteria for occupational disease claims in Illinois",
    lastUpdated: "2023-11-25",
    confidenceScore: 0.92,
  },
  {
    documentName: "New York Workers' Compensation Board Guidelines",
    caseReference: "CASE-NY-WCOMP-REG",
    sourceType: "Regulation",
    jurisdiction: "State",
    stateRegion: "New York",
    claimType: "Workers Compensation",
    section: "Part 300",
    clause: "Medical Treatment Guidelines",
    pageNumber: 88,
    paragraphExtract:
      "Medical treatment for work-related injuries must follow evidence-based guidelines for neck, back, shoulder, and knee injuries. Pre-authorization is required for surgeries and specialized imaging. Variance requests may be submitted for treatment outside standard protocols with supporting medical evidence.",
    relevance: "Governs medical treatment and authorization for NY workers compensation claims",
    lastUpdated: "2024-04-12",
    confidenceScore: 0.93,
  },
  {
    documentName: "Return to Work Program Guidelines",
    caseReference: "CASE-NAT-WCOMP-RTW",
    sourceType: "Policy",
    jurisdiction: "National",
    stateRegion: "All States",
    claimType: "Workers Compensation",
    section: "5.3",
    clause: "Modified Duty Assignments",
    pageNumber: 98,
    paragraphExtract:
      "Employers must offer modified duty positions consistent with medical restrictions when available. Failure to offer suitable work may result in increased indemnity benefits. Modified duty programs reduce claim costs and facilitate recovery through graduated return to full duties.",
    relevance: "Best practices for managing workers compensation return to work",
    lastUpdated: "2024-03-01",
    confidenceScore: 0.86,
  },

  // Property Damage Claims
  {
    documentName: "Hail Damage Assessment Standards",
    caseReference: "CASE-MID-PROP-HAIL",
    sourceType: "Regulation",
    jurisdiction: "Regional",
    stateRegion: "Midwest",
    claimType: "Property",
    section: "4.6",
    clause: "Roof Damage Evaluation",
    pageNumber: 56,
    paragraphExtract:
      "Hail damage to roofing materials requires measurement of hail stone impact size, density of damage, and functional vs. cosmetic impairment. Roofs with damage exceeding industry thresholds qualify for replacement. Matching requirements apply to materials discontinued or substantially altered.",
    relevance: "Standards for evaluating hail damage to residential roofing",
    lastUpdated: "2023-08-30",
    confidenceScore: 0.9,
  },
  {
    documentName: "Water Damage Classification Protocol",
    caseReference: "CASE-NAT-PROP-WATER",
    sourceType: "SOP",
    jurisdiction: "National",
    stateRegion: "All States",
    claimType: "Property",
    section: "6.2",
    clause: "Clean vs. Contaminated Water",
    pageNumber: 145,
    paragraphExtract:
      "Water damage is classified into three categories: clean water (Category 1), grey water (Category 2), and black water (Category 3). Restoration procedures and coverage vary by category. Materials exposed to Category 3 water typically require removal and disposal per health regulations.",
    relevance: "Classification system for water damage assessment and remediation",
    lastUpdated: "2024-02-20",
    confidenceScore: 0.93,
  },

  // Liability Claims
  {
    documentName: "Premises Liability Case Law Compendium",
    caseReference: "CASE-CA-LIAB-PREM",
    sourceType: "Law",
    jurisdiction: "State",
    stateRegion: "California",
    claimType: "Liability",
    section: "10.1",
    clause: "Duty to Warn of Hazards",
    pageNumber: 223,
    paragraphExtract:
      "Property owners owe invitees duty to exercise reasonable care in maintaining property and warning of known hazards. California applies comparative negligence standard. Duty varies based on plaintiff status as invitee, licensee, or trespasser.",
    relevance: "Legal framework for premises liability claims in California",
    lastUpdated: "2023-12-18",
    confidenceScore: 0.91,
  },
  {
    documentName: "Product Liability Defense Strategy Manual",
    caseReference: "CASE-NAT-LIAB-PROD",
    sourceType: "Policy",
    jurisdiction: "National",
    stateRegion: "All States",
    claimType: "Liability",
    section: "8.4",
    clause: "Defect Analysis",
    pageNumber: 187,
    paragraphExtract:
      "Product liability claims allege manufacturing defect, design defect, or failure to warn. Defense requires product testing, industry standard comparison, regulatory compliance documentation, and expert witness testimony. Spoliation of product evidence must be prevented through proper preservation protocols.",
    relevance: "Defense strategies for product liability litigation",
    lastUpdated: "2024-01-25",
    confidenceScore: 0.88,
  },
]

/**
 * Extracts relevant keywords from user input text
 */
function extractKeywords(text: string): string[] {
  const normalizedText = text.toLowerCase()
  const words = normalizedText.split(/\s+/)

  // Filter out common stop words
  const stopWords = new Set(["the", "a", "an", "in", "on", "at", "to", "for", "of", "with", "by", "from", "about"])

  return words.filter((word) => word.length > 2 && !stopWords.has(word))
}

/**
 * Calculates relevance score between query and document
 */
function calculateRelevance(query: string, document: DocumentEntry): number {
  const keywords = extractKeywords(query)
  const searchableText = `
    ${document.documentName} 
    ${document.caseReference} 
    ${document.sourceType} 
    ${document.jurisdiction} 
    ${document.stateRegion} 
    ${document.claimType} 
    ${document.section} 
    ${document.clause} 
    ${document.paragraphExtract}
    ${document.relevance}
  `.toLowerCase()

  let matchCount = 0

  for (const keyword of keywords) {
    if (searchableText.includes(keyword)) {
      matchCount++
    }
  }

  return keywords.length > 0 ? matchCount / keywords.length : 0
}

/**
 * Searches knowledge base for relevant documents based on query text
 * Updated to use strict "AND" logic for specific entities like States and Claim Types
 */
export function searchKnowledgeBase(query: string): DocumentEntry[] {
  if (!query.trim()) {
    return []
  }

  const normalizedQuery = query.toLowerCase()
  const keywords = extractKeywords(query)

  const states = ["florida", "texas", "california", "new york", "georgia", "michigan", "illinois"]
  const claimTypes = ["flood", "fire", "medical malpractice", "auto", "workers compensation", "property", "liability"]

  const detectedStates = states.filter((s) => normalizedQuery.includes(s))
  const detectedClaimTypes = claimTypes.filter((c) => normalizedQuery.includes(c))

  // Calculate relevance score for each document
  const scoredDocuments = knowledgeBase
    .map((doc) => {
      const searchableText = `
      ${doc.documentName} 
      ${doc.caseReference} 
      ${doc.stateRegion} 
      ${doc.claimType} 
      ${doc.paragraphExtract}
    `.toLowerCase()

      const matchesState =
        detectedStates.length === 0 || detectedStates.some((s) => doc.stateRegion.toLowerCase().includes(s))
      const matchesClaim =
        detectedClaimTypes.length === 0 || detectedClaimTypes.some((c) => doc.claimType.toLowerCase().includes(c))

      if (!matchesState || !matchesClaim) {
        return { document: doc, score: 0 }
      }

      // Calculate keyword relevance for remaining docs
      let matchCount = 0
      for (const keyword of keywords) {
        if (searchableText.includes(keyword)) {
          matchCount++
        }
      }

      const score = keywords.length > 0 ? matchCount / keywords.length : 0
      return { document: doc, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.document)

  return scoredDocuments
}
