"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-2 text-sm">
        <li>AkiraChix</li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-2 text-sm">
        <li>AWS Cloud Practitioner</li>
        <li>Information Technology</li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("education");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white mt-20" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <Image src="/Images/3d.png" width={500} height={500} alt="Tools" />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>

          <p className="text-base lg:text-sm text-justify">
            I am a frontend web developer passionate about crafting clean,
            modern, and user-friendly websites. I enjoy bringing ideas to life
            through code, turning concepts into interactive experiences that
            people love using. When I'm not coding, you'll find me exploring
            design trends, experimenting with UI/UX ideas, or working on
            personal projects that challenge me creatively. For me, web
            development is more than just building websites—it's about
            storytelling, problem-solving, and making the web a more beautiful
            and functional place.
          </p>

          <div className="flex flex-row justify-start mt-8 space-x-4">
            {TAB_DATA.map((tabItem) => (
              <TabButton
                key={tabItem.id}
                selectTab={() => handleTabChange(tabItem.id)}
                active={tab === tabItem.id}
                className={`transition-colors duration-300 ${
                  tab === tabItem.id
                    ? "bg-gradient-to-r from-pink-400 to-purple-500 text-white"
                    : "hover:bg-gradient-to-r hover:from-pink-400 hover:to-purple-500 hover:text-white"
                }`}
              >
                {tabItem.title}
              </TabButton>
            ))}
          </div>

          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab)?.content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
