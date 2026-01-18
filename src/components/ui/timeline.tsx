import { LifeEvent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Briefcase, GraduationCap, Heart, AlertTriangle, Plane, Star } from "lucide-react";

interface TimelineProps {
    events: LifeEvent[];
}

const getEventIcon = (category: LifeEvent['category']) => {
    switch (category) {
        case 'WORK': return Briefcase;
        case 'EDUCATION': return GraduationCap;
        case 'PERSONAL': return Heart;
        case 'FAILURE': return AlertTriangle;
        case 'TRAVEL': return Plane;
        case 'MILESTONE': return Star;
        default: return Star;
    }
};

const getEventColor = (category: LifeEvent['category']) => {
    switch (category) {
        case 'WORK': return "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800";
        case 'EDUCATION': return "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800";
        case 'FAILURE': return "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800";
        case 'TRAVEL': return "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800";
        case 'MILESTONE': return "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 border-purple-200 dark:border-purple-800";
        default: return "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700";
    }
};

export function Timeline({ events }: TimelineProps) {
    // Sort events by date (string comparison is fine for YYYY or YYYY-MM if consistent)
    const sortedEvents = [...events].sort((a, b) => a.date.localeCompare(b.date));

    return (
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 md:ml-6 space-y-12 pb-12">
            {sortedEvents.map((event) => {
                const Icon = getEventIcon(event.category);
                const colorClass = getEventColor(event.category);

                return (
                    <div key={event.id} className="relative pl-8 md:pl-12 group">
                        {/* Timeline Dot with Icon */}
                        <div className={cn(
                            "absolute -left-[19px] md:-left-[21px] top-0 flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-full border-4 border-white dark:border-black shadow-sm transition-transform group-hover:scale-110",
                            colorClass
                        )}>
                            <Icon className="h-5 w-5 md:h-6 md:w-6" />
                        </div>

                        {/* Content */}
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                            <span className="text-sm font-bold text-slate-500 dark:text-slate-400 font-mono tracking-wider">
                                {event.date}
                            </span>
                        </div>

                        <div className="mt-2 rounded-xl border border-slate-100 bg-slate-50 p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                                {event.title}
                            </h3>
                            <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                                {event.description}
                            </p>
                            <div className="mt-3 flex items-center gap-2">
                                <span className={cn(
                                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide",
                                    colorClass,
                                    "bg-opacity-50 border-0" // Override for simpler tag look
                                )}>
                                    {event.category}
                                </span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
