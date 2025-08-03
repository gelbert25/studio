import RouteOptimizer from "@/components/dashboard/route-optimizer";

export default function OptimizePage() {
    return (
        <div>
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight font-headline">AI Route Optimizer</h1>
                <p className="text-muted-foreground">Optimize routes for different modes of transport, considering real-time data.</p>
            </div>
            <RouteOptimizer />
        </div>
    );
}
