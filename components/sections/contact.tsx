"use client";

import { useState } from "react";
import { Mail, Copy, Check, Github, Linkedin, Download } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Heading, Text } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { socials } from "@/data/site";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SectionWrapper id="contact" className="text-center">
      <Reveal>
        <Heading>Let&apos;s Build Something Meaningful.</Heading>
        <Text variant="body" className="mx-auto mt-16 max-w-2xl">
          Whether it&apos;s AI, Data, Business Analytics or Product Engineering, I&apos;m always
          excited to solve meaningful problems.
        </Text>
      </Reveal>

      <Reveal delay={0.1} className="mt-48 flex flex-wrap items-center justify-center gap-16">
        <Button variant="primary" size="lg" onClick={() => window.open(`mailto:${socials.email}`)}>
          <Mail size={16} /> Send Email
        </Button>
        <Button variant="glass" size="lg" onClick={copyEmail}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied" : "Copy Email"}
        </Button>
        <Button variant="glass" size="lg" onClick={() => window.open(socials.github, "_blank")}>
          <Github size={16} /> GitHub
        </Button>
        <Button variant="glass" size="lg" onClick={() => window.open(socials.linkedin, "_blank")}>
          <Linkedin size={16} /> LinkedIn
        </Button>
        <Button variant="ghost" size="lg" onClick={() => window.open("/resume.pdf", "_blank")}>
          <Download size={16} /> Resume
        </Button>
      </Reveal>
    </SectionWrapper>
  );
}
