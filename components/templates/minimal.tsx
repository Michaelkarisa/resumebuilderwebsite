import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-sans" style={{ height: '11in' }}>
      <div className="h-full flex">
        {/* Left Sidebar - Skills & Contact */}
        <div className="w-32 bg-gray-100 p-5 flex flex-col space-y-6 text-xs border-r-2 border-gray-300 overflow-auto">
          {/* Profile Photo */}
          {data.profilePhoto && (
            <img
              src={data.profilePhoto || "/placeholder.svg"}
              alt="Profile"
              className="w-24 h-24 rounded-lg object-cover border-2 border-gray-400 mx-auto"
            />
          )}
          
          {/* Name */}
          <div className="border-b-2 border-gray-400 pb-3">
            <h1 className="text-lg font-bold text-gray-900">{(data.fullName || 'Your Name').split(' ')[0]}</h1>
            <p className="text-gray-600 text-xs">{(data.fullName || 'Your Name').split(' ').slice(1).join(' ')}</p>
          </div>

          {/* Contact */}
          <div>
            <p className="font-bold text-gray-700 mb-2 text-xs uppercase">Contact</p>
            {data.email && <p className="text-gray-600 break-words text-xs">{data.email}</p>}
            {data.phone && <p className="text-gray-600 text-xs">{data.phone}</p>}
            {data.location && <p className="text-gray-600 text-xs">{data.location}</p>}
          </div>

          {/* Skills */}
          {data.skills.length > 0 && (
            <div>
              <p className="font-bold text-gray-700 mb-2 text-xs uppercase">Skills</p>
              <div className="space-y-1">
                {data.skills.map((skill, i) => (
                  <div key={i} className="text-gray-600 text-xs">• {skill}</div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Main Content */}
        <div className="flex-1 p-6 overflow-auto space-y-4">
          {data.summary && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide border-b border-gray-400 pb-1">Summary</h2>
              <p className="text-xs leading-relaxed mt-2">{data.summary}</p>
            </div>
          )}

          {data.experience.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide border-b border-gray-400 pb-1">Experience</h2>
              <div className="space-y-3 mt-2">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="text-xs">
                    <div className="flex justify-between">
                      <h3 className="font-bold">{exp.position || 'Position'}</h3>
                      <span className="text-gray-600">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
                    </div>
                    <p className="text-gray-600">{exp.company || 'Company'}</p>
                    {exp.description && <p className="leading-relaxed mt-1 text-gray-700">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.education.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide border-b border-gray-400 pb-1">Education</h2>
              <div className="space-y-2 mt-2">
                {data.education.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <div className="flex justify-between">
                      <h3 className="font-bold">{edu.degree || 'Degree'}</h3>
                      <span className="text-gray-600">{edu.graduationDate}</span>
                    </div>
                    <p className="text-gray-600">{edu.school || 'School'}</p>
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
