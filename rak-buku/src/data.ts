export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  color: string;
}

export const books: Book[] = [
  { id: 1, title: "Laskar Pelangi", author: "Andrea Hirata", category: "Novel", color: "#b23a48" },
  { id: 2, title: "Bumi Manusia", author: "Pramoedya Ananta Toer", category: "Sejarah", color: "#2f5d50" },
  { id: 3, title: "Negeri 5 Menara", author: "Ahmad Fuadi", category: "Novel", color: "#d08c2e" },
  { id: 4, title: "Filosofi Teras", author: "Henry Manampiring", category: "Pengembangan Diri", color: "#3d4f8a" },
  { id: 5, title: "Sapiens", author: "Yuval Noah Harari", category: "Sejarah", color: "#6b3f69" },
  { id: 6, title: "Atomic Habits", author: "James Clear", category: "Pengembangan Diri", color: "#1f6f8b" },
];
