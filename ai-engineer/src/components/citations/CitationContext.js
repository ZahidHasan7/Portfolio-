import { createContext, useContext } from "react";
import { buildCitationIndex } from "@/lib/citations";

export const CitationContext = createContext(buildCitationIndex());

export const useCitations = () => useContext(CitationContext);
