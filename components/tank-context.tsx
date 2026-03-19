"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

type TankCtx = {
  filterOn: boolean;
  toggleFilter: () => void;
  /** 0–1 green scum on glass */
  scumAmountRef: React.MutableRefObject<number>;
};

const Ctx = createContext<TankCtx | null>(null);

export function TankProvider({ children }: { children: React.ReactNode }) {
  const [filterOn, setFilterOn] = useState(true);
  const scumAmountRef = useRef(0);

  const toggleFilter = useCallback(() => {
    setFilterOn((v) => !v);
  }, []);

  const value = useMemo(
    () => ({
      filterOn,
      toggleFilter,
      scumAmountRef,
    }),
    [filterOn, toggleFilter]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTank() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useTank outside TankProvider");
  return c;
}
