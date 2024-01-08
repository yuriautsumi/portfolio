/**
 * Modified from: https://github.com/mattscholta/portfolio-remix/
 */
import type { Experience } from "./experience";
  
export const projects: Experience[] = [
  {
    title: "Project Name 1",
    url: "https://github.com/my-project",
    date: `Sept 2022 - Present`,
    dateRange: [new Date(2022, 9, 6)],
    description: `
      <p>
        My description of this project.
      </p>
    `,
    highlights: [
      `Highlight 1 of working on this.`,
      `Highlight 2 of working on this.`,
      `Highlight 3 of working here.`,
      `Highlight 4 of working here.`,
    ],
    image: `https://assets-global.website-files.com/602a3f3e454f14956d14543a/602a3f3e454f1438b61455af_ShiftsmartIcon.png`,
    tags: ["NodeJS", "TypeScript"],
    position: `Team Member`
  },
  {
    title: "Project Name 2",
    url: "https://github.com/my-project",
    date: `Sept 2019 - Dec 2019`,
    dateRange: [new Date(2019, 9, 6), new Date(2019, 12, 5)],
    description: `
      <p>
        My description of this project.
      </p>
    `,
    highlights: [
      `Highlight 1 of working on this.`,
      `Highlight 2 of working on this.`,
      `Highlight 3 of working here.`,
      `Highlight 4 of working here.`,
    ],
    image: `https://assets-global.website-files.com/602a3f3e454f14956d14543a/602a3f3e454f1438b61455af_ShiftsmartIcon.png`,
    tags: ["NodeJS", "TypeScript"],
    position: `Team Member`
  }
];
