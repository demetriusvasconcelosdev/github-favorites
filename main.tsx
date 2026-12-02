import "./style.css";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function useSaved<T>(name: string, initial: T) {
  const [state, set] = useState<T>(
    () => JSON.parse(localStorage.getItem(name) || "null") ?? initial,
  );
  useEffect(
    () => localStorage.setItem(name, JSON.stringify(state)),
    [name, state],
  );
  return [state, set] as const;
}
function money(amount: number) {
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function App() {
  type User = {
    login: string;
    avatar_url: string;
    html_url: string;
    followers: number;
    public_repos: number;
  };
  const [users, set] = useSaved<User[]>("ghfavorites", []),
    [error, show] = useState("");

  return (
    <>
      <header>
        <b>◈　GitHub Favorites</b>
        
      </header>
      <h1>Favoritos</h1>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const name = String(new FormData(e.currentTarget).get("user")).trim();
          try {
            const response = await fetch(
              "https://api.github.com/users/" + encodeURIComponent(name),
            );
            if (!response.ok) throw Error();
            const row = await response.json();
            set((previous) => [
              row,
              ...previous.filter((u) => u.login !== row.login),
            ]);
            show("");
          } catch {
            show("Perfil indisponível");
          }
        }}
      >
        <label>
          Usuário GitHub
          <input required name="user" />
        </label>
        <button>Favoritar</button>
      </form>
      <output>{error}</output>
      {users.map((u) => (
        <article className="row" key={u.login}>
          <img width="54" alt="" src={u.avatar_url} />
          <a href={u.html_url}>{u.login}</a>
          <span>
            {u.public_repos} repositórios · {u.followers} seguidores
          </span>
          <button onClick={() => set(users.filter((x) => x !== u))}>
            Remover
          </button>
        </article>
      ))}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
