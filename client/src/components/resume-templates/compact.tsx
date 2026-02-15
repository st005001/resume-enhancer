import { ResumeData } from "@/lib/resume-context";

export function CompactTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects, sectionOrder } = data;

  const renderSection = (id: string) => {
    switch (id) {
      case "summary":
        return personalInfo.summary && (
          <div key="summary" className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-tight text-gray-900 border-b border-gray-900 mb-1">Summary</h2>
            <p className="text-[11px] leading-snug">{personalInfo.summary}</p>
          </div>
        );
      case "experience":
        return experience.length > 0 && (
          <div key="experience" className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-tight text-gray-900 border-b border-gray-900 mb-1">Work History</h2>
            <div className="space-y-3">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="text-[12px] font-bold">{exp.position}</span>
                    <span className="text-[10px] tabular-nums">{exp.startDate} – {exp.current ? "Present" : exp.endDate}</span>
                  </div>
                  <div className="text-[11px] font-semibold text-gray-600">{exp.company}</div>
                  <p className="text-[10px] leading-normal text-gray-700 mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case "education":
        return education.length > 0 && (
          <div key="education" className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-tight text-gray-900 border-b border-gray-900 mb-1">Education</h2>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-baseline">
                  <div>
                    <span className="text-[11px] font-bold">{edu.school}</span>
                    <span className="text-[11px] text-gray-600 ml-2 italic">{edu.degree}</span>
                  </div>
                  <span className="text-[10px] tabular-nums">{edu.graduationDate}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "projects":
        return projects.length > 0 && (
          <div key="projects" className="mb-4">
            <h2 className="text-xs font-bold uppercase tracking-tight text-gray-900 border-b border-gray-900 mb-1">Projects</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <h3 className="text-[11px] font-bold">{proj.name}</h3>
                  <p className="text-[10px] leading-tight text-gray-600">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full bg-white text-black font-sans p-8 min-h-[297mm]">
      <header className="flex justify-between items-start mb-6 border-b-2 border-gray-900 pb-4">
        <div>
          <h1 className="text-3xl font-black tracking-tighter uppercase mb-1">{personalInfo.fullName}</h1>
          <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">{personalInfo.title}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-medium text-gray-400 mt-2">
            <span>{personalInfo.email}</span>
            <span>{personalInfo.phone}</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>
        {personalInfo.profileImg && (
          <img src={personalInfo.profileImg} className="w-20 h-20 grayscale border border-gray-200 object-cover" />
        )}
      </header>

      <div className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-tight text-gray-900 border-b border-gray-900 mb-2">Technical Skills</h2>
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {skills.map(skill => (
            <span key={skill.id} className="text-[10px] font-bold">
              [{skill.name}]
            </span>
          ))}
        </div>
      </div>

      <div className="column-count-1">
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
}
