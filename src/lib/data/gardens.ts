import type { Garden } from '#lib/types/garden';

export const gardens: Garden[] = [
	{
		slug: 'gatoonga',
		name: 'Gatoonga Tea Estate',
		district: 'Jorhat',
		historicalDistrict: 'Jorhat',
		postOffice: 'P.O. Gatonga, Jorhat, Assam',
		hasFactory: true,
		factoryStatus: 'operating',
		certifications: ['ISO 22000:2018', 'FSSAI', 'Trustea'],
		areaUnderTeaHa: 261.97,
		grossAreaHa: 621.1,
		description: 'Flagship estate and home to one of B & A Limited’s three operating tea processing centres. Gatoonga has ranked number one in the all-India auction batting order for CTC tea prices across three consecutive years and gives its name to our packaged Assam CTC retail line.',
		highlights: ['Ranked No. 1 in the all-India auction batting order for CTC tea prices for three consecutive years', 'Home to an ISO 22000:2018, FSSAI and Trustea-verified factory', 'Source estate for the Gatoonga single-origin packaged retail tea launched in 2024'],
		facts: [
			{ label: 'District', value: 'Jorhat' },
			{ label: 'Post office', value: 'P.O. Gatonga' },
			{ label: 'Area under tea', value: '261.97 ha' },
			{ label: 'Gross estate area', value: '621.10 ha' },
			{ label: 'Processing unit', value: 'Operating (ISO 22000:2018, FSSAI, Trustea)' }
		],
		productionHistory: [
			{ year: 2022, ownLeafKg: 265772 },
			{ year: 2023, ownLeafKg: 275730 },
			{ year: 2024, ownLeafKg: 232226 }
		]
	},
	{
		slug: 'sangsua',
		name: 'Sangsua Tea Estate',
		district: 'Jorhat',
		historicalDistrict: 'Jorhat',
		postOffice: 'P.O. Gatonga, Jorhat, Assam',
		hasFactory: true,
		factoryStatus: 'upcoming',
		certifications: ['ISO 22000:2018', 'FSSAI', 'Trustea'],
		areaUnderTeaHa: 389.74,
		grossAreaHa: 863.64,
		description: 'Our largest estate by tea area in Jorhat district, spanning nearly 390 hectares under tea. Sangsua also hosts the Kaziranga Golf Resort on a 150-acre parcel amidst the tea bushes and is commissioning a new modern tea processing centre.',
		highlights: ['Largest B & A garden by area under tea (389.74 ha)', 'New modern tea processing unit under development', 'Home to the Kaziranga Golf Resort and heritage hospitality experiences'],
		facts: [
			{ label: 'District', value: 'Jorhat' },
			{ label: 'Post office', value: 'P.O. Gatonga' },
			{ label: 'Area under tea', value: '389.74 ha' },
			{ label: 'Gross estate area', value: '863.64 ha' },
			{ label: 'Processing unit', value: 'Modern factory upcoming' }
		],
		productionHistory: [
			{ year: 2022, ownLeafKg: 590841 },
			{ year: 2023, ownLeafKg: 635610 },
			{ year: 2024, ownLeafKg: 488441 }
		]
	},
	{
		slug: 'kuhum',
		name: 'Kuhum Tea Estate',
		district: 'Jorhat',
		historicalDistrict: 'Jorhat',
		postOffice: 'P.O. Titabar, Jorhat, Assam',
		hasFactory: false,
		areaUnderTeaHa: 122.96,
		grossAreaHa: 274.52,
		description: 'A compact, high-quality South Bank garden near Titabar in Jorhat district, supplying fresh green leaf directly to our nearby processing centres.',
		highlights: ['Located in the Titabar tea belt of Jorhat district', 'Fresh green leaf transported daily to company processing units'],
		facts: [
			{ label: 'District', value: 'Jorhat' },
			{ label: 'Post office', value: 'P.O. Titabar' },
			{ label: 'Area under tea', value: '122.96 ha' },
			{ label: 'Gross estate area', value: '274.52 ha' }
		],
		productionHistory: [
			{ year: 2022, ownLeafKg: 162016 },
			{ year: 2023, ownLeafKg: 162236 },
			{ year: 2024, ownLeafKg: 150576 }
		]
	},
	{
		slug: 'samaguri',
		name: 'Samaguri Tea Estate',
		district: 'Jorhat',
		historicalDistrict: 'Jorhat',
		postOffice: 'P.O. Gatonga, Jorhat, Assam',
		hasFactory: false,
		areaUnderTeaHa: 240.1,
		grossAreaHa: 375.06,
		description: 'Positioned alongside Gatoonga and Sangsua in the Gatonga belt of Jorhat district, Samaguri contributes consistent South Bank leaf across 240 hectares of tea.',
		highlights: ['240.10 hectares under tea in the Gatonga belt', 'Integrated leaf transport to company factories on the day of plucking'],
		facts: [
			{ label: 'District', value: 'Jorhat' },
			{ label: 'Post office', value: 'P.O. Gatonga' },
			{ label: 'Area under tea', value: '240.10 ha' },
			{ label: 'Gross estate area', value: '375.06 ha' }
		],
		productionHistory: [
			{ year: 2022, ownLeafKg: 283473 },
			{ year: 2023, ownLeafKg: 309459 },
			{ year: 2024, ownLeafKg: 277000 }
		]
	},
	{
		slug: 'mokrung',
		name: 'Mokrung Tea Estate',
		district: 'Golaghat',
		historicalDistrict: 'Golaghat',
		postOffice: 'P.O. Furkating, Golaghat, Assam',
		hasFactory: true,
		factoryStatus: 'operating',
		certifications: ['ISO 22000:2018', 'FSSAI', 'Trustea'],
		areaUnderTeaHa: 250.36,
		grossAreaHa: 491.19,
		description: 'Located near Furkating in Golaghat district, Mokrung operates one of our three active processing centres and has been ranked among the top three gardens in auction batting orders.',
		highlights: ['Ranked No. 3 in auction batting order for quality CTC teas', 'Operating factory certified to ISO 22000:2018, FSSAI and Trustea standards'],
		facts: [
			{ label: 'District', value: 'Golaghat' },
			{ label: 'Post office', value: 'P.O. Furkating' },
			{ label: 'Area under tea', value: '250.36 ha' },
			{ label: 'Gross estate area', value: '491.19 ha' },
			{ label: 'Processing unit', value: 'Operating (ISO 22000:2018, FSSAI, Trustea)' }
		],
		productionHistory: [
			{ year: 2022, ownLeafKg: 396686 },
			{ year: 2023, ownLeafKg: 348855 },
			{ year: 2024, ownLeafKg: 411297 }
		]
	},
	{
		slug: 'salkathoni',
		name: 'Salkathoni Tea Estate',
		district: 'Charaideo',
		historicalDistrict: 'Sibsagar',
		postOffice: 'P.O. Sapekhati, Charaideo (Sibsagar), Assam',
		hasFactory: true,
		factoryStatus: 'operating',
		certifications: ['ISO 22000:2018', 'FSSAI', 'Trustea'],
		areaUnderTeaHa: 290.2,
		grossAreaHa: 412.67,
		description: 'Situated near Sapekhati in the Charaideo (historically Sibsagar) tea belt, Salkathoni runs our third active CTC processing unit serving the eastern gardens.',
		highlights: ['Operating factory certified to ISO 22000:2018, FSSAI and Trustea standards', 'Processes own-garden leaf alongside leaf from neighbouring estates'],
		facts: [
			{ label: 'District', value: 'Charaideo (Sibsagar belt)' },
			{ label: 'Post office', value: 'P.O. Sapekhati' },
			{ label: 'Area under tea', value: '290.20 ha' },
			{ label: 'Gross estate area', value: '412.67 ha' },
			{ label: 'Processing unit', value: 'Operating (ISO 22000:2018, FSSAI, Trustea)' }
		],
		productionHistory: [
			{ year: 2022, ownLeafKg: 440981 },
			{ year: 2023, ownLeafKg: 384200 },
			{ year: 2024, ownLeafKg: 353615 }
		]
	},
	{
		slug: 'barasali',
		name: 'Barasali Tea Estate',
		district: 'Charaideo',
		historicalDistrict: 'Sibsagar',
		postOffice: 'P.O. Borhat, Charaideo (Sibsagar), Assam',
		hasFactory: false,
		areaUnderTeaHa: 324.06,
		grossAreaHa: 470.5,
		description: 'The historic garden from which B & A Limited takes its origin — the company was incorporated as Barasali Tea Company in 1915. Located near Borhat in the Sibsagar/Charaideo belt.',
		highlights: ['Founding estate of the company, originally incorporated as Barasali Tea Company in 1915', '324.06 hectares under tea near Borhat'],
		facts: [
			{ label: 'District', value: 'Charaideo (Sibsagar belt)' },
			{ label: 'Post office', value: 'P.O. Borhat' },
			{ label: 'Area under tea', value: '324.06 ha' },
			{ label: 'Gross estate area', value: '470.50 ha' }
		],
		productionHistory: [
			{ year: 2022, ownLeafKg: 570086 },
			{ year: 2023, ownLeafKg: 549316 },
			{ year: 2024, ownLeafKg: 485866 }
		]
	},
	{
		slug: 'moheema',
		name: 'Moheema Tea Estate',
		district: 'Golaghat',
		historicalDistrict: 'Golaghat',
		postOffice: 'Golaghat, Assam',
		hasFactory: false,
		areaUnderTeaHa: 306.14,
		grossAreaHa: 576.74,
		description: 'Acquired on 25 January 2024, Moheema is a 150-year-old garden lying roughly 27 km from Jorhat and 17 km from Golaghat. Planted with classic Assam clones including TV1, TV23, TV17 and TS520.',
		highlights: ['150-year-old tea garden acquired by B & A Limited in January 2024', 'Planted with TV1, TV23, TV17 and TS520 tea cultivars', '306.14 hectares under tea in Golaghat district'],
		facts: [
			{ label: 'District', value: 'Golaghat' },
			{ label: 'Acquired', value: '25 January 2024' },
			{ label: 'Cultivars (Jaat)', value: 'TV1, TV23, TV17, TS520' },
			{ label: 'Area under tea', value: '306.14 ha' },
			{ label: 'Gross estate area', value: '576.74 ha' }
		],
		productionHistory: [{ year: 2024, ownLeafKg: 306003 }]
	}
];
