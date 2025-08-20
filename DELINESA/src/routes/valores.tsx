import { createFileRoute } from "@tanstack/react-router";
import ValuesSection from "../features/values/ValuesSection";

export const Route = createFileRoute("/valores")({
  component: ValuesSection,
});
