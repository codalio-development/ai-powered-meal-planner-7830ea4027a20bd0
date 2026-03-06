import React from "react";
import { Button, Card, CardBody, CardHeader, Chip, Input, Select, SelectItem, Tab, Tabs } from "@heroui/react";
import { Link } from "react-router-dom";

export default function Mealplanner() {
    const [calories, setCalories] = React.useState("");
    const [diet, setDiet] = React.useState("");
    const [servings, setServings] = React.useState("");
    const [cuisine, setCuisine] = React.useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4">
      <Tabs
      classNames={{
      tabList: "bg-[var(--color-background)]/60 rounded-xl p-1",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}
      >
      <Tab key="overview" title="Overview">
      <div className="p-4 rounded-xl">
      <p className="text-[var(--color-text)] text-sm">A snapshot of your planning tools.</p>
      </div>
      </Tab>
      <Tab key="generate" title={<span className="text-[var(--color-text)]">Generate</span>}>
      <div className="p-4 rounded-xl flex items-center justify-between">
      <p className="text-[var(--color-text)] text-sm">Create a new weekly plan.</p>
      <Link to="/meal-planner/generate">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open generator</Button>
      </Link>
      </div>
      </Tab>
      <Tab key="myplans" title={<span className="text-[var(--color-text)]">My Plans</span>}>
      <div className="p-4 rounded-xl flex items-center justify-between">
      <p className="text-[var(--color-text)] text-sm">View and manage saved plans.</p>
      <Link to="/meal-planner/my-plans">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">View plans</Button>
      </Link>
      </div>
      </Tab>
      </Tabs>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 border-b border-[var(--color-border)]">
      <h3 className="text-[var(--color-text)] font-semibold">Quick generate</h3>
      </CardHeader>
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input
      label="Calories per day"
      labelPlacement="outside-top"
      value={calories}
      onValueChange={setCalories}
      placeholder="e.g., 2200"
      classNames={{
      inputWrapper: "input-focus-primary rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      />
      <Select
      label="Diet"
      selectedKeys={diet ? [diet] : []}
      onSelectionChange={(keys) => setDiet(Array.from(keys)[0] || "")}
      classNames={{
      trigger: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] h-12",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      <SelectItem key="balanced">Balanced</SelectItem>
      <SelectItem key="keto">Keto</SelectItem>
      <SelectItem key="vegan">Vegan</SelectItem>
      <SelectItem key="vegetarian">Vegetarian</SelectItem>
      </Select>
      <Select
      label="Servings"
      selectedKeys={servings ? [servings] : []}
      onSelectionChange={(keys) => setServings(Array.from(keys)[0] || "")}
      classNames={{
      trigger: "rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] h-12",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      <SelectItem key="1">1</SelectItem>
      <SelectItem key="2">2</SelectItem>
      <SelectItem key="4">4</SelectItem>
      <SelectItem key="6">6</SelectItem>
      </Select>
      <Input
      label="Cuisine focus (optional)"
      labelPlacement="outside-top"
      value={cuisine}
      onValueChange={setCuisine}
      placeholder="e.g., Mediterranean"
      classNames={{
      inputWrapper: "input-focus-primary rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      />
      <div className="md:col-span-2 flex items-center justify-between mt-2">
      <div className="flex gap-2 flex-wrap">
      <Chip size="sm" variant="flat" className="bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Balanced</Chip>
      <Chip size="sm" variant="flat" className="bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">High protein</Chip>
      <Chip size="sm" variant="flat" className="bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Budget</Chip>
      </div>
      <Button onPress={() => {}} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] font-semibold px-6">Generate</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5 border-b border-[var(--color-border)]">
      <h3 className="text-[var(--color-text)] font-semibold">Tips</h3>
      </CardHeader>
      <CardBody className="p-5 space-y-3 text-sm">
      <p className="text-[var(--color-text)]/80">Use “Servings” to plan for families or batch cooking.</p>
      <p className="text-[var(--color-text)]/80">Pick a diet to guide macros and ingredients.</p>
      <p className="text-[var(--color-text)]/80">Add a cuisine to personalize variety.</p>
      </CardBody>
      </Card>
      </div>
      </section>

  <section className="w-full">
      <div className="flex items-center justify-between mb-2">
      <h2 className="text-[var(--color-text)] text-2xl font-bold">My recent plans</h2>
      <Link to="/meal-planner/my-plans">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">View all</Button>
      </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1,2,3].map((i) => (
      <Card key={i} className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition">
      <CardHeader className="p-5 border-b border-[var(--color-border)]">
      <h3 className="text-[var(--color-text)] font-semibold">Week {i}</h3>
      </CardHeader>
      <CardBody className="p-5 text-sm">
      <p className="text-[var(--color-text)]/80">7-day plan • 3 meals/day • ~2100 kcal</p>
      <div className="mt-4">
      <Link to="/meal-planner/plan-detail">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] w-full">Open</Button>
      </Link>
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
