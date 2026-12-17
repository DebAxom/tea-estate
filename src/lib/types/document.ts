export type DocumentCategory = 'financials' | 'governance' | 'shareholder-services' | 'notices' | 'policies' | 'constitutional' | 'other';

export interface CrawledDocument {
	href: string;
	title: string;
	sourcePage: string;
	sourceTitle: string;
	status?: number;
	sizeBytes?: number;
	lastModified?: string;
}

export interface DocumentOverride {
	title?: string;
	category?: DocumentCategory;
	financialYear?: string;
	sortOrder?: number;
	hidden?: boolean;
	subGroup?: string;
}

export interface CompanyDocument {
	id: string;
	title: string;
	category: DocumentCategory;
	subGroup?: string;
	href: string;
	sourcePage: string;
	sizeBytes?: number;
	lastModified?: string;
	financialYear?: string;
	sortOrder?: number;
	hidden?: boolean;
}
