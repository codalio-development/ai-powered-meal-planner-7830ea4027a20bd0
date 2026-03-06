import React, { useEffect, useState } from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Input, Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Badge, Switch, Tooltip, Chip } from "@heroui/react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { HomeIcon, CalendarIcon, MagnifyingGlassIcon, BellIcon, UserCircleIcon, FireIcon, BookmarkIcon, Cog6ToothIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/meal-planner", label: "Meal Planner", icon: CalendarIcon },
  { to: "/explore-recipes", label: "Explore", icon: MagnifyingGlassIcon },
  { to: "/shopping-list", label: "Shopping List", icon: BookmarkIcon },
  { to: "/profile", label: "Profile", icon: UserCircleIcon }
];

export default function Layout({ children }) {
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [isLight, setIsLight] = useState(false);
  const [notifCount] = useState(3);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", isLight ? "light" : "dark");
  }, [isLight]);

  const handleThemeToggle = (val) => {
    setIsLight(val);
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex">
      {/* Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-72 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md">
        <div className="flex items-center gap-2 px-6 py-5 border-b border-[var(--color-border)]">
          <div className="w-8 h-8 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
            <FireIcon className="w-5 h-5 text-[var(--color-primary)]" />
          </div>
          <span className="text-[var(--color-text)] font-semibold text-lg">AI-Powered Meal Planner</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className="flex items-center gap-3 px-3 py-2 rounded-xl text-[var(--color-text)] hover:bg-[var(--color-primary)]/10 transition-colors" activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
              <item.icon className="w-5 h-5 text-[var(--color-text)]" />
              <span className="text-[var(--color-text)] text-sm font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="px-4 pb-4 pt-2 border-t border-[var(--color-border)]">
          <div className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
            <p className="text-[var(--color-text)] text-sm font-medium">Pro tip</p>
            <p className="text-[var(--color-text)]/80 text-xs mt-1">Use the Meal Planner to auto-generate your week in seconds.</p>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header Bar */}
        <Navbar maxWidth="full" className="sticky top-0 z-40 px-4 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
          <NavbarContent justify="start" className="gap-3">
            <NavbarBrand className="md:hidden">
              <Link to="/" className="flex items-center gap-2">
                <FireIcon className="w-5 h-5 text-[var(--color-primary)]" />
                <span className="text-[var(--color-text)] font-semibold text-base">AI-Powered Meal Planner</span>
              </Link>
            </NavbarBrand>
            <NavbarItem className="hidden sm:flex">
              <Input
                value={query}
                onValueChange={setQuery}
                placeholder="Search recipes, plans..."
                classNames={{
                  inputWrapper: "input-focus-primary rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]",
                  input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
                  label: "text-[var(--color-text)]"
                }}
                startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
              />
            </NavbarItem>
          </NavbarContent>

          <NavbarContent justify="end" className="items-center gap-3">
            <NavbarItem className="hidden sm:flex">
              <Switch
                size="md"
                isSelected={isLight}
                onValueChange={handleThemeToggle}
                thumbIcon={({isSelected, className}) => (
                  isSelected ? <SunIcon className={className + ' text-[var(--color-text)]'} /> : <MoonIcon className={className + ' text-[var(--color-text)]'} />
                )}
                classNames={{ base: "px-0" }}
              >
                <span className="text-[var(--color-text)] text-xs ml-2">{isLight ? 'Light' : 'Dark'}</span>
              </Switch>
            </NavbarItem>

            <NavbarItem>
              <Dropdown>
                <DropdownTrigger>
                  <Button isIconOnly radius="sm" className="relative bg-[var(--color-surface)] border border-[var(--color-border)]">
                    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
                    <Badge content={notifCount.toString()} color="danger" className="absolute -top-1 -right-1" />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="Notifications"
                  classNames={{
                    base: "bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] rounded-xl min-w-[240px]",
                    item: "text-[var(--color-text)] data-[hover=true]:bg-[var(--color-primary)]/10"
                  }}
                >
                  <DropdownItem key="n1" className="text-[var(--color-text)]">Your plan is ready</DropdownItem>
                  <DropdownItem key="n2" className="text-[var(--color-text)]">3 new recipe matches</DropdownItem>
                  <DropdownItem key="n3" className="text-[var(--color-text)]">Shopping list updated</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </NavbarItem>

            <NavbarItem>
              <Dropdown>
                <DropdownTrigger>
                  <Button className="px-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl">
                    <div className="flex items-center gap-2">
                      <Avatar name="AI" size="sm" className="w-7 h-7" />
                      <Cog6ToothIcon className="w-4 h-4 text-[var(--color-text)]" />
                    </div>
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="User Menu"
                  classNames={{
                    base: "bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] rounded-xl min-w-[200px]",
                    item: "text-[var(--color-text)] data-[hover=true]:bg-[var(--color-primary)]/10"
                  }}
                >
                  <DropdownItem key="profile" className="text-[var(--color-text)]">
                    <Link to="/profile" className="text-[var(--color-text)]">Profile</Link>
                  </DropdownItem>
                  <DropdownItem key="settings" className="text-[var(--color-text)]">
                    <Link to="/profile/settings" className="text-[var(--color-text)]">Settings</Link>
                  </DropdownItem>
                  <DropdownItem key="logout" className="text-[var(--color-text)]">Logout</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </NavbarItem>
          </NavbarContent>
        </Navbar>

        {/* Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
