import { SectionEducation } from "~/components/SectionEducation";
import { SectionExperience } from "~/components/SectionExperience";
import { SectionSkills } from "~/components/SectionSkills";

export default function ResumePage() {
  return (
    <div className="m-auto max-w-5xl py-10 md:py-20 md:px-40">
        <div className="flex flex-col gap-20 px-4 md:flex-row md:px-0">
            <div className="resume-sections mb-20 flex flex-1 flex-col gap-10">
                <section>
                <h1 className="uppercase- mb-10 text-2xl font-extrabold md:text-4xl">
                    FirstName LastName
                </h1>
                <div className="flex items-center gap-10">
                    <p>
                    <span className="mr-1">👨‍💻</span> Introduction here.
                    </p>
                </div>
                </section>
                <SectionEducation />
                <SectionExperience isWork={ true} />
                <SectionExperience isWork={ false} />
                <SectionSkills />
            </div>
        </div>
    </div>
  );
}
