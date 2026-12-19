"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { learningAreas } from "@/lib/data/learning-areas";

export function CourseFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  function updateParams(next: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === "all") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    const queryString = params.toString();
    router.push(queryString ? `/courses?${queryString}` : "/courses");
  }

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateParams({ q: query.trim() });
  }

  return (
    <div className="rounded-xl border border-line bg-white p-5 shadow-[0_10px_30px_rgba(0,75,68,0.05)]">
      <form onSubmit={onSearch} className="grid gap-4 lg:grid-cols-[1.4fr_repeat(3,1fr)_auto] lg:items-end">
        <div>
          <Label htmlFor="course-search">Search by title</Label>
          <div className="relative">
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[20px] text-muted"
            />
            <Input
              id="course-search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses"
              className="pl-10"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="course-category">Category</Label>
          <select
            id="course-category"
            className="min-h-11 w-full rounded-md border border-line bg-white px-3 text-sm"
            value={searchParams.get("category") ?? "all"}
            onChange={(event) => updateParams({ category: event.target.value })}
          >
            <option value="all">All categories</option>
            {learningAreas.map((area) => (
              <option key={area.slug} value={area.categorySlug}>
                {area.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="course-level">Level</Label>
          <select
            id="course-level"
            className="min-h-11 w-full rounded-md border border-line bg-white px-3 text-sm"
            value={searchParams.get("level") ?? "all"}
            onChange={(event) => updateParams({ level: event.target.value })}
          >
            <option value="all">All levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div>
          <Label htmlFor="course-availability">Availability</Label>
          <select
            id="course-availability"
            className="min-h-11 w-full rounded-md border border-line bg-white px-3 text-sm"
            value={searchParams.get("availability") ?? "all"}
            onChange={(event) => updateParams({ availability: event.target.value })}
          >
            <option value="all">All availability</option>
            <option value="open">Open</option>
            <option value="upcoming">Upcoming</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        <Button type="submit" icon="search">
          Search
        </Button>
      </form>
    </div>
  );
}
