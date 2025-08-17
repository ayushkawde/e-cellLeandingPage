import React from "react";
import { CalendarIcon, LightBulbIcon, UsersIcon, BookOpenIcon } from "@heroicons/react/24/solid";

const events = [
  {
    id: 1,
    title: "Startup Pitch Competition",
    date: "September 10, 2025",
    description: "Present your innovative ideas to industry experts and win exciting prizes worth ₹1 Lakh.",
    icon: <LightBulbIcon className="h-10 w-10 text-white" />,
    gradient: "from-purple-500 to-indigo-500",
    link: "#",
  },
  {
    id: 2,
    title: "Entrepreneurship Workshop",
    date: "September 17, 2025",
    description: "Learn from successful entrepreneurs about building and scaling startups in the digital age.",
    icon: <BookOpenIcon className="h-10 w-10 text-white" />,
    gradient: "from-orange-400 to-pink-500",
    link: "#",
  },
  {
    id: 3,
    title: "Networking Meetup",
    date: "September 25, 2025",
    description: "Connect with fellow entrepreneurs, mentors, and investors in an informal networking session.",
    icon: <UsersIcon className="h-10 w-10 text-white" />,
    gradient: "from-indigo-500 to-purple-500",
    link: "#",
  },
  {
    id: 4,
    title: "Investor Connect",
    date: "October 5, 2025",
    description: "Pitch your startup directly to angel investors and venture capitalists looking for opportunities.",
    icon: <CalendarIcon className="h-10 w-10 text-white" />,
    gradient: "from-green-400 to-teal-500",
    link: "#",
  },
];

const Events = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Upcoming Events
        </h2>
        <p className="mt-4 text-lg leading-8 text-gray-600">
          Join our exciting events and workshops to boost your entrepreneurial journey.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
            >
              <div className={`h-28 flex items-center justify-center bg-gradient-to-r ${event.gradient}`}>
                {event.icon}
              </div>
              <div className="p-6 text-left">
                <p className="text-sm text-orange-600 font-semibold">{event.date}</p>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{event.description}</p>
                <a
                  href={event.link}
                  className="mt-4 inline-block text-indigo-600 font-medium hover:underline"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
