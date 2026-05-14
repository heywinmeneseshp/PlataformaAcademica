// Sample data for testing and development

export const sampleUsers = [
  {
    id: 1,
    name: 'Juan Pérez',
    email: 'juan.perez@universidad.edu',
    document: '1094579343',
    phone: '+57 300 123 4567',
    role: 'estudiante',
    program: 'Ingeniería de Sistemas',
    semester: 4,
    status: 'active',
  },
  {
    id: 2,
    name: 'Dr. Carlos García',
    email: 'carlos.garcia@universidad.edu',
    document: '1094579344',
    phone: '+57 301 234 5678',
    role: 'profesor',
    department: 'Matemáticas',
    status: 'active',
  },
  {
    id: 3,
    name: 'Dra. María López',
    email: 'maria.lopez@universidad.edu',
    document: '1094579345',
    phone: '+57 302 345 6789',
    role: 'profesor',
    department: 'Física',
    status: 'active',
  },
  {
    id: 4,
    name: 'Ana Martínez',
    email: 'ana.martinez@universidad.edu',
    document: '1094579346',
    phone: '+57 303 456 7890',
    role: 'estudiante',
    program: 'Medicina',
    semester: 6,
    status: 'active',
  },
];

export const sampleCourses = [
  {
    id: 1,
    code: 'MAT-101',
    name: 'Matemáticas I',
    credits: 4,
    professor: 'Dr. Carlos García',
    schedule: 'Lun/Mié 8:00-10:00',
    room: 'Salón 101',
    students: 30,
    status: 'active',
  },
  {
    id: 2,
    code: 'FIS-201',
    name: 'Física I',
    credits: 4,
    professor: 'Dra. María López',
    schedule: 'Mar/Jue 10:00-12:00',
    room: 'Lab 2',
    students: 25,
    status: 'active',
  },
  {
    id: 3,
    code: 'PRO-301',
    name: 'Programación I',
    credits: 3,
    professor: 'Ing. Pedro Martínez',
    schedule: 'Vie 14:00-16:00',
    room: 'Lab 1',
    students: 28,
    status: 'active',
  },
];

export const sampleTasks = [
  {
    id: 1,
    courseId: 1,
    courseCode: 'MAT-101',
    title: 'Ejercicios Capítulo 1',
    description: 'Resolver problemas del 1 al 20',
    dueDate: '28 Abr 2026',
    status: 'pending',
    maxGrade: 100,
    weight: '30%',
  },
  {
    id: 2,
    courseId: 2,
    courseCode: 'FIS-201',
    title: 'Laboratorio 1',
    description: 'Informe de experimento',
    dueDate: '30 Abr 2026',
    status: 'pending',
    maxGrade: 100,
    weight: '15%',
  },
  {
    id: 3,
    courseId: 3,
    courseCode: 'PRO-301',
    title: 'Proyecto Final',
    description: 'Aplicación móvil',
    dueDate: '15 May 2026',
    status: 'pending',
    maxGrade: 100,
    weight: '25%',
  },
];

export const sampleGrades = [
  { id: 1, course: 'Matemáticas I', code: 'MAT-101', partial: 'Parcial 1', grade: 85, maxGrade: 100, date: '15 Mar 2026', weight: '30%' },
  { id: 2, course: 'Matemáticas I', code: 'MAT-101', partial: 'Tarea 1', grade: 90, maxGrade: 100, date: '20 Mar 2026', weight: '10%' },
  { id: 3, course: 'Física I', code: 'FIS-201', partial: 'Parcial 1', grade: 78, maxGrade: 100, date: '16 Mar 2026', weight: '30%' },
  { id: 4, course: 'Programación I', code: 'PRO-301', partial: 'Proyecto 1', grade: 92, maxGrade: 100, date: '22 Mar 2026', weight: '25%' },
];

export const samplePayments = [
  { id: 1, description: 'Matrícula Semestre', amount: 2500000, status: 'paid', date: '15 Ene 2026' },
  { id: 2, description: 'Seguro Estudiantil', amount: 150000, status: 'paid', date: '15 Ene 2026' },
  { id: 3, description: 'Certificado', amount: 50000, status: 'paid', date: '20 Ene 2026' },
];

export const sampleEnrollments = [
  { id: 1, student: 'Juan Pérez', document: '1094579343', program: 'Ingeniería de Sistemas', semester: 4, status: 'active', date: '15 Ene 2026' },
  { id: 2, student: 'Ana Martínez', document: '1094579346', program: 'Medicina', semester: 6, status: 'active', date: '16 Ene 2026' },
];

export const sampleClassrooms = [
  { id: 1, name: 'Salón 101', capacity: 40, type: 'Aula', building: 'Bloque A', status: 'available' },
  { id: 2, name: 'Lab 1', capacity: 30, type: 'Laboratorio', building: 'Bloque B', status: 'occupied' },
  { id: 3, name: 'Lab 2', capacity: 25, type: 'Laboratorio', building: 'Bloque B', status: 'available' },
  { id: 4, name: 'Salón 205', capacity: 50, type: 'Aula', building: 'Bloque C', status: 'maintenance' },
];

export const sampleNotifications = [
  { id: 1, title: 'Tarea Calificada', message: 'Tu tarea ha sido calificada con 95', time: 'Hace 5 min', type: 'grade', unread: true },
  { id: 2, title: 'Nueva Tarea', message: 'Se ha publicado una nueva tarea', time: 'Hace 30 min', type: 'task', unread: true },
  { id: 3, title: 'Pago Confirmado', message: 'Tu pago ha sido procesado', time: 'Ayer', type: 'payment', unread: false },
];

export const sampleAudit = [
  { id: 1, user: 'Juan Pérez', action: 'Inicio de sesión', date: '26 Abr 2026', time: '8:30 AM', ip: '192.168.1.1' },
  { id: 2, user: 'Dr. García', action: 'Creó tarea', date: '26 Abr 2026', time: '9:15 AM', ip: '192.168.1.2' },
  { id: 3, user: 'Admin', action: 'Modificó usuario', date: '25 Abr 2026', time: '2:30 PM', ip: '192.168.1.3' },
];
