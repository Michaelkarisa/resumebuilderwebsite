import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function exportResumeToPDF(elementId: string, fileName: string = 'resume.pdf') {
  try {
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error('Resume element not found')
    }

    // Create canvas from HTML
    const canvas = await html2canvas(element, {
      scale: 2,
      logging: false,
      useCORS: true,
      allowTaint: true,
    })

    // Get PDF dimensions
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    })

    const imgWidth = pdf.internal.pageSize.getWidth()
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    const pageHeight = pdf.internal.pageSize.getHeight()

    let heightLeft = imgHeight
    let position = 0

    const imgData = canvas.toDataURL('image/png')

    // Add image to PDF with pagination if needed
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }

    // Download PDF
    pdf.save(fileName)
  } catch (error) {
    console.error('Error exporting resume to PDF:', error)
    throw error
  }
}
