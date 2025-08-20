import { createFileRoute } from "@tanstack/react-router";
import HeroSection from "../components/shared/HeroSection";

export const Route = createFileRoute("/")({
  component: HeroSection,
});
