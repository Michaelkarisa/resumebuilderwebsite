import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function VibrantTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-gradient-to-br from-orange-50 to-yellow-50 text-gray-900 font-sans" style={{ height: '11in' }}>
      <div className="h-full flex flex-col p-6">
        {/* Full width header with colored background */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg p-6 mb-6">
          <div className="flex gap-6 items-start">
            {data.profilePhoto && (
              <img
                src={data.profilePhoto || "/placeholder.svg"}
                alt="Profile"
                className="w-24 h-24 rounded-lg object-cover border-4 border-white flex-shrink-0"
              />
            )}
            <div className="flex-1">
              <h1 className="text-3xl font-black mb-2">{data.fullName || 'Your Name'}</h1>
              <div className="flex flex-wrap gap-4 text-sm font-semibold">
                {data.email && <span>{data.email}</span>}
                {data.phone && <span>•</span>}
                {data.phone && <span>{data.phone}</span>}
                {data.location && <span>•</span>}
                {data.location && <span>{data.location}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Summary card */}
        {data.summary && (
          <div className="bg-white rounded-lg p-4 mb-4 shadow-sm border-l-4 border-orange-500">
            <p className="text-xs leading-relaxed text-gray-700">{data.summary}</p>
          </div>
        )}

        {/* Grid layout for experience and education */}
        <div className="flex-1 overflow-auto grid grid-cols-2 gap-4">
          {/* Experience */}
          {data.experience.length > 0 && (
            <div>
              <h2 className="text-sm font-black uppercase text-orange-600 mb-2 sticky top-0 bg-yellow-50 py-1">Experience</h2>
              <div className="space-y-2">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="bg-white rounded p-3 shadow-sm border-t-2 border-orange-400">
                    <h3 className="text-xs font-bold text-gray-900">{exp.position || 'Position'}</h3>
                    <p className="text-xs text-orange-600 font-semibold">{exp.company || 'Company'}</p>
                    <p className="text-xs text-gray-600 mt-1">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</p>
                    {exp.description && <p className="text-xs mt-1 leading-relaxed text-gray-700">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <div>
              <h2 className="text-sm font-black uppercase text-red-600 mb-2 sticky top-0 bg-yellow-50 py-1">Education</h2>
              <div className="space-y-2">
                {data.education.map((edu) => (
                  <div key={edu.id} className="bg-white rounded p-3 shadow-sm border-t-2 border-red-400">
                    <h3 className="text-xs font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                    <p className="text-xs text-red-600 font-semibold">{edu.school || 'School'}</p>
                    <p className="text-xs text-gray-600 mt-1">{edu.graduationDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Skills footer */}
        {data.skills.length > 0 && (
          <div className="bg-white rounded-lg p-4 mt-4 shadow-sm">
            <h2 className="text-sm font-black uppercase text-orange-600 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span key={i} className={`text-xs font-bold px-3 py-1 rounded-full ${i % 2 === 0 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
