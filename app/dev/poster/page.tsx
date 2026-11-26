import { notFound } from "next/navigation";
import PosterClient from "./PosterClient";

/** Dev-only: renders the 3D scene alone so scripts/render-posters.mjs can capture static posters. */
export default function PosterPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <PosterClient />;
}
