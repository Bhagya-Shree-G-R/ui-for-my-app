import classes from './item.module.css'

export default function Item({imgLink, item, amount}: {imgLink: string; item: string; amount: number}){
    function handleAddToCart(){

    }
    return (
    <div className={classes.container}>
      <img src={imgLink} alt={item}/>
      <p>{item}</p>
      <p>Rs. {amount}</p>
       <button onClick={handleAddToCart}>
        Add to cart
      </button>
    </div>
    )
}