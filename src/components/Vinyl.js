// Desenha o disco em CSS: vinil preto com sulcos ou CD prateado.
// A cor do rótulo vem do género, por isso o mesmo género tem sempre a mesma cor.
const hue = (s = "") => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

export default function Vinyl({ genero, formato, size = 96 }) {
  const cd = formato === "CD";
  return (
    <div
      className={"disc " + (cd ? "disc-cd" : "disc-vinyl")}
      style={{ "--size": size + "px", "--label": `hsl(${hue(genero)} 52% 42%)` }}
      role="img"
      aria-label={`${cd ? "CD" : "Vinil"} de ${genero}`}
    />
  );
}
