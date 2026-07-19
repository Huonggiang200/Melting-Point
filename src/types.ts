export interface Flavor {
  id: string;
  name: string;
  story: string;
  ingredients: string[];
  pairing: string;
  temperature: string;
  origin: string;
  image: string;
  notes: string;
  color: string;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  flavors: Flavor[];
}

export interface MemoryResult {
  name: string;
  description: string;
  ingredients: string[];
  color: string;
}
