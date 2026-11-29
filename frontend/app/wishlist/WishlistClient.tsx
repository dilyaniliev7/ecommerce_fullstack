"use client"
import Link from "next/link"
import { TbHeartMinus } from "react-icons/tb"
import Sidebar from "@/components/Sidebar"
import { useEffect, useState } from "react"
import { fetchWishlist } from "@/lib/wishlist"
import { getBackendAbsoluteUrl } from "@/lib/utils"

export default function WishlistClient() {
	// Static wishlist items
	const [wishlist, setWishlistItems] = useState([])

	useEffect (() => {
            fetchWishlist().then((res)=>{
                setWishlistItems(res.data)
            })
    }, [])

	return (
		<div className="w-full min-h-screen bg-white">
			<div className="max-w-7xl gap-2 sm:grid sm:grid-cols-[min(300px,50%)_1fr] p-4 w-full mx-auto">
				<Sidebar />
				<div className="max-w-7xl min-h-[40vh] w-full mx-auto p-10 flex flex-col items-center gap-4">
					<h1 className="text-3xl font-bold">Wishlist</h1>

					{wishlistItems.length === 0 ?
						<div className="flex justify-center items-center w-full flex-wrap">
							No items found in wishlist,
							<span className="text-sky-600 mx-2 cursor-pointer">Try Again</span>
							or
							<Link href="/#products" className="flex text-sky-600 ml-2 justify-center items-center gap-2">
								Shop
							</Link>
						</div>
					:	<div className="w-full flex flex-col gap-4">
							{wishlistItems.map(({product}:any) => (
								<div key={product.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm md:p-6">
									<div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">
										{/* Image */}
										<Link href={"/products/"+product.slug} className="shrink-0 md:order-1">
											<img className="h-20 w-20 rounded object-cover object-center" src={getBackendAbsoluteUrl(product.image as string || "")} alt={product.title} />
										</Link>

										{/* Product info */}
										<div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
											<Link href={"/products/"+product.slug}>
												<p className="text-base mb-1 font-medium text-gray-900 hover:underline">{product.title}</p>
												<p className="mb-3 text-sm font-medium text-gray-900">${product.price}</p>
											</Link>

											{/* Remove button (no JavaScript) */}
											<button onClick={ async ()=> { await removeFromWishlist(product.id) fetchWishlist().then((res)=>{
                setWishlistItems(res.data)
            })}} type="button" className="inline-flex items-center text-sm hover:underline">
												<TbHeartMinus  color="red" className="mr-2" />
												<span className="text-red-600">Remove</span>
											</button>
										</div>

										{/* Price (desktop) */}
										<div className="flex items-center justify-between md:order-3 md:justify-end">
											<div className="text-end md:order-4 md:w-32">
												<p className="text-base font-bold text-gray-900">${item.price}</p>
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					}
				</div>
			</div>
		</div>
	)
}
