import Card from "../Components/Card";

export default function StudentDashboard() {
  return (
    <div className="container">
      <h2>Student Dashboard</h2>
      <Card title="Peer Review" link="/student/review" />
      <Card title="Collaborations" link="/student/collaboration" />
      <Card title="Feedback" link="/student/feedback" />
    </div>
  );
}
