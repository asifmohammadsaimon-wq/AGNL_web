// components/DevelopmentGoals.tsx
import React from "react";

interface GoalCardProps {
    number: number;
    title: string;
    description: string;
    highlight: string;
    color: string; // Tailwind color classes
}

const goals: GoalCardProps[] = [
    { number: 1, title: "No Poverty", description: "Empowering farmers with fair income opportunities", highlight: "25,000+ farmers supported", color: "red" },
    { number: 2, title: "Zero Hunger", description: "Ensuring food security through reduced waste", highlight: "26% waste reduction", color: "yellow-600" },
    { number: 8, title: "Decent Work", description: "Creating sustainable livelihoods in agriculture", highlight: "20% income increase", color: "red-700" },
    { number: 9, title: "Industry Innovation", description: "Building resilient agricultural infrastructure", highlight: "Smart tech solutions", color: "orange-500" },
    { number: 12, title: "Responsible Consumption", description: "Promoting sustainable production patterns", highlight: "Circular economy model", color: "yellow-700" },
    { number: 13, title: "Climate Action", description: "Supporting climate-smart agriculture practices", highlight: "Carbon footprint reduced", color: "green-600" },
];

const DevelopmentGoals = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900">Development Goals</h2>
            <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
                Our agritech solutions directly support global sustainability objectives, creating measurable impact across six key development areas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {goals.map((goal) => (
                    <div
                        key={goal.number}
                        className={`border-2 border-${goal.color} rounded-lg p-6 text-left flex flex-col items-start hover:shadow-lg transition-shadow`}
                    >
                        <div className={`w-16 h-16 rounded-md bg-${goal.color} flex items-center justify-center mb-4 text-white font-bold text-lg`}>
                            {goal.number}
                        </div>
                        <h3 className={`font-bold text-lg text-${goal.color} mb-2`}>{goal.title}</h3>
                        <p className="text-gray-700 mb-4 text-sm sm:text-base">{goal.description}</p>
                        <span className={`text-${goal.color} bg-${goal.color}/10 px-3 py-1 rounded-full text-xs font-medium`}>
                            {goal.highlight}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default DevelopmentGoals;
