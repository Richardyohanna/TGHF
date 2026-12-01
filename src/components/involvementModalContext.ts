import { createContext, useContext } from "react";

export type InvolvementModalType = "involvement" | "partner" | "sponsor" | "donation";

export type InvolvementContext = {
  programme?: string;
  resourceMode?: boolean;
};

type InvolvementContextValue = {
  openModal: (type: InvolvementModalType, context?: InvolvementContext) => void;
};

export const InvolvementContext = createContext<InvolvementContextValue | null>(null);

export const useInvolvementModal = () => {
  const value = useContext(InvolvementContext);
  if (!value) throw new Error("useInvolvementModal must be used within InvolvementModalProvider");
  return value;
};
