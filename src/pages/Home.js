import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { errMsg, nota } from "../api";
import Vinyl from "../components/Vinyl";

export default function Home() {
  const [top, setTop] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/discos/top/3")
      .then((r) => setTop(r.data.data))
      .catch((e) => setError(errMsg(e)));
  }, []);

  return (
    <div className="container pt-5 pb-5">
      <div className="row align-items-center g-5">
        <div className="col-md-6">
          <h1 className="display-4">Discos avaliados por quem os ouve</h1>
          <p className="lead">Explora o catálogo, vê a média das avaliações de cada disco e publica a tua.</p>
          <Link className="btn btn-dark btn-lg me-2" to="/events">Ver discos</Link>
          <Link className="btn btn-outline-dark btn-lg" to="/users">Ver utilizadores</Link>
        </div>
        <div className="col-md-6">
          <h2 className="h5 mb-3">Os 3 discos mais bem avaliados</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          <ol className="list-unstyled m-0">
            {top.map((d) => (
              <li key={d._id} className="top-row d-flex align-items-center gap-3 py-3">
                <Vinyl genero={d.genero} formato={d.formato} size={64} />
                <div className="flex-grow-1">
                  <Link to={"/events/" + d._id} className="fw-semibold text-reset">{d.titulo}</Link>
                  <div className="text-secondary small">{d.artista}</div>
                </div>
                <div className="text-end">
                  <div className="score fs-5">{nota(d.averageScore)} ★</div>
                  <div className="small text-secondary">{d.totalReviews} avaliações</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
