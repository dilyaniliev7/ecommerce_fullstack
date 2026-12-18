import { privateApiInstance } from "./apiInstance"
import { getBackendAbsoluteUrl } from "./utils"


export const getCartItems = async (): Promise<{error:null | any, data:Record<string, any> | null}> => {
    try {
        const res = await privateApiInstance.get(getBackendAbsoluteUrl("cart/items/"))
        return {error: null, data: res.data}
    } catch (error){
        return {error:null, data:null}
    }

}
export const addToCart = async (data:{product_id:any, color_id?:any, variant_id?:any}): Promise<{error:null | any, quantity?:number}> => {
    try {
        const res = await privateApiInstance.post(getBackendAbsoluteUrl("cart/items/"), data)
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
export const removeFromCartItems = async (data:{id:any, color_id:any, variant_id:any}): Promise<{error:null | any}> => {
    try {
        const res = await privateApiInstance.post(getBackendAbsoluteUrl("cart/remove-item/"), data)
        toast.success(res.data.details || "Cart Item Deleted")
        return {error:null}

    } catch (error){
        return {error: error}
    }

}