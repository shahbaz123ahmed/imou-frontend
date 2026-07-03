"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { toast } from "react-toastify";
import {
  Eye,
  CheckCircle,
  Trash2,
  Search,
  Filter,
  X,
  Mail,
  Phone,
  Building2,
  Package,
  Calendar,
  Loader2,
  AlertTriangle,
  Inbox,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
type EnquiryStatus = "New" | "Read" | "Completed";

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  product?: string;
  status: EnquiryStatus;
  createdAt: string;
}

type ModalView = {
  type: "view";
  enquiry: Enquiry;
};

type ModalDelete = {
  type: "delete";
  enquiry: Enquiry;
};

type ModalState = (ModalView | ModalDelete) | null;

// ─── Constants ───────────────────────────────────────────────────────────────
const STATUS_OPTIONS: { value: string; label: string }[] = [
  { value: "All", label: "All Statuses" },
  { value: "New", label: "New" },
  { value: "Read", label: "Read" },
  { value: "Completed", label: "Completed" },
];

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  New: "bg-blue-50 text-blue-700 border-blue-200",
  Read: "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-green-50 text-green-700 border-green-200",
};

const STATUS_ICONS: Record<EnquiryStatus, React.ReactNode> = {
  New: <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />,
  Read: <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />,
  Completed: <CheckCircle size={12} />,
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
}

function formatFullDate(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function normalizeStatus(raw: unknown): EnquiryStatus {
  if (typeof raw === "string") {
    const lower = raw.toLowerCase();
    if (lower === "read") return "Read";
    if (lower === "completed") return "Completed";
  }
  return "New";
}

function nextStatus(current: EnquiryStatus): EnquiryStatus | null {
  if (current === "New") return "Read";
  if (current === "Read") return "Completed";
  return null;
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="border-b border-gray-100">
      <td className="p-4">
        <div className="h-4 w-16 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-28 rounded bg-gray-200 animate-pulse mb-1.5" />
        <div className="h-3 w-36 rounded bg-gray-100 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-40 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-24 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-6 w-20 rounded-full bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4 text-right">
        <div className="inline-flex gap-1.5">
          <div className="w-8 h-8 rounded bg-gray-200 animate-pulse" />
          <div className="w-8 h-8 rounded bg-gray-200 animate-pulse" />
          <div className="w-8 h-8 rounded bg-gray-200 animate-pulse" />
        </div>
      </td>
    </tr>
  );
}

function StatusBadge({ status }: { status: EnquiryStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_STYLES[status]}`}
    >
      {STATUS_ICONS[status]}
      {status}
    </span>
  );
}

function EmptyState({ hasFilters, onClearFilters }: { hasFilters: boolean; onClearFilters: () => void }) {
  return (
    <div className="py-16 px-4 text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
        <Inbox size={28} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-800 mb-1">
        {hasFilters ? "No matches found" : "No enquiries yet"}
      </h3>
      <p className="text-gray-500 text-sm mb-5 max-w-sm mx-auto">
        {hasFilters
          ? "Try adjusting your search or filter criteria."
          : "Product enquiries from your website will appear here."}
      </p>
      {hasFilters && (
        <button
          onClick={onClearFilters}
          className="text-sm text-orange-600 hover:text-orange-700 font-medium hover:underline"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

function DeleteConfirmation({
  enquiry,
  onConfirm,
  onCancel,
  isDeleting,
}: {
  enquiry: Enquiry;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}) {
  return (
    <div className="text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
        <AlertTriangle size={28} className="text-red-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Enquiry</h3>
      <p className="text-gray-500 text-sm mb-1">Are you sure you want to delete the enquiry from</p>
      <p className="font-medium text-gray-800 mb-1">&quot;{enquiry.name}&quot;?</p>
      {enquiry.product && (
        <p className="text-xs text-gray-400 mb-4">
          Regarding: <span className="font-medium text-gray-500">{enquiry.product}</span>
        </p>
      )}
      <p className="text-xs text-gray-400 mb-6">This action cannot be undone.</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isDeleting}
          className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isDeleting}
          className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isDeleting && <Loader2 size={16} className="animate-spin" />}
          Delete
        </button>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
  fallback = "Not provided",
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  fallback?: string;
  href?: string;
}) {
  const display = value || fallback;
  const isEmpty = !value;

  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0 mt-0.5">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{label}</p>
        {href && !isEmpty ? (
          <a
            href={href}
            className="text-orange-600 hover:text-orange-700 font-medium hover:underline break-all"
          >
            {display}
          </a>
        ) : (
          <p className={`font-medium break-all ${isEmpty ? "text-gray-400" : "text-gray-900"}`}>
            {display}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState<ModalState>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // ── Fetch ───────────────────────────────────────────────────────────────
  const fetchEnquiries = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/enquiries");
      if (!res.ok) throw new Error("Failed to fetch");
      const data: Enquiry[] = await res.json();
      setEnquiries(data.map((e) => ({ ...e, status: normalizeStatus(e.status) })));
    } catch {
      toast.error("Failed to fetch enquiries");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  // ── Filtering ───────────────────────────────────────────────────────────
  const filteredEnquiries = useMemo(() => {
    const lower = searchTerm.toLowerCase();
    return enquiries.filter((enq) => {
      const matchesSearch =
        !searchTerm ||
        enq.name?.toLowerCase().includes(lower) ||
        enq.email?.toLowerCase().includes(lower) ||
        enq.subject?.toLowerCase().includes(lower) ||
        enq.product?.toLowerCase().includes(lower);

      const matchesStatus = statusFilter === "All" || enq.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [enquiries, searchTerm, statusFilter]);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { All: enquiries.length, New: 0, Read: 0, Completed: 0 };
    enquiries.forEach((e) => {
      counts[e.status] = (counts[e.status] || 0) + 1;
    });
    return counts;
  }, [enquiries]);

  const hasActiveFilters = searchTerm !== "" || statusFilter !== "All";

  const clearFilters = useCallback(() => {
    setSearchTerm("");
    setStatusFilter("All");
  }, []);

  // ── Actions ─────────────────────────────────────────────────────────────
  const updateStatus = useCallback(
    async (id: string, status: EnquiryStatus, skipFetch = false) => {
      setUpdatingId(id);
      try {
        const res = await fetch(`/api/admin/enquiries/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        });
        if (res.ok) {
          // Only show toast for explicit user actions, not auto "New → Read"
          if (!skipFetch) {
            toast.success(`Marked as ${status}`);
          }
          // Optimistically update modal
          if (modal && modal.type === "view" && modal.enquiry._id === id) {
            setModal({ ...modal, enquiry: { ...modal.enquiry, status } });
          }
          fetchEnquiries();
        } else {
          toast.error("Failed to update status");
        }
      } catch {
        toast.error("Failed to update status");
      } finally {
        setUpdatingId(null);
      }
    },
    [modal, fetchEnquiries]
  );

  const handleDelete = useCallback(async () => {
    if (!modal || modal.type !== "delete") return;
    const id = modal.enquiry._id;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Enquiry deleted");
        setModal(null);
        fetchEnquiries();
      } else {
        toast.error("Failed to delete enquiry");
      }
    } catch {
      toast.error("Failed to delete enquiry");
    } finally {
      setDeletingId(null);
    }
  }, [modal, fetchEnquiries]);

  // ── Modal helpers ───────────────────────────────────────────────────────
  const openViewModal = useCallback(
    (enquiry: Enquiry) => {
      setModal({ type: "view", enquiry });
      // Auto-mark "New" as "Read" silently
      if (enquiry.status === "New") {
        updateStatus(enquiry._id, "Read", true);
      }
    },
    [updateStatus]
  );

  const openDeleteModal = useCallback((enquiry: Enquiry) => {
    setModal({ type: "delete", enquiry });
  }, []);

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [modal, closeModal]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) closeModal();
    },
    [closeModal]
  );

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Product Enquiries</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {enquiries.length} total
            {statusCounts.New > 0 && (
              <span className="ml-2 text-blue-600 font-medium">
                {statusCounts.New} new
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
          {/* Search */}
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search name, email, subject, product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-gray-400 hover:text-gray-600 rounded"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-400 hidden sm:block" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full sm:w-auto border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow bg-white"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label} ({statusCounts[opt.value] ?? 0})
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs text-orange-600 hover:text-orange-700 font-medium whitespace-nowrap hover:underline"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Table / Empty */}
      {loading ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm">
                <th className="p-4 font-medium text-gray-600">Date</th>
                <th className="p-4 font-medium text-gray-600">Contact</th>
                <th className="p-4 font-medium text-gray-600">Subject</th>
                <th className="p-4 font-medium text-gray-600">Product</th>
                <th className="p-4 font-medium text-gray-600">Status</th>
                <th className="p-4 font-medium text-gray-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
              <SkeletonRow />
            </tbody>
          </table>
        </div>
      ) : filteredEnquiries.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <EmptyState hasFilters={hasActiveFilters} onClearFilters={clearFilters} />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredEnquiries.map((enq) => {
                const nxt = nextStatus(enq.status);
                const isUpdating = updatingId === enq._id;

                return (
                  <tr
                    key={enq._id}
                    className={`border-b border-gray-100 hover:bg-gray-50/70 transition-colors ${enq.status === "New" ? "bg-blue-50/30" : ""
                      }`}
                  >
                    {/* Date */}
                    <td className="p-4 text-gray-500 whitespace-nowrap">
                      <span title={formatFullDate(enq.createdAt)}>
                        {enq.createdAt ? formatDate(enq.createdAt) : "—"}
                      </span>
                    </td>

                    {/* Contact */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {enq.status === "New" && (
                          <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                        )}
                        <div>
                          <div className="font-medium text-gray-800">{enq.name}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{enq.email}</div>
                        </div>
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="p-4 text-gray-700 max-w-[180px] truncate" title={enq.subject}>
                      {enq.subject}
                    </td>

                    {/* Product */}
                    <td className="p-4">
                      {enq.product ? (
                        <span
                          className="inline-flex items-center gap-1 text-xs font-medium text-orange-700 bg-orange-50 border border-orange-100 px-2 py-1 rounded-md max-w-[140px] truncate"
                          title={enq.product}
                        >
                          <Package size={12} className="flex-shrink-0" />
                          {enq.product}
                        </span>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <StatusBadge status={enq.status} />
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => openViewModal(enq)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          aria-label={`View enquiry from ${enq.name}`}
                          title="View details"
                        >
                          <Eye size={17} />
                        </button>
                        {nxt && (
                          <button
                            onClick={() => updateStatus(enq._id, nxt)}
                            disabled={isUpdating}
                            className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50"
                            aria-label={`Mark ${enq.name} as ${nxt}`}
                            title={`Mark as ${nxt}`}
                          >
                            {isUpdating ? (
                              <Loader2 size={17} className="animate-spin" />
                            ) : (
                              <CheckCircle size={17} />
                            )}
                          </button>
                        )}
                        <button
                          onClick={() => openDeleteModal(enq)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          aria-label={`Delete enquiry from ${enq.name}`}
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ─── Modal ──────────────────────────────────────────────────────── */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-label={
            modal.type === "delete"
              ? "Delete confirmation"
              : `Enquiry from ${modal.enquiry.name}`
          }
        >
          <div
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Delete Modal ── */}
            {modal.type === "delete" && (
              <div className="p-6">
                <DeleteConfirmation
                  enquiry={modal.enquiry}
                  onConfirm={handleDelete}
                  onCancel={closeModal}
                  isDeleting={deletingId === modal.enquiry._id}
                />
              </div>
            )}

            {/* ── View Modal ── */}
            {modal.type === "view" && (
              <>
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-xl z-10">
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold text-gray-900">Enquiry Details</h2>
                    <StatusBadge status={modal.enquiry.status} />
                  </div>
                  <button
                    onClick={closeModal}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-6">
                  {/* Contact info grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <InfoRow
                      icon={<span className="text-sm font-bold text-orange-600">{modal.enquiry.name.charAt(0).toUpperCase()}</span>}
                      label="Name"
                      value={modal.enquiry.name}
                    />
                    <InfoRow
                      icon={<Mail size={16} className="text-orange-600" />}
                      label="Email"
                      value={modal.enquiry.email}
                      href={`mailto:${modal.enquiry.email}`}
                    />
                    <InfoRow
                      icon={<Phone size={16} className="text-orange-600" />}
                      label="Phone"
                      value={modal.enquiry.phone}
                    />
                    <InfoRow
                      icon={<Building2 size={16} className="text-orange-600" />}
                      label="Company"
                      value={modal.enquiry.company}
                    />
                  </div>

                  {/* Subject */}
                  <div className="border-t border-gray-100 pt-5">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                      Subject
                    </p>
                    <p className="text-gray-900 font-semibold text-lg leading-snug">
                      {modal.enquiry.subject}
                    </p>
                  </div>

                  {/* Product */}
                  {modal.enquiry.product && (
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                        Product of Interest
                      </p>
                      <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-800 px-3 py-2 rounded-lg border border-orange-100 font-medium text-sm">
                        <Package size={15} />
                        {modal.enquiry.product}
                      </div>
                    </div>
                  )}

                  {/* Message */}
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Message
                    </p>
                    <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl text-gray-700 whitespace-pre-wrap leading-relaxed text-sm">
                      {modal.enquiry.message}
                    </div>
                  </div>

                  {/* Timestamp */}
                  <div className="flex items-center justify-end gap-1.5 text-xs text-gray-400">
                    <Calendar size={13} />
                    {modal.enquiry.createdAt ? formatFullDate(modal.enquiry.createdAt) : "N/A"}
                  </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 rounded-b-xl flex flex-col-reverse sm:flex-row justify-end gap-3">
                  <button
                    onClick={() => {
                      const enq = modal.enquiry;
                      closeModal();
                      setTimeout(() => openDeleteModal(enq), 150);
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>

                  {modal.enquiry.status !== "Completed" && (
                    <button
                      onClick={() => updateStatus(modal.enquiry._id, "Completed")}
                      disabled={updatingId === modal.enquiry._id}
                      className="px-5 py-2.5 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {updatingId === modal.enquiry._id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <CheckCircle size={16} />
                      )}
                      Mark as Completed
                    </button>
                  )}

                  {modal.enquiry.status === "New" && (
                    <button
                      onClick={() => updateStatus(modal.enquiry._id, "Read")}
                      disabled={updatingId === modal.enquiry._id}
                      className="px-5 py-2.5 text-sm font-medium text-amber-700 border border-amber-200 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {updatingId === modal.enquiry._id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Eye size={16} />
                      )}
                      Mark as Read
                    </button>
                  )}

                  <button
                    onClick={closeModal}
                    className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}