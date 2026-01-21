'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

interface ResumeData {
  fullName: string
  email: string
  phone: string
  location: string
  summary: string
  profilePhoto: string | null
  experience: Array<{
    id: string
    company: string
    position: string
    startDate: string
    endDate: string
    description: string
    currentlyWorking: boolean
  }>
  education: Array<{
    id: string
    school: string
    degree: string
    field: string
    graduationDate: string
  }>
  skills: string[]
}

interface ResumeContextType {
  resumeData: ResumeData
  setResumeData: (data: ResumeData) => void
  selectedTemplate: string
  setSelectedTemplate: (template: string) => void
  credits: number
  setCredits: (credits: number) => void
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData>({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    profilePhoto: null,
    experience: [],
    education: [],
    skills: [],
  })

  const [selectedTemplate, setSelectedTemplate] = useState('modern')
  const [credits, setCredits] = useState(5)

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        selectedTemplate,
        setSelectedTemplate,
        credits,
        setCredits,
      }}
    >
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const context = useContext(ResumeContext)
  if (!context) {
    throw new Error('useResume must be used within ResumeProvider')
  }
  return context
}
