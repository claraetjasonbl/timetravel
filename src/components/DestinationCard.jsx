import { Link } from 'react-router-dom';

export default function DestinationCard({ destination }) {
  return (
    <article className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <img
        src={destination.image}
        alt={destination.title}
        className="h-56 w-full object-cover"
      />

      <div className="space-y-4 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-blue-600">
            {destination.subtitle}
          </p>
          <h4 className="mt-2 text-2xl font-semibold text-slate-900">
            {destination.title}
          </h4>
        </div>

        <p className="text-sm leading-6 text-slate-600">
          {destination.shortDescription}
        </p>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-medium text-slate-700">
            {destination.price}
          </span>

          <Link
            to={`/destination/${destination.id}`}
            className="rounded-full border border-blue-200 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-50"
          >
            Voir le détail
          </Link>
        </div>
      </div>
    </article>
  );
}