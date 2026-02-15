import { ResumeData } from "@/lib/resume-context";

export function BoldTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects, sectionOrder } = data;

  const renderSection = (id: string) => {
    switch (id) {
      case "summary":
        return personalInfo.summary && (
          <section key="summary" className="py-8 border-b border-black">
            <h2 className="text-4xl font-black uppercase mb-4 text-black">Profile</h2>
            <p className="text-lg font-medium leading-tight">
              {personalInfo.summary}
            </p>
          </section>
        );
      case "experience":
        return experience.length > 0 && (
          <section key="experience" className="py-8 border-b border-black">
            <h2 className="text-4xl font-black uppercase mb-6 text-black">History</h2>
            <div className="space-y-10">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-end mb-4">
                    <h3 className="text-2xl font-black uppercase leading-none">{exp.position}</h3>
                    <span className="text-sm font-bold bg-black text-white px-2 py-1">
                      {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xl font-bold mb-4 underline decoration-4 underline-offset-4">{exp.company}</div>
                  <p className="text-base font-medium leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        );
      case "education":
        return education.length > 0 && (
          <section key="education" className="py-8 border-b border-black">
            <h2 className="text-4xl font-black uppercase mb-6 text-black">Studies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="text-xl font-black mb-1">{edu.school}</div>
                  <div className="text-lg font-bold italic">{edu.degree}</div>
                  <div className="text-sm font-bold mt-2">{edu.graduationDate}</div>
                </div>
              ))}
            </div>
          </section>
        );
      case "projects":
        return projects.length > 0 && (
          <section key="projects" className="py-8">
            <h2 className="text-4xl font-black uppercase mb-6 text-black">Works</h2>
            <div className="space-y-8">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <h3 className="text-2xl font-black uppercase mb-2 underline decoration-black decoration-2">{proj.name}</h3>
                  <p className="text-base font-medium leading-tight">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full bg-white text-black font-sans p-12 min-h-[297mm]">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pb-10 border-b-8 border-black mb-2">
        <div className="flex-1">
          <h1 className="text-8xl font-black uppercase tracking-tighter leading-[0.8] mb-6">
            {personalInfo.fullName}
          </h1>
          <p className="text-2xl font-bold bg-black text-white inline-block px-4 py-1 uppercase italic">
            {personalInfo.title}
          </p>
        </div>
        <div className="flex flex-col gap-1 text-right font-black uppercase text-sm tracking-tighter">
          <span>{personalInfo.email}</span>
          <span>{personalInfo.phone}</span>
          <span>{personalInfo.location}</span>
        </div>
      </header>

      <div className="py-6 border-b border-black">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {skills.map(skill => (
            <span key={skill.id} className="text-xl font-black uppercase italic">
              {skill.name}
            </span>
          ))}
        </div>
      </div>

      <div className="divide-black">
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
}
