export const courseLevels = ["beginner", "intermediate", "advanced"] as const;
export const courseAvailabilities = ["open", "upcoming", "closed"] as const;

export type CourseLevel = (typeof courseLevels)[number];
export type CourseAvailability = (typeof courseAvailabilities)[number];

export type Course = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  category: string;
  categorySlug: string;
  instructorName: string | null;
  level: CourseLevel;
  duration: string;
  availability: CourseAvailability;
  featured: boolean;
  learningOutcomes: string[];
  curriculum: { title: string; summary: string }[];
  isSample: boolean;
};

export type CourseFilters = {
  query?: string;
  category?: string;
  level?: string;
  availability?: string;
};

export type CourseCatalogResult = {
  courses: Course[];
  source: "database" | "sample" | "empty";
};
