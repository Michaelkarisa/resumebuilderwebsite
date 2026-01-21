export function formatDateRange(startDate: string, endDate: string, currentlyWorking: boolean = false): string {
  if (!startDate) return '';
  
  if (currentlyWorking) {
    return `${startDate} - Present`;
  }
  
  if (endDate) {
    return `${startDate} - ${endDate}`;
  }
  
  return startDate;
}
