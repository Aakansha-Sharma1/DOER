export type Concern = {
  id: string;
  title: string;
  student: string;
  priority: string;
  status: string;
  category: string;
  timestamp: string;
  assignedTo: string;
  description: string;
  escalated: boolean;
  timer: string | null;
  escalationReason?: string;
};

let data: Concern[] = [
  {
    id: '1',
    title: 'Bullying Incident',
    student: 'Alex Doe',
    priority: 'High',
    status: 'In Progress',
    category: 'Bullying',
    timestamp: '2024-05-20T10:00:00',
    assignedTo: 'Mr. Smith',
    description: 'Alex was pushed in the hallway during recess. He seems scared to go back to school.',
    escalated: false,
    timer: '16h 23m',
  },
  {
    id: '2',
    title: 'Math Grade Concern',
    student: 'Alex Doe',
    priority: 'Medium',
    status: 'Resolved',
    category: 'Academic',
    timestamp: '2024-05-18T14:30:00',
    assignedTo: 'Mrs. Jones',
    description: 'Concerned about recent test scores falling below average.',
    escalated: false,
    timer: null,
  },
  {
    id: '3',
    title: 'Bus Route Inquiry',
    student: 'Jane Doe',
    priority: 'Low',
    status: 'Pending',
    category: 'Transport',
    timestamp: '2024-05-21T08:00:00',
    assignedTo: 'Admin',
    description: 'Bus arrives late usually by 10-15 minutes.',
    escalated: false,
    timer: '40h 10m',
  },
  {
    id: '4',
    title: 'Unresolved Safety Issue',
    student: 'Mark Twin',
    priority: 'High',
    status: 'Escalated',
    category: 'Safety',
    timestamp: '2024-05-19T09:00:00',
    assignedTo: 'Mr. Smith',
    description: 'Repeated safety hazard report ignored.',
    escalated: true,
    escalationReason: 'Response timeout exceeded (24h)',
    timer: 'ESCALATED',
  },
];

type Listener = (items: Concern[]) => void;

const listeners = new Set<Listener>();

export function getConcerns() {
  return data;
}

export function subscribe(listener: Listener) {
  listeners.add(listener);
  listener(data);
  return () => {
    listeners.delete(listener);
  };
}

function notify() {
  listeners.forEach((l) => l(data));
}

export function updateConcern(id: string, updater: (c: Concern) => Concern) {
  data = data.map((c) => (c.id === id ? updater(c) : c));
  notify();
}

export function addConcern(c: Concern) {
  data = [c, ...data];
  notify();
}
