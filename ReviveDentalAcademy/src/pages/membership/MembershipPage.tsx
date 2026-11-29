import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function MembershipPage() {
  const { isAuthenticated } = useAuthStore();

  return (
    <section className="bg-primary text-white px-6 py-24 text-center">
      <div className="mx-auto max-w-xl">
        <h1 className="text-4xl font-bold mb-6">Office Pro</h1>
        <p className="text-gray-300 mb-8">New Office Pro memberships are currently paused.</p>
        <Link
          to={isAuthenticated ? '/courses' : '/login'}
          className="inline-block bg-secondary text-primary px-6 py-3 rounded-full font-semibold"
        >
          {isAuthenticated ? 'Browse courses' : 'Sign in to your account'}
        </Link>
      </div>
    </section>
  );
}
