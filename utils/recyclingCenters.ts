export interface RecyclingCenter {
	name: string;
	address: string;
	distance: string;
	type: string;
	phone?: string;
}

export const recyclingCenters: RecyclingCenter[] = [
	{
		name: "Dubai Municipality Recycling Center",
		address: "Al Warsan Industrial Area, Dubai",
		distance: "2.3 km",
		type: "General Recycling",
		phone: "+971-4-206-4444",
	},
	{
		name: "Green Planet Recycling",
		address: "Jumeirah Beach Road, Dubai",
		distance: "4.1 km",
		type: "Plastic & Metal",
		phone: "+971-4-349-4949",
	},
	{
		name: "Emirates Environmental Group",
		address: "Business Bay, Dubai",
		distance: "5.8 km",
		type: "E-waste & Paper",
		phone: "+971-4-344-8622",
	},
];