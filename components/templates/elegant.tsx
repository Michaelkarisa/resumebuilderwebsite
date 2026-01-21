import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function ElegantTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-serif" style={{ height: '11in' }}>
      <div className="h-full flex">
        {/* Left narrow column - 25% width */}
        <div className="w-1/4 bg-gray-50 px-4 py-8 flex flex-col border-r-2 border-gray-300 overflow-auto">
          {data.profilePhoto && (
            <img
              src={data.profilePhoto || "/placeholder.svg"}
              alt="Profile"
              className="w-20 h-20 rounded-lg object-cover border-2 border-gray-400 mx-auto mb-4"
            />
          )}
          <h1 className="text-sm font-bold text-gray-900 mb-1 text-center">{(data.fullName || 'Your Name').split(' ')[0]}</h1>
          <p className="text-xs text-gray-600 mb-6 pb-4 border-b-2 border-gray-300 text-center">{(data.fullName || 'Your Name').split(' ').slice(1).join(' ')}</p>

          {data.email && <p className="text-xs text-gray-600 mb-1 break-words">{data.email}</p>}
          {data.phone && <p className="text-xs text-gray-600 mb-1">{data.phone}</p>}
          {data.location && <p className="text-xs text-gray-600 mb-6 pb-4 border-b-2 border-gray-300">{data.location}</p>}

          {data.skills.length > 0 && (
            <div>
              <p className="text-xs font-bold text-gray-900 mb-2 uppercase">Skills</p>
              <div className="space-y-1">
                {data.skills.map((skill, i) => (
                  <p key={i} className="text-xs text-gray-600">• {skill}</p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right main column - 75% width */}
        <div className="w-3/4 px-8 py-8 flex flex-col overflow-auto">
          <h1 className="text-3xl font-light text-gray-900 mb-4">{data.fullName || 'Your Name'}</h1>

          {data.summary && (
            <div className="mb-4">
              <p className="text-xs italic leading-relaxed text-gray-700">{data.summary}</p>
            </div>
          )}

          {data.experience.length > 0 && (
            <div className="mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">Experience</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-3">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold text-gray-900">{exp.position || 'Position'}</h3>
                    <span className="text-xs text-gray-600">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
                  </div>
                  <p className="text-xs text-gray-600">{exp.company || 'Company'}</p>
                  {exp.description && <p className="text-xs leading-relaxed mt-1 text-gray-700">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}

          {data.education.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                    <span className="text-xs text-gray-600">{edu.graduationDate}</span>
                  </div>
                  <p className="text-xs text-gray-600">{edu.school || 'School'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
