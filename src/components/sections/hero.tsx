"use client";

import { useState } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plane, Ship, TrainFront, Truck, User, Mail, Phone, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const transportModes = [
  { id: 'plane', label: 'Plane', icon: <Plane className="h-5 w-5" /> },
  { id: 'boat', label: 'Boat', icon: <Ship className="h-5 w-5" /> },
  { id: 'train', label: 'Train', icon: <TrainFront className="h-5 w-5" /> },
  { id: 'semi', label: 'Semi', icon: <Truck className="h-5 w-5" /> },
  { id: 'ship', label: 'Ship', icon: <Ship className="h-5 w-5" /> },
];

const formSchema = z.object({
  start: z.string().min(2, { message: "Starting address is required." }),
  destination: z.string().min(2, { message: "Destination is required." }),
  notes: z.string().optional(),
  customerName: z.string().min(2, { message: "Customer name is required." }),
  customerEmail: z.string().email({ message: "Invalid email address." }),
  customerPhone: z.string().min(10, { message: "Invalid phone number." }),
});

type FormValues = z.infer<typeof formSchema>;

export function DispatchForm() {
  const [selectedMode, setMode] = useState('semi');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      start: "",
      destination: "",
      notes: "",
      customerName: "",
      customerEmail: "",
      customerPhone: "",
    },
  });
  
  const onSubmit = (data: FormValues) => {
    setIsLoading(true);
    console.log(data);
    //
    setTimeout(() => setIsLoading(false), 2000);
  }

  return (
    <Card className="w-full max-w-3xl mx-auto glass">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">New Dispatch Request</CardTitle>
        <CardDescription>Fill in the details to find the best carrier for your needs.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-2">
              <FormLabel>Transport Mode</FormLabel>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2 pt-2">
                {transportModes.map((mode) => (
                  <Button
                    key={mode.id}
                    type="button"
                    variant={selectedMode === mode.id ? "default" : "outline"}
                    onClick={() => setMode(mode.id)}
                    className="flex items-center justify-center gap-2 h-12"
                  >
                    {mode.icon}
                    <span>{mode.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="start"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Address</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 1600 Amphitheatre Pkwy, Mountain View, CA" {...field} className="bg-background/80" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="destination"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Destination Address</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 111 8th Ave, New York, NY" {...field} className="bg-background/80" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-xl font-headline flex items-center gap-2"><User /> Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="customerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jane Doe" {...field} className="bg-background/80" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="customerEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="e.g., jane.doe@example.com" {...field} className="bg-background/80" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="customerPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="e.g., (123) 456-7890" {...field} className="bg-background/80" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                 </div>
              </CardContent>
            </Card>
            
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Fragile items, requires temperature control..." {...field} className="bg-background/80" />
                  </FormControl>
                   <CardDescription className="text-xs pt-1">Provide any specific instructions or details for the transport.</CardDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" disabled={isLoading} size="lg" className="w-full font-bold">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Searching...
                </>
              ) : "Get Recommendations"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

export default function Hero() {
  return (
    <section id="home" className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <DispatchForm />
      </div>
    </section>
  );
}
