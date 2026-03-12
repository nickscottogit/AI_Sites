import { useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { useStatusLookup } from "@/hooks/use-requests";
import { STATUS_LABELS, CATEGORY_LABELS, type RequestStatus, type Category } from "@shared/schema";
import { Search, Loader2, AlertCircle } from "lucide-react";
import { format } from "date-fns";

export default function Status() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const { mutate, data, isPending, error, isSuccess } = useStatusLookup();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    mutate({ name, phone });
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'new': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'in-review': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'referred': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'waiting': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'closed': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <Shell>
      <div className="flex-1 flex flex-col items-center py-20 px-4">
        <div className="max-w-xl w-full">
          <div className="text-center mb-10">
            <h1 className="font-display text-4xl font-bold text-foreground mb-4">Check Request Status</h1>
            <p className="text-lg text-muted-foreground">
              Enter your information below to check the status of a request you previously submitted.
            </p>
          </div>

          <form onSubmit={handleSearch} className="bg-card border border-border p-6 md:p-8 rounded-3xl shadow-sm mb-8">
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Full Name</label>
                <input 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                  placeholder="Enter the name used on the request"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Phone Number</label>
                <input 
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                  placeholder="Enter the phone number used"
                />
              </div>
            </div>
            <button 
              type="submit"
              disabled={isPending || !name || !phone}
              className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-bold shadow-md hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none transition-all flex justify-center items-center gap-2"
            >
              {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
              Find My Request
            </button>
          </form>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 text-destructive p-6 rounded-2xl flex flex-col items-center text-center">
              <AlertCircle className="w-8 h-8 mb-2 opacity-80" />
              <h3 className="font-bold text-lg mb-1">No Record Found</h3>
              <p className="text-sm opacity-80">{error.message}</p>
              <p className="text-sm opacity-80 mt-2">Make sure you entered the exact name and phone number from your original submission.</p>
            </div>
          )}

          {isSuccess && data && (
            <div className="space-y-4">
              <h3 className="font-display font-bold text-xl text-foreground px-2">Found {data.length} Request(s)</h3>
              {data.map((req, i) => (
                <div key={i} className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full border ${getStatusColor(req.status)}`}>
                        {STATUS_LABELS[req.status as RequestStatus] || req.status}
                      </span>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      Submitted on<br/>
                      <span className="font-medium text-foreground">
                        {req.createdAt ? format(new Date(req.createdAt), "MMM d, yyyy") : "Unknown"}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-bold text-lg mb-1">{CATEGORY_LABELS[req.category as Category]}</h4>
                  <p className="text-muted-foreground text-sm line-clamp-2">{req.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
