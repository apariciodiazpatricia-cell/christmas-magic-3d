export default function IntroOverlay({ onEnter }) {
  return (
    <div className="intro-overlay" role="dialog" aria-modal="true" aria-label="Felicitación de Navidad">
      <div className="intro-overlay__card">
        <p className="intro-overlay__eyebrow">Una pequeña sorpresa para ti</p>
        <h1 className="intro-overlay__title">Feliz Navidad</h1>
        <p className="intro-overlay__text">
          Quería regalarte un pequeño rincón de calma y magia.
        </p>
        <p className="intro-overlay__text">
          En medio del ruido de estos días, ojalá esta bola de nieve te saque una sonrisa y te
          recuerde algo importante: siempre hay luz, siempre hay motivos para agradecer y siempre
          hay alguien que te desea lo mejor.
        </p>
        <p className="intro-overlay__signature">Con mucho cariño,</p>
        <p className="intro-overlay__name">Patricia Aparicio</p>
        <p className="intro-overlay__credit">Creada por Patricia Aparicio</p>
        <p className="intro-overlay__sound">Activa el sonido de tu dispositivo para escuchar la música.</p>
        <button type="button" className="intro-overlay__button" onClick={onEnter}>
          Entrar
        </button>
      </div>
    </div>
  )
}
