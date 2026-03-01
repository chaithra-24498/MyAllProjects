import Navbar from "../components/Navbar";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h2>Welcome, {user?.name}</h2>
        <p>Department: {user?.department}</p>
        <p>Employee ID: {user?.empId}</p>
      </div>
    </>
  );
}
