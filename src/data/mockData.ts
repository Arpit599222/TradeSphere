export interface ExtractedInfo {
  companyName: string;
  invoiceNumber: string;
  amount: string;
  currency: string;
  taxId: string;
  country: string;
  invoiceDate: string;
  aiSummary: string;
}

export interface UploadedDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
  status: 'Completed' | 'Analyzing' | 'Failed';
  complianceScore?: number;
  extractedInfo?: ExtractedInfo;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
  action: string;
}

export interface MissingInfoItem {
  field: string;
  description: string;
  impact: string;
  status: 'Missing' | 'Optional' | 'Present';
}

export interface RiskExplanation {
  factor: string;
  riskScore: number;
  description: string;
}

export interface RiskTransaction {
  id: string;
  importer: string;
  exporter: string;
  value: string;
  country: string;
  date: string;
  riskLevel: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Flagged' | 'Cleared' | 'Pending';
  flagReason?: string;
}

export interface ActivityLog {
  id: string;
  title: string;
  description: string;
  severity: 'Critical' | 'Warning' | 'Cleared' | 'Action Req';
  time: string;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  type: 'bulb' | 'alert' | 'shield';
  accent: string;
}

export const mockUploadedDocuments: UploadedDocument[] = [
  {
    id: 'DOC-2026-001',
    name: 'INV-89241-GlobalLogistics.pdf',
    type: 'Invoice',
    size: '2.4 MB',
    date: '2026-06-07 09:15',
    status: 'Completed',
    complianceScore: 94,
    extractedInfo: {
      companyName: 'Global Logistics Solutions Inc.',
      invoiceNumber: 'INV-89241',
      amount: '345,600.00',
      currency: 'USD',
      taxId: 'US-987654321',
      country: 'United States',
      invoiceDate: '2026-06-05',
      aiSummary: 'Invoice for container shipping services from Rotterdam to New York. Consignee matches verified accounts. Freight charges align with standard indices. Minor discrepancy found in harmonized tariff system (HTS) code description for secondary items.'
    }
  },
  {
    id: 'DOC-2026-002',
    name: 'PO-7731-IndustrialEquip.xlsx',
    type: 'Purchase Order',
    size: '1.1 MB',
    date: '2026-06-07 08:42',
    status: 'Completed',
    complianceScore: 82,
    extractedInfo: {
      companyName: 'Apex Industrial Equipment Ltd.',
      invoiceNumber: 'PO-7731',
      amount: '1,280,000.00',
      currency: 'EUR',
      taxId: 'DE-123456789',
      country: 'Germany',
      invoiceDate: '2026-06-04',
      aiSummary: 'Purchase order for heavy-duty turbines. Buyer is in high-compliance zone, but dual-use verification is required for parts listed on page 3. Recommended for export control review due to power rating classification.'
    }
  },
  {
    id: 'DOC-2026-003',
    name: 'BOL-Rotterdam-Transit.pdf',
    type: 'Customs Document',
    size: '4.8 MB',
    date: '2026-06-07 08:10',
    status: 'Analyzing',
    complianceScore: 0,
  },
  {
    id: 'DOC-2026-004',
    name: 'HS-Declaration-552.pdf',
    type: 'Customs Document',
    size: '950 KB',
    date: '2026-06-06 17:30',
    status: 'Failed',
    complianceScore: 0,
  }
];

export const mockRecommendations: Recommendation[] = [
  {
    id: 'REC-001',
    title: 'Verify End-Use Certification',
    description: 'Ensure a valid End-Use Statement (EUS) is signed by Apex Industrial Equipment Ltd. due to dual-use potential of turbine parts.',
    severity: 'High',
    action: 'Generate EUS Template'
  },
  {
    id: 'REC-002',
    title: 'Correct HTS Code Classification',
    description: 'Line item 4 code (8411.91) is deprecated in current US tariff schedule. Update to 8411.91.9085.',
    severity: 'Medium',
    action: 'Autocorrect Code'
  },
  {
    id: 'REC-003',
    title: 'Input Missing Exporter Tax ID',
    description: 'Shipper Tax ID or EORI number is missing in customs header. Required for EU transit declarations.',
    severity: 'High',
    action: 'Request EORI'
  },
  {
    id: 'REC-004',
    title: 'Audit Historical Transit Routes',
    description: 'Carrier has registered port calls in restricted maritime corridor in the last 6 months. Verify transshipment log.',
    severity: 'Low',
    action: 'Review Transit Log'
  }
];

export const mockMissingInfoItems: MissingInfoItem[] = [
  {
    field: 'Exporter EORI Number',
    description: 'Economic Operators Registration and Identification number for EU customs.',
    impact: 'Critical - Will hold shipment at Rotterdam customs.',
    status: 'Missing'
  },
  {
    field: 'Dual-Use License Key',
    description: 'Required for turbines exceeding 25MW capacity.',
    impact: 'High - Subject to export control seizure.',
    status: 'Missing'
  },
  {
    field: 'Country of Origin Proof',
    description: 'Certificate of Origin documentation.',
    impact: 'Medium - Prevents application of preferential tariff rates.',
    status: 'Optional'
  },
  {
    field: 'Consignee Verification',
    description: 'Validation of the receiving entity against OFAC lists.',
    impact: 'Verified',
    status: 'Present'
  }
];

export const mockRiskExplanations: RiskExplanation[] = [
  {
    factor: 'Dual-Use Equipment Designation',
    riskScore: 85,
    description: 'The goods described match descriptions for technologies with potential dual military-civilian application, triggering Export Control Regulation Annex I.'
  },
  {
    factor: 'Maritime Routing Check',
    riskScore: 45,
    description: 'The vessel assigned to this transit has passed within 50 nautical miles of restricted waters, though it did not dock.'
  },
  {
    factor: 'Entity Background Sourcing',
    riskScore: 18,
    description: 'Apex Industrial Equipment is registered in high-compliance zone (Germany) and has clean historical audit logs.'
  }
];

export const mockRiskTransactions: RiskTransaction[] = [
  {
    id: 'TX-90231',
    importer: 'Zephyr Tech Solutions',
    exporter: 'Shenzhen AeroParts Co.',
    value: '$412,500.00',
    country: 'China',
    date: '2026-06-07',
    riskLevel: 'Critical',
    status: 'Flagged',
    flagReason: 'Consignee closely associated with military aviation manufacturing research.'
  },
  {
    id: 'TX-90230',
    importer: 'Apex Industrial Equipment',
    exporter: 'Global Foundry Group',
    value: '$1,280,000.00',
    country: 'Germany',
    date: '2026-06-07',
    riskLevel: 'High',
    status: 'Pending',
    flagReason: 'Dual-use turbine equipment requires verified export license.'
  },
  {
    id: 'TX-90228',
    importer: 'Vanderbilt Chemical Corp',
    exporter: 'Rotterdam Logistics NV',
    value: '$84,300.00',
    country: 'Netherlands',
    date: '2026-06-06',
    riskLevel: 'Medium',
    status: 'Pending',
    flagReason: 'Incomplete customs declaration of chemical precursors.'
  },
  {
    id: 'TX-90227',
    importer: 'Standard Import/Export Ltd',
    exporter: 'Osaka Steelworks Corp',
    value: '$940,200.00',
    country: 'Japan',
    date: '2026-06-06',
    riskLevel: 'Low',
    status: 'Cleared'
  },
  {
    id: 'TX-90226',
    importer: 'Meridian Agro Group',
    exporter: 'LatAm Grains S.A.',
    value: '$230,000.00',
    country: 'Brazil',
    date: '2026-06-05',
    riskLevel: 'Low',
    status: 'Cleared'
  },
  {
    id: 'TX-90225',
    importer: 'Pacific Energy Alliance',
    exporter: 'Singapore Refinery Corp',
    value: '$5,400,000.00',
    country: 'Singapore',
    date: '2026-06-05',
    riskLevel: 'High',
    status: 'Cleared',
    flagReason: 'Sanctions clearance approved via License #SG-EXP-9921.'
  },
  {
    id: 'TX-90224',
    importer: 'Bavarian Motor Group',
    exporter: 'IndoRubber Exports Ltd',
    value: '$120,500.00',
    country: 'Indonesia',
    date: '2026-06-04',
    riskLevel: 'Low',
    status: 'Cleared'
  }
];

export const mockActivityLogs: ActivityLog[] = [
  {
    id: 'ACT-001',
    title: 'Sanction Check Failed',
    description: 'Entity matching restricted list. Transaction TX-90231 paused.',
    severity: 'Critical',
    time: '10 mins ago'
  },
  {
    id: 'ACT-002',
    title: 'Customs Declaration Cleared',
    description: 'Shipment #SH-89241 verified and matching cargo logs.',
    severity: 'Cleared',
    time: '45 mins ago'
  },
  {
    id: 'ACT-003',
    title: 'License Renewal Pending',
    description: 'Export license EX-442 expires in 5 days. Renewal suggested.',
    severity: 'Action Req',
    time: '2 hrs ago'
  },
  {
    id: 'ACT-004',
    title: 'Document Intelligence Completed',
    description: 'Extracted PO-7731-IndustrialEquip.xlsx parsed with 98% accuracy.',
    severity: 'Cleared',
    time: '4 hrs ago'
  }
];

export const mockAIInsights: AIInsight[] = [
  {
    id: 'INS-001',
    title: 'Update Denied Party List',
    description: 'OFAC updated sanctions list today. 3 active entities require re-screening.',
    type: 'bulb',
    accent: 'tertiary'
  },
  {
    id: 'INS-002',
    title: 'Volume Anomaly Detected',
    description: '200% increase in shipments to Region C in the last 48 hours. Suggest manual audit.',
    type: 'alert',
    accent: 'error'
  },
  {
    id: 'INS-003',
    title: 'Compliance Optimization',
    description: 'Applying tariff classification updates can reduce duties by est. 4% this quarter.',
    type: 'shield',
    accent: 'secondary'
  }
];
