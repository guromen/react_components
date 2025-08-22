import { item } from "./data"
import { ShopItemFunc } from "./componenets/ShopItemFunc"
// import { ShopItemClass } from "./componenets/ShopItemClass";

  export function App(){
      return (
  <div className="container">
    <div className="background-element">
    </div>
    <div className="highlight-window">
      <div className='highlight-overlay'></div>
    </div>
    <div className="window">
      <ShopItemFunc item={item} />
      {/* <ShopItemClass item={item} /> */}
    </div>
  </div>
)
}
