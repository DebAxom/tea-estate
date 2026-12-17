export interface NavItem {
	label: string;
	href: string;
	description?: string;
	children?: NavItem[];
}

export interface UtilityLink {
	label: string;
	href: string;
}

export interface FooterGroup {
	title: string;
	links: { label: string; href: string }[];
}
