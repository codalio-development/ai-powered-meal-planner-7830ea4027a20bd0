import React from "react";
import { AdjustmentsHorizontalIcon, BookmarkIcon, CheckIcon, ClockIcon, FireIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Input } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [heroQuery, setHeroQuery] = React.useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-secondary)]/20 rounded-2xl shadow-primary">
      <CardBody className="px-6 sm:px-10 py-12 flex flex-col items-center text-center gap-6">
      <span className="inline-flex items-center gap-2 bg-[var(--color-primary)]/15 text-[var(--color-primary)] rounded-full px-3 py-1">
      <Chip size="sm" variant="flat" className="bg-[var(--color-primary)]/20 text-[var(--color-primary)]">New</Chip>
      <span className="text-[var(--color-primary)] text-sm">Smarter meal planning</span>
      </span>
      <h1 className="text-[var(--color-text)] text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">Eat better with AI—personalized meal plans in minutes</h1>
      <p className="text-[var(--color-text)]/90 text-sm sm:text-base max-w-2xl">Tell us your goals and preferences. We’ll generate balanced weekly plans, curated recipes, and a ready-to-shop list—automatically.</p>
      <div className="w-full max-w-xl flex flex-col sm:flex-row gap-3 justify-center mt-2">
      <Input
      label="What do you feel like eating?"
      labelPlacement="outside-top"
      value={heroQuery}
      onValueChange={setHeroQuery}
      placeholder="e.g., high-protein vegetarian dinners"
      classNames={{
      inputWrapper: "input-focus-primary rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
      label: "text-[var(--color-text)]"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Link to="/meal-planner" className="w-full sm:w-auto">
      <Button className="w-full sm:w-auto rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] font-semibold px-6 py-3 hover:opacity-90 transition">Generate plan</Button>
      </Link>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
      <Chip variant="flat" className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]"><CheckIcon className="w-3.5 h-3.5 mr-1 text-[var(--color-secondary)]" />Personalized</Chip>
      <Chip variant="flat" className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]"><CheckIcon className="w-3.5 h-3.5 mr-1 text-[var(--color-accent)]" />Time-saving</Chip>
      <Chip variant="flat" className="rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)]"><CheckIcon className="w-3.5 h-3.5 mr-1 text-[var(--color-primary)]" />Budget-friendly</Chip>
      </div>
      </CardBody>
      </Card>
      </section>

  <section className="w-full">
      <div className="mb-4">
      <h2 className="text-[var(--color-text)] text-2xl font-bold">Why you’ll love it</h2>
      <p className="text-[var(--color-text)]/80 text-sm mt-1">Four ways we make eating well simpler and more enjoyable.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Personalization */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition">
      <CardHeader className="flex items-center gap-3 p-5">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-secondary)]/20 flex items-center justify-center">
      <AdjustmentsHorizontalIcon className="w-5 h-5 text-[var(--color-secondary)]" />
      </div>
      <h3 className="text-[var(--color-text)] font-semibold">Deep personalization</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <p className="text-[var(--color-text)]/80 text-sm">Diet choices, allergies, macros, cuisines—tune it all. Your plan, your way.</p>
      <div className="mt-3"><Chip size="sm" variant="flat" className="bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Adaptive</Chip></div>
      </CardBody>
      </Card>

      {/* Efficiency */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition">
      <CardHeader className="flex items-center gap-3 p-5">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-accent)]/20 flex items-center justify-center">
      <ClockIcon className="w-5 h-5 text-[var(--color-accent)]" />
      </div>
      <h3 className="text-[var(--color-text)] font-semibold">Saves hours</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <p className="text-[var(--color-text)]/80 text-sm">Auto-generate plans and lists. Spend less time planning, more time enjoying.</p>
      <div className="mt-3"><Chip size="sm" variant="flat" className="bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Fast</Chip></div>
      </CardBody>
      </Card>

      {/* Discovery */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition">
      <CardHeader className="flex items-center gap-3 p-5">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
      <FireIcon className="w-5 h-5 text-[var(--color-primary)]" />
      </div>
      <h3 className="text-[var(--color-text)] font-semibold">Discover tastes</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <p className="text-[var(--color-text)]/80 text-sm">Explore new recipes aligned to your goals with curated suggestions.</p>
      <div className="mt-3"><Chip size="sm" variant="flat" className="bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Curated</Chip></div>
      </CardBody>
      </Card>

      {/* Shopping */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition">
      <CardHeader className="flex items-center gap-3 p-5">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-secondary)]/20 flex items-center justify-center">
      <BookmarkIcon className="w-5 h-5 text-[var(--color-secondary)]" />
      </div>
      <h3 className="text-[var(--color-text)] font-semibold">Shop smarter</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <p className="text-[var(--color-text)]/80 text-sm">Get aisle-organized shopping lists and pantry-friendly swaps.</p>
      <div className="mt-3"><Chip size="sm" variant="flat" className="bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Organized</Chip></div>
      </CardBody>
      </Card>
      </div>
      </section>

  <section className="w-full">
      <div className="mb-4">
      <h2 className="text-[var(--color-text)] text-2xl font-bold">How it works</h2>
      <p className="text-[var(--color-text)]/80 text-sm mt-1">Three quick steps from preferences to plate.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Step 1 */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-3">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)]">1</Chip>
      <h3 className="text-[var(--color-text)] font-semibold">Set your preferences</h3>
      <p className="text-[var(--color-text)]/80 text-sm">Select diet, allergies, goals and cuisines. We’ll remember it all.</p>
      </CardBody>
      </Card>

      {/* Step 2 */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-3">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">2</Chip>
      <h3 className="text-[var(--color-text)] font-semibold">Generate a plan</h3>
      <p className="text-[var(--color-text)]/80 text-sm">Create a balanced weekly plan with portions, calories, and macros.</p>
      </CardBody>
      </Card>

      {/* Step 3 */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-3">
      <Chip size="sm" variant="flat" className="rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">3</Chip>
      <h3 className="text-[var(--color-text)] font-semibold">Shop and cook</h3>
      <p className="text-[var(--color-text)]/80 text-sm">One-tap shopping list + step-by-step recipes. Easy.</p>
      </CardBody>
      </Card>
      </div>
      </section>

  <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardBody className="p-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-center md:text-left">
      <h3 className="text-[var(--color-text)] text-xl font-semibold">Start your first plan in under 60 seconds</h3>
      <p className="text-[var(--color-text)]/80 text-sm mt-1">Answer a few quick questions and let AI do the rest.</p>
      </div>
      <Link to="/meal-planner">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] font-semibold px-6 py-3 hover:opacity-90 transition">Get started</Button>
      </Link>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
