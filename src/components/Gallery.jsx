import { useEffect, useState } from "react";
import { editions, retrospectiva } from "../data/editions";
import VideoEmbed from "./VideoEmbed";
import "./Gallery.css";

const comFotos = editions.filter((e) => e.fotos && e.fotos.length > 0);
const LIMITE = 9;

function listaVideos(e) {
  if (e.videos) return e.videos.filter((v) => v.id);
  if (e.video && e.video.id) return [e.video];
  return [];
}

export default function Gallery() {
  const [ativaId, setAtivaId] = useState(comFotos[comFotos.length - 1].id);
  const [aberta, setAberta] = useState(null); // índice da foto ampliada
  const [verTodas, setVerTodas] = useState(false);

  const edicao = comFotos.find((e) => e.id === ativaId);
  const fotos = edicao.fotos.map((f, i) => ({
    src: `/images/edicoes/${edicao.id}/${f.arquivo}`,
    alt: f.legenda || `${edicao.titulo}, foto ${i + 1}`,
    legenda: f.legenda,
  }));
  const visiveis = verTodas ? fotos : fotos.slice(0, LIMITE);
  const videos = listaVideos(edicao);

  function trocarAba(id) {
    setAtivaId(id);
    setVerTodas(false);
    setAberta(null);
  }

  useEffect(() => {
    if (aberta === null) return;
    const total = fotos.length;
    const onKey = (ev) => {
      if (ev.key === "Escape") setAberta(null);
      if (ev.key === "ArrowRight") setAberta((i) => (i + 1) % total);
      if (ev.key === "ArrowLeft") setAberta((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberta, fotos.length]);

  function navegar(e, passo) {
    e.stopPropagation();
    setAberta((i) => (i + passo + fotos.length) % fotos.length);
  }

  return (
    <section className="gallery" id="galeria">
      <div className="container">
        <h2>Galeria das edições</h2>
        <p className="gallery-intro">
          Alguns momentos de cada campanha. Preservamos sempre o rosto de quem
          atendemos.
        </p>

        {retrospectiva.video.id && (
          <div className="gallery-featured">
            <h3>{retrospectiva.titulo}</h3>
            <VideoEmbed
              id={retrospectiva.video.id}
              titulo={retrospectiva.titulo}
              vertical={retrospectiva.video.vertical}
            />
          </div>
        )}

        <div className="gallery-tabs" role="tablist">
          {comFotos.map((e) => (
            <button
              key={e.id}
              type="button"
              role="tab"
              aria-selected={e.id === ativaId}
              className={`gallery-tab ${e.id === ativaId ? "is-active" : ""}`}
              onClick={() => trocarAba(e.id)}
            >
              {e.titulo}
            </button>
          ))}
        </div>

        {videos.length > 0 && (
          <div className="gallery-videos">
            {videos.map((v) => (
              <div className="gallery-video-item" key={v.id}>
                <VideoEmbed
                  id={v.id}
                  titulo={v.titulo || `Vídeo do ${edicao.titulo}`}
                  vertical={v.vertical}
                />
                {v.titulo && <p>{v.titulo}</p>}
              </div>
            ))}
          </div>
        )}

        <ul className="gallery-grid">
          {visiveis.map((f, i) => (
            <li key={f.src}>
              <button type="button" onClick={() => setAberta(i)}>
                <img src={f.src} alt={f.alt} loading="lazy" />
                {f.legenda && <span>{f.legenda}</span>}
              </button>
            </li>
          ))}
        </ul>

        {fotos.length > LIMITE && (
          <button
            type="button"
            className="btn gallery-more"
            onClick={() => setVerTodas((v) => !v)}
          >
            {verTodas ? "Ver menos" : `Ver todas as ${fotos.length} fotos`}
          </button>
        )}
      </div>

      {aberta !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setAberta(null)}
        >
          <img src={fotos[aberta].src} alt={fotos[aberta].alt} />
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            aria-label="Foto anterior"
            onClick={(e) => navegar(e, -1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            aria-label="Próxima foto"
            onClick={(e) => navegar(e, 1)}
          >
            ›
          </button>
          <button type="button" className="lightbox-close" aria-label="Fechar">
            ×
          </button>
        </div>
      )}
    </section>
  );
}