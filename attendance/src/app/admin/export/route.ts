import { db } from "@/lib/db";
import { errorResponse, json, NO_STORE } from "@/lib/http";
import { monthCsv } from "@/lib/services/reports";
import { getActor } from "@/lib/session";
import { isMonthKey } from "@/lib/time";

export const dynamic = "force-dynamic";

/** Admin-only CSV of a month's attendance: /admin/export?month=YYYY-MM */
export async function GET(req: Request) {
  try {
    const month = new URL(req.url).searchParams.get("month") ?? "";
    const actor = await getActor();
    if (!isMonthKey(month)) {
      // Check permission before revealing anything about input validation.
      if (!actor || actor.role !== "ADMIN") return json({ ok: false, code: "FORBIDDEN" }, actor ? 403 : 401);
      return json({ ok: false, code: "BAD_REQUEST", message: "Use ?month=YYYY-MM" }, 400);
    }
    const csv = await monthCsv(db, actor, month);
    return new Response(csv, {
      headers: {
        ...NO_STORE,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="planorah-attendance-${month}.csv"`,
      },
    });
  } catch (e) {
    return errorResponse(e);
  }
}
