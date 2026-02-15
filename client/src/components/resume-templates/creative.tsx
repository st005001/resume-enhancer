import { ResumeData } from "@/lib/resume-context";

export function CreativeTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects, sectionOrder } = data;

  const renderSection = (id: string) => {
    switch (id) {
      case "summary":
        return personalInfo.summary && (
          <section key="summary" className="mb-10">
            <h2 className="text-2xl font-black text-pink-500 uppercase italic mb-4">The Profile</h2>
            <p className="text-gray-700 leading-relaxed border-l-4 border-pink-200 pl-4">
              {personalInfo.summary}
            </p>
          </section>
        );
      case "experience":
        return experience.length > 0 && (
          <section key="experience" className="mb-10">
            <h2 className="text-2xl font-black text-indigo-500 uppercase italic mb-4">Journey</h2>
            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id} className="group relative">
                  <div className="flex flex-col md:flex-row md:justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{exp.position}</h3>
                    <span className="text-sm font-bold text-indigo-400 bg-indigo-50 px-3 py-1 rounded-full">
                      {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <div className="text-lg font-medium text-gray-500 mb-3">{exp.company}</div>
                  <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        );
      case "education":
        return education.length > 0 && (
          <section key="education" className="mb-10">
             <h2 className="text-2xl font-black text-emerald-500 uppercase italic mb-4">Roots</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {education.map(edu => (
                  <div key={edu.id} className="bg-emerald-50 p-4 rounded-2xl border-2 border-emerald-100">
                    <div className="font-bold text-gray-900">{edu.school}</div>
                    <div className="text-sm text-emerald-600 font-medium">{edu.degree}</div>
                    <div className="text-xs text-emerald-400 mt-2">{edu.graduationDate}</div>
                  </div>
                ))}
             </div>
          </section>
        );
      case "projects":
        return projects.length > 0 && (
          <section key="projects" className="mb-10">
            <h2 className="text-2xl font-black text-orange-500 uppercase italic mb-4">Creations</h2>
            <div className="grid grid-cols-1 gap-6">
              {projects.map((proj) => (
                <div key={proj.id} className="p-5 border-2 border-orange-100 rounded-3xl hover:bg-orange-50/50 transition-colors">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{proj.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">
                    {proj.description}
                  </p>
                  {proj.link && <a href={proj.link} className="text-orange-500 text-sm font-bold hover:underline">Launch Project →</a>}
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
    <div className="w-full h-full bg-white text-gray-800 font-sans p-12 min-h-[297mm]">
      <header className="mb-12 flex flex-col md:flex-row items-center gap-8 border-b-8 border-gray-100 pb-12">
        {personalInfo.profileImg && (
          <div className="relative">
            <div className="absolute inset-0 bg-pink-400 rounded-3xl rotate-6 -z-10"></div>
            <img src={personalInfo.profileImg} className="w-40 h-40 rounded-3xl object-cover border-4 border-white shadow-xl" />
          </div>
        )}
        <div className="text-center md:text-left flex-1">
          <h1 className="text-6xl font-black tracking-tighter text-gray-900 leading-none mb-4">
            {personalInfo.fullName.split(" ")[0]}<br/>
            <span className="text-indigo-600">{personalInfo.fullName.split(" ")[1] || ""}</span>
          </h1>
          <p className="text-xl font-bold text-gray-400 uppercase tracking-widest">{personalInfo.title}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm font-bold text-gray-500">
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full">
            <span className="text-pink-500">@</span> {personalInfo.email}
          </div>
          <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full">
             <span className="text-indigo-500">#</span> {personalInfo.phone}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-0">
        <div className="mb-10">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-300 mb-4">Toolkit</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <span key={skill.id} className="px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded-xl transform hover:-rotate-2 transition-transform">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
        
        {sectionOrder.map(renderSection)}
      </div>
    </div>
  );
}
