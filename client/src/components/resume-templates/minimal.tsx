import { ResumeData } from "@/lib/resume-context";

export function MinimalTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div className="w-full h-full bg-white text-gray-800 font-sans p-12 min-h-[297mm]">
      {/* Header */}
      <header className="mb-12">
        <h1 className="text-5xl font-light tracking-tight text-gray-900 mb-4">{personalInfo.fullName}</h1>
        <div className="text-sm text-gray-500 flex flex-wrap gap-x-6 gap-y-2 uppercase tracking-wider font-medium">
          {personalInfo.title && <span>{personalInfo.title}</span>}
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.linkedin && <span>LinkedIn</span>}
        </div>
      </header>

      <div className="grid grid-cols-[1fr_2fr] gap-12">
        {/* Left Column */}
        <div className="space-y-10">
          {/* Contact / Links - Repeated for visual balance or removed if in header? Let's put skills here */}
          
          {skills.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Expertise</h3>
              <ul className="space-y-2 text-sm font-medium text-gray-700">
                {skills.map(skill => (
                  <li key={skill.id} className="block pb-2 border-b border-gray-100 last:border-0">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Education</h3>
              <div className="space-y-6">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="font-bold text-gray-900">{edu.school}</div>
                    <div className="text-sm text-gray-600">{edu.degree}</div>
                    <div className="text-xs text-gray-400 mt-1">{edu.graduationDate}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-10">
          {personalInfo.summary && (
            <section>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                {personalInfo.summary}
              </p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Experience</h3>
              <div className="space-y-8">
                {experience.map((exp) => (
                  <div key={exp.id} className="group">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-bold text-lg text-gray-900">{exp.position}</h4>
                      <span className="text-xs font-medium text-gray-400">
                        {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    <div className="text-sm text-blue-600 font-medium mb-3">{exp.company}</div>
                    <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Projects</h3>
              <div className="grid grid-cols-1 gap-6">
                {projects.map((proj) => (
                  <div key={proj.id}>
                    <h4 className="font-bold text-gray-900 mb-1">{proj.name}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
