import './Hero.css';

const HERO_NFTS = [
  { id: 1, bg: '#e63b2e', emoji: '🐒', hat: true },
  { id: 2, bg: '#7c3aed', emoji: '🦙' },
  { id: 3, bg: '#f97316', emoji: '👾' },
];

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="hero__title">
        Get Ready to Own<br />a Piece of History
      </h1>
      <p className="hero__subtitle">
        Join the Ranks of Visionary Collectors and Own a Piece of History
      </p>

      <div className="hero__buttons">
        <button className="btn btn--primary">Explore</button>
        <button className="btn btn--outline">Go to market</button>
      </div>

      <div className="hero__nfts">
        {HERO_NFTS.map((nft, i) => (
          <div
            key={nft.id}
            className="hero__nft-card"
            style={{ background: nft.bg, animationDelay: `${i * 0.1 + 0.2}s` }}
          >
            <span className="hero__nft-emoji">{nft.emoji}</span>
            {nft.hat && <span className="hero__nft-hat">🧢</span>}
          </div>
        ))}
      </div>
    </section>
  );
}
