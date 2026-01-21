import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function MinimalColorTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-sans" style={{ height: '11in' }}>
      <div className="h-full flex">
        {/* Left Vertical Accent Bar with Contact */}
        <div className="w-6 bg-indigo-600" />
        <div className="w-24 bg-indigo-50 px-3 py-8 flex flex-col space-y-6 border-r border-indigo-200 overflow-auto">
          {data.profilePhoto && (
            <img
              src={data.profilePhoto || "/placeholder.svg"}
              alt="Profile"
              className="w-20 h-20 rounded-lg object-cover border-2 border-indigo-600 mx-auto"
            />
          )}
          <div>
            <p className="text-xs font-bold text-indigo-700 uppercase mb-2">Phone</p>
            <p className="text-xs text-gray-700 break-words">{data.phone || 'N/A'}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-700 uppercase mb-2">Email</p>
            <p className="text-xs text-gray-700 break-words">{data.email || 'N/A'}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-700 uppercase mb-2">Location</p>
            <p className="text-xs text-gray-700">{data.location || 'N/A'}</p>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 px-8 py-8 overflow-auto flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">{data.fullName || 'Your Name'}</h1>
          <div className="h-1 w-24 bg-indigo-600 mb-6" />

          {data.summary && (
            <div className="mb-5 p-4 bg-indigo-50 rounded-lg border-l-4 border-indigo-600">
              <p className="text-xs leading-relaxed text-gray-700">{data.summary}</p>
            </div>
          )}

          {data.experience.length > 0 && (
            <div className="mb-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-indigo-700 mb-2 pb-1 border-b-2 border-indigo-300">Experience</h2>
              <div className="space-y-3">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="pl-4 border-l-2 border-indigo-400">
                    <h3 className="font-bold text-gray-900">{exp.position || 'Position'}</h3>
                    <p className="text-xs text-indigo-600 font-semibold">{exp.company || 'Company'}</p>
                    <p className="text-xs text-gray-600 mt-1">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</p>
                    {exp.description && <p className="text-xs leading-relaxed mt-1 text-gray-700">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.education.length > 0 && (
            <div className="mb-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-indigo-700 mb-2 pb-1 border-b-2 border-indigo-300">Education</h2>
              <div className="space-y-2">
                {data.education.map((edu) => (
                  <div key={edu.id} className="pl-4 border-l-2 border-indigo-400">
                    <h3 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                    <p className="text-xs text-indigo-600 font-semibold">{edu.school || 'School'}</p>
                    <p className="text-xs text-gray-600 mt-1">{edu.graduationDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.skills.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wide text-indigo-700 mb-2 pb-1 border-b-2 border-indigo-300">Skills</h2>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-semibold">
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
