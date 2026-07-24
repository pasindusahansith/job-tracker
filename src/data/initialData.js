export const initialColumns = {
  applied: { id: 'applied', title: 'Applied', appIds: ['app-1', 'app-2'] },
  interview: { id: 'interview', title: 'Interview', appIds: ['app-3'] },
  offer: { id: 'offer', title: 'Offer', appIds: [] },
  rejected: { id: 'rejected', title: 'Rejected', appIds: [] },
}

export const initialApplications = {
  'app-1': {
    id: 'app-1',
    company: 'Acme Corp',
    role: 'Frontend Developer',
    dateApplied: '2026-07-10',
    link: '',
    notes: 'Applied via company website',
  },
  'app-2': {
    id: 'app-2',
    company: 'Globex Inc',
    role: 'Software Engineer Intern',
    dateApplied: '2026-07-15',
    link: '',
    notes: 'Referral from a friend',
  },
  'app-3': {
    id: 'app-3',
    company: 'Initech',
    role: 'Full Stack Developer',
    dateApplied: '2026-07-05',
    link: '',
    notes: 'First interview scheduled',
  },
}

export const columnOrder = ['applied', 'interview', 'offer', 'rejected']