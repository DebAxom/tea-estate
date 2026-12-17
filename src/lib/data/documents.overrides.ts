import type { DocumentOverride } from '#lib/types/document';

/**
 * Hand-maintained overrides keyed by exact absolute PDF URL (`https://barooahs.com/...`).
 * Used to supply clean display titles, categories, financial years, and sort order.
 * Never delete an entry to drop a PDF; only mark true duplicates `hidden: true`.
 */
export const DOCUMENT_OVERRIDES: Record<string, DocumentOverride> = {
	'https://barooahs.com/annualreturn/B&A%20MGT-7%2025-26.pdf': {
		title: 'Annual Return (Form MGT-7) for the Financial Year 2025–26',
		category: 'financials',
		subGroup: 'Annual Returns (MGT-7)',
		financialYear: '2025-26',
		sortOrder: 1
	},
	'https://barooahs.com/DP-Reg%202018_31st_March_2025.pdf': {
		title: 'Reconciliation of Share Capital Audit Report (DP Reg. 76) as on 31 March 2025',
		category: 'notices',
		subGroup: 'Corporate Announcements',
		financialYear: '2024-25'
	},
	'https://barooahs.com/investors/draft-articles-of-association.pdf': {
		title: 'Draft Articles of Association',
		category: 'constitutional',
		subGroup: 'Memorandum & Articles of Association',
		sortOrder: 2
	},
	'https://barooahs.com/MOA-and-AOA-B&A-Ltd.pdf': {
		title: 'Memorandum and Articles of Association of B & A Limited',
		category: 'constitutional',
		subGroup: 'Memorandum & Articles of Association',
		sortOrder: 1
	},
	'https://barooahs.com/investors/mandatory-dematerialisation-of-shares-to-undertake-transfer.pdf': {
		title: 'Notice on Mandatory Dematerialisation of Shares for Transfer',
		category: 'shareholder-services',
		subGroup: 'Shareholder Information & KYC',
		sortOrder: 4
	},
	'https://barooahs.com/s-report-24.03.2020.pdf': {
		title: 'Scrutinizer / Secretarial Compliance Report (24 March 2020)',
		category: 'notices',
		subGroup: 'Corporate Announcements',
		financialYear: '2019-20'
	},
	'https://barooahs.com/s-report-30.03.2019.pdf': {
		title: 'Scrutinizer / Secretarial Compliance Report (30 March 2019)',
		category: 'notices',
		subGroup: 'Corporate Announcements',
		financialYear: '2018-19'
	},
	'https://barooahs.com/s-report.pdf': {
		title: 'Scrutinizer / Secretarial Compliance Report',
		category: 'notices',
		subGroup: 'Corporate Announcements'
	},
	'https://barooahs.com/unpaid-dividend/List-of-shareholders-whose-shares-are-due-for-transfer-to-IEPF-on-22nd-October_2022.pdf': {
		title: 'List of Shareholders Due for Transfer to IEPF (22 October 2022)',
		category: 'shareholder-services',
		subGroup: 'Unpaid Dividends & IEPF',
		financialYear: '2022-23'
	},
	'https://barooahs.com/investors/Notice-to-Shareholder-100-days-campaign-Saksham-Niveshak.pdf': {
		title: 'Notice to Shareholders: 100 Days Campaign — Saksham Niveshak',
		category: 'shareholder-services',
		subGroup: 'Shareholder Information & KYC',
		sortOrder: 1
	},
	'https://barooahs.com/investors/B&A-Dispute-resolution-mechanism-at-BSE.pdf': {
		title: 'Dispute Resolution Mechanism at Stock Exchanges (BSE)',
		category: 'shareholder-services',
		subGroup: 'Shareholder Information & KYC',
		sortOrder: 2
	},
	'https://barooahs.com/investors/B&A-Furnishing-PAN-KYC-and-Nomination-by-Shareholders-holding-Physical-shares.pdf': {
		title: 'Furnishing PAN, KYC and Nomination by Shareholders Holding Physical Shares',
		category: 'shareholder-services',
		subGroup: 'Shareholder Information & KYC',
		sortOrder: 3
	},
	'https://barooahs.com/investors/B&A-Notice-for-mandatory-issuance-of-securities-in-demat-form-23.06.2022.pdf': {
		title: 'Notice for Mandatory Issuance of Securities in Dematerialised Form (23 June 2022)',
		category: 'shareholder-services',
		subGroup: 'Shareholder Information & KYC',
		sortOrder: 5
	},
	'https://barooahs.com/investors/general-shareholders-information.pdf': {
		title: 'General Shareholders Information',
		category: 'shareholder-services',
		subGroup: 'Shareholder Information & KYC',
		sortOrder: 6
	},
	'https://barooahs.com/investors/governance.pdf': {
		title: 'Corporate Governance Overview',
		category: 'governance',
		subGroup: 'Corporate Governance',
		sortOrder: 1
	},
	'https://barooahs.com/policies/policy-on-corporate-social-responsibility.pdf': {
		title: 'Policy on Corporate Social Responsibility (CSR)',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 1
	},
	'https://barooahs.com/policies/policy-on-prevention-of-sexual-harassment.pdf': {
		title: 'Policy on Prevention of Sexual Harassment at the Workplace',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 2
	},
	'https://barooahs.com/policies/policy-on-related-party-transactions.pdf': {
		title: 'Policy on Related Party Transactions',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 3
	},
	'https://barooahs.com/policies/procedure-and-guidelines-governing-insider-trading.pdf': {
		title: 'Procedure and Guidelines Governing Insider Trading',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 4
	},
	'https://barooahs.com/policies/remuneration-policy.pdf': {
		title: 'Nomination and Remuneration Policy',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 5
	},
	'https://barooahs.com/policies/risk-management-policy.pdf': {
		title: 'Risk Management Policy',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 6
	},
	'https://barooahs.com/policies/vigil-mechanism.pdf': {
		title: 'Vigil Mechanism and Whistle Blower Policy',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 7
	},
	'https://barooahs.com/policies/policy-subsidiary.pdf': {
		title: 'Policy for Determining Material Subsidiaries',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 8
	},
	'https://barooahs.com/policies/policy-disclosure-material-events.pdf': {
		title: 'Policy on Determination of Materiality and Disclosure of Material Events',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 9
	},
	'https://barooahs.com/policies/policy-preservation-documents.pdf': {
		title: 'Policy on Preservation of Documents',
		category: 'policies',
		subGroup: 'Board & Statutory Policies',
		sortOrder: 10
	}
};
