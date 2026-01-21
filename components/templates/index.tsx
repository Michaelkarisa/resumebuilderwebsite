import React from "react"
import { ResumeData } from '@/types/resume'
import ModernTemplate from './modern'
import MinimalTemplate from './minimal'
import CreativeTemplate from './creative'
import ProfessionalTemplate from './professional'
import TechTemplate from './tech'
import ElegantTemplate from './elegant'
import VibrantTemplate from './vibrant'
import MinimalColorTemplate from './minimal-color'
import AcademicTemplate from './academic'
import BoldTemplate from './bold'
import TimelineTemplate from './timeline'
import CompactTemplate from './compact'

interface TemplateProps {
  data: ResumeData
}

const templates: Record<string, React.ComponentType<TemplateProps>> = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  professional: ProfessionalTemplate,
  tech: TechTemplate,
  elegant: ElegantTemplate,
  vibrant: VibrantTemplate,
  'minimal-color': MinimalColorTemplate,
  academic: AcademicTemplate,
  bold: BoldTemplate,
  timeline: TimelineTemplate,
  compact: CompactTemplate,
}

export function TemplateRenderer({ templateId, data }: { templateId: string; data: ResumeData }) {
  const Template = templates[templateId]

  if (!Template) {
    return <ModernTemplate data={data} />
  }

  return <Template data={data} />
}

export { ModernTemplate, MinimalTemplate, CreativeTemplate, ProfessionalTemplate }
