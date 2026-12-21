import { Metadata } from "next"
import CartClient from "./CartClient"

export const metadata: Metadata = {
    title: "Cart",
}

export default async function CartPage(){
    return <CartClient />
}