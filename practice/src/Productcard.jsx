function ProductCard({pname,pprice,pavailable}){

return(
    <div>
        
        <p>productName:{pname}</p>
        <p>price:P{pprice}</p>
        <p>{pavailable?"in stock":"out of stock"}</p>
    </div>
)
}
export default ProductCard;
