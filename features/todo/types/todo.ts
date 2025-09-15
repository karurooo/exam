export type Tasks = {
	title: string;
	critical: Critical | null;
	assigned: string;
};

export enum Critical {
	Critical = "critical",
	Immediate = "immediate",
	Easy = "easy",
}
