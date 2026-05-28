import Item from "./Item";

interface ItemData {
  imgLink: string;
  item: string;
  amount: number;
}

// 2. Update the component props type
export default function Items({ items }: { items: ItemData[] }) {
  return (
    <div style={{display: "flex"}}>
      {/* 3. Loop through items using .map() */}
      {items.map((data, index) => (
        <Item 
          key={index} // Unique key is required for lists
          imgLink={data.imgLink} 
          item={data.item} 
          amount={data.amount} 
        />
      ))}
    </div>
  );
}