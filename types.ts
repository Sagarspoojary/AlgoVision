export enum Algorithm {
  QuickSort = 'Quick Sort',
  MergeSort = 'Merge Sort',
  SelectionSort = 'Selection Sort',
  InsertionSort = 'Insertion Sort',
  BinarySearch = 'Binary Search',
  LinearSearch = 'Linear Search',
}

export interface VisualizationStep {
  array: number[];
  highlights: { [key: number]: string }; // index -> color class
  swaps?: [number, number];
  pivot?: number;
  message: string;
  sortedIndices: number[];
  comparisons: number;
  arrayAccesses: number; // Broader term for swaps/reads
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizResult {
  score: number;
  total: number;
  timestamp: string;
}

export interface User {
  name: string;
  studentId: string;
  phone: string;
  email: string;
}