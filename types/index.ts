export type IsoDate = `${number}-${number}-${number}`;

export interface Stat {
  readonly label: "PAC" | "SHO" | "PAS" | "DRI" | "DEF" | "PHY";
  readonly value: number;
}

export interface Player {
  readonly portrait: string;
  readonly name: string;
  readonly position: string;
  readonly rating: number;
  readonly stats: readonly Stat[];
}

export interface Highlight {
  readonly title: string;
  readonly text: string;
}

export interface Chapter extends Highlight {
  readonly pick: string;
}

export interface FarewellEvent extends Highlight {
  readonly date: IsoDate;
  readonly map?: string;
}

export type DayStatus = "past" | "today" | "tomorrow" | "upcoming";
