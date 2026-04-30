import { useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useGetEmployee,
  useUpdateEmployee,
  getGetEmployeeQueryKey,
  getListEmployeesQueryKey,
  getGetStatsSummaryQueryKey,
  getGetStatsByRoleQueryKey,
  getGetRecentEmployeesQueryKey
} from "@workspace/api-client-react";
import { UpdateEmployeeBody } from "@workspace/api-zod";
import type { z } from "zod";
import { AppShell } from "@/components/layout/app-shell";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type EmployeeFormValues = z.infer<typeof UpdateEmployeeBody>;

export default function EmployeeEdit() {
  const [location, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const id = params?.id ? parseInt(params.id) : 0;
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: employee, isLoading, error } = useGetEmployee(id, {
    query: {
      enabled: !!id,
      queryKey: getGetEmployeeQueryKey(id),
    }
  });

  const form = useForm<EmployeeFormValues>({
    resolver: zodResolver(UpdateEmployeeBody),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: "",
      salary: 0,
    },
  });

  // Prefill form when data is loaded
  useEffect(() => {
    if (employee) {
      form.reset({
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        role: employee.role,
        salary: employee.salary,
      });
    }
  }, [employee, form]);

  const updateMutation = useUpdateEmployee({
    mutation: {
      onSuccess: (data) => {
        toast({
          title: "Employee updated",
          description: "The employee details have been successfully updated.",
        });
        // Invalidate and refetch
        queryClient.invalidateQueries({ queryKey: getGetEmployeeQueryKey(id) });
        queryClient.invalidateQueries({ queryKey: getListEmployeesQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsSummaryQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsByRoleQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetRecentEmployeesQueryKey() });
        setLocation("/employees");
      },
      onError: (error) => {
        toast({
          title: "Failed to update employee",
          description: error.data?.error || "An unexpected error occurred.",
          variant: "destructive",
        });
      }
    }
  });

  function onSubmit(data: EmployeeFormValues) {
    if (id) {
      updateMutation.mutate({ id, data });
    }
  }

  if (error) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto text-center py-12">
          <h2 className="text-2xl font-bold text-foreground">Employee not found</h2>
          <p className="text-muted-foreground mt-2 mb-6">The employee you're looking for doesn't exist or you don't have access to view them.</p>
          <Button onClick={() => setLocation("/employees")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Employees
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => setLocation("/employees")}
            className="h-10 w-10 rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Edit Employee</h1>
            <p className="text-muted-foreground mt-1">Update employee profile and details.</p>
          </div>
        </div>

        <Card className="shadow-sm border-border">
          <CardHeader>
            <CardTitle>Employee Details</CardTitle>
            <CardDescription>
              Modify the personal and professional information for this employee.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-10 w-full" /></div>
                  <div className="space-y-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-10 w-full" /></div>
                  <div className="space-y-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-10 w-full" /></div>
                  <div className="space-y-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-10 w-full" /></div>
                  <div className="space-y-2"><Skeleton className="h-4 w-24" /><Skeleton className="h-10 w-full" /></div>
                </div>
                <div className="flex justify-end gap-4 pt-6 border-t mt-8">
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-10 w-32" />
                </div>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john.doe@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) 000-0000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="role"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Job Role</FormLabel>
                          <FormControl>
                            <Input placeholder="Software Engineer" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="salary"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Annual Salary (USD)</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="75000" 
                              {...field} 
                              onChange={(e) => field.onChange(e.target.valueAsNumber)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex justify-end gap-4 pt-6 border-t mt-8">
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setLocation("/employees")}
                      disabled={updateMutation.isPending}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={updateMutation.isPending}>
                      {updateMutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </div>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
