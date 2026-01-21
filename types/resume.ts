export interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
  currentlyWorking: boolean
}

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  graduationDate: string
}

export interface ResumeData {
  fullName: string
  email: string
  phone: string
  location: string
  summary: string
  profilePhoto: string | null
  experience: Experience[]
  education: Education[]
  skills: string[]
}
