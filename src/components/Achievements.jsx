import React from "react";
import { BuildingOfficeIcon, CurrencyRupeeIcon, UsersIcon, TrophyIcon } from "@heroicons/react/24/solid";

const achievements = [
  {
    id: 1,
    number: "20+",
    label: "Startups Incubated",
    icon: <BuildingOfficeIcon className="h-8 w-8 text-white" />,
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    id: 2,
    number: "₹2Cr+",
    label: "Funding Raised",
    icon: <CurrencyRupeeIcon className="h-8 w-8 text-white" />,
    gradient: "from-pink-500 to-orange-400",
  },
  {
    id: 3,
    number: "500+",
    label: "Active Members",
    icon: <UsersIcon className="h-8 w-8 text-white" />,
    gradient: "from-orange-400 to-yellow-500",
  },
  {
    id: 4,
    number: "15+",
    label: "Awards Won",
    icon: <TrophyIcon className="h-8 w-8 text-white" />,
    gradient: "from-indigo-500 to-purple-500",
  },
];

const Achievements = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Our Achievements
        </h2>
        <p className="mt-4 text-lg leading-8 text-gray-600">
          Celebrating milestones in our entrepreneurial journey
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className={`p-4 rounded-full bg-gradient-to-r ${item.gradient} flex items-center justify-center`}>
                {item.icon}
              </div>
              <h3 className="mt-4 text-2xl font-bold text-gray-900">{item.number}</h3>
              <p className="mt-1 text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
