import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function AcademicTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-white text-gray-900 font-serif" style={{ height: '11in' }}>
      <div className="h-full flex flex-col px-10 py-10 overflow-auto">
        {/* Formal CV-style header */}
        <div className="text-center mb-8 pb-6 border-b-2 border-gray-400">
          {data.profilePhoto && (
            <img
              src={data.profilePhoto || "/placeholder.svg"}
              alt="Profile"
              className="w-20 h-20 rounded-lg object-cover border-2 border-gray-400 mx-auto mb-4"
            />
          )}
          <h1 className="text-3xl font-bold text-gray-900 mb-1">{data.fullName || 'Your Name'}</h1>
          <p className="text-xs uppercase tracking-widest text-gray-700">Curriculum Vitae</p>
          <div className="flex justify-center gap-3 text-xs text-gray-700 mt-3">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>|</span>}
            {data.phone && <span>{data.phone}</span>}
            {data.location && <span>|</span>}
            {data.location && <span>{data.location}</span>}
          </div>
        </div>

        {/* Professional Summary */}
        {data.summary && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">Professional Statement</h2>
            <p className="text-xs italic leading-relaxed text-gray-800">{data.summary}</p>
          </div>
        )}

        {/* Experience in CV format */}
        {data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3">Professional Experience</h2>
            {data.experience.map((exp, idx) => (
              <div key={exp.id} className={`mb-4 ${idx !== 0 ? 'pt-3' : ''}`}>
                <div className="flex justify-between">
                  <h3 className="font-bold text-gray-900">{exp.position || 'Position'}</h3>
                  <span className="text-xs text-gray-600">{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}</span>
                </div>
                <p className="text-xs font-semibold italic text-gray-700">{exp.company || 'Company'}</p>
                {exp.description && <p className="text-xs leading-relaxed mt-2 text-gray-800">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Education in CV format */}
        {data.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-3">Education</h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-3">
                <div className="flex justify-between">
                  <h3 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h3>
                  <span className="text-xs text-gray-600">{edu.graduationDate}</span>
                </div>
                <p className="text-xs font-semibold italic text-gray-700">{edu.school || 'School'}</p>
              </div>
            ))}
          </div>
        )}

        {/* Skills in CV format */}
        {data.skills.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">Core Competencies</h2>
            <p className="text-xs leading-relaxed text-gray-800">{data.skills.join(', ')}</p>
          </div>
        )}
      </div>
    </div>
  )
}
