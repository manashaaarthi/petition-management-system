export const STATUSES = ['Submitted','Under Verification','Verified','Rejected','Assigned','Under Enquiry','Action Taken','Submitted for Closure','Need More Information','Closed']
export const STAGES = ['Submitted','Under Verification','Verified','Assigned','Under Enquiry','Action Taken','Submitted for Closure','Closed']
export const PRIORITIES = ['Low','Normal','High','Urgent']
export const STATUS_COLORS = {
  'Submitted': ['#E7ECF3', '#2C4560'], 'Under Verification': ['#F3E9CF', '#7A5C16'], 'Verified': ['#DCEBE0', '#24603A'],
  'Rejected': ['#F1D9D6', '#8A2C22'], 'Assigned': ['#DDE6F4', '#254A8A'], 'Under Enquiry': ['#E8E0F2', '#51358A'],
  'Action Taken': ['#D9ECEC', '#1F6262'], 'Submitted for Closure': ['#F4E3D3', '#8A4A18'],
  'Need More Information': ['#F6DFC8', '#9A4A0C'], 'Closed': ['#DDE3DC', '#2F4A33'],
}
// What an officer may move a petition to, from its current status
export const OFFICER_NEXT = {
  'Assigned': ['Under Enquiry'],
  'Under Enquiry': ['Under Enquiry', 'Action Taken', 'Need More Information'],
  'Action Taken': ['Action Taken', 'Submitted for Closure', 'Under Enquiry'],
}
export const fmt = (iso) => iso ? new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—'
