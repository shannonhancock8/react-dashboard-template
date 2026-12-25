import StatsGrid from "../components/StatsGrid";
export default function Dashboard() {
  const stats = [
    { title: "Users", value: 120 },
    { title: "Revenue", value: "$4.2k" }
  ];
  return <StatsGrid stats={stats} />;
}
