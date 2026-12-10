import { BACKEND_URL, CART_ID_HEADER_NAME } from "./constants"
import Cookie from "js-cookie"

export const getOrCreateCartId = ():string => {
    const cart_id = Cookie.get(CART_ID_HEADER_NAME)
    if (cart_id) {
        return cart_id
    } else{
        const array = new Uint8Array(64)
        crypto.getRandomValues(array)
        const cartId = Array.from(array).map(b=>b.toString(16).padStart(2, "0")).join("")
        Cookie.set(CART_ID_HEADER_NAME, cartId)

        return cartId
    }
}

export const getFilePreview = async (file:Blob):Promise<string>=>{
    return new Promise<string>(resolve => {
            const fileReader = new FileReader()

            fileReader.onloadend = () => {
                resolve(fileReader.result as string)
            }
            fileReader.readAsDataURL(file)
            })

}

export const getBackendAbsoluteUrl = (url:string)=>{
    if (url.includes("http")){
        return url
    }
return BACKEND_URL + url
}