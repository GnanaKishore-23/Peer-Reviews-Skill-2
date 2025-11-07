import Card from "../Components/Card";

export default function TeacherDashboard() {
  return (
    <div className="container">
      <h2>Teacher Dashboard</h2>

      <Card title="Create Assignments" link="/teacher/assignments" />
      <Card title="Monitor Progress" link="/teacher/monitor" />
    </div>
  );
}
