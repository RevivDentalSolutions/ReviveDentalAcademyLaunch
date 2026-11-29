import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Lock } from 'lucide-react';

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  duration?: string | null;
  category: string;
  isLocked: boolean;
}

export default function CourseCard({ id, title, description, image, duration, category, isLocked }: CourseCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <img src={image} alt="" className="h-48 w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{category}</p>
        <h2 className="mt-2 text-xl font-bold text-white">{title}</h2>
        <p className="mt-2 mb-6 text-sm text-gray-400">{description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
          {duration && (
            <span className="flex items-center gap-2 text-sm text-gray-400">
              <Clock className="h-4 w-4" /> {duration}
            </span>
          )}
          {isLocked ? (
            <span className="flex items-center gap-2 text-sm text-gray-400">
              <Lock className="h-4 w-4" /> Enrollment paused
            </span>
          ) : (
            <Link to={`/course-player/${id}`} className="flex items-center gap-2 text-sm font-semibold text-secondary" aria-label={`Open course: ${title}`}>
              Open course <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
