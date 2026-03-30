import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/ScrollToTop";
import NotFound from "@/pages/not-found";
import { PinnedProvider } from "@/context/pinned-context";

import Home from "@/pages/Home";
import Services from "@/pages/Services";
import CategoryDetail from "@/pages/CategoryDetail";
import GetHelp from "@/pages/GetHelp";
import Contact from "@/pages/Contact";
import Status from "@/pages/Status";
import SubmitBusiness from "@/pages/SubmitBusiness";
import MySaved from "@/pages/MySaved";
import Survey from "@/pages/Survey";
import ReportBug from "@/pages/ReportBug";
import BugLeaderboard from "@/pages/BugLeaderboard";
import Calendar from "@/pages/Calendar";
import Deals from "@/pages/Deals";
import ReportCrime from "@/pages/ReportCrime";
import Jobs from "@/pages/Jobs";
import RequestFeature from "@/pages/RequestFeature";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/services/:category" component={CategoryDetail} />
        <Route path="/get-help" component={GetHelp} />
        <Route path="/contact" component={Contact} />
        <Route path="/status" component={Status} />
        <Route path="/submit-business" component={SubmitBusiness} />
        <Route path="/my-saved" component={MySaved} />
        <Route path="/survey" component={Survey} />
        <Route path="/calendar" component={Calendar} />
        <Route path="/deals" component={Deals} />
        <Route path="/report-bug" component={ReportBug} />
        <Route path="/report-crime" component={ReportCrime} />
        <Route path="/jobs" component={Jobs} />
        <Route path="/request" component={RequestFeature} />
        <Route path="/bug-leaderboard" component={BugLeaderboard} />
        <Route path="/admin" component={AdminLogin} />
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <PinnedProvider>
          <Toaster />
          <Router />
        </PinnedProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
