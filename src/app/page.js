import Image from "next/image";
import Link from "next/link";
import DashboardLayout from "./Dashboard/Layout";

export default function Home() {
  return (
    <div>
      <Link href="/product/id">product</Link>

      <DashboardLayout
        users={<div>Users section</div>}
        article={<div>Article section</div>}
      >
        <div>Dashboard content goes here</div>
      </DashboardLayout>
    </div>
  );
}