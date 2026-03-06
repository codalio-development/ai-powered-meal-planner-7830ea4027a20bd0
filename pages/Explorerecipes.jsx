import React from "react";
import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Input } from "@heroui/react";

export default function Explorerecipes() {
    const [search, setSearch] = React.useState("");
    const [selected, setSelected] = React.useState(new Set());
    const filters = ["Quick", "High protein", "Vegetarian", "Low carb", "30-min", "Kid friendly"];
    const toggleFilter = (name) => {
      const next = new Set(selected);
      if (next.has(name)) next.delete(name); else next.add(name);
      setSelected(next);
    };
    const clearFilters = () => setSelected(new Set());
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3 w-full">
      <Input
      label="Search recipes"
      labelPlacement="outside-top"
      value={search}
      onValueChange={setSearch}
      placeholder="e.g., spicy tofu bowl, quick pasta, gluten-free dessert"
      classNames={{
      inputWrapper: "input-focus-primary rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] px-6">Search</Button>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-1">
      {filters.map((f) => (
      <Chip
      key={f}
      onClick={() => toggleFilter(f)}
      variant="flat"
      className={selected.has(f) ? "bg-[var(--color-primary)]/25 text-[var(--color-primary)] cursor-pointer" : "bg-[var(--color-background)] text-[var(--color-text)]/80 cursor-pointer"}
      >
      <span className="text-[var(--color-text)]/90 mr-1">{f}</span>
      </Chip>
      ))}
      {selected.size > 0 && (
      <Button onPress={clearFilters} variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)] flex items-center gap-2">
      <XMarkIcon className="w-4 h-4 text-[var(--color-text)]" />
      Clear filters
      </Button>
      )}
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
  <div className="mb-4">
  <h2 className="text-[var(--color-text)] text-2xl font-bold">Recommended for you</h2>
  <p className="text-[var(--color-text)]/80 text-sm mt-1">Handpicked recipes based on your preferences.</p>
  </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {["Spicy tofu bowl","Mediterranean salad","Creamy mushroom pasta","Citrus glazed salmon","Hearty veggie chili","Berry yogurt parfait"].map((name, idx) => (
  <Card key={idx} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition">
  <CardHeader className="p-5 border-b border-[var(--color-border)]">
  <h3 className="text-[var(--color-text)] font-semibold">{name}</h3>
  </CardHeader>
  <CardBody className="p-5 text-sm">
  <p className="text-[var(--color-text)]/80">~30 min • 520 kcal</p>
  <div className="mt-4">
  <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] w-full">View recipe</Button>
  </div>
  </CardBody>
  </Card>
  ))}
  </div>
  </section>

      </div>
    </div>
  );
}
