"use client"
import { useState } from "react"
import { BiMinus, BiPlus } from "react-icons/bi"
import { IoReload } from "react-icons/io5"


export default function QuantityControls({item, refreshCart}:{item: Record<string,any>, refreshCart: ()=>void}){
    const [loading, setLoading] = useState(false)
    const [quantity, setQuantity] = useState(item.quantity || 1)
    return (
        <div className="flex items-center justify-between md:order-3 md:justify-end">
		    <div className="flex justify-center items-center w-40 gap-2">
				<button onClick={()=> {
                    const newQuantity = quantity - 1
                     if (newQuantity < 1){
                        setQuantity(1)
                    } else {
                        setQuantity(newQuantity)
                    } type="button">
					<BiMinus />
				</button>
				<input type="number" className="w-15 text-black hide-arrows" value={quantity} onChange={(e)=> {
                    const newQuantity = Number(e.target.value)
                    if (newQuantity > item.product.stock_quantity){
                        setQuantity(item.product.stock_quantity)
                    } else if (newQuantity < 1){
                        setQuantity(1)
                    } else {
                        setQuantity(newQuantity)
                    }
                }} min="1" max={item.product.stock_quantity} />
				<button onClick={()=> {
                    const newQuantity = quantity + 1
                    if (newQuantity > item.product.stock_quantity){
                        setQuantity(item.product.stock_quantity)
                    } else {
                        setQuantity(newQuantity)
                    } type="button">
					<BiPlus />
				</button>
				<button onClick={async ()=> {
                    setLoading(true)
                    await updateCartItem(item.id, quantity)
                    setLoading(false)
                    refreshCart()
                    }}
                    inert={quantity === item.quantity}
                    disabled={quantity === item.quantity || loading}
                    className={`custom-btn text-white disabled:bg-gray-600 bg-sky-600 ${quantity === item.quantity && "opacity-0"}`}>
					<IoReload />
				</button>
			</div>
			<div className="text-end md:order-4 md:w-32">
				<p className="text-base font-bold text-gray-900">${item.total_price}</p>
			</div>
		</div>
    )
}