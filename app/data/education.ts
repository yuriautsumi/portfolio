/**
 * Modified from: https://github.com/mattscholta/portfolio-remix/
 */

export interface Education {
    school: string;
    schoolUrl: string;
    date: string;
    dateRange?: [start: Date, end?: Date];
    degree: string;
    major: string[];
    relevantCourses: string[];
    image?: string;
    title: string
}
  
export const degreeMap = {
    "Bachelor of Science": "B.Sc.",
    "Master of Engineering": "M.Eng.",
    "Master of Science": "M.Sc.",
}

  export const education: Education[] = [
    {
      school: "XX University",
      schoolUrl: "https://google.com/",
      date: `Sept 2021 - Sept 2022`,
      dateRange: [new Date(2021, 9, 1), new Date(2022, 9, 1)],
      degree: "Master of Engineering",
      major: ["Computer Science"],
      relevantCourses: [
        "Machine Learning for Healthcare"
      ],
      image: `https://assets-global.website-files.com/602a3f3e454f14956d14543a/602a3f3e454f1438b61455af_ShiftsmartIcon.png`,
      title: `Graduate`
    },
    {
        school: "XX University",
        schoolUrl: "https://google.com/",
        date: `Sept 2017 - May 2021`,
        dateRange: [new Date(2017, 9, 1), new Date(2021, 5, 31)],
        degree: "Bachelor of Science",
        major: ["Computer Science"],
        relevantCourses: [
            "Machine Learning",
            "Software Engineering",
            "Statistics",
            "Probability"
        ],
        image: `https://assets-global.website-files.com/602a3f3e454f14956d14543a/602a3f3e454f1438b61455af_ShiftsmartIcon.png`,
        title: `Undergraduate`
      }  
  ];