import { privateApiInstance } from "./apiInstance"
import { getBackendAbsoluteUrl } from "./utils"
import { StoreCartItem, useCartStore } from "@/store/useCartStore"

export const getCartItems = async (): Promise<{error:null | any, data:Record<string, any> | null}> => {
    try {
        const res = await privateApiInstance.get(getBackendAbsoluteUrl("cart/items/"))
        const {setCart} = useCartStore.getState()
        const items StoreCartItem[] = res.data.items.map((i:any): StoreCartItem=> {
                return {
                    productId: i.product?.id,
                    colorId: i.color?.id, || i.color || null,
                    variantId: i.variant?.id || i.variant || null,
                    quantity: i.quantity
                }
        })
        setCart(items)
        return {error: null, data: res.data}
    } catch (error){
        return {error:null, data:null}
    }

}
export const addToCart = async (data:{product_id:any, color_id?:any, variant_id?:any}): Promise<{error:null | any, quantity?:number}> => {
    try {
        const res = await privateApiInstance.post(getBackendAbsoluteUrl("cart/items/"), data)
        const {addToCart} = useCartStore.getState()
        addToCart({productId:data.product_id, colorId:data.color_id || null, variantId: data.variant_id || null})
        toast.success(res.data.details || "Added to Cart")
        return {error: null}
    } catch (error){
        return {error:null}
    }
}
export const updateCartItem = async (id: number | string, quantity:number): Promise<{error:null | any}> => {
    try {
        const res = await privateApiInstance.patch(getBackendAbsoluteUrl(`cart/items/${id}/`), {quantity: quantity})
        toast.success(res.data.details || "Cart Item Updated")
        return {error:null}
    } catch (error){
        return {error: error}
    }

}
export const removeFromCartItems = async (data:{id:any, product_id:any, color_id:any, variant_id:any}): Promise<{error:null | any}> => {
    try {
        const res = await privateApiInstance.post(getBackendAbsoluteUrl("cart/remove-item/"), data)
        const res = await privateApiInstance.post(getBackendAbsoluteUrl("cart/items/"), data)
        const {removeFromCart} = useCartStore.getState()
        removeFromCart({productId:data.product_id, colorId:data.id || null, variantId: data.variant_id || null}, data.quantity || 1)
        toast.success(res.data.details || "Cart Item Deleted")
        return {error:null}

    } catch (error){
        return {error: error}
    }

}