import type { Course } from "@/types/course";

export const sampleCourses: Course[] = [
  {
    id: "sample-intro-gis",
    slug: "introduction-to-gis",
    title: "Introduction to GIS",
    shortDescription:
      "A practical introduction to geographic information systems for mapping and spatial analysis.",
    description:
      "This sample course outline introduces the foundations of GIS, including spatial data, map production, and basic analysis for environmental and planning applications. It is development content used to demonstrate the course catalogue and is not a confirmed live offering.",
    imageUrl: "/images/courses/gis.jpg",
    category: "GIS & Remote Sensing",
    categorySlug: "gis-remote-sensing",
    instructorName: null,
    level: "beginner",
    duration: "6 weeks",
    availability: "upcoming",
    featured: true,
    learningOutcomes: [
      "Explain core GIS concepts and spatial data types.",
      "Prepare simple maps from environmental and administrative datasets.",
      "Apply basic spatial analysis to a local case study.",
    ],
    curriculum: [
      {
        title: "Foundations of GIS",
        summary: "Spatial thinking, coordinate systems, and GIS software orientation.",
      },
      {
        title: "Working with spatial data",
        summary: "Vector and raster data, attributes, and data quality.",
      },
      {
        title: "Mapping and analysis",
        summary: "Map layout, simple overlays, and interpretation of results.",
      },
    ],
    isSample: true,
  },
  {
    id: "sample-remote-sensing",
    slug: "remote-sensing-fundamentals",
    title: "Remote Sensing Fundamentals",
    shortDescription:
      "Learn how satellite imagery is used to observe land, vegetation, and environmental change.",
    description:
      "This sample course outline covers the principles of remote sensing and Earth observation. It is development content for the public catalogue and is not a confirmed live institutional offering.",
    imageUrl: "/images/courses/remote-sensing.jpg",
    category: "GIS & Remote Sensing",
    categorySlug: "gis-remote-sensing",
    instructorName: null,
    level: "intermediate",
    duration: "8 weeks",
    availability: "upcoming",
    featured: true,
    learningOutcomes: [
      "Describe how Earth observation satellites capture environmental information.",
      "Interpret basic satellite image products.",
      "Identify suitable remote sensing approaches for monitoring land and vegetation.",
    ],
    curriculum: [
      {
        title: "Principles of remote sensing",
        summary: "Electromagnetic energy, sensors, and image characteristics.",
      },
      {
        title: "Image interpretation",
        summary: "Visual interpretation, indices, and change awareness.",
      },
      {
        title: "Applied Earth observation",
        summary: "Using imagery for environmental monitoring workflows.",
      },
    ],
    isSample: true,
  },
  {
    id: "sample-environment",
    slug: "environmental-monitoring-essentials",
    title: "Environmental Monitoring Essentials",
    shortDescription:
      "An introduction to observing environmental conditions and recording reliable field information.",
    description:
      "This sample course outline introduces environmental monitoring concepts for students and practitioners. It is development content and is not a confirmed live offering.",
    imageUrl: "/images/courses/environment.jpg",
    category: "Environmental Science",
    categorySlug: "environmental-science",
    instructorName: null,
    level: "beginner",
    duration: "6 weeks",
    availability: "upcoming",
    featured: true,
    learningOutcomes: [
      "Explain why environmental monitoring supports planning and conservation.",
      "Identify common indicators for land, water, and ecosystem condition.",
      "Outline a simple monitoring plan for a local environmental issue.",
    ],
    curriculum: [
      {
        title: "Environmental systems",
        summary: "Key environmental processes and human-environment interactions.",
      },
      {
        title: "Monitoring methods",
        summary: "Observation, sampling, and data recording principles.",
      },
      {
        title: "Communicating findings",
        summary: "Turning monitoring results into clear environmental information.",
      },
    ],
    isSample: true,
  },
  {
    id: "sample-meteorology",
    slug: "meteorology-and-climate-science",
    title: "Meteorology and Climate Science",
    shortDescription:
      "A foundation in weather systems, climate processes, and climate risk in the Horn of Africa.",
    description:
      "This sample course outline introduces meteorology and climate science for learners preparing for environmental and climate-related work. It is development content and is not a confirmed live offering.",
    imageUrl: "/images/courses/climate.jpg",
    category: "Meteorology & Climate Science",
    categorySlug: "meteorology-climate-science",
    instructorName: null,
    level: "intermediate",
    duration: "8 weeks",
    availability: "upcoming",
    featured: false,
    learningOutcomes: [
      "Describe basic atmospheric and climate processes.",
      "Distinguish weather variability from longer-term climate patterns.",
      "Relate climate information to environmental risk in Somalia.",
    ],
    curriculum: [
      {
        title: "Weather and the atmosphere",
        summary: "Core meteorological concepts and observation.",
      },
      {
        title: "Climate systems",
        summary: "Climate drivers, variability, and regional context.",
      },
      {
        title: "Climate information for decisions",
        summary: "Using climate science in planning and risk awareness.",
      },
    ],
    isSample: true,
  },
  {
    id: "sample-climate-data",
    slug: "climate-data-analysis",
    title: "Climate Data Analysis",
    shortDescription:
      "Practical methods for accessing, checking, and interpreting climate datasets.",
    description:
      "This sample course outline focuses on working with climate data for analysis and reporting. It is development content and is not a confirmed live offering.",
    imageUrl: "/images/courses/climate.jpg",
    category: "Climate Data Analysis",
    categorySlug: "climate-data-analysis",
    instructorName: null,
    level: "intermediate",
    duration: "6 weeks",
    availability: "upcoming",
    featured: true,
    learningOutcomes: [
      "Identify common sources of climate and weather data.",
      "Prepare datasets for basic analysis and quality checks.",
      "Interpret simple climate summaries for a planning question.",
    ],
    curriculum: [
      {
        title: "Climate data sources",
        summary: "Stations, reanalysis, satellite products, and metadata.",
      },
      {
        title: "Data preparation",
        summary: "Cleaning, units, time series, and documentation.",
      },
      {
        title: "Analysis and communication",
        summary: "Summary statistics, visualisation, and interpretation.",
      },
    ],
    isSample: true,
  },
  {
    id: "sample-hydrology",
    slug: "hydrology-and-water-resources",
    title: "Hydrology and Water Resources",
    shortDescription:
      "Study watershed processes and practical approaches to water resource assessment.",
    description:
      "This sample course outline introduces hydrology and water resources management. It is development content and is not a confirmed live offering.",
    imageUrl: "/images/courses/hydrology.jpg",
    category: "Hydrology & Water Resources",
    categorySlug: "hydrology-water-resources",
    instructorName: null,
    level: "intermediate",
    duration: "8 weeks",
    availability: "upcoming",
    featured: false,
    learningOutcomes: [
      "Explain the main components of the hydrological cycle.",
      "Describe watershed monitoring and water resource assessment methods.",
      "Relate hydrological information to drought and water planning.",
    ],
    curriculum: [
      {
        title: "Hydrological foundations",
        summary: "Rainfall, runoff, groundwater, and water balance.",
      },
      {
        title: "Watershed assessment",
        summary: "Catchment characteristics and monitoring approaches.",
      },
      {
        title: "Water resources planning",
        summary: "Using hydrological information for sustainable management.",
      },
    ],
    isSample: true,
  },
  {
    id: "sample-drm",
    slug: "disaster-risk-management",
    title: "Disaster Risk Management",
    shortDescription:
      "Learn risk concepts, preparedness, and the role of early warning in reducing disaster impacts.",
    description:
      "This sample course outline introduces disaster risk management and early warning concepts. It is development content and is not a confirmed live offering.",
    imageUrl: "/images/courses/disaster.jpg",
    category: "Disaster Risk Management",
    categorySlug: "disaster-risk-management",
    instructorName: null,
    level: "beginner",
    duration: "6 weeks",
    availability: "upcoming",
    featured: false,
    learningOutcomes: [
      "Define hazard, exposure, vulnerability, and disaster risk.",
      "Describe the purpose of early warning systems.",
      "Outline practical preparedness actions for climate-related hazards.",
    ],
    curriculum: [
      {
        title: "Understanding disaster risk",
        summary: "Hazards, vulnerability, and community exposure.",
      },
      {
        title: "Early warning systems",
        summary: "Monitoring, communication, and anticipatory action.",
      },
      {
        title: "Preparedness and resilience",
        summary: "Planning measures that reduce disaster impacts.",
      },
    ],
    isSample: true,
  },
];
