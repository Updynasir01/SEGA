import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { learningAreas } from "../data/learning-areas";
import { sampleCourses } from "../data/sample-courses";
import { courseCategories, courses } from "./schema";

config({ path: ".env.local" });
config({ path: ".env" });

async function seed() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required to seed the database.");
  }

  const db = drizzle(neon(databaseUrl));

  const categoryIds = new Map<string, string>();

  for (const [index, area] of learningAreas.entries()) {
    const [category] = await db
      .insert(courseCategories)
      .values({
        name: area.title,
        slug: area.categorySlug,
        description: area.description,
        icon: area.icon,
        sortOrder: index + 1,
      })
      .onConflictDoUpdate({
        target: courseCategories.slug,
        set: {
          name: area.title,
          description: area.description,
          icon: area.icon,
          sortOrder: index + 1,
        },
      })
      .returning({ id: courseCategories.id, slug: courseCategories.slug });

    categoryIds.set(category.slug, category.id);
  }

  for (const course of sampleCourses) {
    const categoryId = categoryIds.get(course.categorySlug);

    if (!categoryId) {
      continue;
    }

    await db
      .insert(courses)
      .values({
        categoryId,
        title: course.title,
        slug: course.slug,
        shortDescription: course.shortDescription,
        description: course.description,
        imageUrl: course.imageUrl,
        level: course.level,
        duration: course.duration,
        status: "draft",
        availability: course.availability,
        featured: course.featured,
        learningOutcomes: course.learningOutcomes,
        curriculum: course.curriculum,
      })
      .onConflictDoUpdate({
        target: courses.slug,
        set: {
          title: course.title,
          shortDescription: course.shortDescription,
          description: course.description,
          imageUrl: course.imageUrl,
          categoryId,
          level: course.level,
          duration: course.duration,
          availability: course.availability,
          featured: course.featured,
          learningOutcomes: course.learningOutcomes,
          curriculum: course.curriculum,
        },
      });
  }

  console.log("Seeded course categories and draft sample courses.");
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
