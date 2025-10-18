
// FIX: Added FileText to imports to resolve reference error.
import {
  QrCode,
  BookOpen,
  MessageSquare,
  FileSpreadsheet,
  Sparkles,
  BookCheck,
  FileText,
} from 'lucide-react';

// For Director Dashboard
export const directorQuickActions = [
  { text: 'Tomar Asistencia QR', icon: QrCode, path: '/asistencia/scan' },
  { text: 'Revisar Carga de Notas', icon: BookOpen, path: '/academico/avance-docentes' },
  { text: 'Enviar Comunicado', icon: MessageSquare, path: '/comunicaciones' },
  { text: 'Generar Reporte UGEL', icon: FileSpreadsheet, path: '/reportes' },
];

// For Teacher Dashboard
export const teacherQuickActions = [
  {
    text: 'Tomar Asistencia QR',
    icon: QrCode,
    path: '/asistencia/scan',
    styleClasses: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300',
  },
  {
    text: 'Revisar Notas',
    icon: BookCheck,
    path: '/registrar-notas',
    styleClasses: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-300',
  },
  {
    text: 'Nuevo Comunicado',
    icon: MessageSquare,
    path: '/comunicaciones',
    styleClasses: 'bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-300',
  },
  {
    text: 'Generar Reporte UGEL',
    icon: FileText,
    path: '/reportes',
    styleClasses: 'bg-rose-100 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300',
  },
  {
    text: 'Ver Prompt del Sistema',
    icon: Sparkles,
    path: '#prompt',
    styleClasses: 'bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-300',
  },
];