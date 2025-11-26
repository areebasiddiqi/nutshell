import Link from "next/link";
import { mockFilms } from "@/lib/mockData";
import FilmCard from "@/components/FilmCard";
import { ArrowRight, PlayCircle, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black/50 to-black z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40" />

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-300">
            Cinema as Medicine.
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 mb-8 font-light">
            Match your emotional needs with healing films. <br />
            Connect with licensed therapists for guided viewing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/library"
              className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-full font-semibold text-lg transition-all flex items-center"
            >
              Start Healing Journey <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/advisers"
              className="px-8 py-4 bg-neutral-800 hover:bg-neutral-700 rounded-full font-semibold text-lg transition-all flex items-center"
            >
              Find an Adviser <Users className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <PlayCircle className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Curated for You</h3>
            <p className="text-neutral-400">Films classified by healing themes, cognitive principles, and emotional impact.</p>
          </div>
          <div className="p-6">
            <div className="w-16 h-16 bg-pink-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-pink-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Guided Sessions</h3>
            <p className="text-neutral-400">Watch with licensed therapists who guide you through the emotional journey.</p>
          </div>
          <div className="p-6">
            <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <ArrowRight className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Legal Streaming</h3>
            <p className="text-neutral-400">We don't host films. We seamlessly redirect you to your existing subscriptions.</p>
          </div>
        </div>
      </section>

      {/* Featured Films */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold">Featured Healing Journeys</h2>
          <Link href="/library" className="text-purple-400 hover:text-purple-300">View all &rarr;</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockFilms.map(film => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      </section>
    </div>
  );
}
