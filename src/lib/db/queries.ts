import { and, asc, eq } from "drizzle-orm";
import { cacheLife } from "next/cache";
import { sampleCourses } from "@/lib/data/sample-courses";
import { getDb, isDatabaseConfigured } from "@/lib/db";
import {
  courseCategories,
  courseInstructors,
  courses,
  userProfiles,
} from "@/lib/db/schema";
import type {
  Course,
  CourseAvailability,
  CourseCatalogResult,
  CourseFilters,
  CourseLevel,
} from "@/types/course";

function matchesFilters(course: Course, filters: CourseFilters) {
  const query = filters.query?.trim().toLowerCase();
  const category = filters.category?.trim();
  const level = filters.level?.trim();
  const availability = filters.availability?.trim();

  if (query && !course.title.toLowerCase().includes(query)) {
    return false;
  }

  if (category && category !== "all" && course.categorySlug !== category) {
    return false;
  }

  if (level && level !== "all" && course.level !== level) {
    return false;
  }

  if (
    availability &&
    availability !== "all" &&
    course.availability !== availability
  ) {
    return false;
  }

  return true;
}

function mapDatabaseCourse(row: {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  imageUrl: string | null;
  category: string;
  categorySlug: string;
  instructorName: string | null;
  level: CourseLevel;
  duration: string;
  availability: CourseAvailability;
  featured: boolean;
  learningOutcomes: string[];
  curriculum: { title: string; summary: string }[];
}): Course {
  return {
    ...row,
    imageUrl: row.imageUrl ?? "/images/courses/gis.jpg",
    isSample: false,
  };
}

async function getDatabaseCourses(): Promise<Course[]> {
  "use cache";
  cacheLife("minutes");

  const db = getDb();

  if (!db) {
    return [];
  }

  const rows = await db
    .select({
      id: courses.id,
      slug: courses.slug,
      title: courses.title,
      shortDescription: courses.shortDescription,
      description: courses.description,
      imageUrl: courses.imageUrl,
      category: courseCategories.name,
      categorySlug: courseCategories.slug,
      instructorName: userProfiles.fullName,
      level: courses.level,
      duration: courses.duration,
      availability: courses.availability,
      featured: courses.featured,
      learningOutcomes: courses.learningOutcomes,
      curriculum: courses.curriculum,
    })
    .from(courses)
    .innerJoin(courseCategories, eq(courses.categoryId, courseCategories.id))
    .leftJoin(
      courseInstructors,
      and(
        eq(courseInstructors.courseId, courses.id),
        eq(courseInstructors.isLead, true),
      ),
    )
    .leftJoin(userProfiles, eq(userProfiles.userId, courseInstructors.userId))
    .where(eq(courses.status, "published"))
    .orderBy(asc(courses.title));

  return rows.map(mapDatabaseCourse);
}

export async function getCourseCatalog(
  filters: CourseFilters = {},
): Promise<CourseCatalogResult> {
  if (!isDatabaseConfigured()) {
    return {
      courses: sampleCourses.filter((course) => matchesFilters(course, filters)),
      source: "sample",
    };
  }

  const coursesFromDatabase = await getDatabaseCourses();

  if (coursesFromDatabase.length === 0) {
    return { courses: [], source: "empty" };
  }

  return {
    courses: coursesFromDatabase.filter((course) =>
      matchesFilters(course, filters),
    ),
    source: "database",
  };
}

export async function getFeaturedCourses() {
  const catalog = await getCourseCatalog();
  return {
    ...catalog,
    courses: catalog.courses.filter((course) => course.featured).slice(0, 3),
  };
}

export async function getCourseBySlug(slug: string) {
  const catalog = await getCourseCatalog();
  return {
    course: catalog.courses.find((course) => course.slug === slug) ?? null,
    source: catalog.source,
  };
}

export async function getCoursesByCategory(categorySlug: string) {
  const catalog = await getCourseCatalog({ category: categorySlug });
  return catalog;
}
