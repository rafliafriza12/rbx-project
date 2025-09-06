"use client";
import Image from "next/image";
import Home from "./(public)/home/home";
import PublicLayout from "./(public)/layout";

export default function HomePage() {
  return (
    <PublicLayout>
      <Home />
    </PublicLayout>
  );
}
