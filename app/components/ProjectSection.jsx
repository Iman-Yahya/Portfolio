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
    title: "Hadithi App",
    description:
      "An interactive space where children don't just watch, they learn, listen and belong. This is a culturally rich, child-friendly storytime app designed to reconnect kids with the soul of African storytelling.",
    image: "/Images/hadithi.png",

    tag: ["All", "App"],
    previewUrl: "https://www.behance.net/imanyahya",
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
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projectsData.map((project, index) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <ProjectCard
              title={
                <div className="flex items-center gap-2">
                  <span>{project.title}</span>
                  {project.githubUrl && project.title !== "Hadithi App" && (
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
