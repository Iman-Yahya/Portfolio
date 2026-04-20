"use client";
import React, { useRef } from "react";
import ProjectCard from "./ProjectCard";
import { motion, useInView } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projectsData = [
  {
    id: 1,
    title: "E-commerce Site",
    description:
      "A fully responsive e-commerce platform built with Next.js, featuring product listings, shopping cart functionality, and a seamless checkout flow for an intuitive shopping experience.",
    image: "/Images/cartify.png",
    tag: ["All", "Web"],
    previewUrl: "https://e-commerce-site-psi-eight.vercel.app/",
    githubUrl: "https://github.com/Iman-Yahya/E-commerce-site",
  },
  {
    id: 2,
    title: "Blog Site",
    description:
      "A modern blog platform built with Next.js where users can read, write, share, and explore articles. Features a clean responsive layout, and smooth navigation for an engaging reading experience.",
    image: "/Images/blog.png",
    tag: ["All", "Web"],
    previewUrl: "https://blog-site-five-swart.vercel.app/",
    githubUrl: "https://github.com/Iman-Yahya/Blog-site",
  },
  {
    id: 3,
    title: "Admin Dashboard",
    description:
      "A sleek admin dashboard built with Next14 and Tailwind Css, featuring data visualization, user management, and real-time analytics for efficient monitoring and control.",
    image: "/Images/dashboard.png",
    tag: ["All", "Web"],
    previewUrl: "https://github.com/Iman-Yahya/Admin-Dashboard",
    githubUrl: "https://github.com/Iman-Yahya/Admin-Dashboard",
  },
  {
    id: 4,
    title: "Girls Agency Lab Website",
    description:
      "Developed a responsive research website using Next.js with CloudCannon for content management. I worked collaboratively with a team, taking ownership of the Home, About, and Services pages, where I: built reusable content, implemented responsive layouts, structured content for scalability within the CMS, and ensured smooth user experience and performance across devices.",
    image: "/Images/agas.png",
    tag: ["All", "App"],
    previewUrl: "https://girlsagencylab.com/",
  },
];

const ProjectSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" className="pt-20 px-6">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        My Projects
      </h2>

      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-start"
      >
        {projectsData.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="h-full"
          >
            <ProjectCard
              title={
                <div className="flex items-center gap-2">
                  <span>{project.title}</span>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-black transition-colors"
                    >
                      <FaGithub size={16} />
                    </a>
                  )}
                </div>
              }
              description={project.description}
              imgUrl={project.image}
              previewUrl={project.previewUrl}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;