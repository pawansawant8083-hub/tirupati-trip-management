import { db } from "@/db";
import { audioTracks } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const numId = parseInt(id, 10);
    if (!Number.isFinite(numId) || numId <= 0) {
      return Response.json({ error: "अवैध आयडी" }, { status: 400 });
    }
    const body = (await req.json().catch(() => ({}))) as { action?: string };
    const action = body.action === "play" ? "play" : "like";
    const [updated] = await db
      .update(audioTracks)
      .set(
        action === "play"
          ? { playCount: sql`${audioTracks.playCount} + 1` }
          : { likes: sql`${audioTracks.likes} + 1` }
      )
      .where(eq(audioTracks.id, numId))
      .returning();
    if (!updated) return Response.json({ error: "भजन आढळले नाही" }, { status: 404 });
    return Response.json(updated);
  } catch (err) {
    console.error("PATCH /api/audio/[id] error:", err);
    return Response.json({ error: "त्रुटी आली" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const numId = parseInt(id, 10);
    if (!Number.isFinite(numId) || numId <= 0) {
      return Response.json({ error: "अवैध आयडी" }, { status: 400 });
    }
    const [deleted] = await db.delete(audioTracks).where(eq(audioTracks.id, numId)).returning();
    if (!deleted) return Response.json({ error: "भजन आढळले नाही" }, { status: 404 });
    return Response.json({ ok: true, id: numId });
  } catch (err) {
    console.error("DELETE /api/audio/[id] error:", err);
    return Response.json({ error: "हटवताना त्रुटी आली" }, { status: 500 });
  }
}
