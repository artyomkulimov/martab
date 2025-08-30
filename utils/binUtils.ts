export const getBinIcon = (binType: string) => {
	switch (binType) {
		case "recycling":
			return "sync";
		case "compost":
			return "leaf";
		default:
			return "trash-bin";
	}
};

export const getBinColor = (binType: string) => {
	switch (binType) {
		case "recycling":
			return "bg-green-500";
		case "compost":
			return "bg-amber-600";
		default:
			return "bg-gray-500";
	}
};

export const getBinTextColor = (binType: string) => {
	switch (binType) {
		case "recycling":
			return "text-green-600";
		case "compost":
			return "text-amber-600";
		default:
			return "text-gray-600";
	}
};