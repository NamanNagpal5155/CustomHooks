import { useEffect,useMemo,useState } from "react";

export function UseCart(){
const [cart,setCart]=useState(()=>{
    try{
const savedCart=localStorage.getItem("cart");
return savedCart?   JSON.parse(savedCart):[];
    }
    catch(error){
        console.error("faild to load the cart item",error);
        return [];
    }
});
useEffect(()=>{
    try{
         localStorage.setItem("cart",JSON.stringify(cart));
    }
    catch(error){
        console.error("faild to save to local storage ",error);
    }
},[cart]);

useEffect(() => {
  const handleStorage = (e) => {
    if (e.key === 'cart') {
      try {
        const newcart = JSON.parse(e.newValue || '[]');
        setCart(newcart);
      } catch (error) {
        console.error("failed to sync cart", error);
      }
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => window.removeEventListener('storage', handleStorage);
}, []);
const addToCart=(product)=>{
    setCart(currentCart=>{
        const existingItem=currentCart.find(item=> item.id ===product.id)
        if(existingItem){
            return currentCart.map(item => item.id === product.id? {...item,quantity: item.quantity +1} : item)
        }
        return [...currentCart,{...product,quantity:1}]
    })
}

const removeFromCart=(productId)=>{
    setCart(currentCart=> currentCart.filter(item=> item.id!==productId))
}
const updateQuantity=(productId,quantity)=>{
    if(quantity < 1) return 
    setCart(currentCart=> currentCart.map(item=> item.id ===productId?{...item,quantity}:item))
}
const Total=useMemo(()=>{
return Number(
    cart.reduce((sum,item)=>{
const Totalitem=item.price*(item.quantity|| 0);
return sum+Totalitem;
    } ,0).toFixed(2)
)
},[cart]);
return {
    addToCart,
    cart,
    removeFromCart,
    updateQuantity,
    Total,
};
}