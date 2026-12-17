export interface Director {
	slug: string;
	name: string;
	role: string;
	independent: boolean;
	executive: boolean;
	joinedYear?: number;
	bio: string;
	otherDirectorships?: string[];
}

export interface CommitteeMember {
	name: string;
	role: string;
	capacity: 'Chairman' | 'Member' | 'Secretary';
}

export interface BoardCommittee {
	slug: string;
	name: string;
	members: CommitteeMember[];
}

export interface TimelineEvent {
	year: string;
	title: string;
	detail: string;
}
