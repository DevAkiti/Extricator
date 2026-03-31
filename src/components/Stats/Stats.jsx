import './Stats.css';

const STATS = [
  { value: '24k+', label: 'Collections' },
  { value: '18k+', label: 'Auctions' },
  { value: '10k+', label: 'Artists' },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="stats__left">
        <div className="stats__accent-bar" />
        <h2 className="stats__heading">
          Positive track records<br />and milestones<br />Achieved
        </h2>
      </div>

      <div className="stats__right">
        <p className="stats__description">
          Not only do our exclusive NFTs offer a unique opportunity for digital
          ownership, they also provide a platform for artists to showcase their
          creativity and connect with a community of like-minded collectors and
          enthusiasts.
        </p>
        <div className="stats__numbers">
          {STATS.map(stat => (
            <div key={stat.label} className="stats__item">
              <span className="stats__value">{stat.value}</span>
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
