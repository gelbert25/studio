"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { optimizeRoute, type OptimizeRouteOutput } from "@/ai/flows/optimize-route";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Wand2, Map, Clock, Cloud, TrafficCone, Route } from "lucide-react";

const formSchema = z.object({
    modeOfTransport: z.enum(['motor vehicle', 'railroad', 'aircraft', 'ferry', 'drone', 'rocket']),
    origin: z.string().min(2, "Origin is required."),
    destination: z.string().min(2, "Destination is required."),
    departureTime: z.string().min(1, "Departure time is required."),
    additionalConstraints: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function RouteOptimizer() {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<OptimizeRouteOutput | null>(null);
    const [error, setError] = useState<string | null>(null);

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            modeOfTransport: "motor vehicle",
            origin: "",
            destination: "",
            departureTime: new Date().toISOString().slice(0, 16),
            additionalConstraints: "",
        },
    });

    async function onSubmit(values: FormData) {
        setIsLoading(true);
        setResult(null);
        setError(null);
        try {
            const response = await optimizeRoute(values);
            setResult(response);
        } catch (e) {
            setError("Failed to optimize route. Please try again.");
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Route Details</CardTitle>
                        <CardDescription>Enter the details for the route you want to optimize.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="modeOfTransport"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Mode of Transport</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select transport mode" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="motor vehicle">Motor Vehicle</SelectItem>
                                                    <SelectItem value="railroad">Railroad</SelectItem>
                                                    <SelectItem value="aircraft">Aircraft</SelectItem>
                                                    <SelectItem value="ferry">Ferry</SelectItem>
                                                    <SelectItem value="drone">Drone</SelectItem>
                                                    <SelectItem value="rocket">Rocket</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField control={form.control} name="origin" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Origin</FormLabel>
                                        <FormControl><Input placeholder="e.g., Los Angeles, CA" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="destination" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Destination</FormLabel>
                                        <FormControl><Input placeholder="e.g., New York, NY" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                 <FormField control={form.control} name="departureTime" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Departure Time</FormLabel>
                                        <FormControl><Input type="datetime-local" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                 <FormField control={form.control} name="additionalConstraints" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Additional Constraints</FormLabel>
                                        <FormControl><Textarea placeholder="e.g., Avoid tolls, need refrigerated transport" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <Button type="submit" className="w-full" disabled={isLoading}>
                                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                                    Optimize Route
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>

            <div className="lg:col-span-2">
                <Card className="min-h-full">
                    <CardHeader>
                        <CardTitle>Optimized Result</CardTitle>
                        <CardDescription>The AI-powered route optimization will appear here.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isLoading && (
                            <div className="flex flex-col items-center justify-center text-center h-96">
                                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                                <p className="text-lg font-medium">Optimizing your route...</p>
                                <p className="text-muted-foreground">The AI is analyzing traffic, weather, and schedules.</p>
                            </div>
                        )}
                        {error && <p className="text-destructive">{error}</p>}
                        {result && (
                            <div className="space-y-6">
                                <ResultItem icon={<Map className="h-5 w-5 text-primary" />} title="Optimized Route" description={result.optimizedRoute} />
                                <ResultItem icon={<Clock className="h-5 w-5 text-primary" />} title="Estimated Travel Time" description={result.estimatedTravelTime} />
                                <ResultItem icon={<Cloud className="h-5 w-5 text-primary" />} title="Weather Conditions" description={result.weatherConditions} />
                                <ResultItem icon={<TrafficCone className="h-5 w-5 text-primary" />} title="Traffic Conditions" description={result.trafficConditions} />
                                {result.alternativeRoutes && result.alternativeRoutes.length > 0 && (
                                     <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <Route className="h-5 w-5 text-primary" />
                                            <h4 className="font-semibold text-lg">Alternative Routes</h4>
                                        </div>
                                        <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                            {result.alternativeRoutes.map((route, index) => <li key={index}>{route}</li>)}
                                        </ul>
                                     </div>
                                )}
                            </div>
                        )}
                        {!isLoading && !result && !error && (
                             <div className="flex flex-col items-center justify-center text-center h-96 border-2 border-dashed rounded-lg">
                                <Wand2 className="h-12 w-12 text-muted-foreground mb-4" />
                                <p className="text-lg font-medium text-muted-foreground">Your route is waiting to be optimized.</p>
                                <p className="text-muted-foreground/80">Fill out the form to get started.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}


function ResultItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div>
            <div className="flex items-center gap-3 mb-1">
                {icon}
                <h4 className="font-semibold text-lg">{title}</h4>
            </div>
            <p className="text-muted-foreground pl-8">{description}</p>
        </div>
    )
}
