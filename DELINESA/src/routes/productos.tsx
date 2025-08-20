import { createFileRoute } from "@tanstack/react-router";
import ProductsSection from "../features/products/ProductsSection";

export const Route = createFileRoute("/productos")({
  component: ProductsSection,
});
