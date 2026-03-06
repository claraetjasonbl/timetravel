import { Link, useParams } from 'react-router-dom';
import destinations from '../data/destinations';

export default function DestinationPage() {
  const { id } = useParams();
  const destination = destinations.find((item) => item.id === id);

  if (!destination) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-3xl font-semibold text-slate-900">Destination introuvable</h2>
        <Link to="/" className="mt-6 inline-block text-blue-600">
          Retour à l’accueil
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-8">
        <Link to="/" className="text-sm font-medium text-blue-600 hover:underline">
          ← Retour à l’accueil
        </Link>
      </div>

      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.25em] text-blue-600">
            {destination.subtitle}
          </p>
          <h2 className="text-4xl font-semibold text-slate-900 md:text-5xl">
            {destination.title}
          </h2>
          <p className="text-base leading-7 text-slate-600">
            {destination.longDescription}
          </p>
          <p className="text-lg font-medium text-slate-800">{destination.price}</p>

          <div>
            <h3 className="mb-3 text-lg font-semibold text-slate-900">Points forts</h3>
            <ul className="space-y-2 text-slate-600">
              {destination.highlights.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <Link
            to="/#reservation"
            className="inline-block rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Réserver cette destination
          </Link>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
          {destination.video ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full min-h-[420px] w-full object-cover"
            >
              <source src={destination.video} type="video/mp4" />
            </video>
          ) : (
            <img
              src={destination.image}
              alt={destination.title}
              className="h-full min-h-[420px] w-full object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
}