import { handleLeadPost } from "@/server/leads/handle";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  return handleLeadPost(req);
}
