import React, { useState, useEffect } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Alert from 'react-bootstrap/Alert';

import EventCard from "../components/EventCard";
import Pager from "../components/Pager";
import api, { errMsg } from "../api";

export default function Events() {
  const [page, setPage] = useState(1);
  const [res, setRes] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    api.get("/discos", { params: { page, limit: 12 } })
      .then((r) => setRes(r.data))
      .catch((e) => setError(errMsg(e)));
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="container pt-5 pb-5">
      <h2>Discos</h2>
      {res && <p className="text-secondary">{res.total} discos no catálogo</p>}
      {error && <Alert variant="danger">{error}</Alert>}
      {!res && !error && <p>A carregar discos...</p>}
      {res && (
        <Row xs={1} md={2} lg={3} className="g-3">
          {res.data.map((d) => (
            <Col key={d._id}>
              <EventCard {...d} />
            </Col>
          ))}
        </Row>
      )}
      {res && <Pager page={res.page} totalPages={res.totalPages} onChange={setPage} />}
    </div>
  );
}
