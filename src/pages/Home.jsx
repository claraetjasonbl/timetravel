import { useMemo, useState } from 'react';
import destinations from '../data/destinations';
import DestinationCard from '../components/DestinationCard';

export default function Home() {
  const [reservation, setReservation] = useState({
    destination: destinations[0].id,
    date: '',
    travelers: '2',
    preferences: '',
  });

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Bonjour, je suis l’assistant TimeTravel Agency. Je peux vous conseiller une destination selon vos envies.',
    },
  ]);

  const [userInput, setUserInput] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const [quizAnswers, setQuizAnswers] = useState({
    experience: '',
    period: '',
    vibe: '',
    activity: '',
  });

  const chatbotReply = (input) => {
    const text = input.toLowerCase();

    if (text.includes('prix') || text.includes('tarif') || text.includes('coût')) {
      return 'Nos expériences commencent entre 2 490 € et 3 190 € selon la destination, la période choisie et le niveau de personnalisation.';
    }

    if (text.includes('art') || text.includes('architecture') || text.includes('musée')) {
      return 'Je vous recommande Florence 1504, parfaite pour une immersion dans la Renaissance, l’art et l’architecture italienne.';
    }

    if (text.includes('aventure') || text.includes('dinosaure') || text.includes('nature')) {
      return 'Le Crétacé est la destination la plus adaptée pour une expérience immersive tournée vers l’aventure, la nature et la découverte.';
    }

    if (text.includes('paris') || text.includes('tour eiffel') || text.includes('belle époque')) {
      return 'Paris 1889 est idéal pour profiter d’une atmosphère élégante, culturelle et urbaine autour de l’Exposition Universelle.';
    }




    
    if (text.includes('florence') || text.includes('renaissance')) {
      return 'Florence 1504 propose une expérience raffinée autour de l’art, de l’histoire et de l’humanisme de la Renaissance.';
    }

    if (text.includes('bonjour') || text.includes('salut')) {
      return 'Bonjour et bienvenue chez TimeTravel Agency. Dites-moi ce que vous aimez et je vous aiderai à choisir la meilleure époque.';
    }

    return 'Je peux vous aider sur les destinations, les tarifs, les recommandations ou la réservation.';
  };

  const handleSendMessage = () => {
    if (!userInput.trim()) return;

    const newUserMessage = { role: 'user', text: userInput };
    const newAssistantMessage = { role: 'assistant', text: chatbotReply(userInput) };

    setMessages((prev) => [...prev, newUserMessage, newAssistantMessage]);
    setUserInput('');
  };

  const handleReservationChange = (field, value) => {
    setReservation((prev) => ({ ...prev, [field]: value }));
  };

  const handleReservationSubmit = (event) => {
    event.preventDefault();

    if (!reservation.destination || !reservation.date || !reservation.travelers) {
      alert('Merci de renseigner la destination, la date et le nombre de voyageurs.');
      return;
    }

    alert(
      `Demande envoyée.\nDestination : ${reservation.destination}\nDate : ${reservation.date}\nVoyageurs : ${reservation.travelers}\nPréférences : ${reservation.preferences || 'aucune précision'}`
    );
  };

  const handleQuizChange = (field, value) => {
    setQuizAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const quizResult = useMemo(() => {
    let paris = 0;
    let cretace = 0;
    let florence = 0;

    if (quizAnswers.experience === 'culture') {
      paris += 2;
      florence += 2;
    }
    if (quizAnswers.experience === 'aventure') {
      cretace += 3;
    }
    if (quizAnswers.experience === 'elegance') {
      paris += 2;
      florence += 1;
    }

    if (quizAnswers.period === 'moderne') paris += 2;
    if (quizAnswers.period === 'ancien') cretace += 2;
    if (quizAnswers.period === 'renaissance') florence += 3;

    if (quizAnswers.vibe === 'urbain') paris += 2;
    if (quizAnswers.vibe === 'sauvage') cretace += 3;
    if (quizAnswers.vibe === 'artistique') florence += 2;

    if (quizAnswers.activity === 'monuments') paris += 2;
    if (quizAnswers.activity === 'faune') cretace += 3;
    if (quizAnswers.activity === 'musees') {
      florence += 2;
      paris += 1;
    }

    const scores = [
      { id: 'paris', score: paris },
      { id: 'cretace', score: cretace },
      { id: 'florence', score: florence },
    ].sort((a, b) => b.score - a.score);

    if (scores[0].score === 0) return null;
    return destinations.find((destination) => destination.id === scores[0].id);
  }, [quizAnswers]);

  return (
    <>
      <section id="hero" className="bg-gradient-to-br from-white via-blue-50 to-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs uppercase tracking-[0.25em] text-blue-700">
              Voyage temporel premium
            </span>

            <div className="space-y-4">
              <h2 className="text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
                Explorez les grandes époques de l’histoire.
              </h2>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#destinations"
                className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Découvrir les destinations
              </a>


            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm">
            <div className="overflow-hidden rounded-[22px]">
              <img
                src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1400&q=80"
                alt="Ambiance voyage temporel"
                className="h-[380px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="agency" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.25em] text-blue-600">
                Présentation de l’agence
              </p>
              <h3 className="text-3xl font-semibold text-slate-900 md:text-4xl">
                Une agence spécialisée dans les voyages temporels haut de gamme
              </h3>
              <p className="text-base leading-7 text-slate-600">
                TimeTravel Agency conçoit des expériences immersives à travers les époques.
                Notre mission est de proposer des voyages temporels élégants, sécurisés et
                personnalisés selon les centres d’intérêt de chaque client.
              </p>
              <p className="text-base leading-7 text-slate-600">
                Patrimoine, aventure, art, architecture ou exploration : chaque destination
                est pensée comme une expérience unique, avec accompagnement intelligent et
                réservation simplifiée.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-slate-900">3 destinations</h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Trois époques emblématiques avec une identité forte.
                </p>
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-slate-900">Conseil intelligent</h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Un assistant conversationnel pour guider le choix du voyage.
                </p>
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-slate-900">Réservation rapide</h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Une interface simple pour planifier un départ selon ses préférences.
                </p>
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-slate-900">Expérience premium</h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Une direction artistique claire, élégante et immersive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.25em] text-blue-600">Destinations</p>
          <h3 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Choisissez votre époque
          </h3>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            Chaque carte présente une destination, son univers et un accès à une page dédiée.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>

      <section id="quiz" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.25em] text-blue-600">Personnalisation</p>
          <h3 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Quiz de recommandation
          </h3>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            Répondez à quelques questions pour obtenir une destination adaptée à vos envies.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-5">
              <select
                value={quizAnswers.experience}
                onChange={(e) => handleQuizChange('experience', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              >
                <option value="">1. Quel type d’expérience recherchez-vous ?</option>
                <option value="culture">Culturelle et artistique</option>
                <option value="aventure">Aventure et nature</option>
                <option value="elegance">Élégance et raffinement</option>
              </select>

              <select
                value={quizAnswers.period}
                onChange={(e) => handleQuizChange('period', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              >
                <option value="">2. Votre période préférée ?</option>
                <option value="moderne">Histoire moderne</option>
                <option value="ancien">Temps anciens et origines</option>
                <option value="renaissance">Renaissance et classicisme</option>
              </select>

              <select
                value={quizAnswers.vibe}
                onChange={(e) => handleQuizChange('vibe', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              >
                <option value="">3. Vous préférez ?</option>
                <option value="urbain">L’effervescence urbaine</option>
                <option value="sauvage">La nature sauvage</option>
                <option value="artistique">L’art et l’architecture</option>
              </select>

              <select
                value={quizAnswers.activity}
                onChange={(e) => handleQuizChange('activity', e.target.value)}
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              >
                <option value="">4. Votre activité idéale ?</option>
                <option value="monuments">Visiter des monuments</option>
                <option value="faune">Observer la faune</option>
                <option value="musees">Explorer des musées</option>
              </select>
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-blue-50 p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.2em] text-blue-700">Résultat</p>
            {quizResult ? (
              <div className="mt-4 space-y-4">
                <h4 className="text-2xl font-semibold text-slate-900">
                  Destination recommandée : {quizResult.title}
                </h4>
                <p className="text-sm leading-6 text-slate-700">
                  {quizResult.shortDescription}
                </p>
                <p className="text-sm leading-6 text-slate-700">
                  Cette recommandation est générée automatiquement à partir de vos réponses.
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm leading-6 text-slate-700">
                Répondez aux 4 questions pour obtenir une recommandation personnalisée.
              </p>
            )}
          </div>
        </div>
      </section>

      <section id="faq" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 space-y-3">
            <p className="text-sm uppercase tracking-[0.25em] text-blue-600">FAQ</p>
            <h3 className="text-3xl font-semibold text-slate-900 md:text-4xl">
              Questions fréquentes
            </h3>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              Quelques réponses rapides pour accompagner l’utilisateur avant sa réservation.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'Comment choisir la meilleure destination ?',
                answer:
                  'Le quiz interactif et l’assistant IA vous aident à recommander une époque selon vos préférences.',
              },
              {
                question: 'Quels sont les tarifs proposés ?',
                answer:
                  'Les expériences commencent entre 2 490 € et 3 190 € selon la destination et le niveau de personnalisation.',
              },
              {
                question: 'Peut-on personnaliser son voyage ?',
                answer:
                  'Oui, le formulaire permet d’indiquer des préférences comme l’art, l’aventure, l’architecture ou la nature.',
              },
              {
                question: 'Le chatbot peut-il conseiller une époque ?',
                answer:
                  'Oui, il répond aux questions fréquentes et oriente l’utilisateur vers la destination la plus adaptée.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-[20px] border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-medium text-slate-900">{item.question}</span>
                  <span className="text-blue-600">{openFaq === index ? '−' : '+'}</span>
                </button>

                {openFaq === index && (
                  <div className="px-6 pb-5 text-sm leading-6 text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reservation" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.25em] text-blue-600">Réservation</p>
          <h3 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            Planifiez votre voyage
          </h3>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            Sélectionnez une destination, une date et vos préférences pour lancer votre demande.
          </p>
        </div>

        <form
          onSubmit={handleReservationSubmit}
          className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <select
              value={reservation.destination}
              onChange={(e) => handleReservationChange('destination', e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            >
              {destinations.map((destination) => (
                <option key={destination.id} value={destination.id}>
                  {destination.title}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={reservation.date}
              onChange={(e) => handleReservationChange('date', e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            />

            <select
              value={reservation.travelers}
              onChange={(e) => handleReservationChange('travelers', e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5+">5+</option>
            </select>

            <input
              type="text"
              value={reservation.preferences}
              onChange={(e) => handleReservationChange('preferences', e.target.value)}
              placeholder="Art, aventure, architecture, nature..."
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            />
          </div>

          <button
            type="submit"
            className="mt-6 rounded-full bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Réserver
          </button>
        </form>
      </section>

      <div className="fixed bottom-6 right-6 z-50">
        {!isChatOpen && (
          <button
            type="button"
            onClick={() => setIsChatOpen(true)}
            className="flex items-center gap-3 rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-blue-700"
          >
            <span className="text-lg">💬</span>
            Assistant IA
          </button>
        )}

        {isChatOpen && (
          <div className="w-[340px] overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <p className="font-medium text-slate-900">Assistant TimeTravel</p>
                <p className="text-sm text-slate-500">
                  Posez vos questions sur les destinations
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                className="rounded-full px-3 py-1 text-sm text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="flex h-[320px] flex-col gap-3 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === 'assistant'
                      ? 'bg-blue-50 text-slate-800'
                      : 'ml-auto bg-slate-100 text-slate-800'
                  }`}
                >
                  {message.text}
                </div>
              ))}
            </div>

            <div className="flex gap-2 border-t border-slate-200 p-4">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                placeholder="Posez-moi vos questions..."
                className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleSendMessage}
                className="rounded-2xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Envoyer
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}