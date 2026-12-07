import { create } from "zustand";

/** 선택·정지 이벤트만 담는다. 애니메이션 루프 안에서 갱신하지 않는다. */
interface OceanState {
  selectedFishId: string | null;
  paused: boolean;
  select: (fishId: string) => void;
  close: () => void;
}

export const useOceanStore = create<OceanState>((set) => ({
  selectedFishId: null,
  paused: false,
  select: (fishId) => set({ selectedFishId: fishId, paused: true }),
  close: () => set({ selectedFishId: null, paused: false }),
}));
