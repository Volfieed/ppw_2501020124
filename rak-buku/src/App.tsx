import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import BookCard from "./components/BookCard";
import Footer from "./components/Footer";
import { books } from "./data";

const categories = ["Semua", ...new Set(books.map((b) => b.category))];

export default function App() {
  const [active, setActive] = useState("Semua");
  const [saved, setSaved] = useState<number[]>([]);

  const shown = books.filter((b) => active === "Semua" || b.category === active);

  const toggle = (id: number) =>
    setSaved((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <>
      <Navbar brand="Rak Buku" savedCount={saved.length} />
      <Hero
        title="Temukan bacaan berikutnya"
        subtitle="Pilih buku, simpan ke rakmu, lalu baca kapan saja."
        buttonText="Lihat koleksi"
      />
      <main id="koleksi" className="container">
        <h2>Koleksi buku</h2>
        <CategoryFilter categories={categories} active={active} onSelect={setActive} />
        <div className="grid">
          {shown.map((book) => (
            <BookCard
              key={book.id}
              title={book.title}
              author={book.author}
              color={book.color}
              isSaved={saved.includes(book.id)}
              onToggle={() => toggle(book.id)}
            />
          ))}
        </div>
      </main>
      <Footer text="Rak Buku, dibuat dengan React dan TypeScript" year={new Date().getFullYear()} />
    </>
  );
}
