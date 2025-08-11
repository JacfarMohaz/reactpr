import Data from "../components/Data"
import ProductList from "../components/productList"
import axios from "axios"
import { useEffect, useState } from "react"

function Shop() {
    // const [data, setData ]= useState([])

    const [search, setSearch] = useState("")

    const [category, setCategory] = useState("")

    console.log(category)

    // const handleReadData = () => {
    //     axios.get("https://fakestoreapi.com/products").then((res) => {
    //         setData(res.data)
    //     }).catch(error => console.log(error))
    // }

    

    const filterData = Data.filter((xog) => {
        const searchData = xog.title.toLowerCase().includes(search.toLowerCase()) || xog.category.toLowerCase().includes(search.toLowerCase())
        const selectedCategory = category ? xog.category === category : true
        return searchData && selectedCategory
    }) 

    // useEffect(() => {
    //     handleReadData()
    // }, [])

    return <div>

        {/* filter */}
        <div className="flex gap-20 mx-40 mt-20">
            <input value={search}  onChange={(e) => setSearch(e.target.value)} className="w-80 h-10 bg-gray-500 text-white rounded-lg pl-3 text-2xl" type="search" placeholder="search product" />
            <div className="text-2xl space-x-10 sc">
                <input name="category" value={""} onChange={(e) => setCategory("")} className="scale-110" type="radio" /> All
                <input name="category" value={"electronics"} onChange={(e) => setCategory("electronics")}  className="scale-110" type="radio" /> electronics
                <input name="category" value={"jewelery"} onChange={(e) => setCategory("jewelery")} className="scale-110" type="radio" /> jewelery
                <input name="category" value={"men's clothing"} onChange={(e) => setCategory("men's clothing")} className="scale-110" type="radio" /> men's clothing
                <input name="category" value={"women's clothing"} onChange={(e) => setCategory("women's clothing")} className="scale-110" type="radio" /> women's clothing
            </div>
        </div>



        <div className="flex flex-wrap">

        {
            filterData.length > 0 ? filterData.map((item) => {
                return <ProductList product={item} />
            })
            :
            <p className="text-5xl ml-[45%] mt-10 ">ther's no data</p>
        }
        </div>

        
    </div>
}

export default Shop