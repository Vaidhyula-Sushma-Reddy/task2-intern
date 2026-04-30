import { useUser, useClerk } from "@clerk/react";
import { LogOut, Settings as SettingsIcon, Shield, User as UserIcon } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Settings() {
  const { user, isLoaded } = useUser();
  const { signOut } = useClerk();

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account settings and preferences.</p>
        </div>

        <Card className="shadow-sm border-border overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
          <CardHeader className="relative pb-2">
            <div className="absolute -top-12 left-6">
              {!isLoaded ? (
                <Skeleton className="h-24 w-24 rounded-full border-4 border-white" />
              ) : (
                <Avatar className="h-24 w-24 border-4 border-white shadow-sm bg-white">
                  <AvatarImage src={user?.imageUrl} />
                  <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                    {user?.firstName?.[0]}
                    {user?.lastName?.[0]}
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
            <div className="mt-12">
              {!isLoaded ? (
                <div className="space-y-2 mt-4">
                  <Skeleton className="h-6 w-48" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ) : (
                <>
                  <CardTitle className="text-2xl">{user?.fullName}</CardTitle>
                  <CardDescription className="text-base mt-1">
                    {user?.primaryEmailAddress?.emailAddress}
                  </CardDescription>
                </>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div className="grid gap-4">
                <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-gray-50/50">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                      <UserIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground">Account Profile</h4>
                      <p className="text-sm text-muted-foreground">Manage your personal information</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => document.querySelector('.cl-userButtonTrigger')?.click()}>
                    Manage
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-gray-50/50">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                      <Shield className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground">Security</h4>
                      <p className="text-sm text-muted-foreground">Update your password and security settings</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => document.querySelector('.cl-userButtonTrigger')?.click()}>
                    Manage
                  </Button>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <h4 className="text-sm font-medium text-foreground mb-4">Session</h4>
                <Button 
                  variant="destructive" 
                  className="w-full sm:w-auto"
                  onClick={() => signOut()}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out of TeamPulse
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
