import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAdminMe, useAdminLogout } from "@/hooks/use-admin";
import { useRequests, useUpdateRequest } from "@/hooks/use-requests";
import { STATUS_LABELS, CATEGORY_LABELS, type RequestStatus, type Category, type Request } from "@shared/schema";
import { format } from "date-fns";
import { 
  LogOut, 
  Download, 
  Search, 
  Filter, 
  X, 
  Clock, 
  CheckCircle2,
  Inbox,
  AlertCircle
} from "lucide-react";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { data: user, isLoading: isUserLoading } = useAdminMe();
  const { mutate: logout } = useAdminLogout();
  
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  
  const { data: requests, isLoading: isRequestsLoading } = useRequests({
    category: filterCategory,
    status: filterStatus,
    search: search.length > 2 ? search : undefined // only search after 3 chars to save requests
  });
  
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);

  // Protection
  useEffect(() => {
    if (!isUserLoading && !user?.isAdmin) {
      setLocation("/admin");
    }
  }, [user, isUserLoading, setLocation]);

  const handleLogout = () => {
    logout(undefined, { onSuccess: () => setLocation("/admin") });
  };

  const handleExport = () => {
    window.open("/api/requests/export", "_blank");
  };

  if (isUserLoading || !user?.isAdmin) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">Verifying access...</div>;
  }

  // Quick stats
  const totalReqs = requests?.length || 0;
  const newReqs = requests?.filter(r => r.status === "new").length || 0;
  const inReviewReqs = requests?.filter(r => r.status === "in-review").length || 0;

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      {/* Admin Header */}
      <header className="bg-card border-b border-border sticky top-0 z-30">
        <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between max-w-[1600px] mx-auto w-full">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold text-sm">
              AD
            </div>
            <span className="font-display font-bold text-lg text-foreground">Help Desk Admin</span>
          </div>
          <button 
            onClick={handleLogout}
            className="text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-2"
          >
            Logout <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 sm:px-6 lg:px-8 py-8 max-w-[1600px] mx-auto w-full flex flex-col gap-6">
        
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
              <Inbox className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Total Requests</p>
              <p className="text-2xl font-bold text-foreground">{totalReqs}</p>
            </div>
          </div>
          <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">New Unassigned</p>
              <p className="text-2xl font-bold text-foreground">{newReqs}</p>
            </div>
          </div>
          <div className="bg-card border border-border p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">In Review</p>
              <p className="text-2xl font-bold text-foreground">{inReviewReqs}</p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-2xl border border-border">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input 
                placeholder="Search name or phone..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select 
                value={filterCategory}
                onChange={e => setFilterCategory(e.target.value)}
                className="py-2 px-3 rounded-lg border border-border bg-background text-sm outline-none"
              >
                <option value="all">All Categories</option>
                {Object.entries(CATEGORY_LABELS).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            
            <select 
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="py-2 px-3 rounded-lg border border-border bg-background text-sm outline-none"
            >
              <option value="all">All Statuses</option>
              {Object.entries(STATUS_LABELS).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          
          <button 
            onClick={handleExport}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground font-medium rounded-lg hover:bg-secondary/80 transition-colors text-sm"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>

        {/* Data Table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden flex-1 flex flex-col min-h-[500px]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-muted/50 text-muted-foreground uppercase tracking-wider text-xs border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Name / Contact</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Urgency</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Assigned To</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isRequestsLoading ? (
                  <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">Loading records...</td></tr>
                ) : requests?.length === 0 ? (
                  <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No records found matching criteria.</td></tr>
                ) : (
                  requests?.map(req => (
                    <tr 
                      key={req.id} 
                      onClick={() => setSelectedRequest(req)}
                      className="hover:bg-muted/30 cursor-pointer transition-colors"
                    >
                      <td className="px-6 py-4">
                        {req.createdAt ? format(new Date(req.createdAt), "MMM d, yy") : ""}
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-foreground">{req.fullName}</div>
                        <div className="text-xs text-muted-foreground">{req.phone}</div>
                      </td>
                      <td className="px-6 py-4">
                        {CATEGORY_LABELS[req.category as Category]}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize
                          ${req.urgencyLevel === 'high' ? 'bg-red-100 text-red-700' : 
                            req.urgencyLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' : 
                            'bg-gray-100 text-gray-700'}`}
                        >
                          {req.urgencyLevel}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-xs uppercase tracking-wide">
                          {STATUS_LABELS[req.status as RequestStatus]}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {req.assignedTo || "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      {/* Detail Panel Modal */}
      {selectedRequest && (
        <RequestDetailModal 
          request={selectedRequest} 
          onClose={() => setSelectedRequest(null)} 
        />
      )}
    </div>
  );
}

// Separate component for the detail modal to manage its own form state
function RequestDetailModal({ request, onClose }: { request: Request, onClose: () => void }) {
  const { mutate, isPending } = useUpdateRequest();
  const [status, setStatus] = useState(request.status);
  const [assignedTo, setAssignedTo] = useState(request.assignedTo || "");
  const [notes, setNotes] = useState(request.internalNotes || "");

  const handleSave = () => {
    mutate(
      { 
        id: request.id, 
        status: status as RequestStatus,
        assignedTo,
        internalNotes: notes
      },
      {
        onSuccess: () => {
          onClose();
        }
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card border border-border w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-muted/30">
          <h3 className="font-display font-bold text-lg">Request #{request.id}</h3>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm mb-8">
            <div>
              <span className="block text-muted-foreground mb-1">Full Name</span>
              <span className="font-medium text-foreground text-base">{request.fullName}</span>
            </div>
            <div>
              <span className="block text-muted-foreground mb-1">Submitted Date</span>
              <span className="font-medium text-foreground">{request.createdAt ? format(new Date(request.createdAt), "PPp") : ""}</span>
            </div>
            <div>
              <span className="block text-muted-foreground mb-1">Phone</span>
              <span className="font-medium text-foreground">{request.phone}</span>
            </div>
            <div>
              <span className="block text-muted-foreground mb-1">Email</span>
              <span className="font-medium text-foreground">{request.email}</span>
            </div>
            <div className="col-span-2">
              <span className="block text-muted-foreground mb-1">Address / Neighborhood</span>
              <span className="font-medium text-foreground">{request.streetNeighborhood || "Not provided"}</span>
            </div>
            <div>
              <span className="block text-muted-foreground mb-1">Preferred Contact</span>
              <span className="font-medium text-foreground capitalize">{request.preferredContact}</span>
            </div>
            <div>
              <span className="block text-muted-foreground mb-1">Wants Callback?</span>
              <span className="font-medium text-foreground">{request.wantsCallback ? "Yes" : "No"}</span>
            </div>
          </div>

          <div className="mb-8 bg-muted/30 rounded-xl p-4 border border-border">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {CATEGORY_LABELS[request.category as Category]}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-red-500">
                Urgency: {request.urgencyLevel}
              </span>
            </div>
            <p className="text-foreground whitespace-pre-wrap">{request.description}</p>
          </div>

          <hr className="border-border my-6" />
          <h4 className="font-bold text-foreground mb-4">Admin Actions</h4>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Status</label>
                <select 
                  value={status} 
                  onChange={e => setStatus(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
                >
                  {Object.entries(STATUS_LABELS).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Assigned To</label>
                <input 
                  value={assignedTo} 
                  onChange={e => setAssignedTo(e.target.value)}
                  placeholder="e.g. John Dept"
                  className="w-full p-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Internal Notes</label>
              <textarea 
                value={notes} 
                onChange={e => setNotes(e.target.value)}
                rows={3}
                placeholder="Add notes, steps taken, or follow up reminders..."
                className="w-full p-3 rounded-lg border border-border bg-background outline-none focus:border-primary resize-none"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-muted/30 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-border bg-background text-foreground font-medium hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={isPending}
            className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            {isPending && <div className="w-4 h-4 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />}
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
