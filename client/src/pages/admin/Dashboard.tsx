import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAdminMe, useAdminLogout } from "@/hooks/use-admin";
import { useRequests, useUpdateRequest } from "@/hooks/use-requests";
import { useBusinessSubmissions, useUpdateSubmission } from "@/hooks/use-submissions";
import { STATUS_LABELS, CATEGORY_LABELS, type RequestStatus, type Category, type Request, type BusinessSubmission } from "@shared/schema";
import { TOPICS } from "@/data/topics";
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
  AlertCircle,
  Building2,
  Check,
  XCircle,
  Pencil,
} from "lucide-react";

type Tab = "requests" | "submissions";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { data: user, isLoading: isUserLoading } = useAdminMe();
  const { mutate: logout } = useAdminLogout();

  const [activeTab, setActiveTab] = useState<Tab>("requests");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [submissionFilter, setSubmissionFilter] = useState("pending");

  const { data: requests, isLoading: isRequestsLoading } = useRequests({
    category: filterCategory,
    status: filterStatus,
    search: search.length > 2 ? search : undefined,
  });

  const { data: submissions, isLoading: isSubmissionsLoading } = useBusinessSubmissions(
    submissionFilter !== "all" ? submissionFilter : undefined
  );

  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [selectedSubmission, setSelectedSubmission] = useState<BusinessSubmission | null>(null);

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

  const totalReqs = requests?.length || 0;
  const newReqs = requests?.filter((r) => r.status === "new").length || 0;
  const inReviewReqs = requests?.filter((r) => r.status === "in-review").length || 0;
  const pendingSubmissions = submissions?.filter((s) => s.status === "pending").length || 0;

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
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-card border border-border p-5 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Total Requests</p>
              <p className="text-2xl font-bold text-foreground">{totalReqs}</p>
            </div>
          </div>
          <div className="bg-card border border-border p-5 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">New Unassigned</p>
              <p className="text-2xl font-bold text-foreground">{newReqs}</p>
            </div>
          </div>
          <div className="bg-card border border-border p-5 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">In Review</p>
              <p className="text-2xl font-bold text-foreground">{inReviewReqs}</p>
            </div>
          </div>
          <div className="bg-card border border-border p-5 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Pending Submissions</p>
              <p className="text-2xl font-bold text-foreground">{pendingSubmissions}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border gap-1">
          <button
            onClick={() => setActiveTab("requests")}
            className={`px-5 py-2.5 text-sm font-semibold rounded-t-lg transition-colors ${
              activeTab === "requests"
                ? "bg-card border border-b-card border-border text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Help Requests
          </button>
          <button
            onClick={() => setActiveTab("submissions")}
            className={`px-5 py-2.5 text-sm font-semibold rounded-t-lg transition-colors flex items-center gap-2 ${
              activeTab === "submissions"
                ? "bg-card border border-b-card border-border text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Business Submissions
            {pendingSubmissions > 0 && (
              <span className="bg-amber-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {pendingSubmissions}
              </span>
            )}
          </button>
        </div>

        {activeTab === "requests" && (
          <>
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-2xl border border-border">
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="relative w-full md:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    placeholder="Search name or phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="py-2 px-3 rounded-lg border border-border bg-background text-sm outline-none"
                  >
                    <option value="all">All Categories</option>
                    {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="py-2 px-3 rounded-lg border border-border bg-background text-sm outline-none"
                >
                  <option value="all">All Statuses</option>
                  {Object.entries(STATUS_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleExport}
                className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground font-medium rounded-lg hover:bg-secondary/80 transition-colors text-sm"
              >
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>

            {/* Requests Table */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden flex-1 flex flex-col min-h-[400px]">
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
                      requests?.map((req) => (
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
                              ${req.urgencyLevel === "high" ? "bg-red-100 text-red-700" :
                                req.urgencyLevel === "medium" ? "bg-yellow-100 text-yellow-700" :
                                "bg-gray-100 text-gray-700"}`}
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
          </>
        )}

        {activeTab === "submissions" && (
          <>
            {/* Submissions Filter */}
            <div className="flex items-center gap-3 bg-card p-4 rounded-2xl border border-border">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <select
                value={submissionFilter}
                onChange={(e) => setSubmissionFilter(e.target.value)}
                className="py-2 px-3 rounded-lg border border-border bg-background text-sm outline-none"
              >
                <option value="pending">Pending Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="all">All Submissions</option>
              </select>
              <span className="text-sm text-muted-foreground">
                {submissions?.length || 0} submission{submissions?.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Submissions List */}
            <div className="space-y-3">
              {isSubmissionsLoading ? (
                <div className="bg-card border border-border rounded-2xl p-8 text-center text-muted-foreground">
                  Loading submissions...
                </div>
              ) : submissions?.length === 0 ? (
                <div className="bg-card border border-border rounded-2xl p-12 text-center">
                  <Building2 className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground font-medium">No {submissionFilter !== "all" ? submissionFilter : ""} submissions found</p>
                </div>
              ) : (
                submissions?.map((sub) => (
                  <SubmissionCard
                    key={sub.id}
                    submission={sub}
                    onEdit={() => setSelectedSubmission(sub)}
                  />
                ))
              )}
            </div>
          </>
        )}
      </main>

      {selectedRequest && (
        <RequestDetailModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}

      {selectedSubmission && (
        <SubmissionEditModal
          submission={selectedSubmission}
          onClose={() => setSelectedSubmission(null)}
        />
      )}
    </div>
  );
}

// --- Submission Card ---
function SubmissionCard({ submission, onEdit }: { submission: BusinessSubmission; onEdit: () => void }) {
  const { mutate, isPending } = useUpdateSubmission();

  const topic = TOPICS.find((t) => t.id === submission.topicId);
  const subcategory = topic?.subcategories.find((s) => s.id === submission.subcategoryId);

  const handleApprove = () => {
    mutate({ id: submission.id, status: "approved" });
  };

  const handleReject = () => {
    mutate({ id: submission.id, status: "rejected" });
  };

  const statusBadge = {
    pending: "bg-amber-100 text-amber-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  }[submission.status || "pending"];

  return (
    <div className="bg-card border border-border rounded-2xl p-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h3 className="font-display font-bold text-lg text-foreground">{submission.businessName}</h3>
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize ${statusBadge}`}>
              {submission.status}
            </span>
          </div>
          <div className="text-sm text-muted-foreground space-y-1">
            <p><span className="font-medium text-foreground">Category:</span> {topic?.name || submission.topicId} → {subcategory?.name || submission.subcategoryId}</p>
            {submission.address && <p><span className="font-medium text-foreground">Address:</span> {submission.address}</p>}
            {submission.phone && <p><span className="font-medium text-foreground">Phone:</span> {submission.phone}</p>}
            {submission.website && <p><span className="font-medium text-foreground">Website:</span> {submission.website}</p>}
            {submission.description && <p><span className="font-medium text-foreground">Description:</span> {submission.description}</p>}
            <p className="pt-1 border-t border-border mt-2"><span className="font-medium text-foreground">Submitted by:</span> {submission.contactName} ({submission.contactEmail})</p>
            {submission.createdAt && <p><span className="font-medium text-foreground">Date:</span> {format(new Date(submission.createdAt), "MMM d, yyyy")}</p>}
          </div>
        </div>

        {/* Action Buttons */}
        {submission.status === "pending" && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onEdit}
              disabled={isPending}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-medium hover:bg-muted transition-colors"
            >
              <Pencil className="w-4 h-4" /> Edit
            </button>
            <button
              onClick={handleReject}
              disabled={isPending}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm font-medium hover:bg-red-100 transition-colors"
            >
              <XCircle className="w-4 h-4" /> Reject
            </button>
            <button
              onClick={handleApprove}
              disabled={isPending}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition-colors"
            >
              <Check className="w-4 h-4" /> Approve
            </button>
          </div>
        )}
        {submission.status !== "pending" && (
          <button
            onClick={onEdit}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-medium hover:bg-muted transition-colors shrink-0"
          >
            <Pencil className="w-4 h-4" /> Edit
          </button>
        )}
      </div>
    </div>
  );
}

// --- Submission Edit Modal ---
function SubmissionEditModal({ submission, onClose }: { submission: BusinessSubmission; onClose: () => void }) {
  const { mutate, isPending } = useUpdateSubmission();
  const [form, setForm] = useState({
    businessName: submission.businessName,
    topicId: submission.topicId,
    subcategoryId: submission.subcategoryId,
    address: submission.address || "",
    phone: submission.phone || "",
    website: submission.website || "",
    description: submission.description || "",
    status: submission.status || "pending",
    adminNotes: submission.adminNotes || "",
  });

  const selectedTopic = TOPICS.find((t) => t.id === form.topicId);
  const subcategories = selectedTopic?.subcategories || [];

  const handleSave = () => {
    mutate({ id: submission.id, ...form }, { onSuccess: onClose });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card border border-border w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-muted/30">
          <h3 className="font-display font-bold text-lg">Edit Submission</h3>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Business Name</label>
            <input
              value={form.businessName}
              onChange={(e) => setForm((p) => ({ ...p, businessName: e.target.value }))}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Category</label>
              <select
                value={form.topicId}
                onChange={(e) => setForm((p) => ({ ...p, topicId: e.target.value, subcategoryId: "" }))}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
              >
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Subcategory</label>
              <select
                value={form.subcategoryId}
                onChange={(e) => setForm((p) => ({ ...p, subcategoryId: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
              >
                {subcategories.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Address</label>
              <input
                value={form.address}
                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Phone</label>
              <input
                value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Website</label>
            <input
              value={form.website}
              onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              rows={2}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
            <div>
              <label className="block text-sm font-semibold mb-1">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm((p) => ({ ...p, status: e.target.value as any }))}
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Admin Notes</label>
              <input
                value={form.adminNotes}
                onChange={(e) => setForm((p) => ({ ...p, adminNotes: e.target.value }))}
                placeholder="Internal note..."
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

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

// --- Request Detail Modal (unchanged) ---
function RequestDetailModal({ request, onClose }: { request: Request; onClose: () => void }) {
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
        internalNotes: notes,
      },
      { onSuccess: () => { onClose(); } }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card border border-border w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-muted/30">
          <h3 className="font-display font-bold text-lg">Request #{request.id}</h3>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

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
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
                >
                  {Object.entries(STATUS_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Assigned To</label>
                <input
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  placeholder="e.g. John Dept"
                  className="w-full p-2.5 rounded-lg border border-border bg-background outline-none focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Internal Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Add notes, steps taken, or follow up reminders..."
                className="w-full p-3 rounded-lg border border-border bg-background outline-none focus:border-primary resize-none"
              />
            </div>
          </div>
        </div>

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
