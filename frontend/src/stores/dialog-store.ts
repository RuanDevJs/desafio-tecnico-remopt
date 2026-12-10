import { create } from 'zustand'

import type { Product } from '@/types/product'

interface IDialogStorePayload {
  selectedProduct: Product | null;
  showDialog: boolean;
}

type DialogStore = {
  data: IDialogStorePayload | null;
  persist: (newSelectedProduct: IDialogStorePayload) => void;
}

export const useDialogStore = create<DialogStore>()((set) => ({
  data: null,
  persist: (data: IDialogStorePayload) => set(oldValue => ({ ...oldValue, data }))
}))
