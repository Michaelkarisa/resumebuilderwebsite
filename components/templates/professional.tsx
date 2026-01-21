import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function ProfessionalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-serif" style={{ height: '11in' }}>
      <div className="h-full flex flex-col px-10 py-8">
        {/* Formal centered header */}
        <div className="mb-8 pb-4 border-b-2 border-gray-800">
          <div className="flex items-center justify-center gap-6 mb-4">
            {data.profilePhoto && (
              <img
                src={data.profilePhoto || "/placeholder.svg"}
                alt="Profile"
                className="w-20 h-20 rounded-lg object-cover border-2 border-gray-800"
              />
            )}
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-1">{data.fullName || 'Your Name'}</h1>
              <div className="flex justify-center gap-4 text-xs text-gray-700 font-light">
                {data.email && <span>{data.email}</span>}
                {data.phone && <span>|</span>}
                {data.phone && <span>{data.phone}</span>}
                {data.location && <span>|</span>}
                {data.location && <span>{data.location}</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Single column formal layout */}
        <div className="flex-1 overflow-auto space-y-4">
          {data.summary && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-800 mb-2">Professional Summary</h2>
              <p className="text-xs leading-relaxed text-gray-700">{data.summary}</p>
            </div>
          )}

          {data.experience.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-800 mb-2">Professional Experience</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-bold text-gray-900">{exp.position || 'Position'}</span>
                    <span className="text-xs text-gray-600">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
                  </div>
                  <p className="text-xs text-gray-600 font-light">{exp.company || 'Company'}</p>
                  {exp.description && <p className="text-xs leading-relaxed mt-1 text-gray-700">{exp.description}</p>}
                </div>
              ))}
            </div>
          )}

          {data.education.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-800 mb-2">Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-bold text-gray-900">{edu.degree || 'Degree'}</span>
                    <span className="text-xs text-gray-600">{edu.graduationDate}</span>
                  </div>
                  <p className="text-xs text-gray-600 font-light">{edu.school || 'School'}</p>
                </div>
              ))}
            </div>
          )}

          {data.skills.length > 0 && (
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-800 mb-2">Core Competencies</h2>
              <p className="text-xs text-gray-700">{data.skills.join(' • ')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
