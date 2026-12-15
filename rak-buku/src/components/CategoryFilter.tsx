interface CategoryFilterProps {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({ categories, active, onSelect }: CategoryFilterProps) {
  return (
    <div className="filter">
      {categories.map((c) => (
        <button key={c} className={c === active ? "active" : ""} onClick={() => onSelect(c)}>
          {c}
        </button>
      ))}
    </div>
  );
}
