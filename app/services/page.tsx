import type { Metadata } from "next";
import { PackageBuilder } from "@/components/PackageBuilder";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Build your package: pick a starting point, add what you need, and book a free consultation.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-36 sm:px-6 sm:pt-44">
      <header className="max-w-3xl px-2 sm:px-0">
        <h1 className="text-[clamp(2.4rem,7vw,5rem)] font-medium leading-none tracking-tight">
          Build your package<span className="text-orange">.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-75">
          Start from the closest fit, then add whatever else your business
          needs. We&apos;ll talk through the details on a free call.
        </p>
      </header>
      <div className="mt-14">
        <PackageBuilder />
      </div>
    </div>
  );
}
