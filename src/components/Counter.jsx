import { useState } from "react";

function Counter({ price }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Цена: {price} €</p>
      <p>Количество: {count}</p>
      <button
        className="btn btn-success me-2"
        onClick={() => setCount(count + 1)}
      >
        +
      </button>
      <button
        className="btn btn-danger"
        onClick={() => setCount(count - 1)}
      >
        -
      </button>
    </div>
  );
}

export default Counter;

