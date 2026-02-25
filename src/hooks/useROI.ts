"use client";

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { calculateROI, type ROIInput, type ROIResult, getTier } from "@/lib/roi-calculator";

const DEBOUNCE_MS = 150;

const DEFAULT_INPUT: ROIInput = {
  monthlyVolume: 2_000,
  sellingPricePerUnit: 12,
  reuseRate: 70,
  currentPackagingCost: 0.01,
};

export function useROI(initial?: Partial<ROIInput>) {
  const [input, setInput] = useState<ROIInput>({ ...DEFAULT_INPUT, ...initial });
  const [debouncedInput, setDebouncedInput] = useState(input);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    timerRef.current = setTimeout(() => setDebouncedInput(input), DEBOUNCE_MS);
    return () => clearTimeout(timerRef.current);
  }, [input]);

  const result: ROIResult = useMemo(
    () => calculateROI(debouncedInput),
    [debouncedInput]
  );

  const tier = useMemo(() => getTier(debouncedInput.monthlyVolume), [debouncedInput.monthlyVolume]);

  const setVolume = useCallback(
    (v: number) => setInput((prev) => ({ ...prev, monthlyVolume: v })),
    []
  );
  const setSellingPrice = useCallback(
    (v: number) => setInput((prev) => ({ ...prev, sellingPricePerUnit: v })),
    []
  );
  const setReuseRate = useCallback(
    (v: number) => setInput((prev) => ({ ...prev, reuseRate: v })),
    []
  );
  const setCurrentCost = useCallback(
    (v: number) => setInput((prev) => ({ ...prev, currentPackagingCost: v })),
    []
  );

  const reset = useCallback(() => setInput({ ...DEFAULT_INPUT, ...initial }), [initial]);

  return {
    ...input,
    result,
    tier,
    setVolume,
    setSellingPrice,
    setReuseRate,
    setCurrentCost,
    reset,
  } as const;
}
