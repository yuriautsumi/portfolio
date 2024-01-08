/**
 * Modified from: https://github.com/mattscholta/portfolio-remix/
 */

import { SectionEducationDetail } from "~/components/SectionEducationDetail";
import { education } from "~/data/education";

export const SectionEducation = () => {
    return (
        <section>
            <div>
                <h2 className="py-8 text-lg print:py-4 md:text-xl">Education</h2>
                <div className="mb-8 border-t border-solid border-color-border print:hidden" />
            </div>
        
            <div className="mb-10 flex flex-col gap-10">
                {education.map((edu) => (
                    <SectionEducationDetail
                    education={edu}
                    key={`${edu.school}/${edu.degree}`}
                    />
                ))}
            </div>
        </section>    
    )
}
