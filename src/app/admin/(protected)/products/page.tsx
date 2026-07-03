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
  Package,
  GripVertical,
  Upload,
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
  category: string | { _id: string; name: string };
}

interface Product {
  _id: string;
  name: string;
  description?: string;
  category: string | Category;
  subcategory: string | Subcategory;
  images: string[];
  keyFeatures: string[];
  createdAt: string;
}

interface ProductFormData {
  name: string;
  description: string;
  category: string;
  subcategory: string;
  images: string[];
  keyFeatures: string[];
}

type ModalMode = "create" | "edit" | "delete";

interface ModalState {
  isOpen: boolean;
  mode: ModalMode;
  product: Product | null;
}

// ─── Constants ───────────────────────────────────────────────────────────────
const INITIAL_FORM: ProductFormData = {
  name: "",
  description: "",
  category: "",
  subcategory: "",
  images: [],
  keyFeatures: [],
};

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMAGE_SIZE_MB = 5;
const MAX_IMAGES = 10;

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

function parseFeaturesFromText(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/^[-•*]\s*/, "").trim())
    .filter((line) => line.length > 0);
}

function featuresToText(features: string[]): string {
  return features.join("\n");
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="border-b border-gray-100">
      <td className="p-4">
        <div className="w-12 h-12 rounded-lg bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-36 rounded bg-gray-200 animate-pulse mb-1.5" />
        <div className="h-3 w-24 rounded bg-gray-100 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-24 rounded bg-gray-200 animate-pulse" />
      </td>
      <td className="p-4">
        <div className="h-4 w-28 rounded bg-gray-200 animate-pulse" />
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

function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
      <div className="w-16 h-16 rounded-lg bg-gray-200 animate-pulse" />
      <div className="h-4 w-3/4 rounded bg-gray-200 animate-pulse" />
      <div className="h-3 w-1/2 rounded bg-gray-100 animate-pulse" />
      <div className="h-3 w-2/3 rounded bg-gray-100 animate-pulse" />
      <div className="flex gap-2 pt-1">
        <div className="w-8 h-8 rounded bg-gray-200 animate-pulse" />
        <div className="w-8 h-8 rounded bg-gray-200 animate-pulse" />
      </div>
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="py-16 px-4 text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-50 flex items-center justify-center">
        <Package size={28} className="text-orange-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-800 mb-1">No products yet</h3>
      <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
        Add your first product to start building your catalog.
      </p>
      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 bg-orange-600 text-white px-4 py-2.5 rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium"
      >
        <Plus size={18} />
        Add Product
      </button>
    </div>
  );
}

function DeleteConfirmation({
  product,
  onConfirm,
  onCancel,
  isDeleting,
}: {
  product: Product;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}) {
  return (
    <div className="text-center">
      <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
        <AlertTriangle size={28} className="text-red-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Product</h3>
      <p className="text-gray-500 text-sm mb-1">Are you sure you want to delete</p>
      <p className="font-medium text-gray-800 mb-1">&quot;{product.name}&quot;?</p>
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

function ImageUploadArea({
  images,
  uploading,
  onUpload,
  onRemove,
  maxImages,
}: {
  images: string[];
  uploading: boolean;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemove: (index: number) => void;
  maxImages: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const canAddMore = images.length < maxImages;

  return (
    <div>
      {canAddMore && (
        <label
          className={`flex flex-col items-center justify-center w-full h-28 sm:h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${uploading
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
              <span className="text-sm text-gray-500">Click to upload images</span>
              <span className="text-xs text-gray-400 mt-0.5">
                JPEG, PNG, WebP, GIF · Max {MAX_IMAGE_SIZE_MB}MB · Up to {maxImages}
              </span>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            multiple
            onChange={onUpload}
            className="hidden"
            disabled={uploading}
          />
        </label>
      )}

      {images.length > 0 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3 mt-3">
          {images.map((url, index) => (
            <div
              key={`${url}-${index}`}
              className="relative aspect-square border border-gray-200 rounded-lg overflow-hidden group bg-gray-50"
            >
              <Image
                src={url}
                alt={`Product image ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 20vw, (max-width: 672px) 20vw, 120px"
              />
              <span className="absolute top-1 left-1 w-5 h-5 flex items-center justify-center bg-black/50 text-white text-[10px] font-bold rounded">
                {index + 1}
              </span>
              <button
                type="button"
                onClick={() => onRemove(index)}
                className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                aria-label={`Remove image ${index + 1}`}
              >
                <X size={12} />
              </button>
              <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-0.5">
                <GripVertical size={12} className="text-white/70" />
              </div>
            </div>
          ))}

          {canAddMore && !uploading && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50/50 transition-colors"
            >
              <Plus size={20} />
              <span className="text-[10px] mt-0.5">Add</span>
            </button>
          )}
        </div>
      )}

      <p className="text-xs text-gray-400 mt-2">
        {images.length} of {maxImages} images
      </p>
    </div>
  );
}

function FeatureTextarea({
  features,
  onFeaturesChange,
  disabled,
}: {
  features: string[];
  onFeaturesChange: (features: string[]) => void;
  disabled?: boolean;
}) {
  const [text, setText] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  // Sync from props when features change externally (e.g., edit modal opens)
  useEffect(() => {
    if (!isDirty) {
      setText(featuresToText(features));
    }
  }, [features, isDirty]);

  const handleChange = (val: string) => {
    setText(val);
    setIsDirty(true);
  };

  const handleParse = () => {
    const parsed = parseFeaturesFromText(text);
    // Remove duplicates while preserving order
    const unique = parsed.filter(
      (f, i, arr) => arr.findIndex((x) => x.toLowerCase() === f.toLowerCase()) === i
    );
    onFeaturesChange(unique);
    setText(featuresToText(unique));
    setIsDirty(false);
  };

  const handleBlur = () => {
    if (isDirty) {
      handleParse();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Ctrl/Cmd+Enter to parse
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleParse();
    }
  };

  // Live preview count from current text
  const liveCount = parseFeaturesFromText(text).length;
  const hasChanges = isDirty && text !== featuresToText(features);

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        placeholder={"Water resistant up to 50m\nShockproof design\nBattery life: 2 years\nStainless steel case\nSapphire crystal glass"}
        disabled={disabled}
        rows={5}
        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow resize-y disabled:opacity-50 disabled:bg-gray-50 placeholder:text-gray-300 placeholder:font-sans"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
        <p className="text-xs text-gray-400">
          {liveCount} feature{liveCount !== 1 ? "s" : ""} detected
          {hasChanges && (
            <span className="ml-1.5 inline-flex items-center gap-1 text-orange-500 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 inline-block" />
              unsaved
            </span>
          )}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-400 hidden sm:inline">
            Ctrl+Enter to save
          </span>
          {hasChanges && (
            <button
              type="button"
              onClick={handleParse}
              disabled={disabled}
              className="px-3 py-1.5 bg-orange-600 text-white text-xs font-medium rounded-md hover:bg-orange-700 transition-colors disabled:opacity-50"
            >
              Parse Features
            </button>
          )}
        </div>
      </div>

      {/* Parsed preview chips */}
      {features.length > 0 && (
        <div className="mt-3 space-y-1.5">
          {features.map((feature, index) => (
            <div
              key={`${feature}-${index}`}
              className="flex items-start gap-2.5 bg-gray-50 border border-gray-200 px-3 py-2 rounded-lg group"
            >
              <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center bg-gray-200 text-gray-600 text-xs font-bold rounded mt-0.5">
                {index + 1}
              </span>
              <span className="flex-1 text-sm text-gray-700 leading-snug">{feature}</span>
              <button
                type="button"
                onClick={() => {
                  const next = features.filter((_, i) => i !== index);
                  onFeaturesChange(next);
                  setIsDirty(false);
                }}
                className="p-0.5 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                aria-label={`Remove feature: ${feature}`}
              >
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Product Card (mobile) ──────────────────────────────────────────────────
function ProductCard({
  product,
  onEdit,
  onDelete,
}: {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3 hover:shadow-md transition-shadow">
      {/* Top: Image + Actions */}
      <div className="flex items-start gap-3">
        {product.images && product.images.length > 0 ? (
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
            <Image
              src={product.images[0]}
              alt={product.name}
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 flex-shrink-0">
            <ImageIcon size={24} />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-800 text-sm leading-snug truncate">
            {product.name}
          </h3>
          {product.keyFeatures && product.keyFeatures.length > 0 && (
            <p className="text-xs text-gray-400 mt-0.5">
              {product.keyFeatures.length} feature
              {product.keyFeatures.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={onEdit}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            aria-label={`Edit ${product.name}`}
          >
            <Edit size={16} />
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            aria-label={`Delete ${product.name}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Bottom: Category info */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
        <span>
          <span className="text-gray-400">Cat:</span>{" "}
          {resolveName(product.category, "Unknown")}
        </span>
        <span>
          <span className="text-gray-400">Sub:</span>{" "}
          {resolveName(product.subcategory, "Unknown")}
        </span>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    mode: "create",
    product: null,
  });
  const [formData, setFormData] = useState<ProductFormData>(INITIAL_FORM);
  const [featureInput, setFeatureInput] = useState("");

  // ── Fetch ───────────────────────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    try {
      const [prodRes, catRes, subRes] = await Promise.all([
        fetch("/api/admin/products"),
        fetch("/api/admin/categories"),
        fetch("/api/admin/subcategories"),
      ]);

      if (!prodRes.ok || !catRes.ok || !subRes.ok) throw new Error("Fetch failed");

      const [prods, cats, subs] = await Promise.all([
        prodRes.json(),
        catRes.json(),
        subRes.json(),
      ]);

      setProducts(prods);
      setCategories(cats);
      setSubcategories(subs);
    } catch {
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ── Derived ─────────────────────────────────────────────────────────────
  const filteredSubcategories = useMemo(() => {
    if (!formData.category) return [];
    return subcategories.filter(
      (s) => resolveId(s.category) === formData.category
    );
  }, [subcategories, formData.category]);

  // ── Modal ───────────────────────────────────────────────────────────────
  const openModal = useCallback(
    (mode: ModalMode, product: Product | null = null) => {
      setModal({ isOpen: true, mode, product });

      if (mode === "edit" && product) {
        setFormData({
          name: product.name,
          description: product.description || "",
          category: resolveId(product.category),
          subcategory: resolveId(product.subcategory),
          images: product.images || [],
          keyFeatures: product.keyFeatures || [],
        });
      } else if (mode === "create") {
        setFormData(INITIAL_FORM);
      }
      setFeatureInput("");
    },
    []
  );

  const closeModal = useCallback(() => {
    setModal({ isOpen: false, mode: "create", product: null });
    setFormData(INITIAL_FORM);
    setFeatureInput("");
    setUploading(false);
  }, []);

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
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const errors: string[] = [];
    const validFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      if (formData.images.length + validFiles.length >= MAX_IMAGES) {
        errors.push(`Maximum ${MAX_IMAGES} images allowed.`);
        break;
      }
      const err = validateImageFile(files[i]);
      if (err) errors.push(`${files[i].name}: ${err}`);
      else validFiles.push(files[i]);
    }

    if (errors.length > 0) {
      errors.forEach((err) => toast.error(err));
    }
    if (validFiles.length === 0) {
      e.target.value = "";
      return;
    }

    setUploading(true);
    const newImages = [...formData.images];

    try {
      for (const file of validFiles) {
        const payload = new FormData();
        payload.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: payload });
        const data = await res.json();

        if (res.ok) {
          newImages.push(data.url);
        } else {
          toast.error(`${file.name}: ${data.error || "Upload failed"}`);
        }
      }

      setFormData((prev) => ({ ...prev, images: newImages }));
      const addedCount = newImages.length - formData.images.length;
      if (addedCount > 0) toast.success(`${addedCount} image(s) uploaded`);
    } catch {
      toast.error("Error uploading images");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeImage = useCallback((index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  }, []);

  // ── Features ────────────────────────────────────────────────────────────
  const handleFeaturesChange = useCallback((features: string[]) => {
    setFormData((prev) => ({ ...prev, keyFeatures: features }));
  }, []);

  // ── Field updater ───────────────────────────────────────────────────────
  const updateField = useCallback(
    <K extends keyof ProductFormData>(key: K, value: ProductFormData[K]) => {
      setFormData((prev) => {
        const next = { ...prev, [key]: value };
        if (key === "category") next.subcategory = "";
        return next;
      });
    },
    []
  );

  // ── Submit ──────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Product name is required");
      return;
    }
    if (!formData.category || !formData.subcategory) {
      toast.error("Category and subcategory are required");
      return;
    }

    setSubmitting(true);
    try {
      const isEdit = modal.mode === "edit" && modal.product;
      const url = isEdit
        ? `/api/admin/products/${modal.product!._id}`
        : "/api/admin/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success(isEdit ? "Product updated" : "Product created");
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
    if (!modal.product) return;
    const id = modal.product._id;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Product deleted");
        closeModal();
        fetchData();
      } else {
        toast.error("Failed to delete product");
      }
    } catch {
      toast.error("An error occurred");
    } finally {
      setDeletingId(null);
    }
  }, [modal.product, closeModal, fetchData]);

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            Products
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">{products.length} total</p>
        </div>
        <button
          onClick={() => openModal("create")}
          className="bg-orange-600 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-orange-700 transition-colors text-sm font-medium shadow-sm w-full sm:w-auto"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Desktop: Table (hidden on mobile) */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Image
                </th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Subcategory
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
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <EmptyState onAdd={() => openModal("create")} />
                  </td>
                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b border-gray-100 hover:bg-gray-50/70 transition-colors"
                  >
                    <td className="p-4">
                      {product.images && product.images.length > 0 ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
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
                    <td className="p-4">
                      <div className="font-medium text-gray-800">
                        {product.name}
                      </div>
                      {product.keyFeatures &&
                        product.keyFeatures.length > 0 && (
                          <div className="text-xs text-gray-400 mt-0.5">
                            {product.keyFeatures.length} feature
                            {product.keyFeatures.length !== 1 ? "s" : ""}
                          </div>
                        )}
                    </td>
                    <td className="p-4 text-gray-600 text-sm">
                      {resolveName(product.category, "Unknown")}
                    </td>
                    <td className="p-4 text-gray-600 text-sm">
                      {resolveName(product.subcategory, "Unknown")}
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => openModal("edit", product)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Edit size={17} />
                        </button>
                        <button
                          onClick={() => openModal("delete", product)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 size={17} />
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

      {/* Mobile: Card grid (hidden on desktop) */}
      <div className="md:hidden">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200">
            <EmptyState onAdd={() => openModal("create")} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onEdit={() => openModal("edit", product)}
                onDelete={() => openModal("delete", product)}
              />
            ))}
          </div>
        )}
      </div>

      {/* ─── Modal ──────────────────────────────────────────────────────── */}
      {modal.isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center z-50"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-label={
            modal.mode === "delete"
              ? "Delete product"
              : modal.mode === "edit"
                ? "Edit product"
                : "Add product"
          }
        >
          <div
            className="bg-white rounded-t-2xl sm:rounded-3xl shadow-2xl w-full max-w-[760px] max-h-[95vh] sm:max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag indicator for mobile */}
            <div className="sm:hidden flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-gray-300" />
            </div>

            {/* ── Delete ── */}
            {modal.mode === "delete" && modal.product && (
              <div className="p-6">
                <DeleteConfirmation
                  product={modal.product}
                  onConfirm={handleDelete}
                  onCancel={closeModal}
                  isDeleting={deletingId === modal.product._id}
                />
              </div>
            )}

            {/* ── Create / Edit ── */}
            {(modal.mode === "create" || modal.mode === "edit") && (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col flex-1 min-h-0"
              >
                {/* Header */}
                <div className="flex-shrink-0 px-5 sm:px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900">
                    {modal.mode === "edit" ? "Edit Product" : "Add Product"}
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

                {/* Scrollable body */}
                <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
                  {/* Category & Subcategory */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="prod-category"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="prod-category"
                        required
                        value={formData.category}
                        onChange={(e) =>
                          updateField("category", e.target.value)
                        }
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow bg-white"
                      >
                        <option value="">Select a category</option>
                        {categories.map((cat) => (
                          <option key={cat._id} value={cat._id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="prod-subcategory"
                        className="block text-sm font-medium text-gray-700 mb-1.5"
                      >
                        Subcategory <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="prod-subcategory"
                        required
                        value={formData.subcategory}
                        onChange={(e) =>
                          updateField("subcategory", e.target.value)
                        }
                        disabled={!formData.category}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow disabled:opacity-50 disabled:bg-gray-50 bg-white"
                      >
                        <option value="">
                          {formData.category
                            ? "Select a subcategory"
                            : "Select category first"}
                        </option>
                        {filteredSubcategories.map((sub) => (
                          <option key={sub._id} value={sub._id}>
                            {sub.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="prod-name"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Product Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="prod-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      placeholder="e.g. Industrial Pressure Gauge"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow"
                      autoFocus
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label
                      htmlFor="prod-desc"
                      className="block text-sm font-medium text-gray-700 mb-1.5"
                    >
                      Description
                    </label>
                    <textarea
                      id="prod-desc"
                      value={formData.description}
                      onChange={(e) =>
                        updateField("description", e.target.value)
                      }
                      placeholder="Describe the product..."
                      rows={3}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-shadow resize-y"
                    />
                  </div>

                  {/* Images */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Images
                    </label>
                    <ImageUploadArea
                      images={formData.images}
                      uploading={uploading}
                      onUpload={handleImageUpload}
                      onRemove={removeImage}
                      maxImages={MAX_IMAGES}
                    />
                  </div>

                  {/* Key Features — Paragraph mode */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Key Features
                    </label>
                    <p className="text-xs text-gray-400 mb-2">
                      Type each feature on a new line. Supports bullet prefixes
                      ( -, •, * ). Press Ctrl+Enter or click away to save.
                    </p>
                    <FeatureTextarea
                      features={formData.keyFeatures}
                      onFeaturesChange={handleFeaturesChange}
                      disabled={uploading}
                    />
                  </div>
                </div>

                {/* Sticky footer */}
                <div className="flex-shrink-0 px-5 sm:px-6 py-4 border-t border-gray-100 bg-gray-50 sm:rounded-b-xl flex justify-end gap-3">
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
                    {submitting && (
                      <Loader2 size={16} className="animate-spin" />
                    )}
                    {modal.mode === "edit"
                      ? "Update Product"
                      : "Create Product"}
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