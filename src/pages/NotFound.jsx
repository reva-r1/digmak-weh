import { Link } from 'react-router-dom';
import PrimaryButton from '../components/ui/PrimaryButton.jsx';

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-2 py-12 text-center">
      <span className="font-heading text-7xl font-bold text-primary/20">404</span>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="max-w-md text-slate-600">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <PrimaryButton to="/" className="mt-2">Back to home</PrimaryButton>
      <Link to="/contact" className="text-sm font-medium text-slate-500 underline">
        or contact us
      </Link>
    </section>
  );
}
