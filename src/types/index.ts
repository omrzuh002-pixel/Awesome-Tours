export type Category = "day" | "road-trip" | "wine" | "wildlife";

export interface Tour {
  id: string;
  title: string;
  categories: Category[];
  duration: string;
  highlights: string[];
  itinerary: { label: string; summary: string }[];
}

export interface Stop {
  name: string;
  driveFromPrevious: string | null;
  highlights: string[];
}
