import Counter from "./Counter";

function Card({ title, price }) {
  return (
    <div className="card p-3 mb-4">
      <h4>{title}</h4>
      <Counter price={price} />
    </div>
  );
}

export default Card;



