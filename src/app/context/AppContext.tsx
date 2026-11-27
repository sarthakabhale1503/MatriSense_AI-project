import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'mr';

export interface Notification {
  id: string;
  motherId: string;
  type: 'health' | 'anc' | 'nutrition' | 'emergency';
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Task {
  id: string;
  motherId: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationAsRead: (id: string) => void;
  getUnreadCount: (motherId: string) => number;
  loggedInMother: string | null;
  setLoggedInMother: (motherId: string | null) => void;
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  toggleTaskCompletion: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  getTodayTasks: (motherId: string) => Task[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loggedInMother, setLoggedInMother] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const getUnreadCount = (motherId: string) => {
    return notifications.filter(n => n.motherId === motherId && !n.read).length;
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString() + Math.random().toString(36),
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleTaskCompletion = (taskId: string) => {
    setTasks(prev =>
      prev.map(task => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const getTodayTasks = (motherId: string) => {
    const today = new Date().toDateString();
    return tasks.filter(
      task => task.motherId === motherId && new Date(task.createdAt).toDateString() === today
    );
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        notifications,
        addNotification,
        markNotificationAsRead,
        getUnreadCount,
        loggedInMother,
        setLoggedInMother,
        tasks,
        addTask,
        toggleTaskCompletion,
        deleteTask,
        getTodayTasks,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}