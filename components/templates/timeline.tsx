import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function TimelineTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-sans" style={{ height: '11in' }}>
      <div className="h-full flex flex-col px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex gap-6 items-start mb-4">
            {data.profilePhoto && (
              <img
                src={data.profilePhoto || "/placeholder.svg"}
                alt="Profile"
                className="w-20 h-20 rounded-lg object-cover border-2 border-teal-500 flex-shrink-0"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-teal-700 mb-2">{data.fullName || 'Your Name'}</h1>
              <div className="h-1 w-12 bg-teal-500 mb-4" />
            </div>
          </div>
          <div className="flex gap-4 text-xs text-gray-600">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>•</span>}
            {data.phone && <span>{data.phone}</span>}
            {data.location && <span>•</span>}
            {data.location && <span>{data.location}</span>}
          </div>
        </div>

        {/* Summary */}
        {data.summary && (
          <div className="mb-6 p-4 bg-teal-50 rounded-lg">
            <p className="text-xs leading-relaxed text-gray-700">{data.summary}</p>
          </div>
        )}

        {/* Vertical Timeline - Experience & Education mixed */}
        <div className="flex-1 overflow-auto relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-1 bg-teal-300" />

          {/* Timeline items */}
          {data.experience.length > 0 && (
            <div className="mb-8">
              <h2 className="text-sm font-bold uppercase text-teal-700 mb-4 ml-2">Experience</h2>
              {data.experience.map((exp, idx) => (
                <div key={exp.id} className="mb-5 relative">
                  <div className="absolute -left-5 top-1 w-3 h-3 bg-teal-500 rounded-full border-2 border-white" />
                  <div>
                    <h3 className="font-bold text-gray-900">{exp.position || 'Position'}</h3>
                    <p className="text-xs text-teal-600 font-semibold">{exp.company || 'Company'}</p>
                    <p className="text-xs text-gray-600 mt-1">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</p>
                    {exp.description && <p className="text-xs leading-relaxed mt-2 text-gray-700">{exp.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {data.education.length > 0 && (
            <div className="mb-8">
              <h2 className="text-sm font-bold uppercase text-teal-700 mb-4 ml-2">Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-4 relative">
                  <div className="absolute -left-5 top-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  <div>
                    <h3 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                    <p className="text-xs text-green-600 font-semibold">{edu.school || 'School'}</p>
                    <p className="text-xs text-gray-600 mt-1">{edu.graduationDate}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {data.skills.length > 0 && (
            <div>
              <h2 className="text-sm font-bold uppercase text-teal-700 mb-3 ml-2">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span key={i} className="bg-teal-100 text-teal-700 text-xs font-semibold px-2 py-1 rounded">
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
