export interface Flavor {
  name: string;
  gf?: boolean;
  vg?: boolean;
}

export interface Topping {
  name: string;
  gf?: boolean;
  vg?: boolean;
}

export interface Week {
  id: string;
  range: string;
  start: string;
  end: string;
  flavors: Flavor[];
  topping: Topping;
}

export interface Friend {
  id: string;
  name: string;
  color: string;
}

export interface Entry {
  flavors?: string[];
  topping?: boolean;
  sprinkles?: boolean;
  stars?: number;
  comment?: string;
  ts?: number;
}

// { [weekId]: { [friendId]: Entry } }
export type Logs = Record<string, Record<string, Entry>>;
