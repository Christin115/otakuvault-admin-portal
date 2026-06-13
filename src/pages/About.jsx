import { useEffect, useState } from "react";

function About() {
  const [store, setStore] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/store_info")
      .then((r) => r.json())
      .then((data) => setStore(data[0]));
  }, []);

  if (!store) return <h2>Loading...</h2>;

  return (
    <div className="page">
      <h2>{store.name}</h2>

      <p>{store.description}</p>

      <p>Phone: {store.phone}</p>
    </div>
  );
}

export default About;