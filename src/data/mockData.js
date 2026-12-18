export const SUMMARY_METRICS = [
  {
    id: 'total-employees',
    label: 'Total Employees',
    value: 128,
    detail: '4 joined this month',
  },
  {
    id: 'active-projects',
    label: 'Active Projects',
    value: 12,
    detail: 'Across 6 departments',
  },
  {
    id: 'completed-tasks',
    label: 'Completed Tasks',
    value: 86,
    detail: 'This sprint cycle',
  },
];

export const INITIAL_EMPLOYEES = [
  {
    id: 'WD-1014',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@workdesk.io',
    department: 'Engineering',
    designation: 'Senior Frontend Developer',
    status: 'Active',
  },
  {
    id: 'WD-1021',
    name: 'Rachel Chen',
    email: 'rachel.chen@workdesk.io',
    department: 'Product',
    designation: 'Product Manager',
    status: 'Active',
  },
  {
    id: 'WD-1028',
    name: 'David Morales',
    email: 'david.morales@workdesk.io',
    department: 'Design',
    designation: 'UI/UX Designer',
    status: 'On Leave',
  },
  {
    id: 'WD-1035',
    name: 'Sneha Kulkarni',
    email: 'sneha.kulkarni@workdesk.io',
    department: 'Engineering',
    designation: 'Backend Engineer',
    status: 'Active',
  },
  {
    id: 'WD-1042',
    name: 'Hannah Brooks',
    email: 'hannah.brooks@workdesk.io',
    department: 'Human Resources',
    designation: 'HR Generalist',
    status: 'Active',
  },
  {
    id: 'WD-1049',
    name: 'Daniel Okafor',
    email: 'daniel.okafor@workdesk.io',
    department: 'Finance',
    designation: 'Financial Analyst',
    status: 'Inactive',
  },
  {
    id: 'WD-1053',
    name: 'Claire Bennett',
    email: 'claire.bennett@workdesk.io',
    department: 'Operations',
    designation: 'Operations Coordinator',
    status: 'Active',
  },
  {
    id: 'WD-1060',
    name: 'Rohan Sharma',
    email: 'rohan.sharma@workdesk.io',
    department: 'Engineering',
    designation: 'QA Automation Engineer',
    status: 'On Leave',
  },
];

export const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'Sprint 14 release checklist completed',
    meta: 'Engineering • 18 mins ago',
    type: 'project',
  },
  {
    id: 'act-2',
    title: 'David Morales marked as On Leave',
    meta: 'Design • 1 hour ago',
    type: 'employee',
  },
  {
    id: 'act-3',
    title: 'Q4 Payroll Audit moved to review',
    meta: 'Finance • 3 hours ago',
    type: 'project',
  },
  {
    id: 'act-4',
    title: 'Sneha Kulkarni assigned to API Gateway v2',
    meta: 'Engineering • Yesterday',
    type: 'employee',
  },
  {
    id: 'act-5',
    title: 'Onboarding guide updated for new hires',
    meta: 'Human Resources • 2 days ago',
    type: 'employee',
  },
];

export const DEPARTMENTS_DATA = [
  {
    id: 'dept-eng',
    name: 'Engineering',
    lead: 'Aarav Mehta',
    headcount: 46,
    activeProjects: 5,
  },
  {
    id: 'dept-prod',
    name: 'Product',
    lead: 'Rachel Chen',
    headcount: 14,
    activeProjects: 3,
  },
  {
    id: 'dept-des',
    name: 'Design',
    lead: 'David Morales',
    headcount: 12,
    activeProjects: 2,
  },
  {
    id: 'dept-hr',
    name: 'Human Resources',
    lead: 'Hannah Brooks',
    headcount: 10,
    activeProjects: 1,
  },
  {
    id: 'dept-fin',
    name: 'Finance',
    lead: 'Daniel Okafor',
    headcount: 18,
    activeProjects: 1,
  },
  {
    id: 'dept-ops',
    name: 'Operations',
    lead: 'Claire Bennett',
    headcount: 28,
    activeProjects: 0,
  },
];

export const PROJECTS_DATA = [
  {
    id: 'PRJ-201',
    name: 'Customer Portal Redesign',
    department: 'Design',
    lead: 'David Morales',
    dueDate: 'Jan 18, 2027',
    status: 'In Progress',
  },
  {
    id: 'PRJ-204',
    name: 'API Gateway v2 Migration',
    department: 'Engineering',
    lead: 'Sneha Kulkarni',
    dueDate: 'Feb 05, 2027',
    status: 'In Progress',
  },
  {
    id: 'PRJ-209',
    name: 'Q4 Payroll Audit',
    department: 'Finance',
    lead: 'Daniel Okafor',
    dueDate: 'Dec 29, 2026',
    status: 'In Review',
  },
  {
    id: 'PRJ-212',
    name: 'Employee Self-Service Portal',
    department: 'Human Resources',
    lead: 'Hannah Brooks',
    dueDate: 'Jan 30, 2027',
    status: 'Planning',
  },
  {
    id: 'PRJ-215',
    name: 'Mobile Attendance Sync',
    department: 'Product',
    lead: 'Rachel Chen',
    dueDate: 'Feb 14, 2027',
    status: 'In Progress',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    message: '2 leave requests pending approval',
    time: '12m ago',
    unread: true,
  },
  {
    id: 'notif-2',
    message: 'Q4 Payroll Audit deadline is in 11 days',
    time: '2h ago',
    unread: true,
  },
  {
    id: 'notif-3',
    message: 'Monthly department report is ready',
    time: 'Yesterday',
    unread: false,
  },
];
