import { createSlice } from "@reduxjs/toolkit"

const CartSLice = createSlice({
    name: "cart",

    initialState: {
        items: []
    },

    reducers: {
        addToCart: (state, xog) => {
            const newData = xog.payload // data 
            state.items.push(newData)
        }
    }
})

export const {addToCart} = CartSLice.actions

export default CartSLice.reducer