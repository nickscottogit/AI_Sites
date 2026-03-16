import { useState, useMemo } from "react";
import { Shell } from "@/components/layout/Shell";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { EVENT_CALENDARS, type Event, type EventCalendar } from "@shared/schema";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  X,
  Bell,
  CheckCircle2,
  User,
  Building2,
  DollarSign,
} from "lucide-react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function formatDate(dateStr: string) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

export default function Calendar() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showReminder, setShowReminder] = useState(false);
  const [reminderSent, setReminderSent] = useState(false);
  const [enabledCalendars, setEnabledCalendars] = useState<Set<string>>(
    new Set(Object.keys(EVENT_CALENDARS))
  );

  const [reminderForm, setReminderForm] = useState({
    name: "",
    email: "",
    phone: "",
    reminderType: "email" as "email" | "text",
  });

  const { toast } = useToast();

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const reminderMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/event-reminders", data);
      return res.json();
    },
    onSuccess: () => {
      setReminderSent(true);
      toast({ title: "Reminder set!", description: "We'll notify you before this event." });
    },
    onError: (err: any) => {
      toast({ title: "Error", description: err.message || "Failed to set reminder", variant: "destructive" });
    },
  });

  const toggleCalendar = (cal: string) => {
    setEnabledCalendars((prev) => {
      const next = new Set(prev);
      if (next.has(cal)) next.delete(cal);
      else next.add(cal);
      return next;
    });
  };

  const filteredEvents = useMemo(() => {
    return events.filter((e) => enabledCalendars.has(e.calendar));
  }, [events, enabledCalendars]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, Event[]> = {};
    for (const evt of filteredEvents) {
      if (!map[evt.date]) map[evt.date] = [];
      map[evt.date].push(evt);
    }
    return map;
  }, [filteredEvents]);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const goToToday = () => {
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push(d);
  }

  const handleEventClick = (evt: Event) => {
    setSelectedEvent(evt);
    setShowReminder(false);
    setReminderSent(false);
    setReminderForm({ name: "", email: "", phone: "", reminderType: "email" });
  };

  const submitReminder = () => {
    if (!selectedEvent) return;
    reminderMutation.mutate({
      eventId: selectedEvent.id,
      name: reminderForm.name,
      email: reminderForm.reminderType === "email" ? reminderForm.email : "",
      phone: reminderForm.reminderType === "text" ? reminderForm.phone : "",
      reminderType: reminderForm.reminderType,
    });
  };

  return (
    <Shell>
      <div className="flex flex-1 overflow-hidden">
        <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${selectedEvent ? "lg:mr-0" : ""}`}>
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-6">
            <div className="flex items-center gap-3 mb-6">
              <CalendarDays className="w-8 h-8 text-primary" />
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Community Calendar
              </h1>
            </div>
            <p className="text-muted-foreground text-lg mb-6">
              Upcoming events, meetings, and programs in Cambridge. Click any event for details.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {(Object.entries(EVENT_CALENDARS) as [EventCalendar, { label: string; color: string }][]).map(
                ([key, { label, color }]) => {
                  const enabled = enabledCalendars.has(key);
                  return (
                    <button
                      key={key}
                      data-testid={`toggle-calendar-${key}`}
                      onClick={() => toggleCalendar(key)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-all ${
                        enabled
                          ? "border-transparent text-white"
                          : "border-border bg-card text-muted-foreground opacity-50"
                      }`}
                      style={enabled ? { backgroundColor: color } : {}}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      {label}
                    </button>
                  );
                }
              )}
            </div>

            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-border">
                <button
                  onClick={prevMonth}
                  data-testid="btn-prev-month"
                  className="p-2 rounded-xl hover:bg-muted transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-xl font-bold text-foreground">
                    {MONTHS[currentMonth]} {currentYear}
                  </h2>
                  <button
                    onClick={goToToday}
                    data-testid="btn-today"
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    Today
                  </button>
                </div>
                <button
                  onClick={nextMonth}
                  data-testid="btn-next-month"
                  className="p-2 rounded-xl hover:bg-muted transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-7">
                {DAYS.map((d) => (
                  <div key={d} className="py-2 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-border">
                    {d}
                  </div>
                ))}
              </div>

              {isLoading ? (
                <div className="h-[500px] flex items-center justify-center">
                  <div className="animate-pulse text-muted-foreground">Loading events...</div>
                </div>
              ) : (
                <div className="grid grid-cols-7">
                  {calendarDays.map((day, idx) => {
                    if (day === null) {
                      return <div key={`empty-${idx}`} className="min-h-[100px] sm:min-h-[120px] border-b border-r border-border bg-muted/30" />;
                    }

                    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                    const dayEvents = eventsByDate[dateStr] || [];
                    const isToday = dateStr === todayStr;
                    const isPast = dateStr < todayStr;

                    return (
                      <div
                        key={dateStr}
                        className={`min-h-[100px] sm:min-h-[120px] border-b border-r border-border p-1 sm:p-1.5 transition-colors ${
                          isToday ? "bg-primary/5" : isPast ? "bg-muted/20" : "bg-card hover:bg-muted/10"
                        }`}
                      >
                        <div className={`text-right text-sm font-medium mb-0.5 ${
                          isToday
                            ? "text-primary"
                            : isPast
                            ? "text-muted-foreground/50"
                            : "text-foreground"
                        }`}>
                          {isToday ? (
                            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                              {day}
                            </span>
                          ) : (
                            day
                          )}
                        </div>
                        <div className="space-y-0.5">
                          {dayEvents.slice(0, 3).map((evt) => (
                            <button
                              key={evt.id}
                              data-testid={`event-${evt.id}`}
                              onClick={() => handleEventClick(evt)}
                              className={`w-full text-left px-1.5 py-0.5 rounded text-[11px] sm:text-xs font-medium truncate transition-opacity hover:opacity-80 ${
                                selectedEvent?.id === evt.id ? "ring-2 ring-foreground/30" : ""
                              }`}
                              style={{
                                backgroundColor: evt.color + "20",
                                color: evt.color,
                                borderLeft: `3px solid ${evt.color}`,
                              }}
                            >
                              {evt.title}
                            </button>
                          ))}
                          {dayEvents.length > 3 && (
                            <div className="text-[10px] text-muted-foreground font-medium pl-1">
                              +{dayEvents.length - 3} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {selectedEvent && (
          <div className="w-full lg:w-[420px] shrink-0 border-l border-border bg-card overflow-y-auto fixed inset-0 lg:relative z-40 lg:z-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 border-b border-border bg-card">
              <h2 className="font-display text-lg font-bold text-foreground truncate pr-2">Event Details</h2>
              <button
                onClick={() => setSelectedEvent(null)}
                data-testid="btn-close-panel"
                className="p-2 rounded-xl hover:bg-muted transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div>
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold text-white mb-3"
                  style={{ backgroundColor: selectedEvent.color }}
                >
                  {EVENT_CALENDARS[selectedEvent.calendar as EventCalendar]?.label || selectedEvent.calendar}
                </span>
                <h3 className="font-display text-2xl font-bold text-foreground leading-tight">
                  {selectedEvent.title}
                </h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CalendarDays className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">{formatDate(selectedEvent.date)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-foreground">
                    {selectedEvent.startTime}
                    {selectedEvent.endTime ? ` — ${selectedEvent.endTime}` : ""}
                  </p>
                </div>
                {selectedEvent.location && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">{selectedEvent.location}</p>
                      {selectedEvent.address && (
                        <p className="text-sm text-muted-foreground">{selectedEvent.address}</p>
                      )}
                    </div>
                  </div>
                )}
                {selectedEvent.organizer && (
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground">{selectedEvent.organizer}</p>
                  </div>
                )}
                {selectedEvent.cost && (
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground">{selectedEvent.cost}</p>
                  </div>
                )}
              </div>

              <div className="border-t border-border pt-4">
                <p className="text-muted-foreground leading-relaxed">{selectedEvent.description}</p>
              </div>

              {selectedEvent.link && (
                <a
                  href={selectedEvent.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center px-4 py-2.5 rounded-xl border-2 border-border text-foreground font-semibold hover:bg-muted transition-colors"
                >
                  Visit Website
                </a>
              )}

              <div className="border-t border-border pt-4">
                {reminderSent ? (
                  <div className="text-center py-4">
                    <CheckCircle2 className="w-10 h-10 text-green-500 mx-auto mb-3" />
                    <p className="font-display font-bold text-lg text-foreground mb-1">Reminder Set!</p>
                    <p className="text-sm text-muted-foreground">
                      We'll remind you about this event via {reminderForm.reminderType === "email" ? "email" : "text"}.
                    </p>
                  </div>
                ) : !showReminder ? (
                  <button
                    onClick={() => setShowReminder(true)}
                    data-testid="btn-remind-me"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-base hover:bg-primary/90 transition-colors"
                  >
                    <Bell className="w-5 h-5" />
                    Remind Me
                  </button>
                ) : (
                  <div className="space-y-4">
                    <h4 className="font-display font-bold text-foreground flex items-center gap-2">
                      <Bell className="w-4 h-4 text-primary" />
                      Set a Reminder
                    </h4>

                    <div>
                      <label className="text-sm font-semibold text-foreground mb-1 block">Your Name *</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          value={reminderForm.name}
                          onChange={(e) => setReminderForm({ ...reminderForm, name: e.target.value })}
                          placeholder="Your name"
                          data-testid="input-reminder-name"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-foreground mb-2 block">How should we remind you?</label>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setReminderForm({ ...reminderForm, reminderType: "email" })}
                          data-testid="btn-reminder-email"
                          className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-colors ${
                            reminderForm.reminderType === "email"
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border text-muted-foreground hover:border-primary/30"
                          }`}
                        >
                          Email
                        </button>
                        <button
                          onClick={() => setReminderForm({ ...reminderForm, reminderType: "text" })}
                          data-testid="btn-reminder-text"
                          className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-colors ${
                            reminderForm.reminderType === "text"
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border text-muted-foreground hover:border-primary/30"
                          }`}
                        >
                          Text Message
                        </button>
                      </div>
                    </div>

                    {reminderForm.reminderType === "email" ? (
                      <div>
                        <label className="text-sm font-semibold text-foreground mb-1 block">Email Address *</label>
                        <input
                          type="email"
                          value={reminderForm.email}
                          onChange={(e) => setReminderForm({ ...reminderForm, email: e.target.value })}
                          placeholder="you@example.com"
                          data-testid="input-reminder-email"
                          className="w-full px-4 py-2.5 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-sm"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="text-sm font-semibold text-foreground mb-1 block">Phone Number *</label>
                        <input
                          type="tel"
                          value={reminderForm.phone}
                          onChange={(e) => setReminderForm({ ...reminderForm, phone: e.target.value })}
                          placeholder="(410) 555-1234"
                          data-testid="input-reminder-phone"
                          className="w-full px-4 py-2.5 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-sm"
                        />
                      </div>
                    )}

                    <button
                      onClick={submitReminder}
                      disabled={
                        reminderMutation.isPending ||
                        !reminderForm.name ||
                        (reminderForm.reminderType === "email" && !reminderForm.email) ||
                        (reminderForm.reminderType === "text" && !reminderForm.phone)
                      }
                      data-testid="btn-submit-reminder"
                      className="w-full py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                      {reminderMutation.isPending ? "Setting Reminder..." : "Set Reminder"}
                    </button>
                    <button
                      onClick={() => setShowReminder(false)}
                      className="w-full py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
