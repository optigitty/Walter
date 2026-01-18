import Link from "next/link";
import Image from "next/image";
import { Person } from "@/lib/types";
import { ArrowRight } from "lucide-react";

interface PersonCardProps {
    person: Person;
}

export function PersonCard({ person }: PersonCardProps) {
    return (
        <Link
            href={`/profile/${person.id}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md hover:border-gray-300 dark:bg-gray-900 dark:border-gray-800"
        >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <Image
                    src={person.imageUrl}
                    alt={person.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {person.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                    {person.headline}
                </p>
                <div className="mt-auto pt-4 flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 opacity-0 transform translate-y-2 transition-all group-hover:opacity-100 group-hover:translate-y-0">
                    View Trajectory <ArrowRight className="ml-1 h-4 w-4" />
                </div>
            </div>
        </Link>
    );
}
