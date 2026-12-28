import type { Metadata } from "next";
import { Deck } from "@/components/deck";

export const metadata: Metadata = {
  title: "Apresentação DKF Digital",
  description: "Deck de 3 minutos da apresentação para a DKF Digital.",
};

export default function DkfSlidesPage() {
  return <Deck />;
}
