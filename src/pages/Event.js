import { useCallback, useEffect, useState } from "react";
import { Alert, Badge, Button, Form } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import api, { errMsg, estrelas, euro, nota } from "../api";
import Vinyl from "../components/Vinyl";

export default function Event() {
  const { id } = useParams();
  const [disco, setDisco] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ userId: "", nota: "5", comentario: "" });
  const [feedback, setFeedback] = useState(null);
  const [sending, setSending] = useState(false);

  const load = useCallback(() => {
    return api.get(`/discos/${id}`)
      .then((r) => setDisco(r.data))
      .catch((e) => setError(errMsg(e)));
  }, [id]);

  useEffect(() => {
    load();
    api.get("/users", { params: { limit: 100 } })
      .then((r) => setUsers(r.data.data))
      .catch(() => {});
  }, [load]);

  // Botão "Publicar avaliação": POST /users/:userId/review/:discoId
  const submit = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setSending(true);
    try {
      await api.post(`/users/${form.userId}/review/${id}`, {
        nota: Number(form.nota),
        comentario: form.comentario,
      });
      setFeedback({ variant: "success", text: "Avaliação publicada." });
      setForm({ ...form, comentario: "" });
      await load();   // atualiza a média
    } catch (err) {
      setFeedback({ variant: "danger", text: errMsg(err) });
    }
    setSending(false);
  };

  if (error) {
    return (
      <div className="container pt-5 pb-5">
        <Alert variant="danger">{error}</Alert>
        <Link to="/events">Voltar aos discos</Link>
      </div>
    );
  }
  if (!disco) return <div className="container pt-5 pb-5"><p>A carregar disco...</p></div>;

  return (
    <div className="container pt-5 pb-5">
      <Link to="/events" className="small">Voltar aos discos</Link>
      <div className="row g-5 mt-1">
        <div className="col-md-4 text-center">
          <Vinyl genero={disco.genero} formato={disco.formato} size={240} />
        </div>
        <div className="col-md-8">
          <h2 className="mb-0">{disco.titulo}</h2>
          <p className="fs-5 text-secondary">{disco.artista}</p>
          <div className="mb-3">
            <Badge bg="dark" className="me-1">{disco.formato}</Badge>
            <Badge bg={disco.estado === "Novo" ? "success" : "secondary"}>{disco.estado}</Badge>
          </div>
          <dl className="row meta">
            <dt className="col-sm-3">Género</dt><dd className="col-sm-9">{disco.genero}</dd>
            <dt className="col-sm-3">Ano</dt><dd className="col-sm-9">{disco.ano_lancamento}</dd>
            <dt className="col-sm-3">Faixas</dt><dd className="col-sm-9">{disco.numero_faixas}</dd>
            <dt className="col-sm-3">Preço</dt><dd className="col-sm-9">{euro(disco.preco_eur)}</dd>
            <dt className="col-sm-3">Avaliação</dt>
            <dd className="col-sm-9">
              {disco.averageScore == null ? (
                "Ainda sem avaliações."
              ) : (
                <span><span className="score">{estrelas(Math.round(disco.averageScore))}</span> {nota(disco.averageScore)} em 5 ({disco.totalReviews} avaliações)</span>
              )}
            </dd>
          </dl>

          <hr className="my-4" />
          <h3 className="h5">Deixa a tua avaliação</h3>
          {feedback && <Alert variant={feedback.variant}>{feedback.text}</Alert>}
          <Form onSubmit={submit}>
            <div className="row g-3">
              <div className="col-sm-8">
                <Form.Label htmlFor="user">Utilizador</Form.Label>
                <Form.Select id="user" required value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })}>
                  <option value="">Escolhe um utilizador</option>
                  {users.map((u) => <option key={u._id} value={u._id}>{u.nome}</option>)}
                </Form.Select>
              </div>
              <div className="col-sm-4">
                <Form.Label htmlFor="nota">Nota</Form.Label>
                <Form.Select id="nota" value={form.nota} onChange={(e) => setForm({ ...form, nota: e.target.value })}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {estrelas(n)}</option>)}
                </Form.Select>
              </div>
              <div className="col-12">
                <Form.Label htmlFor="comentario">Comentário (opcional)</Form.Label>
                <Form.Control id="comentario" as="textarea" rows={2} value={form.comentario} onChange={(e) => setForm({ ...form, comentario: e.target.value })} />
              </div>
              <div className="col-12">
                <Button type="submit" variant="dark" disabled={sending}>{sending ? "A publicar..." : "Publicar avaliação"}</Button>
              </div>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}
