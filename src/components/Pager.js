import Pagination from "react-bootstrap/Pagination";

export default function Pager({ page, totalPages, onChange }) {
  if (!totalPages || totalPages < 2) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <Pagination className="justify-content-center mt-4">
      <Pagination.Prev disabled={page <= 1} onClick={() => onChange(page - 1)} />
      {pages.map((n) => (
        <Pagination.Item key={n} active={n === page} onClick={() => onChange(n)}>
          {n}
        </Pagination.Item>
      ))}
      <Pagination.Next disabled={page >= totalPages} onClick={() => onChange(page + 1)} />
    </Pagination>
  );
}
