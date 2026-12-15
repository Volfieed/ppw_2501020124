interface BookCardProps {
  title: string;
  author: string;
  color: string;
  isSaved: boolean;
  onToggle: () => void;
}

export default function BookCard({ title, author, color, isSaved, onToggle }: BookCardProps) {
  return (
    <article className="card">
      <div className="cover" style={{ background: color }}>{title}</div>
      <h3>{title}</h3>
      <p>{author}</p>
      <button onClick={onToggle}>{isSaved ? "Hapus dari rak" : "Simpan ke rak"}</button>
    </article>
  );
}
