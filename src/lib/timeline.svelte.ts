export const timelineEventActionState: { [key: string]: number } = {
	NONE: 0,
	EDIT: 1,
	CREATE: 2,
};

export class TimelineEvent {
	id: number;
	name: string = $state("");
	description: Array<string> = $state([""]);
	actionState: number = $state(timelineEventActionState.NONE);

	constructor(name: string, description: Array<string>) {
		this.id = Math.floor(Math.random() * 10 ** 10); // TODO: Make better ID generation
		this.name = name;
		this.description = description;
	}
}
