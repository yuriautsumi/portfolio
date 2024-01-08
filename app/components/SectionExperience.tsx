/**
 * Modified from: https://github.com/mattscholta/portfolio-remix/
 */

import { useState } from "react";
import { experience} from "~/data/experience";
import { projects} from "~/data/projects";
import { SectionExperienceDetail } from "~/components/SectionExperienceDetail";

export interface ExperienceTypeProps {
    isWork: boolean;
}
  
export const SectionExperience = ( props: ExperienceTypeProps ) => {
    const { isWork } = props;

    // Set header, data
    const header = isWork ? "Experience" : "Projects";
    const data = isWork ? experience : projects;

    // Hooks
    const minValue = 2;
    const [shown, setShown] = useState(minValue);

    // Setup
    const shownData = data.slice(0, shown);
    const showButton = data.length > minValue;

    // Handlers
    const onToggleExp = () => {
        setShown(shown === minValue ? data.length : minValue);
    };

    return (
        <section>
            <div>
                <h2 className="py-8 text-lg print:py-4 md:text-xl">{ header }</h2>
                <div className="mb-8 border-t border-solid border-color-border print:hidden" />
            </div>
        
            <div className="mb-10 flex flex-col gap-10">
                {shownData.map((exp) => (
                    <SectionExperienceDetail
                    experience={exp}
                    key={`${exp.title}/${exp.position}`}
                    />
                ))}
            </div>

            <div className="print:hidden">
                {
                    showButton && (
                        <button
                        className="rounded-md px-2 py-1 text-sm text-white transition-all duration-200 bg-blue-600 border border-transparent tems-center hover:bg-blue-700 focus:bg-blue-700" 
                        onClick={onToggleExp}
                        >
                        {shown === minValue ? "Show more" : "Show less"}
                        </button>
                    )
                }
            </div>
        </section>    
    )
}
