import { en } from "@/messages/en";
import { WebDesignPage } from "@/features/web-design/WebDesignPage";
import { buildMetadata } from "@/features/web-design/metadata";

export const metadata = buildMetadata(en, "/en/web-design");

export default function Page() {
  return <WebDesignPage d={en} locale="en" />;
}
