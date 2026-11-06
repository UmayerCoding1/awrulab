"use client";

import React, { useEffect, useState } from "react";
import { PrimaryButton } from "../primary-button";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Send } from "lucide-react";
import { getContactMessage } from "@/lib/contact-default-message";
import axiosInstance from "@/lib/axios";
import { getGuestData } from "@/utils/guestData";
import { useAuthStore } from "@/store/auth.store";
interface FormData {
  name: string;
  email: string;
  service: string;
  budget?: string;
  projectDetails?: string;
}

interface ServiceType {
  label: string;
  value: "web-development" | "ai-agent" | "automation" | "template";
}

const services: ServiceType[] = [
  { label: "Web Development", value: "web-development" },
  { label: "AI Agent", value: "ai-agent" },
  { label: "Automation", value: "automation" },
  { label: "Template", value: "template" },
];

export const SendMessage = ({
  category,
  serviceType,
}: {
  category: string;
  serviceType: string;
}) => {
  const [selectedService, setSelectedService] = useState<ServiceType>(
    services.find((s) => s.value === serviceType) || services[0],
  );
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    service: selectedService.value,
    budget: "",
    projectDetails: "",
  });
  const { user } = useAuthStore();


  useEffect(() => {
    const message = getContactMessage(selectedService.value, category);
    console.log("message", message);
    setFormData((prev) => ({ ...prev, projectDetails: message }));
  }, [category, serviceType]);



  const handleSubmit = async () => {
    try {
      const guestData = getGuestData();
      console.log('guestData: ', guestData);

      const payload = {
        clientName: formData.name,
        clientEmail: formData.email,
        projectNotes: formData.projectDetails,
        date: new Date().toISOString().split('T')[0],
        budget: formData.budget,
        service: selectedService.value,
        type: 'MESSAGE',
        status: 'PENDING',
        ...(user && { userId: user.id }),
        ...(guestData && !user && { guestId: guestData.id })
      }

      console.log(payload)

      const response = await axiosInstance.post('/booking', payload);
      console.log(response)
    } catch (error) {

    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white font-heading">
          Send a Message
        </h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Tell us about your project and we&apos;ll get back to you shortly.
        </p>
      </div>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            placeholder="John Doe"

            className="h-10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            placeholder="john@example.com"
            className="h-10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="service">Service you need</Label>
          <Select
            onValueChange={(val) => {
              const service = services.find((s) => s.value === val);
              if (service) {
                setSelectedService(service);
                setFormData((prev) => ({ ...prev, service: service.value }));
              }
            }}
            value={selectedService.value}
          >
            <SelectTrigger id="service" className="w-full h-10">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {services.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="budget">Estimated budget</Label>
          <Input
            id="budget"
            type="text"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            placeholder="e.g. $500 - $2,000"
            className="h-10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Project details</Label>
          <Textarea
            id="message"
            value={formData.projectDetails}
            onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
            placeholder="Describe your project, goals, and any specific requirements..."
            className="min-h-32 resize-none"
          />
        </div>

        <PrimaryButton
          onClick={() => handleSubmit()}
          showShadow type="submit" className="w-full">
          <span>Send Message</span>
          <Send size={14} />
        </PrimaryButton>
      </form>
    </div>
  );
};
