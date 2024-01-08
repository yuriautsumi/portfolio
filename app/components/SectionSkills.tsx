/**
 * Modified from: https://github.com/mattscholta/portfolio-remix/
 */

import { experience} from "~/data/experience";
import { projects} from "~/data/projects";
  
export const SectionSkills = () => {
    // Get list of skills
    const skills1 = experience.reduce((acc, exp) => acc.concat(exp.tags), [])
    const skills2 = projects.reduce((acc, exp) => acc.concat(exp.tags), [])
    const skills = [...new Set(skills1.concat(skills2))];

    return (
        <section>
            <div>
                <h2 className="py-8 text-lg print:py-4 md:text-xl">Skills</h2>
                <div className="mb-8 border-t border-solid border-color-border print:hidden" />
            </div>
        
            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <button className="rounded-md px-2 py-1 text-sm text-white transition-all duration-200 bg-blue-600 border border-transparent tems-center hover:bg-blue-700 focus:bg-blue-700" key={ skill} type="button">{ skill }</button>
                ))}
            </div>
        </section>    
    )
}
