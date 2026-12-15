interface NavbarProps {
  brand: string;
  savedCount: number;
}

export default function Navbar({ brand, savedCount }: NavbarProps) {
  return (
    <nav className="navbar">
      <strong>{brand}</strong>
      <span>Rak saya: {savedCount} buku</span>
    </nav>
  );
}
