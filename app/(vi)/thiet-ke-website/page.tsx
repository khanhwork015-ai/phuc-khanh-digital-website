import { vi } from "@/messages/vi";
import { WebDesignPage } from "@/features/web-design/WebDesignPage";
import { buildMetadata } from "@/features/web-design/metadata";

export const metadata = buildMetadata(vi, "/thiet-ke-website");

export default function Page() {
  return <WebDesignPage d={vi} locale="vi" />;
}
