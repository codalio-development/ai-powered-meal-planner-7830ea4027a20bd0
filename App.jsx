
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Homedashboard from "./pages/Homedashboard";
import Homepreferences from "./pages/Homepreferences";
import Mealplanner from "./pages/Mealplanner";
import Mealplannergenerate from "./pages/Mealplannergenerate";
import Mealplannermyplans from "./pages/Mealplannermyplans";
import Mealplannerplandetail from "./pages/Mealplannerplandetail";
import Explorerecipes from "./pages/Explorerecipes";
import Explorerecipesbrowse from "./pages/Explorerecipesbrowse";
import Explorerecipedetail from "./pages/Explorerecipedetail";
import Exploremyrecipes from "./pages/Exploremyrecipes";
import Shoppinglist from "./pages/Shoppinglist";
import Profile from "./pages/Profile";
import Profilesettings from "./pages/Profilesettings";
import Profiledietarypreferences from "./pages/Profiledietarypreferences";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/home/dashboard" element={<Homedashboard />} />
      <Route path="/home/preferences" element={<Homepreferences />} />
      <Route path="/meal-planner" element={<Mealplanner />} />
      <Route path="/meal-planner/generate" element={<Mealplannergenerate />} />
      <Route path="/meal-planner/my-plans" element={<Mealplannermyplans />} />
      <Route path="/meal-planner/plan-detail" element={<Mealplannerplandetail />} />
      <Route path="/explore-recipes" element={<Explorerecipes />} />
      <Route path="/explore-recipes/browse" element={<Explorerecipesbrowse />} />
      <Route path="/explore-recipes/recipe-detail" element={<Explorerecipedetail />} />
      <Route path="/explore-recipes/my-recipes" element={<Exploremyrecipes />} />
      <Route path="/shopping-list" element={<Shoppinglist />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/settings" element={<Profilesettings />} />
      <Route path="/profile/dietary-preferences" element={<Profiledietarypreferences />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
