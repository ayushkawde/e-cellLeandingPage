import React from "react";
import { BoltIcon, LightBulbIcon, RocketLaunchIcon } from "@heroicons/react/24/solid";

const features = [
  {
    name: "What We Do",
    description:
      "• Startup Bootcamps & Hackathons – Hands-on events to ideate and build real solutions.\n\n• Workshops & Webinars – Expert-led sessions on entrepreneurship, marketing, and technology.\n\n• Mentorship Programs – One-on-one guidance from industry leaders and successful entrepreneurs.",
    icon: LightBulbIcon,
  },
  {
    name: "Energy & Growth",
    description:
      "With high energy and teamwork, we empower students to transform their passion into sustainable startups.\n\n• We provide the resources, mentorship, and support needed to turn ideas into reality.",
    icon: BoltIcon,
  },
  {
    name: "Our Mission",
    description:
      "• To create a vibrant entrepreneurial ecosystem at RGPV.\n\n• To bridge the gap between students and industry experts through events, workshops, and competitions.\n\n• To support aspiring entrepreneurs with mentorship, guidance, and networking opportunities.\n\n• To inculcate leadership and problem-solving skills that go beyond the classroom.",
    icon: RocketLaunchIcon,
  },
];

export default function About() {
  return (
    <section id="about" className=" bg-white dark:bg-gray-900 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white text-center mb-8">
          About E-Cell RGPV
        </h2>
        <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white text-center mb-8">
            Empowering Innovators, Shaping the Future
        </h3>
        <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-12">
          The Entrepreneurship Cell, RGPV is a student-driven initiative dedicated to fostering the spirit of innovation and entrepreneurship among students. Our vision is to nurture young minds into job creators rather than job seekers by providing them with the right mentorship, resources, and exposure to the startup ecosystem.
        </p>
        <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-12">
            At E-Cell RGPV, we believe that every idea, no matter how small, holds the potential to bring revolutionary change. We encourage students to ideate, innovate, and incubate their dreams into successful ventures.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="p-6 rounded-2xl shadow-md bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition"
            >
              <feature.icon className="h-10 w-10 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.name}
              </h3>
              <p className="whitespace-pre-line text-gray-600 dark:text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
