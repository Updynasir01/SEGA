export type LearningArea = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  categorySlug: string;
};

export const learningAreas: LearningArea[] = [
  {
    slug: "gis-remote-sensing",
    title: "GIS & Remote Sensing",
    shortDescription:
      "Map, analyse, and interpret spatial information for environmental and development decisions.",
    description:
      "Build practical skills in Geographic Information Systems, satellite remote sensing, and Earth observation for mapping land, water, and environmental change.",
    icon: "map",
    categorySlug: "gis-remote-sensing",
  },
  {
    slug: "environmental-science",
    title: "Environmental Science",
    shortDescription:
      "Understand ecosystems, environmental monitoring, and evidence-based resource management.",
    description:
      "Study environmental systems, monitoring methods, and applied science that support conservation, planning, and sustainable development in Somalia.",
    icon: "eco",
    categorySlug: "environmental-science",
  },
  {
    slug: "meteorology-climate-science",
    title: "Meteorology & Climate Science",
    shortDescription:
      "Learn weather systems, climate processes, and the science behind environmental risk.",
    description:
      "Develop a foundation in meteorology and climate science, including atmospheric processes, climate variability, and their relevance to Somali communities.",
    icon: "partly_cloudy_day",
    categorySlug: "meteorology-climate-science",
  },
  {
    slug: "climate-data-analysis",
    title: "Climate Data Analysis",
    shortDescription:
      "Work with climate datasets to support planning, research, and decision-making.",
    description:
      "Gain practical skills for accessing, analysing, and interpreting climate data used in research, agriculture, water management, and public planning.",
    icon: "monitoring",
    categorySlug: "climate-data-analysis",
  },
  {
    slug: "hydrology-water-resources",
    title: "Hydrology & Water Resources",
    shortDescription:
      "Study water systems, watersheds, and the management of scarce water resources.",
    description:
      "Explore hydrological processes, watershed monitoring, and water resource assessment for drought preparedness and sustainable water management.",
    icon: "water_drop",
    categorySlug: "hydrology-water-resources",
  },
  {
    slug: "disaster-risk-management",
    title: "Disaster Risk Management",
    shortDescription:
      "Prepare for drought, flood, and climate-related risks through early warning and planning.",
    description:
      "Learn disaster risk concepts, early warning systems, and practical approaches for reducing vulnerability and strengthening community resilience.",
    icon: "crisis_alert",
    categorySlug: "disaster-risk-management",
  },
];
