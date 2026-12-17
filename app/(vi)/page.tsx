import { redirect } from "next/navigation";

// Repo này chỉ chứa trang /thiet-ke-website; trang chủ thật nằm ở phuckhanh.digital.
export default function Home() {
  redirect("/thiet-ke-website");
}
