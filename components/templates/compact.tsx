import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function CompactTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-sans" style={{ height: '11in' }}>
      <div className="h-full flex">
        {/* Left Column - Skills & Contact */}
        <div className="w-1/3 bg-slate-900 text-white px-4 py-6 flex flex-col space-y-5 overflow-auto">
          {/* Profile Photo */}
          {data.profilePhoto && (
            <img
              src={data.profilePhoto || "/placeholder.svg"}
              alt="Profile"
              className="w-20 h-20 rounded-lg object-cover border-2 border-slate-400 mx-auto"
            />
          )}
          
          {/* Name */}
          <div>
            <p className="text-xs text-slate-300">Full Name</p>
            <p className="text-sm font-bold">{(data.fullName || 'Your Name').split(' ')[0]}</p>
            <p className="text-sm font-bold">{(data.fullName || 'Your Name').split(' ').slice(1).join(' ')}</p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs text-slate-300 uppercase font-bold mb-1">Contact</p>
            {data.email && <p className="text-xs break-words text-slate-200">{data.email}</p>}
            {data.phone && <p className="text-xs text-slate-200">{data.phone}</p>}
            {data.location && <p className="text-xs text-slate-200">{data.location}</p>}
          </div>

          {/* Skills */}
          {data.skills.length > 0 && (
            <div>
              <p className="text-xs text-slate-300 uppercase font-bold mb-2">Skills</p>
              <div className="space-y-1">
                {data.skills.map((skill, i) => (
                  <p key={i} className="text-xs text-slate-200">▸ {skill}</p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Main Content */}
        <div className="w-2/3 px-6 py-6 flex flex-col overflow-auto">
          {/* Header */}
          <div className="mb-4 pb-3 border-b-2 border-slate-300">
            <h1 className="text-2xl font-bold text-gray-900">{data.fullName || 'Your Name'}</h1>
          </div>

          {/* Summary */}
          {data.summary && (
            <div className="mb-3">
              <p className="text-xs leading-relaxed text-gray-700">{data.summary}</p>
            </div>
          )}

          {/* Experience - Compact grid */}
          {data.experience.length > 0 && (
            <div className="mb-3">
              <h2 className="text-xs font-bold uppercase text-gray-800 mb-2">Experience</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="text-xs mb-2 pb-2 border-b border-slate-200">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{exp.position || 'Position'}</h3>
                    <span className="text-slate-600">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
                  </div>
                  <p className="text-slate-600 font-semibold">{exp.company || 'Company'}</p>
                  {exp.description && <p className="text-gray-700 mt-1 leading-tight">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}

          {/* Education - Compact grid */}
          {data.education.length > 0 && (
            <div className="mb-3">
              <h2 className="text-xs font-bold uppercase text-gray-800 mb-2">Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="text-xs mb-2 pb-2 border-b border-slate-200">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                    <span className="text-slate-600">{edu.graduationDate}</span>
                  </div>
                  <p className="text-slate-600 font-semibold">{edu.school || 'School'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
