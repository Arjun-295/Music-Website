import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center">
    <p className="font-label text-sm uppercase tracking-widest text-primary mb-3">404</p>
    <h1 className="font-display text-4xl md:text-5xl text-on-surface font-bold mb-4">
      Page not found
    </h1>
    <p className="text-on-surface-variant mb-8">
      The page you’re looking for doesn’t exist.
    </p>
    <Link
      to="/"
      className="bg-primary text-on-primary px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
    >
      Back to Home
    </Link>
  </main>
);

export default NotFound;
