import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="hero-gradient">
      <div className="container-x flex min-h-[70vh] flex-col items-center justify-center text-center">
        <div className="text-7xl font-extrabold tracking-tight text-gradient">404</div>
        <h1 className="mt-4 text-2xl font-bold">This page doesn't exist</h1>
        <p className="mt-2 text-ink/70">But you can always build it.</p>
        <Link to="/" className="btn-dark mt-8">Back home</Link>
      </div>
    </section>
  );
}
