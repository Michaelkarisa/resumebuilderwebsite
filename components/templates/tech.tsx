import { ResumeData } from '@/types/resume'
import { formatDateRange } from '@/lib/template-utils'

export default function TechTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="w-full max-w-[8.5in] mx-auto bg-gray-950 text-green-400 font-mono text-xs" style={{ height: '11in' }}>
      <div className="h-full flex flex-col px-6 py-6 overflow-auto">
        {/* Terminal Header */}
        <div className="border border-green-400 mb-6 p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-green-500">~/resume</span>
            <span className="text-red-500">● ◆ ●</span>
          </div>
          <p className="text-green-300">$ cat resume.txt</p>
        </div>
        
        {/* Profile Photo */}
        {data.profilePhoto && (
          <div className="mb-4 border border-green-400 p-2">
            <img
              src={data.profilePhoto || "/placeholder.svg"}
              alt="Profile"
              className="w-16 h-16 object-cover border border-green-400"
            />
          </div>
        )}

        {/* Content */}
        <h1 className="text-xl font-bold text-green-300 mb-1">&gt; {data.fullName || 'Your Name'}</h1>
        <div className="text-green-400 mb-4">
          {data.email && <p>email: {data.email}</p>}
          {data.phone && <p>phone: {data.phone}</p>}
          {data.location && <p>location: {data.location}</p>}
        </div>

        {/* Summary */}
        {data.summary && (
          <div className="mb-4 border-l-2 border-green-400 pl-3">
            <p className="text-green-300 font-bold">## SUMMARY</p>
            <p className="mt-1">{data.summary}</p>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <div className="mb-4 border-l-2 border-green-400 pl-3">
            <p className="text-green-300 font-bold">## EXPERIENCE</p>
            {data.experience.map((exp) => (
              <div key={exp.id} className="mt-2">
                <p className="text-green-400">&gt; {exp.position} @ {exp.company}</p>
                <p className="text-green-600">[{formatDateRange(exp.startDate, exp.endDate, exp.currentlyWorking)}]</p>
                {exp.description && <p className="mt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <div className="mb-4 border-l-2 border-green-400 pl-3">
            <p className="text-green-300 font-bold">## EDUCATION</p>
            {data.education.map((edu) => (
              <div key={edu.id} className="mt-2">
                <p className="text-green-400">&gt; {edu.degree}</p>
                <p className="text-green-600">{edu.school} [{edu.graduationDate}]</p>
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <div className="border-l-2 border-green-400 pl-3">
            <p className="text-green-300 font-bold">## SKILLS</p>
            <p className="mt-1">{data.skills.join(' | ')}</p>
          </div>
        )}

        <p className="text-green-600 mt-6">$ █</p>
      </div>
    </div>
  )
}
