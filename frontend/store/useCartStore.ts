import { create } from 'zustand'
import { persist } from "zustand/middleware"

type CartItem = {
    productId: string | number | null,
    colorId?: string | number | null,
    variantId?: string | number | null,
}

type StoreCartItem = {
    productId: string | number | null,
    colorId?: string | number | null,
    variantId?: string | number | null,
    quantity: number

}

type CartStore = {
    cart: StoreCartItem[],
    addToCart: (item: CartItem)=>void,
    removeFromCart: (item: CartItem)=>set(state: CartStore=>({state.cart.filter(i: StoreCartItem => !AreCartItemsSame(i, item))}),
    clearCart: ()=>void,
    getItem: (item:CartItem)=> StoreCartItem | undefined,
    isInCart: (item:CartItem)=> !!get().cart.find(i: StoreCartItem=>AreCartItemsSame((i, item)),
    setCart: (items: StoreCartItem[])=>void,
}

export const AreCartItemsSame = (item1: CartItem | StoreCartItem, item2: CartItem | StoreCartItem): boolean=>{
    return (item1.productId === item2.productId) && ((item1.colorId ?? null === item2.colorId ?? null)) && ((item1.variantId ?? null) === (item2.variantId ?? null))
}

const cartStoreInitializer: StateCreator<CartStore, (["zustand/persist", unknow]), []
> = (set: any, get: any) => ({
        cart: [],
        getItem: (item: CartItem) => get().cart.find(e=>AreCartItemsSame(e, item)),
        setCart: (items: StoreCartItem[]) => set({cart:items}),
        addToCart: (item: CartItem, quantity?: number) => set((state)=>{ const existing = state.cart.find(i=>AreCartItemsSame(i,item)) if (existing){
            return {cart: state.cart.map((i: StoreCartItem)=> AreCartItemsSame(i, item) ? {...i, quantity: quantity || (i.quantity + 1)}: i )}
           } else {
            return {cart: [...state.cart, {...item, quantity: quantity || 1}]}
           }
})

const cartPersistOptions = {
    name: "cart-storage"
}

export const useCartStore = create<CartStore>()(persist(cartStoreInitializer, cartPersistOptions))