import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useCreateEmployee,
  getListEmployeesQueryKey,
  getGetStatsSummaryQueryKey,
  getGetStatsByRoleQueryKey,
  getGetRecentEmployeesQueryKey
} from "@workspace/api-client-react";
import { CreateEmployeeBody } from "@workspace/api-zod";
import type { z } from "zod";
import { AppShell } from "@/components/layout/app-shell";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type EmployeeFormValues = z.infer<typeof CreateEmployeeBody>;

export default function EmployeeNew() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<EmployeeFormValues>({
    resolver: zodResolver(CreateEmployeeBody),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: "",
      salary: 0,
    },
  });

  const createMutation = useCreateEmployee({
    mutation: {
      onSuccess: () => {
        toast({
          title: "Employee added",
          description: "The employee has been successfully added to your organization.",
        });
        queryClient.invalidateQueries({ queryKey: getListEmployeesQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsSummaryQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsByRoleQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetRecentEmployeesQueryKey() });
        setLocation("/employees");
      },
      onError: (error) => {
        toast({
          title: "Failed to add employee",
          description: error.data?.error || "An unexpected error occurred.",
          variant: "destructive",
        });
      }
    }
  });

  function onSubmit(data: EmployeeFormValues) {
    createMutation.mutate({ data });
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
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Add Employee</h1>
            <p className="text-muted-foreground mt-1">Create a new employee profile.</p>
          </div>
        </div>

        <Card className="shadow-sm border-border">
          <CardHeader>
            <CardTitle>Employee Details</CardTitle>
            <CardDescription>
              Enter the personal and professional information for the new employee.
            </CardDescription>
          </CardHeader>
          <CardContent>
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
                    disabled={createMutation.isPending}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending}>
                    {createMutation.isPending ? "Creating..." : "Create Employee"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
