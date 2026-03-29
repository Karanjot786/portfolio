"use client";

import { useState, use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Github, Copy, Check, ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { componentsData, getComponentBySlug } from "@/config/data/components";
import { trackEvent } from "@/lib/events";

type Params = Promise<{ slug: string }>;

export default function ComponentPage({ params }: { params: Params }) {
  const { slug } = use(params);
  const component = getComponentBySlug(slug);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("preview");

  if (!component) {
    notFound();
  }

  // Get next and previous components for navigation
  const currentIndex = componentsData.findIndex((c) => c.slug === slug);
  const prevComponent = currentIndex > 0 ? componentsData[currentIndex - 1] : null;
  const nextComponent = currentIndex < componentsData.length - 1 ? componentsData[currentIndex + 1] : null;

  const copyCode = async () => {
    await navigator.clipboard.writeText(component.code);
    trackEvent({
      name: "copy_component_code",
      properties: { component: component.slug },
    });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-5xl px-6">
        {/* Back link */}
        <Link
          href="/components"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Components
        </Link>

        {/* Header */}
        <header className="mt-8">
          {/* Category badge with animation */}
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Badge className="bg-primary/10 text-primary border-primary/50 transition-all hover:scale-110 cursor-default">
              {component.category}
            </Badge>
          </motion.div>

          <motion.h1
            className="mt-4 text-headline"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {component.name}
          </motion.h1>

          <motion.p
            className="mt-4 text-body-lg text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {component.description}
          </motion.p>

          {/* Tags with staggered animation */}
          <div className="mt-6 flex flex-wrap gap-2">
            {component.tags.map((tag, index) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.3 + index * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                <Badge
                  variant="secondary"
                  className="bg-secondary/50 transition-all hover:scale-110 hover:bg-secondary cursor-default"
                >
                  {tag}
                </Badge>
              </motion.div>
            ))}
          </div>

          {/* Actions with enhanced animations */}
          <motion.div
            className="mt-8 flex gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button onClick={copyCode} className="relative overflow-hidden">
                <motion.div
                  className="flex items-center"
                  animate={copied ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {copied ? (
                    <>
                      <motion.div
                        initial={{ rotate: 0, scale: 0 }}
                        animate={{ rotate: 360, scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <Check className="mr-2 h-4 w-4" />
                      </motion.div>
                      Copied!
                    </>
                  ) : (
                    <>
                      <motion.div whileHover={{ rotate: 15 }}>
                        <Copy className="mr-2 h-4 w-4" />
                      </motion.div>
                      Copy Code
                    </>
                  )}
                </motion.div>
              </Button>
            </motion.div>

            {component.github && (
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button variant="outline" asChild>
                  <a
                    href={component.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                  >
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                      <Github className="mr-2 h-4 w-4" />
                    </motion.div>
                    View Source
                  </a>
                </Button>
              </motion.div>
            )}
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                onClick={() => {
                  trackEvent({
                    name: "open_in_v0",
                    properties: { component: component.slug },
                  });
                  const prompt = encodeURIComponent(
                    `Build a React component called \"${component.name}\" with this behavior: ${component.description}.`
                  );
                  window.open(`https://v0.dev/chat?text=${prompt}`, "_blank", "noopener,noreferrer");
                }}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Open in v0
              </Button>
            </motion.div>
          </motion.div>
        </header>

        <Separator className="my-12" />

        {/* Preview / Code Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="usage">Usage</TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="mt-6">
            <div className="min-h-[300px] rounded-xl border border-border bg-card/50 p-8">
              <div className="flex items-center justify-center">
                {slug === "magnetic-button" && (
                  <MagneticButton strength={0.4}>
                    <Button size="lg" className="bg-primary text-primary-foreground hover:glow">
                      Hover & Move Around
                    </Button>
                  </MagneticButton>
                )}
                {slug === "text-reveal" && (
                  <div className="text-center">
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-4xl font-bold"
                    >
                      Hello, World!
                    </motion.h2>
                    <p className="mt-4 text-muted-foreground">
                      The text animates in on page load
                    </p>
                  </div>
                )}
                {slug === "gradient-card" && (
                  <div className="group relative overflow-hidden rounded-xl">
                    <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="gradient-border h-full w-full rounded-xl" />
                    </div>
                    <div className="relative rounded-xl border border-border bg-card p-6 transition-all group-hover:border-transparent">
                      <h3 className="text-lg font-semibold">Gradient Card</h3>
                      <p className="mt-2 text-muted-foreground">
                        Hover to see the gradient border
                      </p>
                    </div>
                  </div>
                )}
                {slug === "scroll-reveal" && (
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="rounded-xl border border-border bg-card p-6"
                  >
                    <h3 className="text-lg font-semibold">Scroll Reveal</h3>
                    <p className="mt-2 text-muted-foreground">
                      This content animates in when scrolled into view
                    </p>
                  </motion.div>
                )}
                {slug === "glow-button" && (
                  <Button className="bg-primary text-primary-foreground transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]">
                    Hover for Glow
                  </Button>
                )}
                {slug === "tilt-card" && (
                  <motion.div
                    className="cursor-pointer rounded-xl border border-border bg-card p-8"
                    whileHover={{ scale: 1.02 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <h3 className="text-lg font-semibold">3D Tilt Card</h3>
                    <p className="mt-2 text-muted-foreground">
                      Move your mouse to see the tilt effect
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="code" className="mt-6">
            <div className="relative rounded-xl border border-border bg-[#0d0d0d]">
              <div className="flex items-center justify-between border-b border-border px-4 py-2">
                <span className="text-sm text-muted-foreground">
                  {component.name.toLowerCase().replace(/ /g, "-")}.tsx
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyCode}
                  className="h-8"
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <pre className="max-h-[500px] overflow-auto p-4">
                <code className="text-sm text-foreground font-mono">
                  {component.code}
                </code>
              </pre>
            </div>
          </TabsContent>

          <TabsContent value="usage" className="mt-6">
            <div className="rounded-xl border border-border bg-[#0d0d0d]">
              <div className="border-b border-border px-4 py-2">
                <span className="text-sm text-muted-foreground">Example</span>
              </div>
              <pre className="p-4">
                <code className="text-sm text-foreground font-mono">
                  {component.usage}
                </code>
              </pre>
            </div>
          </TabsContent>
        </Tabs>

        {/* Installation */}
        {component.dependencies.length > 0 && (
          <section className="mt-12">
            <h2 className="text-title">Installation</h2>
            <p className="mt-4 text-muted-foreground">
              This component requires the following dependencies:
            </p>
            <div className="mt-4 rounded-xl border border-border bg-[#0d0d0d] p-4">
              <code className="text-sm text-foreground font-mono">
                npm install {component.dependencies.join(" ")}
              </code>
            </div>
          </section>
        )}

        {/* Props API */}
        <section className="mt-12">
          <h2 className="text-title">Props</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                    Prop
                  </th>
                  <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                    Type
                  </th>
                  <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                    Default
                  </th>
                  <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {component.props.map((prop) => (
                  <tr key={prop.name} className="border-b border-border/50">
                    <td className="py-3 font-mono text-sm text-primary">
                      {prop.name}
                    </td>
                    <td className="py-3 font-mono text-sm text-muted-foreground">
                      {prop.type}
                    </td>
                    <td className="py-3 font-mono text-sm text-muted-foreground">
                      {prop.default}
                    </td>
                    <td className="py-3 text-sm text-muted-foreground">
                      {prop.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Separator className="my-12" />

        {/* Navigation */}
        <div className="flex justify-between">
          <div>
            {prevComponent ? (
              <Link
                href={`/components/${prevComponent.slug}`}
                className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span className="text-sm">{prevComponent.name}</span>
              </Link>
            ) : (
              <Link
                href="/components"
                className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                All Components
              </Link>
            )}
          </div>
          <div>
            {nextComponent && (
              <Link
                href={`/components/${nextComponent.slug}`}
                className="group inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="text-sm">{nextComponent.name}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
