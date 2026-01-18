import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { people } from "@/lib/data";
import { Timeline } from "@/components/ui/timeline";

// Next.js 15 App Router standard for dynamic params
type Props = {
    params: Promise<{ id: string }>;
};

export default async function ProfilePage({ params }: Props) {
    const { id } = await params;
    const person = people.find((p) => p.id === id);

    if (!person) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white dark:bg-slate-950">
            {/* Header / Hero for Profile */}
            <div className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <div className="mx-auto max-w-4xl px-6 py-8 md:px-8 md:py-12">
                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>

                    <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-8">
                        <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-lg dark:border-slate-800 md:h-32 md:w-32">
                            <Image
                                src={person.imageUrl}
                                alt={person.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                {person.name}
                            </h1>
                            <p className="mt-2 text-xl font-medium text-blue-600 dark:text-blue-400">
                                {person.headline}
                            </p>
                            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                                {person.bio}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="mx-auto max-w-3xl px-6 py-12 md:px-8">
                <h2 className="mb-8 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    Life Trajectory
                </h2>
                <Timeline events={person.events} />
            </div>
        </main>
    );
}
