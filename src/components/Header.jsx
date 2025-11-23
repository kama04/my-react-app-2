function Header({ name }) {
  return (
    <div className="bg-primary text-white p-4 mb-4 rounded text-center">
      <h1>Привет, {name}!</h1>
    </div>
  );
}

export default Header;
