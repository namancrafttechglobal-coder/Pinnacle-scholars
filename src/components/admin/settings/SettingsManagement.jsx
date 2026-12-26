
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Save, Settings2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialSettings = {
    email: "",
    phone: "",
    address: "",
};

export default function SettingsManagement() {
    const [form, setForm] = useState(initialSettings);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function fetchSettings() {
            try {
                const response = await fetch("/api/admin/settings", {
                    cache: "no-store",
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load settings.");
                }

                setForm(data.settings || initialSettings);
            } catch (error) {
                toast.add({
                    type: "error",
                    description: error.message || "Unable to load settings.",
                });
            } finally {
                setLoading(false);
            }
        }

        fetchSettings();
    }, []);

    function updateField(field, value) {
        setForm((current) => ({
            ...current,
            [field]: value,
        }));
    }

    async function handleSave(event) {
        event.preventDefault();
        if (saving) return;

        setSaving(true);

        try {
            const response = await fetch("/api/admin/settings", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: form.email,
                    phone: form.phone,
                    address: form.address,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to update settings.");
            }

            setForm(data.settings);

            toast.add({
                type: "success",
                description: "Settings updated successfully.",
            });
        } catch (error) {
            toast.add({
                type: "error",
                description: error.message || "Unable to update settings.",
            });
        } finally {
            setSaving(false);
        }
    }

    const fields = [
        {
            name: "email",
            label: "Email Address",
            placeholder: "contact@example.com",
            icon: Mail,
            type: "email",
        },
        {
            name: "phone",
            label: "Phone Number",
            placeholder: "+91 98765 43210",
            icon: Phone,
            type: "tel",
        },
    ];

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-7">
            <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-2"
            >
                <p className="text-xs font-semibold uppercase tracking-widest text-secondary-text">
                    Administration / Settings
                </p>

                <h1 className="font-serif text-2xl font-semibold text-primary-text sm:text-3xl">
                    Contact Settings
                </h1>

                <p className="text-sm text-muted-foreground">
                    Manage your institute's contact information.
                </p>
            </motion.section>

            <section className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-muted">
                        <Settings2 size={19} />
                    </div>

                    <div>
                        <h2 className="font-semibold text-primary-text">
                            Contact Information
                        </h2>
                        <p className="text-xs text-muted-foreground">
                            Update your public contact details.
                        </p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex min-h-48 items-center justify-center text-sm text-muted-foreground">
                        Loading settings...
                    </div>
                ) : (
                    <form onSubmit={handleSave} className="space-y-6 p-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            {fields.map((field) => {
                                const Icon = field.icon;

                                return (
                                    <div key={field.name} className="space-y-2">
                                        <label
                                            htmlFor={field.name}
                                            className="text-sm font-medium"
                                        >
                                            {field.label}
                                        </label>

                                        <div className="relative">
                                            <Icon
                                                size={17}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                            />

                                            <Input
                                                id={field.name}
                                                type={field.type}
                                                value={form[field.name] || ""}
                                                onChange={(event) =>
                                                    updateField(field.name, event.target.value)
                                                }
                                                placeholder={field.placeholder}
                                                className="pl-10"
                                                maxLength={field.name === "email" ? 254 : 30}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="space-y-2">
                            <label
                                htmlFor="address"
                                className="flex items-center gap-2 text-sm font-medium"
                            >
                                <MapPin size={16} />
                                Institute Address
                            </label>

                            <Textarea
                                id="address"
                                value={form.address || ""}
                                onChange={(event) =>
                                    updateField("address", event.target.value)
                                }
                                placeholder="Enter your complete institute address..."
                                rows={4}
                                maxLength={1000}
                                className="resize-none"
                            />
                        </div>

                        <div className="flex justify-end border-t border-border pt-5">
                            <Button type="submit" disabled={saving}>
                                <Save size={16} />
                                {saving ? "Saving..." : "Save Changes"}
                            </Button>
                        </div>
                    </form>
                )}
            </section>
        </div>
    );
}
