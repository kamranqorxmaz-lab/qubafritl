export default function ProtectedRoute({ children, role }) {
  const userRole = localStorage.getItem("role");

  if (userRole !== role) return <div>Giriş qadağandır</div>;

  return children;
}