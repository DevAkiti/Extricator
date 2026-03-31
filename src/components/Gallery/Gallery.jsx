import './Gallery.css';

const GALLERY_NFTS = [
  { id: 1, bg: '#1a1a1a', emoji: '🐒', likes: 10,  name: 'Swagoon #701',  price: '30.24 SOL' },
  { id: 2, bg: '#4c1d95', emoji: '🐵', likes: 100, name: 'Swagoon #1151', price: '30.24 SOL' },
  { id: 3, bg: '#f97316', emoji: '🦙', likes: 100, name: 'Swagoon #791',  price: '30.24 SOL' },
  { id: 4, bg: '#f97316', emoji: '🎭', likes: 10,  name: 'Swagoon #781',  price: '30.24 SOL' },
  { id: 5, bg: '#1a1a2e', emoji: '💰', likes: 100, name: 'Swagoon #783',  price: '30.24 SOL' },
  { id: 6, bg: '#2d2d2d', emoji: '🦍', likes: 100, name: 'Swagoon #791',  price: '30.24 SOL' },
];

function NFTCard({ nft }) {
  return (
    <div className="nft-card">
      <div className="nft-card__image" style={{ background: nft.bg }}>
        <span className="nft-card__emoji">{nft.emoji}</span>
        <div className="nft-card__likes">❤️ {nft.likes}</div>
      </div>
      <div className="nft-card__footer">
        <span className="nft-card__name">{nft.name}</span>
        <div className="nft-card__bottom">
          <span className="nft-card__price">{nft.price}</span>
          <button className="nft-card__buy">Buy now</button>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery__header">
        <h2 className="gallery__title">
          Amazing and Unique<br />Arts for the week
        </h2>
        <button className="btn-see-all">See all →</button>
      </div>

      <div className="gallery__grid">
        {GALLERY_NFTS.map(nft => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
    </section>
  );
}
