import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function CreativeTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-sans" style={{ height: '11in' }}>
      <div className="h-full flex">
        {/* Right Sidebar - Colorful accent */}
        <div className="flex-1 px-8 py-8 overflow-auto">
          {/* Profile and Name */}
          <div className="flex gap-6 items-start mb-4">
            {data.profilePhoto && (
              <img
                src={data.profilePhoto || "/placeholder.svg"}
                alt="Profile"
                className="w-24 h-24 rounded-lg object-cover border-3 border-purple-500 flex-shrink-0"
              />
            )}
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-1">{data.fullName || 'Your Name'}</h1>
              <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-pink-500" />
            </div>
          </div>

          {/* Contact inline */}
          <div className="flex gap-3 text-xs mb-6 pb-4 border-b-2 border-gray-300">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>•</span>}
            {data.phone && <span>{data.phone}</span>}
            {data.location && <span>•</span>}
            {data.location && <span>{data.location}</span>}
          </div>

          {/* Summary */}
          {data.summary && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-purple-600 mb-2">About</h2>
              <p className="text-xs leading-relaxed text-gray-700">{data.summary}</p>
            </div>
          )}

          {/* Experience */}
          {data.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-purple-600 mb-3">Experience</h2>
              <div className="space-y-3">
                {data.experience.map((exp, idx) => (
                  <div key={exp.id} className={`pl-4 border-l-4 ${idx % 2 === 0 ? 'border-purple-500' : 'border-pink-500'}`}>
                    <h3 className="font-bold text-gray-900">{exp.position || 'Position'}</h3>
                    <p className="text-xs text-gray-600">{exp.company || 'Company'} • {formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</p>
                    {exp.description && <p className="text-xs mt-1 leading-relaxed text-gray-700">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-purple-600 mb-3">Education</h2>
              <div className="space-y-2">
                {data.education.map((edu, idx) => (
                  <div key={edu.id} className={`pl-4 border-l-4 ${idx % 2 === 0 ? 'border-purple-500' : 'border-pink-500'}`}>
                    <h3 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                    <p className="text-xs text-gray-600">{edu.school || 'School'} • {edu.graduationDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {data.skills.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wide text-purple-600 mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className={`text-xs px-3 py-1 rounded-full ${i % 2 === 0 ? 'bg-purple-100 text-purple-700' : 'bg-pink-100 text-pink-700'}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
