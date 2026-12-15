interface HeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
}

export default function Hero({ title, subtitle, buttonText }: HeroProps) {
  return (
    <header className="hero">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <a href="#koleksi" className="button">{buttonText}</a>
    </header>
  );
}
