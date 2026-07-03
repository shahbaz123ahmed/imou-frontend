"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "react-toastify";
import { Plus, Edit, Trash2, Image as ImageIcon, X, Loader2, AlertTriangle } from "lucide-react";
import Image from "next/image";

// ─── Types ───────────────────────────────────────────────────────────────────
interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
}

interface CategoryFormData {
  name: string;
  slug: string;
  image: string;
}

type ModalMode = "create" | "edit" | "delete";

interface ModalState {
  isOpen: boolean;
  mode: ModalMode;
  category: Category | null;
}

// ─── Constants ───────────────────────────────────────────────────────────────
const INITIAL_FORM: CategoryFormData = {
  name: "",
  slug: "",
  image: "",
};

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMAGE_SIZE_MB = 5;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function validateImageFile(file: File): string | null {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return "Invalid file type. Please upload JPEG, PNG, WebP, or GIF.";
  }
  if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
    return `File size must be less than ${MAX_IMAGE_SIZE_MB}MB.`;
  }
  return null;
}

// ─── Components ──────────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="border-b border-gray-100">
      <td className="p-4">
        <div className="w-12 h-12 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-32 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-40 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4 text-right">
        <div className="inline-flex gap-2">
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
        <ImageIcon size={28} className="text-orange-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-800 mb-1">No categories yet</h3>
      <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
        Get started by creating your first category. Categories help organize your products.
      </p>
      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2.5 rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium"
      >
        <Plus size={18} />
        Add Category
      </button>
    </div>
  );
}

function DeleteConfirmation({
  category,
  onConfirm,
  onCancel,
  isDeleting,
}: {
  category: Category;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}) {
  return (
    <div className="text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
        <AlertTriangle size={28} className="text-red-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Category</h3>
      <p className="text-gray-500 text-sm mb-1">Are you sure you want to delete</p>
      <p className="font-medium text-gray-800 mb-6">&quot;{category.name}&quot;?</p>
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

// ─── Main Component ──────────────────────────────────────────────────────────
export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>({ isOpen: false, mode: "create", category: null });
  const [formData, setFormData] = useState<CategoryFormData>(INITIAL_FORM);

  const modalRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Fetch ───────────────────────────────────────────────────────────────
  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/categories");
      if (!res.ok) throw new Error("Failed to fetch");
      const data: Category[] = await res.json();
      setCategories(data);
    } catch {
      toast.error("Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // ── Modal handlers ──────────────────────────────────────────────────────
  const openModal = useCallback((mode: ModalMode, category: Category | null = null) => {
    setModal({ isOpen: true, mode, category });
    if (mode === "edit" && category) {
      setFormData({ name: category.name, slug: category.slug, image: category.image || "" });
    } else if (mode === "create") {
      setFormData(INITIAL_FORM);
    }
  }, []);

  const closeModal = useCallback(() => {
    setModal({ isOpen: false, mode: "create", category: null });
    setFormData(INITIAL_FORM);
    setUploading(false);
  }, []);

  // Close modal on Escape
  useEffect(() => {
    if (!modal.isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [modal.isOpen, closeModal]);

  // Close modal on backdrop click
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) closeModal();
    },
    [closeModal]
  );

  // ── Form handlers ───────────────────────────────────────────────────────
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData((prev) => ({
      ...prev,
      name,
      slug: generateSlug(name),
    }));
  };

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, slug: e.target.value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateImageFile(file);
    if (validationError) {
      toast.error(validationError);
      // Reset file input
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
        toast.success("Image uploaded successfully");
      } else {
        toast.error(data.error || "Upload failed");
      }
    } catch {
      toast.error("Error uploading image");
    } finally {
      setUploading(false);
      // Reset file input
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.slug.trim()) {
      toast.error("Name and slug are required");
      return;
    }

    setSubmitting(true);
    try {
      const isEdit = modal.mode === "edit" && modal.category;
      const url = isEdit ? `/api/admin/categories/${modal.category!._id}` : "/api/admin/categories";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success(isEdit ? "Category updated" : "Category created");
        closeModal();
        fetchCategories();
      } else {
        const data = await res.json();
        toast.error(data.error || "Operation failed");
      }
    } catch {
      toast.error("An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!modal.category) return;
    setDeletingId(modal.category._id);

    try {
      const res = await fetch(`/api/admin/categories/${modal.category._id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Category deleted");
        closeModal();
        fetchCategories();
      } else {
        toast.error("Failed to delete category");
      }
    } catch {
      toast.error("An error occurred");
    } finally {
      setDeletingId(null);
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
          <p className="text-sm text-gray-500 mt-0.5">{categories.length} total</p>
        </div>
        <button
          onClick={() => openModal("create")}
          className="bg-orange-600 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 hover:bg-orange-700 transition-colors text-sm font-medium shadow-sm"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Image</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Slug</th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <>
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                </>
              ) : categories.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <EmptyState onAdd={() => openModal("create")} />
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      {category.image ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                          <Image
                            src={category.image}
                            alt={category.name}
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
                    <td className="p-4 font-medium text-gray-800">{category.name}</td>
                    <td className="p-4">
                      <code className="text-sm text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                        {category.slug}
                      </code>
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => openModal("edit", category)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          aria-label={`Edit ${category.name}`}
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => openModal("delete", category)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          aria-label={`Delete ${category.name}`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modal.isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-label={modal.mode === "delete" ? "Delete category" : modal.mode === "edit" ? "Edit category" : "Add category"}
        >
          <div
            ref={modalRef}
            className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Delete Confirmation */}
            {modal.mode === "delete" && modal.category && (
              <DeleteConfirmation
                category={modal.category}
                onConfirm={handleDelete}
                onCancel={closeModal}
                isDeleting={deletingId === modal.category._id}
              />
            )}

            {/* Create / Edit Form */}
            {(modal.mode === "create" || modal.mode === "edit") && (
              <>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-gray-900">
                    {modal.mode === "edit" ? "Edit Category" : "Add Category"}
                  </h2>
                  <button
                    onClick={closeModal}
                    className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="cat-name" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="cat-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleNameChange}
                      placeholder="e.g. Electronics"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow"
                      autoFocus
                    />
                  </div>

                  {/* Slug */}
                  <div>
                    <label htmlFor="cat-slug" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Slug <span className="text-red-500">*</span>
                      <span className="font-normal text-gray-400 ml-1.5">auto-generated</span>
                    </label>
                    <input
                      id="cat-slug"
                      type="text"
                      required
                      value={formData.slug}
                      onChange={handleSlugChange}
                      placeholder="e.g. electronics"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow font-mono"
                    />
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Image</label>

                    {formData.image ? (
                      <div className="relative inline-block">
                        <div className="w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
                          <Image
                            src={formData.image}
                            alt="Preview"
                            width={96}
                            height={96}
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
                        className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${uploading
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
                            <ImageIcon size={24} className="text-gray-400 mb-2" />
                            <span className="text-sm text-gray-500">Click to upload</span>
                            <span className="text-xs text-gray-400 mt-0.5">
                              JPEG, PNG, WebP, GIF (max {MAX_IMAGE_SIZE_MB}MB)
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

                  {/* Actions */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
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
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}