import { create } from 'zustand'

import type { Order } from '@/types/order'

interface IOrderDialogStorePayload {
  selectedOrder: Order | null;
  showDialog: boolean;
}

type OrderDialogStore = {
  data: IOrderDialogStorePayload | null;
  persist: (payload: IOrderDialogStorePayload) => void;
}

export const useOrderDialogStore = create<OrderDialogStore>()((set) => ({
  data: null,
  persist: (data: IOrderDialogStorePayload) => set(oldValue => ({ ...oldValue, data }))
}))
