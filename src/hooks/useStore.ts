import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

export function useStore() {
  return useContext(StoreContext);
}