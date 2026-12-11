import { create } from "zustand";

export interface IShoppingCartStore {
  id: string;
  quantity: number;
}

interface IShoppingCartPayload {
  id: string;
  quantity: number;
}

type ShoppingCartStore = {
  data: IShoppingCartStore[];
  persist: (payload: IShoppingCartPayload) => void;
  remove: (id: string) => void;
  clear: () => void;
};


export const useShoppingCartStore = create<ShoppingCartStore>()((set) => ({
  data: [] as IShoppingCartStore[],
  persist(payload) {
    set((oldState) => {
      const alreadyInCart = oldState.data.some((product) => product.id === payload.id);
      if (alreadyInCart) return {
        data: oldState.data.map((product) =>
          product.id === payload.id
            ? { id: product.id, quantity: payload.quantity }
            : product,
        ),
      };

      return {
        data: [...oldState.data, { id: payload.id, quantity: payload.quantity }],
      };
    });
  },
  remove(id) { set((state) => ({ data: state.data.filter((item) => item.id !== id), })) },
  clear() { set({ data: [] }) },
}));
