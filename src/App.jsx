import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Card from './components/Card';

function App() {
  const products = [
    { title: "Товар 1", price: 50 },
    { title: "Товар 2", price: 80 },
    { title: "Товар 3", price: 120 },
    { title: "Товар 4", price: 200 },
  ];

  return (
    <div className="container mt-4">
      <Header name="User" />

      <div className="row">
        {products.map((product, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <Card title={product.title} price={product.price} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
