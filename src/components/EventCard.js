import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";
import { Link } from "react-router-dom";
import Vinyl from "./Vinyl";
import { euro, nota, estrelas } from "../api";

// Cartão de um disco. Recebe os campos do disco como props.
// Se vier "averageScore" (ex.: no ranking), mostra também a média.
function EventCard(props) {
  const { _id, titulo, artista, genero, formato, ano_lancamento, estado, preco_eur, averageScore } = props;
  return (
    <Card className="disc-card h-100">
      <Card.Body className="d-flex gap-3">
        <Vinyl genero={genero} formato={formato} />
        <div className="flex-grow-1 d-flex flex-column">
          <Card.Title className="mb-0">{titulo}</Card.Title>
          <div className="text-secondary">{artista}</div>
          <div className="small mt-2">{genero}, {ano_lancamento}</div>
          <div className="mt-2">
            <Badge bg="dark" className="me-1">{formato}</Badge>
            <Badge bg={estado === "Novo" ? "success" : "secondary"}>{estado}</Badge>
          </div>
          {averageScore != null && (
            <div className="score mt-2" title="Média das avaliações">
              {estrelas(Math.round(averageScore))} <span className="text-body">{nota(averageScore)}</span>
            </div>
          )}
          <div className="d-flex justify-content-between align-items-center mt-auto pt-3">
            <strong>{euro(preco_eur)}</strong>
            <Link to={"/events/" + _id} className="btn btn-sm btn-dark">Ver disco</Link>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

export default EventCard;
