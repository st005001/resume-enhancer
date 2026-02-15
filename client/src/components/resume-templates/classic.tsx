import { ResumeData } from "@/lib/resume-context";

export function ClassicTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div className="w-full h-full bg-white text-black font-serif p-10 leading-relaxed min-h-[297mm]">
      {/* Header */}
      <div className="text-center border-b-2 border-black pb-6 mb-6">
        <h1 className="text-4xl font-bold uppercase tracking-wide mb-2">{personalInfo.fullName}</h1>
        <div className="text-sm space-x-3 text-gray-700">
          <span>{personalInfo.location}</span>
          <span>•</span>
          <span>{personalInfo.phone}</span>
          <span>•</span>
          <span>{personalInfo.email}</span>
          {personalInfo.linkedin && (
             <>
                <span>•</span>
                <a href={personalInfo.linkedin} className="text-blue-800 hover:underline">LinkedIn</a>
             </>
          )}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 pb-1">Professional Summary</h2>
          <p className="text-sm text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 pb-1">Professional Experience</h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold">
                  <div className="text-base">{exp.company}</div>
                  <div className="text-sm italic">{exp.startDate} – {exp.current ? "Present" : exp.endDate}</div>
                </div>
                <div className="italic text-sm mb-1">{exp.position}</div>
                <p className="text-sm text-justify whitespace-pre-line">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 pb-1">Education</h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline font-bold">
                  <div>{edu.school}</div>
                  <div className="text-sm font-normal">{edu.graduationDate}</div>
                </div>
                <div className="italic text-sm">{edu.degree}</div>
                {edu.description && <p className="text-sm mt-1">{edu.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 pb-1">Skills</h2>
          <p className="text-sm">
            {skills.map(s => s.name).join(" • ")}
          </p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold uppercase border-b border-gray-400 mb-3 pb-1">Key Projects</h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex justify-between items-baseline font-bold">
                  <div>{proj.name}</div>
                </div>
                <p className="text-sm text-justify">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
