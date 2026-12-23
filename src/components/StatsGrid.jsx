import Card from "./Card";
export default function StatsGrid({ stats }) {
  return (
    <div className="grid">
      {stats.map((s) => <Card key={s.title} title={s.title} value={s.value} />)}
    </div>
  );
}
