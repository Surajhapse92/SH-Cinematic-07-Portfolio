import Image from "next/image";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
}: ProjectCardProps) => {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className="relative block overflow-hidden rounded-[24px] liquid-glass hover:liquid-glass-premium transition-all duration-300 transform hover:-translate-y-2 group shadow-xl border border-white/10"
    >
      {/* Glossy sheen overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent z-10 pointer-events-none" />
      
      {/* Image Container */}
      <div className="relative w-full aspect-video overflow-hidden bg-black/40">
        <Image
          src={src}
          alt={title}
          width={600}
          height={340}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Apple TV style hover play button overlay */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white scale-90 group-hover:scale-100 transition-transform duration-300 shadow-lg">
            <FaPlay className="text-lg translate-x-0.5" />
          </div>
        </div>
        
        {/* Cinematic Label */}
        <span className="absolute top-3 left-3 z-10 text-[9px] bg-black/60 backdrop-blur border border-white/10 px-2.5 py-1 rounded-full text-white font-extrabold tracking-widest uppercase shadow">
          Cinematic Reel
        </span>
      </div>

      {/* Info details */}
      <div className="relative p-5 flex flex-col gap-2">
        <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-purple-400 transition-colors">
          {title}
        </h3>
        <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-medium line-clamp-3">
          {description}
        </p>
        
        {/* Subtle iOS Link indicator */}
        <div className="mt-3 flex items-center justify-start text-[11px] text-purple-400 font-bold tracking-wider uppercase gap-1 group-hover:text-cyan-400 transition-colors">
          <span>Watch Reel</span>
          <span className="transform group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </Link>
  );
};
