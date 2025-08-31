import { BinType } from "../services/api";

export const getBinIcon = (binType: BinType) => {
	switch (binType) {
		case "recycling":
			return "sync";
		case "compost":
			return "leaf";
		case "donation":
			return "heart";
		case "hazardous":
			return "warning";
		case "trash":
			return "trash-bin";
	}
};

export const getBinColor = (binType: BinType) => {
	switch (binType) {
		case "recycling":
			return "bg-blue-500";
		case "compost":
			return "bg-green-500";
		case "donation":
			return "bg-purple-500";
		case "hazardous":
			return "bg-red-500";
		case "trash":
			return "bg-gray-500";
	}
};

export const getBinTextColor = (binType: BinType) => {
	switch (binType) {
		case "recycling":
			return "text-blue-600";
		case "compost":
			return "text-green-600";
		case "donation":
			return "text-purple-600";
		case "hazardous":
			return "text-red-600";
		case "trash":
			return "text-gray-600";
	}
};