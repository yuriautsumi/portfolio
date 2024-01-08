/**
 * Modified from: https://github.com/mattscholta/portfolio-remix/
 */

export interface Experience {
    title: string;
    url?: string;
    date: string;
    dateRange?: [start: Date, end?: Date];
    description: string;
    highlights: string[];
    image?: string;
    tags: string[];
    position: string;
  }
  
  export const experience: Experience[] = [
    {
      title: "Facebook",
      url: "https://facebook.com/",
      date: `Sept 2022 - Present`,
      dateRange: [new Date(2022, 9, 6)],
      description: `
        <p>
          My description of working at this company. 
        </p>
      `,
      highlights: [
        `Highlight 1 of working here.`,
        `Highlight 2 of working here.`,
        `Highlight 3 of working here.`,
        `Highlight 4 of working here.`,
      ],
      image: `https://assets-global.website-files.com/602a3f3e454f14956d14543a/602a3f3e454f1438b61455af_ShiftsmartIcon.png`,
      tags: ["NodeJS", "TypeScript"],
      position: `Staff Engineer`
    },
    {
      title: "Apple",
      url: "https://apple.com/",
      date: `Apr 2021 - Aug 2022`,
      dateRange: [new Date(2021, 4, 1), new Date(2022, 7, 15)],
      description: `
        <p>
          My description of working at this company. 
        </p>
      `,
      // <p>One year in and we've accomplished so much. Here are a few milestones worth mentioning.</p>
      highlights: [
        `Highlight 1 of working here.`,
        `Highlight 2 of working here.`,
        `Highlight 3 of working here.`,
        `Highlight 4 of working here.`,
      ],
      image: `https://haldi.com/favicon.ico`,
      tags: [
        "Docker",
        "Google Cloud",
        "GraphQL",
        "GraphQL Nexus",
        "NextJS",
        "NodeJS",
        "Serverless",
        "TailwindCSS",
        "TypeScript"
      ],
      position: `Principal Engineer`
    },
    {
      title: "Netflix",
      url: "https://netflix.com",
      date: `Feb 2016 - Apr 2021`,
      dateRange: [new Date("February 2016"), new Date("April 2021")],
      description: `
        <p>
          My description of working at this company. 
        </p>
      `,
      highlights: [
        `Highlight 1 of working here.`,
        `Highlight 2 of working here.`,
        `Highlight 3 of working here.`,
        `Highlight 4 of working here.`,
      ],
      image: `https://cf-tup-assets.thredup.com/shop/images/manifest_v2/favicon_96.png`,
      tags: [
        "CSS",
        "Docker",
        "HTML",
        "Kubernetes",
        "PostCSS",
        "NodeJS",
        "React",
        "TailwindCSS",
        "TypeScript",
        "Webpack"
      ],
      position: `Staff Engineer`
    },
    {
      title: "Google",
      url: "https://bynd.com",
      date: `Nov 2011 - Apr 2015`,
      dateRange: [new Date(2011, 11, 1), new Date(2015, 4, 1)],
      description: `
        <p>
          My description of working at this company. 
        </p>
      `,
      highlights: [
        `Highlight 1 of working here.`,
        `Highlight 2 of working here.`,
        `Highlight 3 of working here.`,
        `Highlight 4 of working here.`,
      ],
      image: `https://bynd.com/favicon.ico`,
      tags: [
        "AngularJS",
        "BackboneJS",
        "CSS",
        "Google Cloud",
        "HTML",
        "Javascript"
      ],
      position: `Engineer`
    }
  ];
  
  export interface Social {
    icon: string;
    title: string;
    url: string;
  }
  
  export const social: Social[] = [
    {
      icon: `/images/svg/envelope.svg`,
      title: `first.last`,
      url: `mailto:temporary-email@gmail.com`
    },
    // {
    //   icon: `/images/svg/phone.svg`,
    //   title: `(415) 722-7481`,
    //   url: `tel:+14157227481`
    // },
    {
      icon: `/images/svg/github.svg`,
      title: `majorcoder`,
      url: `https://github.com/majorcoder`
    },
    {
      icon: `/images/svg/linkedin.svg`,
      title: `/in/MyName`,
      url: `https://www.linkedin.com/in/MyName`
    },
    {
      icon: `/images/svg/twitter.svg`,
      title: `@tweeter`,
      url: `https://twitter.com/tweeter`
    }
  ];