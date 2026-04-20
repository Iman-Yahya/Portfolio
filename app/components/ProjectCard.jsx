import React from "react";
import Link from "next/link";

const ProjectCard = ({ imgUrl, title, description, previewUrl }) => {
  return (
    <div className="flex flex-col h-full border border-slate-800 rounded-xl overflow-hidden bg-[#181818]">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={imgUrl}
          alt={typeof title === "string" ? title : "Project preview"}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col flex-grow text-white py-6 px-4">
        <h5 className="text-md mb-2 text-purple-400">
          <Link
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {title}
          </Link>
        </h5>
        <p className="text-[#ADB7BE] text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;