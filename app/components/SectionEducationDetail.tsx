/**
 * Modified from: https://github.com/mattscholta/portfolio-remix/
 */

import type { Education } from "~/data/education";
import { degreeMap } from "~/data/education";
import { getDuration } from "~/utils/getDuration"

export interface SectionEducationDetailProps {
  education: Education;
}

export const SectionEducationDetail = (
  props: SectionEducationDetailProps
) => {
  const { education } = props;
  const {
    school,
    schoolUrl,
    date,
    dateRange,
    degree,
    major,
    relevantCourses,
    image,
    title
  } = education;

  // Setup
  const start = dateRange ? dateRange[0] : new Date();
  const stop = dateRange?.[1] ? dateRange[1] : new Date();
  
  return (
    <div className="flex flex-col gap-10" key={title}>
      <div className="flex flex-col gap-2 text-base print:basis-8">
        <div className="block">
            <h3 className="flex items-center gap-2 font-bold">
            <a
              className="underline-offset-4 hover:underline print:text-color-copy-dark"
              dangerouslySetInnerHTML={{ __html: school }}
              href={schoolUrl}
              rel="noreferrer"
              target="_blank"
            />
            <img
            alt={`${school} favicon`}
            className="h-4 w-4"
            height="auto"
            loading="eager"
            src={image}
            width="auto"
            />
          </h3>
        </div>
        <h3 className="uppercase- text-xs font-medium">
          <div className="uppercase">{ degreeMap[degree].concat(" in ", major.join(", ")) }</div>
          <div className="text-color-copy-light">{ date.concat(` ${String.fromCharCode(183)} `, getDuration(start, stop)) }</div>
        </h3>
        <div className="block text-xs leading-4">
            <span>Relevant Courses: {relevantCourses.join(", ")}</span>
        </div>
      </div>


    </div>
  );
};