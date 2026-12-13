import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Alert, Button, Table } from "react-bootstrap";
import api, { errMsg, estrelas } from "../api";

const dia = (d) => new Date(d).toLocaleDateString("pt-PT");

export default function User() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [discos, setDiscos] = useState({});   // id numérico do disco -> disco
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    api.get(`/users/${id}`)
      .then((r) => setUser(r.data))
      .catch((e) => setError(errMsg(e)));
    api.get("/discos", { params: { limit: 100 } })
      .then((r) => setDiscos(Object.fromEntries(r.data.data.map((d) => [d.id, d]))))
      .catch(() => {});
  }, [id]);

  // Botão "Apagar utilizador": DELETE /users/:id
  const remove = async () => {
    if (!window.confirm(`Apagar ${user.nome}? Esta ação não pode ser desfeita.`)) return;
    setDeleting(true);
    try {
      await api.delete(`/users/${id}`);
      navigate("/users");
    } catch (e) {
      setError(errMsg(e));
      setDeleting(false);
    }
  };

  if (!user) {
    return (
      <div className="container pt-5 pb-5">
        {error ? <Alert variant="danger">{error}</Alert> : <p>A carregar utilizador...</p>}
        {error && <Link to="/users">Voltar aos utilizadores</Link>}
      </div>
    );
  }

  const reviews = [...(user.avaliacoes || [])].sort((a, b) => new Date(b.data) - new Date(a.data));

  return (
    <div className="container pt-5 pb-5">
      <Link to="/users" className="small">Voltar aos utilizadores</Link>
      {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mt-2">
        <div>
          <h2 className="mb-0">{user.nome}</h2>
          <p className="text-secondary mb-1">{user.email}</p>
          <p className="small">
            {[user.cidade, user.distrito, user.pais].filter(Boolean).join(", ")}
            {user.idade ? `. ${user.idade} anos.` : ""}
          </p>
        </div>
        <Button variant="outline-danger" onClick={remove} disabled={deleting}>
          {deleting ? "A apagar..." : "Apagar utilizador"}
        </Button>
      </div>

      <h3 className="h5 mt-4">Os 3 discos mais bem avaliados por {user.nome.split(" ")[0]}</h3>
      {(!user.top3Avaliados || user.top3Avaliados.length === 0) ? (
        <p className="text-secondary">Ainda não avaliou nenhum disco.</p>
      ) : (
        <ol className="list-unstyled">
          {user.top3Avaliados.map((t, i) => (
            <li key={i} className="top-row py-2">
              <span className="score">{estrelas(t.nota)}</span>{" "}
              {t.disco ? <Link to={"/events/" + t.disco._id} className="fw-semibold text-reset">{t.disco.titulo}</Link> : "Disco removido"}
              {t.disco && <span className="text-secondary">, {t.disco.artista}</span>}
              {t.comentario && <div className="small text-secondary">{t.comentario}</div>}
            </li>
          ))}
        </ol>
      )}

      <h3 className="h5 mt-4">Todas as avaliações ({reviews.length})</h3>
      {reviews.length === 0 ? (
        <p className="text-secondary">Sem avaliações.</p>
      ) : (
        <div className="table-responsive">
          <Table size="sm" className="align-middle">
            <thead><tr><th>Disco</th><th>Nota</th><th>Comentário</th><th>Data</th></tr></thead>
            <tbody>
              {reviews.map((a, i) => {
                const d = discos[a.item_id];
                return (
                  <tr key={i}>
                    <td>{d ? <Link to={"/events/" + d._id}>{d.titulo}</Link> : `Disco ${a.item_id}`}</td>
                    <td className="score text-nowrap">{estrelas(a.nota)}</td>
                    <td>{a.comentario}</td>
                    <td className="text-nowrap">{dia(a.data)}</td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </div>
      )}
    </div>
  );
}
