import "server-only";
import { and, desc, eq, gt } from "drizzle-orm";
import { headers } from "next/headers";
import { db, schema } from "@/lib/db/client";
import { deviceName } from "./device";
import { auth } from "./server";

/** Como a pessoa entra e onde está conectada. Nunca devolve token nem IP. */
export async function getAccess(userId: string) {
  const { session: s, account: a } = schema;
  const [current, sessions, credentials] = await Promise.all([
    auth().api.getSession({ headers: await headers() }),
    db()
      .select({ id: s.id, userAgent: s.userAgent, updatedAt: s.updatedAt })
      .from(s)
      .where(and(eq(s.userId, userId), gt(s.expiresAt, new Date())))
      .orderBy(desc(s.updatedAt)),
    db()
      .select({ id: a.id })
      .from(a)
      .where(and(eq(a.userId, userId), eq(a.providerId, "credential"))),
  ]);
  const devices = sessions.map((x) => ({
    id: x.id,
    name: deviceName(x.userAgent),
    lastSeen: x.updatedAt,
    current: x.id === current?.session.id,
  }));
  return { hasPassword: credentials.length > 0, devices: devices.sort((x, y) => +y.current - +x.current) };
}
