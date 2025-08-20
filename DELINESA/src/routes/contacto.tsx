import { createFileRoute } from "@tanstack/react-router";
import CtaSection from "../features/cta/CtaSection";

export const Route = createFileRoute("/contacto")({
  component: CtaSection,
});
