import { Router, type IRouter } from "express";
import { desc, sql } from "drizzle-orm";
import { db, employeesTable } from "@workspace/db";
import {
  GetStatsSummaryResponse,
  GetStatsByRoleResponse,
  GetRecentEmployeesQueryParams,
  GetRecentEmployeesResponse,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/stats/summary", requireAuth, async (_req, res): Promise<void> => {
  const [summary] = await db
    .select({
      totalEmployees: sql<number>`count(*)::int`,
      totalRoles: sql<number>`count(distinct ${employeesTable.role})::int`,
      totalPayroll: sql<number>`coalesce(sum(${employeesTable.salary}), 0)::float8`,
      averageSalary: sql<number>`coalesce(avg(${employeesTable.salary}), 0)::float8`,
    })
    .from(employeesTable);

  res.json(
    GetStatsSummaryResponse.parse({
      totalEmployees: summary?.totalEmployees ?? 0,
      totalRoles: summary?.totalRoles ?? 0,
      totalPayroll: Number(summary?.totalPayroll ?? 0),
      averageSalary: Number(summary?.averageSalary ?? 0),
    }),
  );
});

router.get("/stats/by-role", requireAuth, async (_req, res): Promise<void> => {
  const rows = await db
    .select({
      role: employeesTable.role,
      count: sql<number>`count(*)::int`,
    })
    .from(employeesTable)
    .groupBy(employeesTable.role)
    .orderBy(desc(sql`count(*)`));

  res.json(GetStatsByRoleResponse.parse(rows));
});

router.get("/stats/recent", requireAuth, async (req, res): Promise<void> => {
  const parsed = GetRecentEmployeesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const limit = parsed.data.limit ?? 5;

  const rows = await db
    .select()
    .from(employeesTable)
    .orderBy(desc(employeesTable.createdAt))
    .limit(limit);

  res.json(
    GetRecentEmployeesResponse.parse(
      rows.map((r) => ({ ...r, salary: Number(r.salary) })),
    ),
  );
});

export default router;
