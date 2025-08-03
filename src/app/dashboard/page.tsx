import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline mb-4">Dashboard</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Welcome to Express Routes Dispatch LLC</CardTitle>
                    <CardDescription>
                        Here you can manage your dispatch operations, optimize routes, and track performance.
                        Select an option from the sidebar to get started.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
