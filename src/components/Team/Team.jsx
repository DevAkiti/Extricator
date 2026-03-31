import './Team.css';

const TEAM = [
  { name: 'Alexander yuu',  role: 'Co-founder & Artist',  emoji: '🧑‍🎨', bg: '#1a1a2e' },
  { name: 'Muyiwa Dagrin',  role: 'Lead Developer',       emoji: '👩‍💻', bg: '#2d1b4e' },
  { name: 'Victory Kim',    role: 'Creative Director',    emoji: '👩‍🚀', bg: '#1a2e1a' },
  { name: 'Blikisu wonder', role: 'Community Lead',       emoji: '🧑‍🎨',  bg: '#1a1a1a' },
];

function TeamCard({ member }) {
  return (
    <div className="team-card">
      <div className="team-card__image" style={{ background: member.bg }}>
        <span className="team-card__emoji">{member.emoji}</span>
      </div>
      <div className="team-card__info">
        <span className="team-card__name">{member.name}</span>
        <span className="team-card__role">{member.role}</span>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <section className="team">
      <div className="team__left">
        <h2 className="team__title">Meet the Team</h2>
        <p className="team__subtitle">
          The Creators Who Are Pushing the Boundaries of Art and Technology
        </p>
      </div>

      <div className="team__grid">
        {TEAM.map(member => (
          <TeamCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  );
}
