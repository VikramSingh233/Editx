"use client";
import { cn } from "@/lib/utils";

export function CardDemo({
  title,
  description,
  image,
  hoverImage
}) {
  return (
    <div className="max-w-xs w-full">
      <div
        className={cn(
          "group w-full cursor-pointer overflow-hidden relative card h-56 rounded-md shadow-xl mx-auto flex flex-col justify-end p-4 border dark:border-gray-300 border-black transition-all duration-500",
        )}
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode:"color-dodge"
        }}
        onMouseEnter={(e) => {
          if (hoverImage) e.currentTarget.style.backgroundImage = `url(${hoverImage})`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundImage = `url(${image})`;
        }}
      >
        <div className="text relative z-50">
          <h1 className="font-bold text-xl md:text-2xl text-gray-950 relative dark:text-gray-300 hover:text-gray-500 hover:underline animate-pulse">
            {title}
          </h1>
          <p className="font-normal text-base text-gray-950 relative my-4 dark:text-gray-300">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
