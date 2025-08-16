import React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Menu,
  X,
  Sparkles,
  Calendar,
  ShoppingBag,
  Users,
  Shield,
  Gamepad2,
  MessagesSquare,
  ArrowRight,
  Star,
  Heart,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Events", href: "#events" },
  { label: "Community", href: "#community" },
  { label: "Shop", href: "#shop" },
  { label: "Contact", href: "#contact" },
];

const features = [
  {
    icon: <Gamepad2 className="w-6 h-6" />,
    title: "Immersive Gameplay",
    desc: "Tuned economy, realistic scripts, and low latency for smooth sessions.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Fair & Secure",
    desc: "Active moderation, clear rules, and anti-cheat to keep it balanced.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Thriving Community",
    desc: "Welcoming players, weekly events, and creative roleplay arcs.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Custom Content",
    desc: "Unique vehicles, jobs, and cosmetics you won’t find anywhere else.",
  },
];

const mockEvents = [
  {
    title: "Cloud 9 Runners Night",
    date: "July 25, 2025 • 6:00 PM CST",
    tag: "Featured",
    blurb:
      "Street sprint brackets, live DJ, and charity pot. Register your crew now.",
  },
  {
    title: "Operation Skyline (LEO)",
    date: "Every Saturday • 8:00 PM CST",
    tag: "LEO",
    blurb: "Coordinated patrols, K9 demos, and air support drills.",
  },
  {
    title: "Creator Showcase",
    date: "First Friday • 7:30 PM CST",
    tag: "Community",
    blurb: "Clips, screenshots, and live mini-comps with prizes.",
  },
];

const shopItems = [
  {
    name: "Cloud 9 Tee — Purple Fade",
    price: "$28",
    note: "Premium cotton • Limited drop",
  },
  { name: "FRP Cuban Link Chain", price: "$65", note: "Iced, adjustable length" },
  { name: "Sticker Pack v2", price: "$9", note: "6 matte die-cuts" },
];

function Container({ children }) {
  return <div className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8">{children}</div>;
}

function Glow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full blur-3xl opacity-20 bg-purple-500" />
      <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full blur-3xl opacity-20 bg-fuchsia-500" />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40 border-b border-white/10">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-gradient-to-tr from-purple-500 to-fuchsia-500 grid place-items-center shadow-md">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold text-white tracking-wide">Cloud 9</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-white/80 hover:text-white transition"
              >
                {n.label}
              </a>
            ))}
            <Button asChild className="rounded-2xl" size="sm">
              <a href="https://discord.gg/example" target="_blank" rel="noopener noreferrer">
                Join Discord
              </a>
            </Button>
          </nav>
          <button
            className="md:hidden p-2 rounded-xl border border-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </Container>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/70">
          <Container>
            <div className="flex flex-col py-3">
              {navItems.map((n) => (
                <a key={n.href} href={n.href} className="py-2 text-white/90">
                  {n.label}
                </a>
              ))}
              <Button asChild className="mt-2 rounded-2xl">
                <a href="https://discord.gg/example" target="_blank" rel="noopener noreferrer">
                  Join Discord
                </a>
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950">
      <Glow />
      <Container>
        <div className="grid lg:grid-cols-2 gap-10 py-20 md:py-28 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Badge className="bg-white/10 hover:bg-white/10 text-white/90 border border-white/10 rounded-2xl">
              <span className="flex items-center gap-2"><Sparkles className="w-4 h-4"/> Welcome to Cloud 9</span>
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
              Play. Create. Elevate.
            </h1>
            <p className="text-white/80 max-w-xl">
              Cloud 9 is your hub for premium roleplay, events, and creator collabs.
              Built with performance-first tech, powered by a friendly community.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button className="rounded-2xl">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="secondary" className="rounded-2xl border border-white/10 bg-white/5 text-white">
                Learn More
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-white/80">
                <Star className="w-5 h-5" />
                <span>4.9 community rating</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Heart className="w-5 h-5" />
                <span>10k+ sessions hosted</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-[16/10] rounded-3xl bg-white/5 border border-white/10 shadow-xl overflow-hidden">
              <div className="h-full w-full grid place-items-center">
                <div className="text-center p-8">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-2xl bg-gradient-to-tr from-purple-500 to-fuchsia-500 grid place-items-center shadow">
                    <Sparkles className="h-7 w-7 text-white" />
                  </div>
                  <p className="text-white/80">
                    Drop in your trailer or screenshots here later.
                  </p>
                  <p className="text-white/60 text-sm">(Placeholder media frame)</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function Features() {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-slate-950 to-black">
      <Container>
        <div className="mb-10 md:mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Why Cloud 9?</h2>
          <p className="text-white/70 mt-3">Everything you need to start strong and stay inspired.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <Card className="bg-white/[0.04] border-white/10 rounded-2xl">
                <CardHeader>
                  <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center text-white">
                    {f.icon}
                  </div>
                  <CardTitle className="text-white mt-3">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/70 text-sm">{f.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ... rest unchanged until Footer

function Footer() {
  return (
    <footer className="relative py-10 border-t border-white/10 bg-black">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white/80">
            <div className="h-7 w-7 rounded-xl bg-gradient-to-tr from-purple-500 to-fuchsia-500 grid place-items-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm">© {new Date().getFullYear()} Cloud 9. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4 text-white/60 text-sm">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Status</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default function Cloud9Site() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Nav />
      <Hero />
      <Features />
      <Events />
      <Community />
      <Shop />
      <Contact />
      <Footer />
    </div>
  );
}
