import Profile from "./Profile.jsx"
import ProductCard from "./Productcard.jsx"
function App() {
let productName="chocolate milkshake"
let price=200
let isAvailable=true

  return (
   <div>
    <ProductCard pname={productName} pprice={price} pavailable={isAvailable}/>
    </div>
  )
}
export default App