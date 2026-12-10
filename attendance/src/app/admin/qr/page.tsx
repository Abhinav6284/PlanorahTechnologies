import { requirePageActor } from "@/lib/session";
import { QrDisplay } from "./QrDisplay";

export const dynamic = "force-dynamic";

export default async function OfficeQrPage() {
  await requirePageActor("ADMIN");
  return <QrDisplay />;
}
