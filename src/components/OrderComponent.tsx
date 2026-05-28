import { useState } from 'react';
import classes from './OrderComponent.module.css';
import Items from './Items'

// 1. Define the shape of your response
interface OrderResponse {
  customerId: string;
  totalAmount: number;
  foodItems: string[];
  id: number;
  status: string;
}

function OrderComponent() {
  // 2. Explicitly type the state: OrderResponse | null
  const [orderResponse, setOrderResponse] = useState<OrderResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError(null);
    
    const payload = {
      customerId: "user_1",
      restaurantId: "kitchen_1",
      totalAmount: 650.00,
      foodItems: ["ghee rost", "filter coffee"]
    };

    try {
      const response = await fetch('http://localhost:8080/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Status: ${response.status}`);

      const data: OrderResponse = await response.json();
      setOrderResponse(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const items = [
      {
        imgLink: "src/assets/filtercoffee.png",
        item: "Filter Coffee",
        amount: 20
      },
      {
        imgLink: "src/assets/gheerost.png",
        item: "Ghee Rost Dosa",
        amount: 50
      }
    ]

  return (
    <>
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}

      {/* TypeScript now knows orderResponse has an 'id' property if it's not null */}
      {orderResponse && (
        <div className={classes.successResponse}>
          <h4>ORDER {orderResponse.status}</h4>
        </div>
      )}
      <Items items={items}/>
      <button className={classes.successResponse} onClick={handlePlaceOrder} disabled={loading}>
        {loading ? 'Placing...' : 'Place Order'}
      </button>
    </>
  );
}

export default OrderComponent;   