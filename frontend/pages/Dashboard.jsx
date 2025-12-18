import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [snippets, setSnippets] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/snippets", {
      headers: { authorization: localStorage.getItem("token") }
    }).then(res => setSnippets(res.data));
  }, []);

  return (
    <>
      <h2>My Snippets</h2>
      {snippets.map(s => (
        <pre key={s._id}>{s.code}</pre>
      ))}
    </>
  );
}
