import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Boxes, DollarSign, List, Tag } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { title: "Total Products", value: "1,204", icon: Boxes },
    { title: "Total Categories", value: "12", icon: Tag },
    { title: "Total Brands", value: "25", icon: List },
    { title: "Inventory Value", value: "$45,231.89", icon: DollarSign },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="A summary of your inventory."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">No recent activity to show.</p>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
