import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function BoldTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-sans" style={{ height: '11in' }}>
      <div className="h-full flex">
        {/* Left Large Sidebar - Full height */}
        <div className="w-2/5 bg-gradient-to-b from-fuchsia-600 to-fuchsia-700 text-white px-6 py-8 flex flex-col overflow-auto">
          {data.profilePhoto && (
            <img
              src={data.profilePhoto || "/placeholder.svg"}
              alt="Profile"
              className="w-24 h-24 rounded-lg object-cover border-4 border-white mb-4 mx-auto"
            />
          )}
          <h1 className="text-2xl font-black mb-2 text-center">{data.fullName || 'Your Name'}</h1>
          <div className="h-1 w-12 bg-white mb-6 mx-auto" />

          {/* Contact Section */}
          <div className="mb-8">
            <h3 className="text-xs font-black uppercase tracking-widest mb-3">Contact</h3>
            <div className="space-y-2 text-xs font-semibold">
              {data.email && <p className="break-all">{data.email}</p>}
              {data.phone && <p>{data.phone}</p>}
              {data.location && <p>{data.location}</p>}
            </div>
          </div>

          {/* Skills Section */}
          {data.skills.length > 0 && (
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest mb-3">Core Skills</h3>
              <div className="space-y-2">
                {data.skills.map((skill, i) => (
                  <div key={i} className="text-xs font-semibold bg-white/20 px-2 py-1 rounded">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Main Content - 60% width */}
        <div className="w-3/5 px-8 py-8 flex flex-col overflow-auto">
          {/* Summary */}
          {data.summary && (
            <div className="mb-6 pb-4 border-b-2 border-gray-300">
              <h2 className="text-sm font-black text-fuchsia-600 uppercase mb-2">Professional Summary</h2>
              <p className="text-xs leading-relaxed text-gray-700">{data.summary}</p>
            </div>
          )}

          {/* Experience */}
          {data.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-black text-fuchsia-600 uppercase mb-3">Experience</h2>
              <div className="space-y-4">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="pb-3 border-b border-gray-300">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-black text-gray-900">{exp.position || 'Position'}</h3>
                      <span className="text-xs text-fuchsia-600 font-bold">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
                    </div>
                    <p className="text-xs font-bold text-fuchsia-600 uppercase mb-1">{exp.company || 'Company'}</p>
                    {exp.description && <p className="text-xs leading-relaxed text-gray-700">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <div>
              <h2 className="text-sm font-black text-fuchsia-600 uppercase mb-3">Education</h2>
              <div className="space-y-3">
                {data.education.map((edu) => (
                  <div key={edu.id} className="pb-2 border-b border-gray-300">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-black text-gray-900">{edu.degree || 'Degree'}</h3>
                      <span className="text-xs text-fuchsia-600 font-bold">{edu.graduationDate}</span>
                    </div>
                    <p className="text-xs font-bold text-fuchsia-600 uppercase">{edu.school || 'School'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
