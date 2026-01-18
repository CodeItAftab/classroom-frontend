import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description:
      "Fundamental concepts of programming, algorithms, and data structures. Students will learn problem-solving techniques and basic software development.",
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus II",
    department: "Mathematics",
    description:
      "Advanced calculus topics including integration techniques, sequences, series, and introduction to multivariable calculus.",
    createdAt: "2024-01-16T11:30:00Z",
  },
  {
    id: 3,
    code: "ENG150",
    name: "Academic Writing",
    department: "English",
    description:
      "Development of critical thinking and writing skills for academic contexts. Focus on research, argumentation, and clear communication.",
    createdAt: "2024-01-17T09:15:00Z",
  },
];
