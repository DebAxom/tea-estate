import type { BoardCommittee, Director } from '#lib/types/person';

export const founderProfile = {
	name: 'Late Hemendra Prasad Barooah',
	years: '1926 – July 2013',
	title: 'Founder & Former Chairman',
	image: {
		src: '/founder.png',
		alt: 'Late Hemendra Prasad Barooah, Founder & Former Chairman, seated at his desk'
	},
	summary: 'First person from North East India to earn an MBA from Harvard Business School (1949), Padma Shri awardee (2013), and pioneer who re-established B & A Limited in 1950 and helped establish the Guwahati Tea Auction Centre.',
	paragraphs: [
		'Born in 1926 to Raibahadur Siva Prasad Barooah and Kamal Kumari Barooah, Hemendra Prasad Barooah graduated among the top ten students of Calcutta University before becoming the first person from North East India to earn an MBA from Harvard Business School in 1949.',
		'Joining the family tea plantation business in 1950, he modernised the gardens, acquired new estates under B & A Limited, and took the company public—making it the first enterprise promoted by an Assamese family to list on the Calcutta, Bombay and Guwahati stock exchanges.',
		'Beyond tea cultivation, he promoted B & A Packaging India Ltd., Assam Tea Brokers Pvt. Ltd., Heritage North East Pvt. Ltd. and Kaziranga Golf Club Pvt. Ltd. He played an instrumental role in establishing the Guwahati Tea Auction Centre, served as Chairman of the Indian Tea Association (1991–1994), Member and Vice-Chairman of the Tea Board of India, Director of the State Bank of India and Indian Airlines, Chairman of the Tea Research Association, and President of the Bengal Chamber of Commerce and Industry (1996).',
		'For his lifelong service to trade, industry and garden worker welfare in health, safety, education and culture, he received an Honorary Doctorate from Assam Agricultural University (2012) and the Padma Shri from the Government of India in 2013.'
	]
};

export const formerChairpersonProfile = {
	name: 'Mrs. Anuradha Farley',
	years: '21 February 1954 – 25 November 2023',
	title: 'Former Chairperson',
	summary: 'Daughter of Late Hemendra Prasad Barooah, accomplished artist and illustrator trained at Sir J.J. School of Art and FIT New York, who served as Chairperson from 2013 until 2023.',
	paragraphs: ['Born in Assam on 21 February 1954, Mrs. Anuradha Farley attended Woodstock School, Mussoorie (1964–1970) and trained in fine art and illustration at Sir J. J. School of Arts in Bombay (1970–1973) and the Fashion Institute of Technology (F.I.T.), State University of New York (1978–1981), graduating Summa cum Laude.', 'She held five solo art exhibitions across Tokyo, Hong Kong and London, and her fashion illustrations appeared in The New York Times and Women’s Wear Daily.', 'Mrs. Farley assumed office as Chairperson in 2013 following the passing of her father, guiding B & A Group for a decade with warmth, hospitality and steadfast mentorship until her passing on 25 November 2023.']
};

export const directors: Director[] = [
	{
		slug: 'robin-aidan-farley',
		name: 'Mr. Robin Aidan Farley',
		role: 'Chairman (Non-Executive)',
		independent: false,
		executive: false,
		joinedYear: 2018,
		bio: 'Grandson of founder Hemendra Prasad Barooah and son of former Chairperson Anuradha Farley. Joined the Board in 2018 and became Chairman in December 2023. A graduate in French and Economics from the University of Bristol, he began his career at JPMorgan Chase, worked as a strategy consultant at Monitor Group (now Monitor Deloitte) in New York, and is a Partner in the Financial Services Practice at Odgers Berndtson in the UK.',
		otherDirectorships: ['B & A Packaging India Ltd. (Non-Executive Director)']
	},
	{
		slug: 'somnath-chatterjee',
		name: 'Mr. Somnath Chatterjee',
		role: 'Managing Director',
		independent: false,
		executive: true,
		bio: 'Commerce graduate born in 1962 and trained in the UK in packaging manufacturing. Brings over 38 years of experience across finance, production, human resources and commercial operations in tea plantation and packaging businesses.',
		otherDirectorships: ['B & A Packaging India Ltd. (Managing Director)']
	},
	{
		slug: 'dhruba-jyoti-dowerah',
		name: 'Mr. Dhruba Jyoti Dowerah',
		role: 'Deputy Managing Director',
		independent: false,
		executive: true,
		joinedYear: 2023,
		bio: 'First Class Honours graduate in Agriculture from Assam Agricultural University, trained at Tocklai and IIPM Bangalore. Joined B & A Limited as a Management Trainee in 1993 and rose over 30 years through Manager, Visiting Agent and President – Tea Division before joining the Board in August 2023. Under his operational stewardship, Gatoonga and Mokrung teas have consistently led auction batting orders.',
		otherDirectorships: ['B & A Packaging India Ltd.', 'Assam Tea Brokers Pvt. Ltd.']
	},
	{
		slug: 'amit-chowdhuri',
		name: 'Mr. Amit Chowdhuri',
		role: 'Independent Director',
		independent: true,
		executive: false,
		joinedYear: 2010,
		bio: 'Born in 1949 and an Honours graduate of St. Edmund’s College, Shillong. Spent 39 years at Kolkata tea auction house J. Thomas & Co. Pvt. Ltd., serving as Chairman & Managing Director. Member of the Board since 2010.',
		otherDirectorships: ['Rockland Realty Pvt. Ltd.']
	},
	{
		slug: 'anjan-ghosh',
		name: 'Mr. Anjan Ghosh',
		role: 'Non-Executive Director',
		independent: false,
		executive: false,
		joinedYear: 2012,
		bio: 'Fellow member of the Institute of Chartered Accountants of India (ICAI) and corporate consultant. Associated with the J. Thomas group of tea broking companies in Kolkata for 34 years, rising to Managing Director and Vice Chairman. Joined the Board in 2012.',
		otherDirectorships: ['B & A Packaging India Ltd.']
	},
	{
		slug: 'rajkamal-bhuyan',
		name: 'Mr. Rajkamal Bhuyan',
		role: 'Non-Executive Director',
		independent: false,
		executive: false,
		joinedYear: 2010,
		bio: 'Postgraduate in Economics and Chartered Accountant with extensive business interests in construction and hospitality, and Member of the Assam State Construction Workers Welfare Board. On the Board since 2010.',
		otherDirectorships: ['Premier Cryogenics Limited (Independent Director)', 'Four Season Garden Resorts Private Limited', 'Hacienda Properties Private Limited']
	},
	{
		slug: 'himangshu-sekhar-das',
		name: 'Mr. Himangshu Sekhar Das',
		role: 'Independent Director',
		independent: true,
		executive: false,
		joinedYear: 2020,
		bio: 'Postgraduate in Economics and retired IAS officer who held senior roles in the Government of India and the Government of Assam, and served on expert committees of the Reserve Bank of India, Ministry of Finance and Planning Commission. Joined the Board in 2020.'
	},
	{
		slug: 'amit-kiran-deb',
		name: 'Mr. Amit Kiran Deb',
		role: 'Independent Director',
		independent: true,
		executive: false,
		joinedYear: 2020,
		bio: 'Postgraduate in Political Science and retired IAS officer who served as Chief Secretary of the Government of West Bengal and in senior Government of India positions. Joined the Board in 2020.',
		otherDirectorships: ['Bengal Ambuja Housing Development Ltd.', 'Century Plyboards (India) Ltd.', 'Star Cements Ltd.', 'Emami Paper Mills Ltd.', 'Emami Realty Ltd.']
	},
	{
		slug: 'mou-mukherjee',
		name: 'Mrs. Mou Mukherjee',
		role: 'Independent Director',
		independent: true,
		executive: false,
		joinedYear: 2020,
		bio: 'Chartered Accountant and MBA from IIFT, New Delhi, with deep expertise in finance, accounts, taxation, systems and foreign trade. Currently Chief Financial Officer at Tai Industries Ltd. in Kolkata. Joined the Board in 2020.',
		otherDirectorships: ['B & A Packaging India Ltd. (Independent Director)', 'Hindustan Motors Ltd.', 'Hindustan Motors Finance Corporation Ltd.', 'MPA Consultants Private Limited']
	},
	{
		slug: 'simeen-hossain',
		name: 'Ms. Simeen Hossain',
		role: 'Independent Director',
		independent: true,
		executive: false,
		joinedYear: 2020,
		bio: 'Group CEO of Transcom Ltd. and Managing Director & CEO of Eskayef Pharmaceuticals Ltd., Transcom Consumer Products Ltd. and Transcom Distribution Co. Ltd. Elected Executive Committee Member of the Metropolitan Chamber of Commerce & Industry, Dhaka, and Chairperson of the Faraaz Hossain Foundation. Joined the Board in 2020.'
	},
	{
		slug: 'dipankar-mukherjee',
		name: 'Mr. Dipankar Mukherjee',
		role: 'Independent Director',
		independent: true,
		executive: false,
		joinedYear: 2024,
		bio: 'Born in 1953, holds a Master’s in Economics from Calcutta University (Mathematical Economics & Econometrics) and CAIIB certification. Served 30 years at United Bank of India specialising in tea financing before joining the Board in May 2024.',
		otherDirectorships: ['B & A Packaging India Ltd. (Independent Director)', 'Super Packaging Limited', 'Heritage North East Private Limited', 'Kaziranga Golf Club Private Limited']
	},
	{
		slug: 'gauri-prosad-sarma',
		name: 'Mr. Gauri Prosad Sarma',
		role: 'Independent Director',
		independent: true,
		executive: false,
		bio: 'Banking leader with over 37 years of service culminating as Chief General Manager (COO equivalent) at Punjab National Bank, followed by two years as Advisor & Consultant on operational excellence, amalgamation projects and digital transformation.'
	}
];

export const boardCommittees: BoardCommittee[] = [
	{
		slug: 'audit-committee',
		name: 'Audit Committee',
		members: [
			{ name: 'Mrs. Mou Mukherjee', role: 'Independent Director', capacity: 'Chairman' },
			{ name: 'Mr. Amit Chowdhuri', role: 'Independent Director', capacity: 'Member' },
			{ name: 'Mr. Anjan Ghosh', role: 'Non-Executive Director', capacity: 'Member' },
			{ name: 'Mr. Dipankar Mukherjee', role: 'Independent Director', capacity: 'Member' }
		]
	},
	{
		slug: 'nomination-remuneration-committee',
		name: 'Nomination and Remuneration Committee',
		members: [
			{ name: 'Mr. Amit Chowdhuri', role: 'Independent Director', capacity: 'Chairman' },
			{ name: 'Mr. Rajkamal Bhuyan', role: 'Non-Executive Director', capacity: 'Member' },
			{ name: 'Mr. Anjan Ghosh', role: 'Non-Executive Director', capacity: 'Member' },
			{ name: 'Mr. Amit Kiran Deb', role: 'Independent Director', capacity: 'Member' },
			{ name: 'Mrs. Mou Mukherjee', role: 'Independent Director', capacity: 'Member' },
			{ name: 'Mr. Himangshu Sekhar Das', role: 'Independent Director', capacity: 'Member' },
			{ name: 'Mr. Dipankar Mukherjee', role: 'Independent Director', capacity: 'Member' }
		]
	},
	{
		slug: 'stakeholders-relationship-committee',
		name: 'Stakeholders Relationship Committee',
		members: [
			{ name: 'Mr. Amit Chowdhuri', role: 'Independent Director', capacity: 'Chairman' },
			{ name: 'Mr. Somnath Chatterjee', role: 'Managing Director', capacity: 'Member' },
			{ name: 'Mr. Anjan Ghosh', role: 'Non-Executive Director', capacity: 'Member' }
		]
	},
	{
		slug: 'share-transfer-committee',
		name: 'Share Transfer Committee',
		members: [
			{ name: 'Mr. Anjan Ghosh', role: 'Non-Executive Director', capacity: 'Member' },
			{ name: 'Mr. Amit Chowdhuri', role: 'Independent Director', capacity: 'Member' },
			{ name: 'Mr. Somnath Chatterjee', role: 'Managing Director', capacity: 'Member' }
		]
	}
];

export const committeeSecretary = {
	name: 'Ms. Binita Pandey',
	role: 'Company Secretary',
	note: 'Acts as Secretary to all Board Committees.'
};
