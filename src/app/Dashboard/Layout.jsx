export default function DashboardLayout({ children, article, users }) {
  return (
    <>
      {children}
      {users}
      {article}
    </>
  );
}