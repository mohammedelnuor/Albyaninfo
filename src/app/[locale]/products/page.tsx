"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import Footar from "@/app/components/footar";

const projects = [
  {
    id: 1,
    images: [
      "/images/ho 1.jpg",
      "/images/ho 2.jpg",
      "/images/ho 3.jpg",
      "/images/ho 4.jpg",
      "/images/ho 5.jpg",
      "/images/ho 6.jpg",
    ],
  },
  {
    id: 2,
    images: [
      "/images/t 2.jpg",
      "/images/t1.jpg",
      "/images/t3.jpg",
      "/images/t4.jpg",
      "/images/t5.jpg",
      "/images/t6.jpg",
    ],
  },
  {
    id: 3,
    images: [
      "/images/financial1.jpg",
      "/images/financial2.jpg",
      "/images/financial3.jpg",
      "/images/financial4.jpg",
      "/images/financial5.jpg",
      "/images/financial6.jpg",
    ],
  },
  {
    id: 4,
    images: [
      "/images/pr1.jpg",
      "/images/pr2.jpg",
      "/images/pr3.jpg",
      "/images/pr4.jpg",
      "/images/pr5.jpg",
      "/images/pr6.jpg",
    ],
  },
  {
    id: 5,
    images: [
      "/images/m1.jpeg",
      "/images/m2.jpeg",
      "/images/m3.jpeg",
      "/images/m4.jpeg",
      "/images/m5.jpeg",
      "/images/m6.jpeg",
    ],
  },
];

export default function ProjectsPage() {
  const [selected, setSelected] = useState(0);
  const [activeImage, setActiveImage] = useState(null);

  const t = useTranslations("projectsPage");
  const currentProject = projects[selected];

  useEffect(() => {
    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (event.key === "ArrowRight") {
        setActiveImage((prev) =>
          prev === null
            ? null
            : (prev + 1) % projects[selected].images.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveImage((prev) =>
          prev === null
            ? null
            : (prev - 1 + projects[selected].images.length) %
              projects[selected].images.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, selected]);

  const nextImage = () => {
    setActiveImage((prev) =>
      prev === null ? null : (prev + 1) % currentProject.images.length
    );
  };

  const previousImage = () => {
    setActiveImage((prev) =>
      prev === null
        ? null
        : (prev - 1 + currentProject.images.length) %
          currentProject.images.length
    );
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex flex-col items-center bg-[#F4F5F0] font-sans px-4 py-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-10 text-center text-[#174C4F]">
          {t("title")}
        </h1>

        <div className="w-full max-w-7xl flex flex-col-reverse md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden">
          <main className="flex-1 p-5 md:p-8 flex flex-col items-center min-w-0">
            <h2 className="text-2xl md:text-3xl font-bold mb-5 text-center text-[#174C4F]">
              {t(`projects.${currentProject.id}.name`)}
            </h2>

            <p className="text-[#E58B72] text-base md:text-lg leading-8 text-left mb-8 w-full max-w-3xl">
              {t(`projects.${currentProject.id}.description`)}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
              {currentProject.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`عرض الصورة ${i + 1}`}
                  className="w-full h-48 sm:h-52 md:h-56 p-2 bg-[#F4F5F0] rounded-xl border border-gray-200 cursor-pointer"
                >
                  <Image
                    src={img}
                    alt={`${t(`projects.${currentProject.id}.name`)} - ${i + 1}`}
                    width={700}
                    height={700}
                    loading="lazy"
                    className="w-full h-full object-contain rounded-lg"
                  />
                </button>
              ))}
            </div>
          </main>

          <aside className="w-full md:w-1/4 bg-[#F4F5F0] border-b md:border-b-0 md:border-l border-gray-200 p-4 flex flex-col gap-2">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  setSelected(idx);
                  setActiveImage(null);
                }}
                className={`w-full px-4 py-3 rounded-lg text-left font-semibold text-sm md:text-base cursor-pointer ${
                  selected === idx
                    ? "bg-[#174C4F] text-white"
                    : "bg-white text-[#174C4F] border border-gray-200"
                }`}
              >
                {t(`projects.${project.id}.name`)}
              </button>
            ))}
          </aside>
        </div>
      </div>

      {activeImage !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="إغلاق"
            className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center text-3xl font-bold cursor-pointer"
          >
            ×
          </button>

          <div
            className="relative w-full h-[75vh] max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={currentProject.images[activeImage]}
              alt={`${t(`projects.${currentProject.id}.name`)} - ${activeImage + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            aria-label="الصورة السابقة"
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/20 text-white text-3xl flex items-center justify-center cursor-pointer"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="الصورة التالية"
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/20 text-white text-3xl flex items-center justify-center cursor-pointer"
          >
            ›
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white text-sm">
            {activeImage + 1} / {currentProject.images.length}
          </div>
        </div>
      )}

      <Footar />
    </>
  );
}