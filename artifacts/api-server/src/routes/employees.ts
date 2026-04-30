import { Router, type IRouter } from "express";
import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db, employeesTable } from "@workspace/db";
import {
  CreateEmployeeBody,
  GetEmployeeParams,
  GetEmployeeResponse,
  ListEmployeesQueryParams,
  ListEmployeesResponse,
  UpdateEmployeeBody,
  UpdateEmployeeParams,
  UpdateEmployeeResponse,
  DeleteEmployeeParams,
} from "@workspace/api-zod";
import { requireAuth } from "../middlewares/requireAuth";

const router: IRouter = Router();

function rowToEmployee(row: typeof employeesTable.$inferSelect) {
  return {
    ...row,
    salary: Number(row.salary),
  };
}

router.get("/employees", requireAuth, async (req, res): Promise<void> => {
  const parsedQuery = ListEmployeesQueryParams.safeParse(req.query);
  if (!parsedQuery.success) {
    res.status(400).json({ error: parsedQuery.error.message });
    return;
  }

  const { search, role } = parsedQuery.data;
  const filters = [];

  if (search && search.trim().length > 0) {
    const term = `%${search.trim()}%`;
    filters.push(
      or(
        ilike(employeesTable.name, term),
        ilike(employeesTable.email, term),
        ilike(employeesTable.role, term),
      )!,
    );
  }

  if (role && role.trim().length > 0) {
    filters.push(eq(employeesTable.role, role.trim()));
  }

  const rows = await db
    .select()
    .from(employeesTable)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(asc(employeesTable.name));

  res.json(ListEmployeesResponse.parse(rows.map(rowToEmployee)));
});

router.post("/employees", requireAuth, async (req, res): Promise<void> => {
  const parsed = CreateEmployeeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    const [row] = await db
      .insert(employeesTable)
      .values({
        ...parsed.data,
        salary: parsed.data.salary.toString(),
      })
      .returning();

    res.status(201).json(GetEmployeeResponse.parse(rowToEmployee(row)));
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to create employee";
    if (message.toLowerCase().includes("unique")) {
      res
        .status(400)
        .json({ error: "An employee with that email already exists." });
      return;
    }
    req.log.error({ err }, "Failed to create employee");
    res.status(500).json({ error: "Failed to create employee" });
  }
});

router.get("/employees/:id", requireAuth, async (req, res): Promise<void> => {
  const params = GetEmployeeParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db
    .select()
    .from(employeesTable)
    .where(eq(employeesTable.id, params.data.id));

  if (!row) {
    res.status(404).json({ error: "Employee not found" });
    return;
  }

  res.json(GetEmployeeResponse.parse(rowToEmployee(row)));
});

router.patch("/employees/:id", requireAuth, async (req, res): Promise<void> => {
  const params = UpdateEmployeeParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateEmployeeBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updates: Record<string, unknown> = { ...parsed.data };
  if (parsed.data.salary !== undefined) {
    updates.salary = parsed.data.salary.toString();
  }

  try {
    const [row] = await db
      .update(employeesTable)
      .set(updates)
      .where(eq(employeesTable.id, params.data.id))
      .returning();

    if (!row) {
      res.status(404).json({ error: "Employee not found" });
      return;
    }

    res.json(UpdateEmployeeResponse.parse(rowToEmployee(row)));
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to update employee";
    if (message.toLowerCase().includes("unique")) {
      res
        .status(400)
        .json({ error: "An employee with that email already exists." });
      return;
    }
    req.log.error({ err }, "Failed to update employee");
    res.status(500).json({ error: "Failed to update employee" });
  }
});

router.delete(
  "/employees/:id",
  requireAuth,
  async (req, res): Promise<void> => {
    const params = DeleteEmployeeParams.safeParse(req.params);
    if (!params.success) {
      res.status(400).json({ error: params.error.message });
      return;
    }

    const [row] = await db
      .delete(employeesTable)
      .where(eq(employeesTable.id, params.data.id))
      .returning();

    if (!row) {
      res.status(404).json({ error: "Employee not found" });
      return;
    }

    res.sendStatus(204);
  },
);

export default router;

export const _stats = { sql, desc };
