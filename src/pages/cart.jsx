import { useSelector } from "react-redux"

function CartPage (){

    const items= useSelector((e) => e.cart.items)
    return <div>
        <h1>hi</h1>
        {
            items.map((data) => {
                return <img src={data.image} alt="" />
            })
        }
    </div>
}

export default CartPage