import Thermometer from "./Thermometer";
import { campaign } from "../data/campaign";
import { site } from "../data/site";
import "./Hero.css";

export default function Hero() {
  const ativa = campaign.status === "ativa";

  return (
    <section className="hero" id="inicio">
      <div className="container hero-content">
        <p className="hero-eyebrow">{campaign.name}</p>

        {ativa ? (
          <>
            <h1>
              {campaign.headline} <em>{campaign.headlineDestaque}</em>
            </h1>
            <p className="hero-sub">
              Nossa meta é levar{" "}
              <strong>
                {campaign.goal} {campaign.itemLabel}
              </strong>{" "}
              para a {campaign.institution}.
            </p>
            <Thermometer
              reached={campaign.reached}
              goal={campaign.goal}
              itemLabel={campaign.itemLabel}
            />
            <a className="btn btn-dourado" href="#como-ajudar">
              Quero ajudar
            </a>
          </>
        ) : (
          <>
            <h1>
              {campaign.encerradaTitulo} <em>{campaign.encerradaDestaque}</em>
            </h1>
            <p className="hero-sub">{campaign.encerradaTexto}</p>
            <div className="hero-actions">
              <a className="btn btn-dourado" href="#galeria">
                Ver como foi
              </a>
              <a
                className="btn hero-outline"
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Seguir no Instagram
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}