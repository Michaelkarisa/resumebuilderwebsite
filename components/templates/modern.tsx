import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function ModernTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-sans" style={{ height: '11in' }}>
      <div className="h-full flex flex-col">
        {/* Full-width Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-8">
          <div className="flex gap-6 items-start">
            {data.profilePhoto && (
              <img
                src={data.profilePhoto || "/placeholder.svg"}
                alt="Profile"
                className="w-24 h-24 rounded-lg object-cover border-4 border-white flex-shrink-0"
              />
            )}
            <div>
              <h1 className="text-4xl font-bold mb-2">{data.fullName || 'Your Name'}</h1>
              <div className="flex flex-wrap gap-4 text-sm">
                {data.email && <span>{data.email}</span>}
                {data.phone && <span>•</span>}
                {data.phone && <span>{data.phone}</span>}
                {data.location && <span>•</span>}
                {data.location && <span>{data.location}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Single Column Content */}
        <div className="flex-1 overflow-auto px-8 py-6 space-y-4">
          {data.summary && (
            <div>
              <h2 className="text-lg font-bold text-blue-600 border-b-2 border-blue-600 pb-1 mb-2">PROFESSIONAL SUMMARY</h2>
              <p className="text-sm leading-relaxed">{data.summary}</p>
            </div>
          )}

          {data.experience.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-blue-600 border-b-2 border-blue-600 pb-1 mb-2">EXPERIENCE</h2>
              <div className="space-y-3">
                {data.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{exp.position || 'Position'}</h3>
                        <p className="text-sm text-gray-600">{exp.company || 'Company'}</p>
                      </div>
                      <span className="text-xs text-gray-500">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
                    </div>
                    {exp.description && <p className="text-sm mt-1 leading-relaxed">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.education.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-blue-600 border-b-2 border-blue-600 pb-1 mb-2">EDUCATION</h2>
              <div className="space-y-2">
                {data.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                      <p className="text-sm text-gray-600">{edu.school || 'School'}</p>
                    </div>
                    <span className="text-xs text-gray-500">{edu.graduationDate}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.skills.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-blue-600 border-b-2 border-blue-600 pb-1 mb-2">SKILLS</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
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
