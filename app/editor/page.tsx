'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useResume } from '@/components/providers'
import { TemplateRenderer } from '@/components/templates'
import { ChevronLeft, Download, Eye, EyeOff, Plus, Trash2, Zap } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'

const generateId = () => Math.random().toString(36).substring(2, 11)

export default function EditorPage() {
  const { resumeData, setResumeData, selectedTemplate, credits } = useResume()
  const [previewMode, setPreviewMode] = useState(true)
  const [activeTab, setActiveTab] = useState<'basic' | 'experience' | 'education' | 'skills'>('basic')

  const handleBasicChange = (field: keyof typeof resumeData, value: string) => {
    setResumeData({ ...resumeData, [field]: value })
  }

  const handleAddExperience = () => {
    const newExp = {
      id: generateId(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
      currentlyWorking: false,
    }
    setResumeData({
      ...resumeData,
      experience: [...resumeData.experience, newExp],
    })
  }

  const handleUpdateExperience = (id: string, field: string, value: string) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    })
  }

  const handleDeleteExperience = (id: string) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((exp) => exp.id !== id),
    })
  }

  const handleAddEducation = () => {
    const newEdu = {
      id: generateId(),
      school: '',
      degree: '',
      field: '',
      graduationDate: '',
    }
    setResumeData({
      ...resumeData,
      education: [...resumeData.education, newEdu],
    })
  }

  const handleUpdateEducation = (id: string, field: string, value: string) => {
    setResumeData({
      ...resumeData,
      education: resumeData.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    })
  }

  const handleDeleteEducation = (id: string) => {
    setResumeData({
      ...resumeData,
      education: resumeData.education.filter((edu) => edu.id !== id),
    })
  }

  const handleAddSkill = (skill: string) => {
    if (skill && !resumeData.skills.includes(skill)) {
      setResumeData({
        ...resumeData,
        skills: [...resumeData.skills, skill],
      })
    }
  }

  const handleRemoveSkill = (skill: string) => {
    setResumeData({
      ...resumeData,
      skills: resumeData.skills.filter((s) => s !== skill),
    })
  }

  const handleProfilePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const photoData = event.target?.result as string
        setResumeData({
          ...resumeData,
          profilePhoto: photoData,
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveProfilePhoto = () => {
    setResumeData({
      ...resumeData,
      profilePhoto: null,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <ChevronLeft className="w-5 h-5" />
            <span className="font-semibold">Back</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">{credits} builds left</span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPreviewMode(!previewMode)}
              className="gap-2"
            >
              {previewMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {previewMode ? 'Hide' : 'Show'} Preview
            </Button>

            <Link href="/download">
              <Button size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Download Resume
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex gap-4 h-[calc(100vh-80px)]">
        {/* Editor Panel */}
        <div className="w-full md:w-1/2 overflow-y-auto border-r border-border/40 bg-card">
          <div className="p-6 max-w-2xl">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 flex-wrap">
              {(
                [
                  { id: 'basic', label: 'Basic Info' },
                  { id: 'experience', label: 'Experience' },
                  { id: 'education', label: 'Education' },
                  { id: 'skills', label: 'Skills' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Basic Info Tab */}
            {activeTab === 'basic' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div>
                  <label className="text-sm font-semibold mb-1 block">Full Name</label>
                  <input
                    type="text"
                    value={resumeData.fullName}
                    onChange={(e) => handleBasicChange('fullName', e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1 block">Email</label>
                  <input
                    type="email"
                    value={resumeData.email}
                    onChange={(e) => handleBasicChange('email', e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1 block">Phone</label>
                  <input
                    type="tel"
                    value={resumeData.phone}
                    onChange={(e) => handleBasicChange('phone', e.target.value)}
                    placeholder="(555) 123-4567"
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1 block">Location</label>
                  <input
                    type="text"
                    value={resumeData.location}
                    onChange={(e) => handleBasicChange('location', e.target.value)}
                    placeholder="San Francisco, CA"
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1 block">Professional Summary</label>
                  <textarea
                    value={resumeData.summary}
                    onChange={(e) => handleBasicChange('summary', e.target.value)}
                    placeholder="Brief summary of your professional background and goals..."
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-2 block">Profile Photo</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 hover:border-primary transition-colors cursor-pointer">
                    {resumeData.profilePhoto ? (
                      <div className="flex items-center gap-4">
                        <img
                          src={resumeData.profilePhoto || "/placeholder.svg"}
                          alt="Profile"
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium">Photo uploaded successfully</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Click to change or use the remove button
                          </p>
                        </div>
                        <button
                          onClick={handleRemoveProfilePhoto}
                          className="px-3 py-1 text-sm bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <label className="block cursor-pointer">
                        <div className="text-center">
                          <div className="text-2xl mb-2">📷</div>
                          <p className="text-sm font-medium">Upload Profile Photo</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            JPG, PNG or GIF (Max 5MB)
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/gif"
                          onChange={handleProfilePhotoUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                  {resumeData.profilePhoto && (
                    <label className="block mt-2 cursor-pointer">
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/gif"
                        onChange={handleProfilePhotoUpload}
                        className="hidden"
                      />
                      <span className="text-sm text-primary hover:underline">Change photo</span>
                    </label>
                  )}
                </div>
              </div>
            )}

            {/* Experience Tab */}
            {activeTab === 'experience' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                {resumeData.experience.map((exp, idx) => (
                  <Card key={exp.id} className="p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold">Experience {idx + 1}</h3>
                      <button
                        onClick={() => handleDeleteExperience(exp.id)}
                        className="text-destructive hover:bg-destructive/10 p-1 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => handleUpdateExperience(exp.id, 'company', e.target.value)}
                        placeholder="Company"
                        className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => handleUpdateExperience(exp.id, 'position', e.target.value)}
                        placeholder="Job Title"
                        className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => handleUpdateExperience(exp.id, 'startDate', e.target.value)}
                          placeholder="Start Date"
                          className="px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <input
                          type="text"
                          value={exp.endDate}
                          onChange={(e) => handleUpdateExperience(exp.id, 'endDate', e.target.value)}
                          placeholder="End Date"
                          disabled={exp.currentlyWorking}
                          className="px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`currently-working-${exp.id}`}
                          checked={exp.currentlyWorking}
                          onChange={(e) => handleUpdateExperience(exp.id, 'currentlyWorking', e.target.checked ? 'true' : 'false')}
                          className="w-4 h-4 rounded border-border"
                        />
                        <label htmlFor={`currently-working-${exp.id}`} className="text-sm font-medium cursor-pointer">
                          Currently working here
                        </label>
                      </div>
                      <textarea
                        value={exp.description}
                        onChange={(e) => handleUpdateExperience(exp.id, 'description', e.target.value)}
                        placeholder="Job description..."
                        rows={2}
                        className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                    </div>
                  </Card>
                ))}
                <Button onClick={handleAddExperience} variant="outline" className="w-full gap-2 bg-transparent">
                  <Plus className="w-4 h-4" />
                  Add Experience
                </Button>
              </div>
            )}

            {/* Education Tab */}
            {activeTab === 'education' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                {resumeData.education.map((edu, idx) => (
                  <Card key={edu.id} className="p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold">Education {idx + 1}</h3>
                      <button
                        onClick={() => handleDeleteEducation(edu.id)}
                        className="text-destructive hover:bg-destructive/10 p-1 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={edu.school}
                        onChange={(e) => handleUpdateEducation(edu.id, 'school', e.target.value)}
                        placeholder="School/University"
                        className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => handleUpdateEducation(edu.id, 'degree', e.target.value)}
                        placeholder="Degree"
                        className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        value={edu.field}
                        onChange={(e) => handleUpdateEducation(edu.id, 'field', e.target.value)}
                        placeholder="Field of Study"
                        className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <input
                        type="text"
                        value={edu.graduationDate}
                        onChange={(e) => handleUpdateEducation(edu.id, 'graduationDate', e.target.value)}
                        placeholder="Graduation Date"
                        className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </Card>
                ))}
                <Button onClick={handleAddEducation} variant="outline" className="w-full gap-2 bg-transparent">
                  <Plus className="w-4 h-4" />
                  Add Education
                </Button>
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === 'skills' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="skill-input"
                    placeholder="Add a skill..."
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.currentTarget
                        handleAddSkill(input.value)
                        input.value = ''
                      }
                    }}
                    className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <Button
                    onClick={() => {
                      const input = document.getElementById('skill-input') as HTMLInputElement
                      if (input) {
                        handleAddSkill(input.value)
                        input.value = ''
                      }
                    }}
                    size="sm"
                    className="gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </Button>
                </div>

                {resumeData.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map((skill) => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                      >
                        <span>{skill}</span>
                        <button
                          onClick={() => handleRemoveSkill(skill)}
                          className="hover:text-primary/70 transition-colors"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">No skills added yet</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Preview Panel */}
        {previewMode && (
          <div className="hidden md:flex w-1/2 bg-muted overflow-hidden flex-col">
            <div className="flex-1 overflow-auto p-8 flex justify-center items-start">
              <div className="w-full max-w-[8.5in] shadow-lg rounded-sm">
                <TemplateRenderer templateId={selectedTemplate} data={resumeData} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
