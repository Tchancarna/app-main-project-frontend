import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Alert from 'react-bootstrap/Alert';

import Pager from "../components/Pager";
import api, { errMsg } from "../api";

export default function Users() {
  const [page, setPage] = useState(1);
  const [res, setRes] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    api.get("/users", { params: { page, limit: 12 } })
      .then((r) => setRes(r.data))
      .catch((e) => setError(errMsg(e)));
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="container pt-5 pb-5">
      <h2>Utilizadores</h2>
      {res && <p className="text-secondary">{res.total} utilizadores registados</p>}
      {error && <Alert variant="danger">{error}</Alert>}
      {!res && !error && <p>A carregar utilizadores...</p>}
      {res && (
        <Row xs={1} md={2} lg={3} className="g-3">
          {res.data.map((u) => (
            <Col key={u._id}>
              <Card className="h-100">
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="mb-0">{u.nome}</Card.Title>
                  <div className="text-secondary small">{u.email}</div>
                  <div className="small mt-2">{[u.cidade, u.pais].filter(Boolean).join(", ")}</div>
                  <div className="small">{u.avaliacoes ? u.avaliacoes.length : 0} avaliações</div>
                  <Link to={"/user/" + u._id} className="btn btn-sm btn-dark align-self-start mt-3">Ver perfil</Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
      {res && <Pager page={res.page} totalPages={res.totalPages} onChange={setPage} />}
    </div>
  );
}
