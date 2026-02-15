import { ResumeData } from "@/lib/resume-context";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

export function ModernTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects } = data;

  return (
    <div className="w-full h-full bg-white text-slate-800 font-sans flex flex-row">
      {/* Sidebar - Left Column */}
      <div className="w-[32%] bg-slate-900 text-white p-8 flex flex-col h-full min-h-[297mm]">
        <div className="mb-8 text-center">
            {/* Placeholder for Profile Pic if we had one */}
            <div className="w-32 h-32 bg-slate-700 rounded-full mx-auto mb-4 border-4 border-slate-600 flex items-center justify-center text-4xl font-bold">
              {personalInfo.fullName.charAt(0)}
            </div>
            <h1 className="text-2xl font-bold tracking-wide uppercase break-words leading-tight">{personalInfo.fullName}</h1>
            <p className="text-slate-400 mt-2 font-medium">{personalInfo.title}</p>
        </div>

        <div className="space-y-6 text-sm">
          <div className="space-y-3">
             <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-700 pb-1">Contact</h3>
             <div className="space-y-2">
               {personalInfo.email && (
                 <div className="flex items-center gap-2">
                   <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                   <span className="break-all">{personalInfo.email}</span>
                 </div>
               )}
               {personalInfo.phone && (
                 <div className="flex items-center gap-2">
                   <Phone className="h-4 w-4 text-blue-400 flex-shrink-0" />
                   <span>{personalInfo.phone}</span>
                 </div>
               )}
               {personalInfo.location && (
                 <div className="flex items-center gap-2">
                   <MapPin className="h-4 w-4 text-blue-400 flex-shrink-0" />
                   <span>{personalInfo.location}</span>
                 </div>
               )}
               {personalInfo.linkedin && (
                 <div className="flex items-center gap-2">
                   <Linkedin className="h-4 w-4 text-blue-400 flex-shrink-0" />
                   <span className="truncate">{personalInfo.linkedin.replace(/^https:\/\//, '')}</span>
                 </div>
               )}
               {personalInfo.website && (
                 <div className="flex items-center gap-2">
                   <Globe className="h-4 w-4 text-blue-400 flex-shrink-0" />
                   <span className="truncate">{personalInfo.website.replace(/^https:\/\//, '')}</span>
                 </div>
               )}
             </div>
          </div>

          <div className="space-y-3">
             <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-700 pb-1">Skills</h3>
             <div className="flex flex-wrap gap-2">
               {skills.map((skill) => (
                 <span key={skill.id} className="px-2 py-1 bg-slate-800 text-slate-200 text-xs rounded">
                   {skill.name}
                 </span>
               ))}
             </div>
          </div>

          <div className="space-y-3">
             <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-700 pb-1">Education</h3>
             <div className="space-y-4">
               {education.map((edu) => (
                 <div key={edu.id}>
                   <div className="font-bold text-white">{edu.school}</div>
                   <div className="text-slate-400">{edu.degree}</div>
                   <div className="text-slate-500 text-xs">{edu.graduationDate}</div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>

      {/* Main Content - Right Column */}
      <div className="flex-1 p-8 pt-12 space-y-8">
        {/* Summary */}
        {personalInfo.summary && (
          <section>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-200 pb-2 mb-4">Profile</h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-200 pb-2 mb-4">Experience</h2>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-slate-200">
                  <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-slate-400"></div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-slate-800">{exp.position}</h3>
                    <span className="text-xs text-slate-500 font-semibold uppercase bg-slate-100 px-2 py-0.5 rounded">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-blue-600 mb-2">{exp.company}</div>
                  <p className="text-slate-600 text-sm whitespace-pre-line leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest border-b-2 border-slate-200 pb-2 mb-4">Projects</h2>
            <div className="grid grid-cols-1 gap-4">
              {projects.map((proj) => (
                <div key={proj.id} className="bg-slate-50 p-4 rounded border border-slate-100">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-slate-800">{proj.name}</h3>
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                        View Project <Globe className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
