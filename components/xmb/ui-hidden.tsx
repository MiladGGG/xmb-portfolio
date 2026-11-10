"use client"

import { createContext, useContext, type ReactNode } from "react"

const UiHiddenContext = createContext(false)

export function UiHiddenProvider({ hidden, children }: { hidden: boolean; children: ReactNode }) {
  return <UiHiddenContext.Provider value={hidden}>{children}</UiHiddenContext.Provider>
}

export function useUiHidden() {
  return useContext(UiHiddenContext)
}
