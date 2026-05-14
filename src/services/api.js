// Mock API Service to simulate backend calls

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data
const users = [
  { id: 1, name: 'Juan Pérez', email: 'juan@universidad.edu', role: 'estudiante', document: '1094579343' },
  { id: 2, name: 'Dr. Carlos García', email: 'carlos.garcia@universidad.edu', role: 'profesor' },
  { id: 3, name: 'Ana Martínez', email: 'ana.martinez@universidad.edu', role: 'estudiante' },
];

const courses = [
  { id: 1, name: 'Matemáticas I', code: 'MAT-101', credits: 4, professor: 'Dr. García' },
  { id: 2, name: 'Física I', code: 'FIS-201', credits: 4, professor: 'Dra. López' },
  { id: 3, name: 'Programación I', code: 'PRO-301', credits: 3, professor: 'Ing. Martínez' },
];

const tasks = [
  { id: 1, courseId: 1, title: 'Ejercicios Cap. 1', dueDate: '28 Abr 2026', status: 'pending' },
  { id: 2, courseId: 2, title: 'Laboratorio 1', dueDate: '30 Abr 2026', status: 'pending' },
  { id: 3, courseId: 3, title: 'Proyecto Final', dueDate: '15 May 2026', status: 'pending' },
];

const grades = [
  { id: 1, courseId: 1, partial: 'Parcial 1', grade: 85, maxGrade: 100 },
  { id: 2, courseId: 1, partial: 'Tarea 1', grade: 90, maxGrade: 100 },
  { id: 3, courseId: 2, partial: 'Parcial 1', grade: 78, maxGrade: 100 },
];

// API Functions
export const api = {
  // Auth
  login: async (email, password, role) => {
    await delay(1000);
    const user = users.find(u => u.email === email && u.role === role);
    if (user) {
      return { success: true, user, token: 'mock-jwt-token-123' };
    }
    return { success: false, message: 'Credenciales inválidas' };
  },

  // Courses
  getCourses: async () => {
    await delay(500);
    return { success: true, data: courses };
  },

  getCourseById: async (id) => {
    await delay(300);
    const course = courses.find(c => c.id === id);
    return { success: !!course, data: course };
  },

  // Tasks
  getTasks: async (userId) => {
    await delay(500);
    return { success: true, data: tasks };
  },

  createTask: async (taskData) => {
    await delay(800);
    const newTask = { ...taskData, id: tasks.length + 1 };
    tasks.push(newTask);
    return { success: true, data: newTask };
  },

  // Grades
  getGrades: async (userId) => {
    await delay(500);
    return { success: true, data: grades };
  },

  // Users (Admin)
  getUsers: async (filters = {}) => {
    await delay(500);
    let filtered = users;
    if (filters.role) {
      filtered = filtered.filter(u => u.role === filters.role);
    }
    return { success: true, data: filtered };
  },

  createUser: async (userData) => {
    await delay(1000);
    const newUser = { ...userData, id: users.length + 1 };
    users.push(newUser);
    return { success: true, data: newUser };
  },

  // Enrollments
  getEnrollments: async (filters = {}) => {
    await delay(500);
    return { success: true, data: [] };
  },

  // Payments
  getPayments: async (userId) => {
    await delay(500);
    return { success: true, data: [] };
  },

  processPayment: async (paymentData) => {
    await delay(2000);
    return { success: true, transactionId: 'PAY-' + Date.now() };
  },

  // Notifications
  getNotifications: async (userId) => {
    await delay(300);
    return { 
      success: true, 
      data: [
        { id: 1, title: 'Tarea Calificada', message: 'Tu tarea ha sido calificada', unread: true },
        { id: 2, title: 'Nueva Tarea', message: 'Se ha publicado una nueva tarea', unread: true },
      ]
    };
  },

  markNotificationRead: async (id) => {
    await delay(200);
    return { success: true };
  },
};

export default api;