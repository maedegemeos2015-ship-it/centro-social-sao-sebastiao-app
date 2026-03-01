import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    getDocs(collection(db, "familias")).then(r => setTotal(r.size));
  }, []);

  return (
    <div className="container">
      <h1>Painel ONG</h1>
      <p>Total de famílias: {total}</p>
    </div>
  );
}
