import { addToCart } from "../redux/reducer/cart"
import { useDispatch } from "react-redux"

function ProductList({product}) {

    const dispatch = useDispatch()

    const handlePost = () => {
        dispatch(addToCart(product))
    }


    return <div className="mt-20 ml-40 w-80 h-[500px] p-2 rounded-lg border-2 border-black">
        <img className="h-60 w-80" src={product.image} alt="" />
        <div className="text-xl font-semibold pt-6 flex px-8 justify-between">
            <h1 className="">{product.title}</h1>
            <h1>${product.price}</h1>
        </div>
        <button onClick={handlePost} className="bg-blue-600 w-full text-4xl text-white h-12 rounded-lg mt-2 ">Add Cart</button>
    </div>
}

export default ProductList