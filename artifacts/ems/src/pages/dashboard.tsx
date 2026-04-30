import { useState } from "react";
import { Link } from "wouter";
import { 
  Users, 
  Briefcase, 
  Banknote, 
  TrendingUp, 
  ArrowRight,
  MoreVertical,
  Pencil,
  Trash2
} from "lucide-react";
import { useUser } from "@clerk/react";
import { motion } from "framer-motion";
import { 
  useGetStatsSummary, 
  useGetStatsByRole, 
  useGetRecentEmployees 
} from "@workspace/api-client-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user } = useUser();
  const { data: stats, isLoading: statsLoading } = useGetStatsSummary();
  const { data: roles, isLoading: rolesLoading } = useGetStatsByRole();
  const { data: recent, isLoading: recentLoading } = useGetRecentEmployees({ limit: 5 });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Good morning, {user?.firstName || "there"}
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Here's what's happening with your team today.
          </p>
        </div>

        <motion.div 
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item}>
            <Card className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Employees</CardTitle>
                <div className="h-10 w-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <Users className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <Skeleton className="h-8 w-20 mt-1" />
                ) : (
                  <div className="text-3xl font-bold">{stats?.totalEmployees || 0}</div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Roles</CardTitle>
                <div className="h-10 w-10 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                  <Briefcase className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <Skeleton className="h-8 w-20 mt-1" />
                ) : (
                  <div className="text-3xl font-bold">{stats?.totalRoles || 0}</div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Payroll</CardTitle>
                <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                  <Banknote className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <Skeleton className="h-8 w-28 mt-1" />
                ) : (
                  <div className="text-3xl font-bold">{formatCurrency(stats?.totalPayroll || 0)}</div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Average Salary</CardTitle>
                <div className="h-10 w-10 bg-orange-50 rounded-full flex items-center justify-center text-orange-600">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                {statsLoading ? (
                  <Skeleton className="h-8 w-28 mt-1" />
                ) : (
                  <div className="text-3xl font-bold">{formatCurrency(stats?.averageSalary || 0)}</div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-7 lg:grid-cols-8">
          <Card className="md:col-span-4 lg:col-span-5 shadow-sm border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-xl">Recent Hires</CardTitle>
                <p className="text-sm text-muted-foreground">
                  The newest members of your team.
                </p>
              </div>
              <Link href="/employees">
                <Button variant="outline" size="sm" className="h-8">
                  View all
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {recentLoading ? (
                <div className="space-y-4 mt-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center gap-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-4 w-[200px]" />
                        <Skeleton className="h-3 w-[150px]" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : recent && recent.length > 0 ? (
                <div className="space-y-6 mt-2">
                  {recent.map((emp) => (
                    <div key={emp.id} className="flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-lg">
                          {emp.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium leading-none text-foreground">{emp.name}</p>
                          <p className="text-sm text-muted-foreground mt-1">{emp.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                          <p className="text-sm font-medium">{formatCurrency(emp.salary)}</p>
                          <p className="text-xs text-muted-foreground mt-1">{emp.email}</p>
                        </div>
                        <Link href={`/employees/${emp.id}/edit`}>
                          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="bg-gray-50 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                    <Users className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground">No employees yet</h3>
                  <p className="text-sm text-muted-foreground mt-1 max-w-[250px] mx-auto mb-6">
                    Add your first team member to start managing your organization.
                  </p>
                  <Link href="/employees/new">
                    <Button>Add Employee</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="md:col-span-3 shadow-sm border-border flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">Organization Map</CardTitle>
              <p className="text-sm text-muted-foreground">
                Distribution by role
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              {rolesLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex justify-between">
                      <Skeleton className="h-5 w-24" />
                      <Skeleton className="h-5 w-8" />
                    </div>
                  ))}
                </div>
              ) : roles && roles.length > 0 ? (
                <div className="space-y-5">
                  {roles.map((r, i) => (
                    <div key={r.role} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`h-3 w-3 rounded-full bg-chart-${(i % 5) + 1}`} />
                        <span className="text-sm font-medium">{r.role}</span>
                      </div>
                      <Badge variant="secondary" className="font-mono">
                        {r.count}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
