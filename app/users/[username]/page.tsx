import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import CardList from "@/components/CardList";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,  
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { AvatarFallback } from "@radix-ui/react-avatar";
import AppMultipleLineChart from "@/components/AppMultipleLineChart"

const SingleUserPage = () => {
  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/components">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>John Doe</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-col xl:flex-row gap-8">
        {/* LEFT */}
        <div className="w-full xl:w-1/3 space-y-6 mt-4">
          {/* USER BADGER CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <h1 className="font-semibold">User Badges</h1>
            <div className="mt-4 flex gap-4">
              <HoverCard>
                <HoverCardTrigger>
                  <BadgeCheck
                    size={36}
                    className="rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verified User</h1>
                  <p className="text-sm text-muted-foreground">
                    {" "}
                    This user has beeen verified by admin.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Shield
                    size={36}
                    className="rounded-full bg-green-800/30 border-1 border-green-800/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Admin</h1>
                  <p className="text-sm text-muted-foreground">
                    Admin users have access to all features and can manage
                    users.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Candy
                    size={36}
                    className="rounded-full bg-yellow-500/30 border-1 border-yellow-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Awarded</h1>
                  <p className="text-sm text-muted-foreground">
                    This user has been awarded for their contributions.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Citrus
                    size={36}
                    className="rounded-full bg-orange-500/30 border-1 border-orange-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Popular</h1>
                  <p className="text-sm text-muted-foreground">
                    This user has been popular in the community.
                  </p>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>

          {/* INFORMATION CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <div className="flex items-center justify-between">
              <h1 className="font-xl font-bold mb-2">User Information</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button>Edit User</Button>
                </SheetTrigger>
              <EditUser/>
              </Sheet>
            </div>

            <div className="space-y-4 mt-4">
              <div className="flex flex-col gap-2 mb-4">
                <p className="text-sm text-muted-foreground">
                  Profile completion
                </p>
                <div>
                  <Progress value={66} />
                </div>
                <div className="flex items-center gap-2">
                  <span>Username:</span>
                  <span>John Doe</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Email:</span>
                  <span>JohnDoe@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Phone:</span>
                  <span>+12345678</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Location:</span>
                  <span>New York NY</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>Role:</span>
                  <Badge>Admin</Badge>
                </div>
                <div className="text-sm text-muted-foreground mt-2 ">
                  <span>Joined at 2025.01.01</span>
                </div>
              </div>
            </div>
          </div>
          {/* CARD LIST CONTAINER */}

          <div className="bg-primary-foreground rounded-lg p-4">
            <CardList title="Recent Transactions" />
          </div>
        </div>
        {/* RIGHT */}
        <div className="w-full xl:w-2/3 space-y-6 ">
          {/* USER CARD CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <div className="flex items-center gap-2 space-y-2">
              <Avatar className="size-12">
                <AvatarImage src="/logo.svg"/>
                <AvatarFallback>John Doe</AvatarFallback>
                </Avatar>
                <h1 className="text-xl font-semibold">John Doe</h1>
                <div className="text-muted-foreground text-sm">
                  Lorem ispsum etc
                </div>
                
            </div>
            
            </div>
          {/* CHART CONTAINER */}
          <div className="bg-primary-foreground rounded-lg p-4">
            <h1 className="text-xl font-semibold">User Activity</h1>
            <AppMultipleLineChart/></div>
        </div>
      </div>
    </div>
  );
};

export default SingleUserPage;
