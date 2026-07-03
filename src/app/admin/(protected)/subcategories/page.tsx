"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { toast } from "react-toastify";
import {
  Plus,
  Edit,
  Trash2,
  Image as ImageIcon,
  X,
  Loader2,
  AlertTriangle,
  Upload,
  FolderOpen,
} from "lucide-react";
import Image from "next/image";

// ─── Types ───────────────────────────────────────────────────────────────────
interface Category {
  _id: string;
  name: string;
}

interface Subcategory {
  _id: string;
  name: string;
  description?: string;
  category: string | Category;
  image?: string;
}

interface SubcategoryFormData {
  name: string;
  description: string;
  category: string;
  image: string;
}

type ModalMode = "create" | "edit" | "delete";

interface ModalState {
  isOpen: boolean;
  mode: ModalMode;
  subcategory: Subcategory | null;
}

// ─── Constants ───────────────────────────────────────────────────────────────
const INITIAL_FORM: SubcategoryFormData = {
  name: "",
  description: "",
  category: "",
  image: "",
};

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMAGE_SIZE_MB = 5;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function resolveId(ref: string | { _id: string } | undefined | null): string {
  if (!ref) return "";
  return typeof ref === "string" ? ref : ref._id;
}

function resolveName(
  ref: string | { name: string } | undefined | null,
  fallback = "—"
): string {
  if (!ref) return fallback;
  return typeof ref === "string" ? fallback : ref.name;
}

function validateImageFile(file: File): string | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return "Invalid type. Use JPEG, PNG, WebP, or GIF.";
  }
  if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
    return `Must be under ${MAX_IMAGE_SIZE_MB}MB.`;
  }
  return null;
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="border-b border-gray-100">
      <td className="p-4">
        <div className="w-12 h-12 rounded-lg bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-32 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-24 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-48 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4 text-right">
        <div className="inline-flex gap-1.5">
          <div className="w-8 h-8 rounded bg-gray-200 animate-pulse" />
          <div className="w-8 h-8 rounded bg-gray-200 animate-pulse" />
        </div>
      </td>
    </tr>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="py-16 px-4 text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-50 flex items-center justify-center">
        <FolderOpen size={28} className="text-orange-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-800 mb-1">No subcategories yet</h3>
      <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
        Organize your products by creating subcategories under your categories.
      </p>
      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2.5 rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium"
      >
        <Plus size={18} />
        Add Subcategory
      </button>
    </div>
  );
}

function DeleteConfirmation({
  subcategory,
  onConfirm,
  onCancel,
  isDeleting,
}: {
  subcategory: Subcategory;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}) {
  const catName = resolveName(subcategory.category, "Unknown");

  return (
    <div className="text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
        <AlertTriangle size={28} className="text-red-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Subcategory</h3>
      <p className="text-gray-500 text-sm mb-1">Are you sure you want to delete</p>
      <p className="font-medium text-gray-800 mb-1">&quot;{subcategory.name}&quot;?</p>
      <p className="text-xs text-gray-400 mb-6">
        Under category: <span className="font-medium text-gray-500">{catName}</span>
      </p>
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

// ─── Main Component ──────────────────────────────────────────────────────────
export default function SubcategoriesPage() {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    mode: "create",
    subcategory: null,
  });
  const [formData, setFormData] = useState<SubcategoryFormData>(INITIAL_FORM);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Fetch ───────────────────────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    try {
      const [subsRes, catsRes] = await Promise.all([
        fetch("/api/admin/subcategories"),
        fetch("/api/admin/categories"),
      ]);

      if (!subsRes.ok || !catsRes.ok) throw new Error("Fetch failed");

      const [subsData, catsData] = await Promise.all([subsRes.json(), catsRes.json()]);
      setSubcategories(subsData);
      setCategories(catsData);
    } catch {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ── Category map for table lookup ───────────────────────────────────────
  const categoryMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c._id, c.name));
    return map;
  }, [categories]);

  // ── Modal helpers ───────────────────────────────────────────────────────
  const openModal = useCallback((mode: ModalMode, sub: Subcategory | null = null) => {
    setModal({ isOpen: true, mode, subcategory: sub });

    if (mode === "edit" && sub) {
      setFormData({
        name: sub.name,
        description: sub.description || "",
        category: resolveId(sub.category),
        image: sub.image || "",
      });
    } else if (mode === "create") {
      setFormData(INITIAL_FORM);
    }
  }, []);

  const closeModal = useCallback(() => {
    setModal({ isOpen: false, mode: "create", subcategory: null });
    setFormData(INITIAL_FORM);
    setUploading(false);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!modal.isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [modal.isOpen, closeModal]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) closeModal();
    },
    [closeModal]
  );

  // ── Image upload ────────────────────────────────────────────────────────
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      toast.error(validationError);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setUploading(true);
    const payload = new FormData();
    payload.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: payload });
      const data = await res.json();

      if (res.ok) {
        setFormData((prev) => ({ ...prev, image: data.url }));
        toast.success("Image uploaded");
      } else {
        toast.error(data.error || "Upload failed");
      }
    } catch {
      toast.error("Error uploading image");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removeImage = useCallback(() => {
    setFormData((prev) => ({ ...prev, image: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  // ── Field updater ───────────────────────────────────────────────────────
  const updateField = useCallback(
    <K extends keyof SubcategoryFormData>(key: K, value: SubcategoryFormData[K]) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  // ── Submit ──────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!formData.category) {
      toast.error("Category is required");
      return;
    }

    setSubmitting(true);
    try {
      const isEdit = modal.mode === "edit" && modal.subcategory;
      const url = isEdit
        ? `/api/admin/subcategories/${modal.subcategory!._id}`
        : "/api/admin/subcategories";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success(isEdit ? "Subcategory updated" : "Subcategory created");
        closeModal();
        fetchData();
      } else {
        const errData = await res.json().catch(() => null);
        toast.error(errData?.error || "Operation failed");
      }
    } catch {
      toast.error("An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────
  const handleDelete = useCallback(async () => {
    if (!modal.subcategory) return;
    const id = modal.subcategory._id;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/subcategories/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Subcategory deleted");
        closeModal();
        fetchData();
      } else {
        toast.error("Failed to delete subcategory");
      }
    } catch {
      toast.error("An error occurred");
    } finally {
      setDeletingId(null);
    }
  }, [modal.subcategory, closeModal, fetchData]);

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Subcategories</h1>
          <p className="text-sm text-gray-500 mt-0.5">{subcategories.length} total</p>
        </div>
        <button
          onClick={() => openModal("create")}
          className="bg-orange-600 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 hover:bg-orange-700 transition-colors text-sm font-medium shadow-sm"
        >
          <Plus size={18} />
          Add Subcategory
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Image
                </th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <>
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                </>
              ) : subcategories.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <EmptyState onAdd={() => openModal("create")} />
                  </td>
                </tr>
              ) : (
                subcategories.map((sub) => {
                  const catName =
                    resolveName(sub.category) !== "—"
                      ? resolveName(sub.category)
                      : categoryMap.get(typeof sub.category === "string" ? sub.category : "") || "Unknown";

                  return (
                    <tr
                      key={sub._id}
                      className="border-b border-gray-100 hover:bg-gray-50/70 transition-colors"
                    >
                      {/* Image */}
                      <td className="p-4">
                        {sub.image ? (
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                            <Image
                              src={sub.image}
                              alt={sub.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                            <ImageIcon size={20} />
                          </div>
                        )}
                      </td>

                      {/* Name */}
                      <td className="p-4 font-medium text-gray-800">{sub.name}</td>

                      {/* Category */}
                      <td className="p-4">
                        <span className="inline-flex items-center text-sm text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
                          {catName}
                        </span>
                      </td>

                      {/* Description */}
                      <td className="p-4 text-gray-500 text-sm max-w-xs truncate" title={sub.description || ""}>
                        {sub.description || <span className="text-gray-300">—</span>}
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            onClick={() => openModal("edit", sub)}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            aria-label={`Edit ${sub.name}`}
                          >
                            <Edit size={17} />
                          </button>
                          <button
                            onClick={() => openModal("delete", sub)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            aria-label={`Delete ${sub.name}`}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Modal ──────────────────────────────────────────────────────── */}
      {modal.isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-label={
            modal.mode === "delete"
              ? "Delete subcategory"
              : modal.mode === "edit"
                ? "Edit subcategory"
                : "Add subcategory"
          }
        >
          <div
            className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Delete ── */}
            {modal.mode === "delete" && modal.subcategory && (
              <div className="p-6">
                <DeleteConfirmation
                  subcategory={modal.subcategory}
                  onConfirm={handleDelete}
                  onCancel={closeModal}
                  isDeleting={deletingId === modal.subcategory._id}
                />
              </div>
            )}

            {/* ── Create / Edit ── */}
            {(modal.mode === "create" || modal.mode === "edit") && (
              <form onSubmit={handleSubmit} className="flex flex-col flex-1">
                {/* Header */}
                <div className="flex-shrink-0 px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900">
                    {modal.mode === "edit" ? "Edit Subcategory" : "Add Subcategory"}
                  </h2>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                  {/* Category */}
                  <div>
                    <label
                      htmlFor="sub-category"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="sub-category"
                      required
                      value={formData.category}
                      onChange={(e) => updateField("category", e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow"
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="sub-name"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="sub-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="e.g. Pressure Gauges"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow"
                      autoFocus
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label
                      htmlFor="sub-desc"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Description
                    </label>
                    <textarea
                      id="sub-desc"
                      value={formData.description}
                      onChange={(e) => updateField("description", e.target.value)}
                      placeholder="Optional description..."
                      rows={3}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow resize-y"
                    />
                  </div>

                  {/* Image */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Image
                    </label>

                    {formData.image ? (
                      <div className="relative inline-block">
                        <div className="w-28 h-28 rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                          <Image
                            src={formData.image}
                            alt="Preview"
                            width={112}
                            height={112}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={removeImage}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-sm"
                          aria-label="Remove image"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <label
                        className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${uploading
                          ? "border-orange-300 bg-orange-50"
                          : "border-gray-300 hover:border-orange-400 hover:bg-orange-50/50"
                          }`}
                      >
                        {uploading ? (
                          <>
                            <Loader2 size={24} className="text-orange-500 animate-spin mb-2" />
                            <span className="text-sm text-orange-600">Uploading...</span>
                          </>
                        ) : (
                          <>
                            <Upload size={24} className="text-gray-400 mb-2" />
                            <span className="text-sm text-gray-500">Click to upload</span>
                            <span className="text-xs text-gray-400 mt-0.5">
                              JPEG, PNG, WebP, GIF · Max {MAX_IMAGE_SIZE_MB}MB
                            </span>
                          </>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept={ACCEPTED_IMAGE_TYPES.join(",")}
                          onChange={handleImageUpload}
                          className="hidden"
                          disabled={uploading}
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex-shrink-0 px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-xl flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-200 bg-gray-100 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || uploading}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-orange-600 rounded-lg hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                  >
                    {submitting && <Loader2 size={16} className="animate-spin" />}
                    {modal.mode === "edit" ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}