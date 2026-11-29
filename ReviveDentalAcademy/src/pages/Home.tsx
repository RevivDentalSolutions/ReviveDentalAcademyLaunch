import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Home() {
  const { isAuthenticated } = useAuthStore();

  return (
    <section className="bg-primary text-white px-6 py-24 md:py-36 text-center">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Practical training for dental office teams
        </h1>
        <p className="text-gray-300 text-lg mb-4">
          Revive Dental Academy focuses on dental insurance verification, billing, and front office workflows.
        </p>
        <p className="text-gray-400 mb-8">New enrollments are currently paused.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/courses" className="bg-secondary text-primary px-6 py-3 rounded-full font-semibold">
            Browse courses
          </Link>
          {!isAuthenticated && (
            <Link to="/login" className="border border-white/20 px-6 py-3 rounded-full font-semibold">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
