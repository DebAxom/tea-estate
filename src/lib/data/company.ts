export type CommerceMode = 'retail' | 'trade' | 'none';

export interface StatFact {
	label: string;
	value: string;
	detail?: string;
}

export const company = {
	name: 'B & A Limited',
	groupName: 'B&A Group (H P Barooah Group)',
	tagline: 'Assam tea from our own gardens since 1915',
	foundedYear: 1915,
	reestablishedYear: 1950,
	originalName: 'Barasali Tea Company',
	founderName: 'Late Hemendra Prasad Barooah',
	bseScripCode: '508136',
	isin: 'INE489D01011',
	// TODO: confirm with client — exact CIN (Corporate Identity Number) for B & A Limited
	cin: undefined as string | undefined,
	website: 'https://barooahs.com',
	// TODO: confirm with client — whether Gatoonga retail packs have direct online/retailer links yet
	commerce: 'trade' as CommerceMode,
	offices: [
		{
			label: 'Registered Office',
			addressLines: ['Gariahabi Grant, Charingia', 'Jorhat - 785006, Assam'],
			email: 'contact@barooahs.in',
			phones: [] as string[],
			fax: undefined as string | undefined
		},
		{
			label: 'Corporate Office',
			addressLines: ['113, Park Street, 9th Floor', 'Kolkata, West Bengal 700016'],
			email: 'contact@barooahs.in',
			phones: ['+91 33 2229 5098', '+91 33 2217 6815'],
			fax: '+91 33 2265 1388'
		}
	],
	investorContacts: {
		email: 'investorrelations@bandaltd.in',
		complianceOfficer: {
			name: 'Ms. Binita Pandey',
			role: 'Company Secretary & Compliance Officer',
			address: 'B & A Ltd., 113 Park Street, 9th Floor, Kolkata 700016',
			phone: '+91 33 4004 7472',
			email: 'investorrelations@bandaltd.in'
		},
		grievanceRedressal: {
			contacts: 'Ms. Binita Pandey / Mr. M. Pradhan',
			phone: '+91 33 4004 7472',
			email: 'investorrelations@bandaltd.in'
		},
		registrar: {
			name: 'M/s. MCS Share Transfer Agent Limited (Unit B & A Ltd.)',
			address: '383, Lake Gardens, 1st Floor, Kolkata - 700045',
			phone: '+91 33 4072 4051 to 53',
			fax: '+91 33 4072 4054',
			email: 'mcssta@rediffmail.com'
		},
		kmpRegulation30: [
			{
				name: 'Mr. Somnath Chatterjee',
				role: 'Managing Director',
				address: '113, Park Street, 9th Floor, Kolkata - 700016',
				phone: '+91 9831273222'
			},
			{
				name: 'Ms. Binita Pandey',
				role: 'Company Secretary & Compliance Officer',
				address: '113, Park Street, 9th Floor, Kolkata - 700016',
				phone: '+91 8017287937'
			}
		]
	},
	socialLinks: [
		// TODO: confirm with client — add verified social media URLs if active
	] as { label: string; href: string }[],
	verifiedStats: [
		{
			label: 'Founded',
			value: '1915',
			detail: 'Incorporated as Barasali Tea Company; re-established in 1950'
		},
		{
			label: 'Tea gardens',
			value: '8',
			detail: 'Across Golaghat, Jorhat and Charaideo (Sibsagar) in Assam'
		},
		{
			label: 'Annual output',
			value: '~5.5M kg',
			detail: 'Black CTC tea from own gardens and bought leaf'
		},
		{
			label: 'Workforce',
			value: '~4,000',
			detail: 'Employees across gardens, factories and offices'
		}
	] satisfies StatFact[]
};
