import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";

export default function Familias() {
  const [lista, setLista] = useState([]);
  const [nome, setNome] = useState("");

  const carregar = async () => {
    const dados = await getDocs(collection(db, "familias"));
    setLista(dados.docs.map(d => d.data()));
  };

  const salvar = async () => {
    await addDoc(collection(db, "familias"), {
      responsavel: nome,
      vulnerabilidade: "Media"
    });
    carregar();
  };

  useEffect(() => { carregar(); }, []);

  return (
    <div className="container">
      <h2>Famílias</h2>
      <input placeholder="Responsável" onChange={e => setNome(e.target.value)} />
      <button onClick={salvar}>Salvar</button>
      <ul>
        {lista.map((f, i) => <li key={i}>{f.responsavel} - {f.vulnerabilidade}</li>)}
      </ul>
    </div>
  );
}
