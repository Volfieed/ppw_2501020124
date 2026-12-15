interface FooterProps {
  text: string;
  year: number;
}

export default function Footer({ text, year }: FooterProps) {
  return (
    <footer className="footer">
      © {year} {text}
    </footer>
  );
}
