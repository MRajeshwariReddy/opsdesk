export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical']
export const STATUSES = ['Open', 'In Progress', 'Resolved']
export const PAGE_SIZE = 10

export function validateIncident(values) {
  const errors = {}
  if (values.title.trim().length < 3 || values.title.trim().length > 100) {
    errors.title = 'Enter a title between 3 and 100 characters.'
  }
  if (!values.description.trim() || values.description.trim().length > 1000) {
    errors.description = 'Enter a description between 1 and 1000 characters.'
  }
  if (!PRIORITIES.includes(values.priority)) errors.priority = 'Select a valid priority.'
  if (!STATUSES.includes(values.status)) errors.status = 'Select a valid status.'
  return errors
}

export function badgeClass(value) {
  return value.toLowerCase().replaceAll(' ', '-')
}
