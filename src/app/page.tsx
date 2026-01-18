import { people } from "@/lib/data";
import { PersonCard } from "@/components/ui/person-card";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Hero Section */}
      <section className="relative px-6 py-24 md:px-12 md:py-32 lg:px-24 bg-white dark:bg-black overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)] dark:[background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)] opacity-20"></div>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl md:text-7xl">
            Understanding the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">Trajectory</span> of Success
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
            See the undefined path. Explore the failures, travels, and pivotal moments that shaped the world&apos;s most successful people. Because success isn&apos;t a straight line.
          </p>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="px-6 py-16 md:px-12 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-center">
            Featured Trajectories
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
