import { create } from 'zustand';
import { db } from '@/firebase';
import { collection, addDoc, updateDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

export interface Task {
  id: string; // Firestore document ID
  text: string;
  status: 'Completo' | 'En progreso' | 'Pendiente';
  priority: 'high' | 'medium' | 'low';
  createdAt?: any;
}

interface TaskState {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  toggleTaskStatus: (taskId: string, currentStatus: Task['status']) => Promise<void>;
  addTask: (text: string, priority: Task['priority']) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  setTasks: (tasks) => set({ tasks }),
  toggleTaskStatus: async (taskId, currentStatus) => {
    const taskRef = doc(db, 'tasks', taskId);
    const newStatus = currentStatus === 'Completo' ? 'Pendiente' : 'Completo';
    try {
      await updateDoc(taskRef, { status: newStatus });
    } catch (error) {
      console.error("Error updating task status: ", error);
    }
    // The onSnapshot listener in the component will update the state automatically.
  },
  addTask: async (text, priority) => {
    if (!text.trim()) return;
    try {
      await addDoc(collection(db, 'tasks'), {
        text,
        priority,
        status: 'Pendiente',
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error("Error adding task: ", error);
    }
    // The onSnapshot listener will handle the UI update.
  },
}));
