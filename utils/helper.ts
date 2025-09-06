import { clsx, type ClassValue } from "clsx";

export const scrollIntoSection = (sectionId: string, offset = 0) => {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const top = section.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
};
