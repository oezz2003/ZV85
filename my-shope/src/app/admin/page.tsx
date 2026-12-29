"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { 
  Package, 
  PlusCircle, 
  Search, 
  ArrowLeft, 
  Eye, 
  Trash2, 
  TrendingUp, 
  Upload,
  FolderPlus,
  Layers,
  Users,
  Store,
  Mail,
  CheckCircle,
  Tag,
  DollarSign,
  MessageCircle,
  Image as ImageIcon,
  Lock,
  LogOut,
  ShieldCheck,
  Send,
  Share2,
  Sparkles,
  Globe,
  Pencil
} from "lucide-react";
import { PRODUCTS, BRANDS as INITIAL_BRANDS, Product, ProductVariant, ProductSpec } from "@/data/siteData";

export default function AdminDashboard() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard states
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [categories, setCategories] = useState<string[]>(["WATCHES", "BAGS", "JEWELRY", "ACCESSORIES"]);
  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [leads, setLeads] = useState<any[]>([]);
  const [partnerApps, setPartnerApps] = useState<any[]>([]);
  const [sellSubmissions, setSellSubmissions] = useState<any[]>([]);
  const [affiliates, setAffiliates] = useState<any[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"products" | "sell-submissions" | "partners" | "affiliates" | "leads" | "brands" | "categories">("products");
  
  // New / Edit product form
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBrand, setNewBrand] = useState("");
  const [newCategory, setNewCategory] = useState<string>("WATCHES");
  const [newPrice, setNewPrice] = useState("");
  const [newRetailPrice, setNewRetailPrice] = useState("");
  const [newDiscountPercent, setNewDiscountPercent] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newIsPreOwned, setNewIsPreOwned] = useState(false);
  const [newImg, setNewImg] = useState("");
  const [newImages, setNewImages] = useState<string[]>([]);
  const [newVariants, setNewVariants] = useState<ProductVariant[]>([]);
  const [newSpecs, setNewSpecs] = useState<ProductSpec[]>([]);
  const [variantUploadingId, setVariantUploadingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New category form
  const [newCatName, setNewCatName] = useState("");

  // New / Edit Brand Form (with Logo Upload)
  const [showAddBrandModal, setShowAddBrandModal] = useState(false);
  const [editingBrand, setEditingBrand] = useState<{ name: string; image: string; href: string; count: string } | null>(null);
  const [brandName, setBrandName] = useState("");
  const [brandLogo, setBrandLogo] = useState("");
  const [brandHref, setBrandHref] = useState("/collections/all");
  const [brandUploading, setBrandUploading] = useState(false);
  const [savingBrand, setSavingBrand] = useState(false);
  const brandFileInputRef = useRef<HTMLInputElement>(null);

  // Check auth session on load
  useEffect(() => {
    fetch("/api/admin-auth")
      .then((res) => res.json())
      .then((data) => {
        setIsAuthenticated(!!data.authenticated);
      })
      .catch(() => {
        setIsAuthenticated(false);
      });
  }, []);

  // Load Products, Leads, Partner Applications, and Sell Submissions once authenticated
  useEffect(() => {
    if (!isAuthenticated) return;

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
      })
      .catch(console.error);

    fetch("/api/brands")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setBrands(data);
      })
      .catch(console.error);

    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setCategories(data);
      })
      .catch(console.error);

    fetch("/api/leads")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setLeads(data);
      })
      .catch(console.error);

    fetch("/api/partners")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setPartnerApps(data);
      })
      .catch(console.error);

    fetch("/api/sell-submissions")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setSellSubmissions(data);
      })
      .catch(console.error);

    fetch("/api/affiliates")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setAffiliates(data);
      })
      .catch(console.error);
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");

    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: usernameInput,
          password: passwordInput,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
      } else {
        setAuthError(data.error || "Invalid username or password");
      }
    } catch (err: any) {
      setAuthError(err.message || "An error occurred during authentication");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin-auth", { method: "DELETE" });
      setIsAuthenticated(false);
      setUsernameInput("");
      setPasswordInput("");
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isBrand = false) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (isBrand) setBrandUploading(true);
    else setUploading(true);

    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (data.url) {
          uploadedUrls.push(data.url);
        }
      }

      if (uploadedUrls.length > 0) {
        if (isBrand) {
          setBrandLogo(uploadedUrls[0]);
        } else {
          setNewImages((prev) => [...prev, ...uploadedUrls]);
        }
      } else {
        alert("Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error uploading image");
    } finally {
      e.target.value = "";
      if (isBrand) setBrandUploading(false);
      else setUploading(false);
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setNewTitle("");
    setNewBrand("");
    setNewCategory("WATCHES");
    setNewPrice("");
    setNewRetailPrice("");
    setNewDiscountPercent("");
    setNewDescription("");
    setNewIsPreOwned(false);
    setNewImg("");
    setNewImages([]);
    setNewVariants([]);
    setNewSpecs([]);
    setShowAddModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setNewTitle(product.name);
    setNewBrand(product.brand);
    setNewCategory(product.category);
    setNewPrice(product.price);
    setNewRetailPrice(product.retailPrice || "");
    setNewDiscountPercent(
      product.discountPercent ? String(product.discountPercent) : ""
    );
    setNewDescription(product.description || "");
    setNewIsPreOwned(Boolean(product.isPreOwned));
    setNewImg("");
    setNewImages(
      product.images && product.images.length > 0
        ? product.images
        : product.image
        ? [product.image]
        : []
    );
    setNewVariants(product.variants ? [...product.variants] : []);
    setNewSpecs(product.specs ? product.specs.map((s) => ({ ...s })) : []);
    setShowAddModal(true);
  };

  const handleAddVariant = (type: "SIZE" | "COLOR") => {
    const newVar: ProductVariant = {
      id: `var_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type,
      label: "",
      colorHex: type === "COLOR" ? "#2a201c" : undefined,
      price: "",
      images: [],
    };
    setNewVariants((prev) => [...prev, newVar]);
  };

  const handleUpdateVariant = (id: string, patch: Partial<ProductVariant>) => {
    setNewVariants((prev) => prev.map((v) => (v.id === id ? { ...v, ...patch } : v)));
  };

  const handleRemoveVariant = (id: string) => {
    setNewVariants((prev) => prev.filter((v) => v.id !== id));
  };

  const handleVariantImageUpload = async (
    variantId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setVariantUploadingId(variantId);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (data.url) uploadedUrls.push(data.url);
      }
      if (uploadedUrls.length > 0) {
        setNewVariants((prev) =>
          prev.map((v) =>
            v.id === variantId
              ? { ...v, images: [...(v.images || []), ...uploadedUrls] }
              : v
          )
        );
      }
    } catch (err) {
      console.error(err);
      alert("Error uploading variant image");
    } finally {
      e.target.value = "";
      setVariantUploadingId(null);
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = newImg.trim();
    if (!trimmed) return;
    setNewImages((prev) => [...prev, trimmed]);
    setNewImg("");
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setSavingProduct(true);
    try {
      const isEditing = Boolean(editingProduct);
      const res = await fetch("/api/products", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(isEditing ? { id: editingProduct!.id } : {}),
          name: newTitle,
          brand: newBrand || "Boutique Selection",
          category: newCategory,
          price: newPrice,
          retailPrice: newRetailPrice,
          discountPercent: newDiscountPercent,
          image: newImages[0] || newImg.trim() || undefined,
          images: newImages.length > 0 ? newImages : newImg.trim() ? [newImg.trim()] : [],
          description: newDescription,
          variants: newVariants,
          specs: newSpecs,
          isPreOwned: newIsPreOwned,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.error || "Failed to save product");
        return;
      }

      if (Array.isArray(data.products)) {
        setProducts(data.products);
      }
      setShowAddModal(false);
      setEditingProduct(null);
      setNewTitle("");
      setNewBrand("");
      setNewPrice("");
      setNewDescription("");
      setNewIsPreOwned(false);
      setNewImg("");
      setNewImages([]);
      setNewVariants([]);
      setNewSpecs([]);
    } catch (err) {
      console.error(err);
      alert("Error saving product");
    } finally {
      setSavingProduct(false);
    }
  };

  const openAddBrandModal = () => {
    setEditingBrand(null);
    setBrandName("");
    setBrandLogo("");
    setBrandHref("/collections/all");
    setShowAddBrandModal(true);
  };

  const openEditBrandModal = (b: { name: string; image: string; href: string; count: string }) => {
    setEditingBrand(b);
    setBrandName(b.name);
    setBrandLogo(b.image);
    setBrandHref(b.href || "/collections/all");
    setShowAddBrandModal(true);
  };

  const handleSaveBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;

    setSavingBrand(true);
    try {
      const isEditing = Boolean(editingBrand);
      const res = await fetch("/api/brands", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(isEditing ? { originalName: editingBrand!.name } : {}),
          name: brandName.trim(),
          image: brandLogo.trim(),
          href: brandHref.trim() || "/collections/all",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.error || "Failed to save brand");
        return;
      }
      if (Array.isArray(data.brands)) {
        setBrands(data.brands);
      }
      // Refresh products in case brand was renamed
      if (isEditing && brandName.trim() !== editingBrand!.name) {
        fetch("/api/products")
          .then((r) => r.json())
          .then((pData) => {
            if (Array.isArray(pData)) setProducts(pData);
          })
          .catch(console.error);
      }
      setShowAddBrandModal(false);
      setEditingBrand(null);
      setBrandName("");
      setBrandLogo("");
      setBrandHref("/collections/all");
    } catch (err) {
      console.error(err);
      alert("Error saving brand");
    } finally {
      setSavingBrand(false);
    }
  };

  const handleDeleteBrand = async (name: string) => {
    if (!confirm(`Delete brand "${name}"?`)) return;
    try {
      const res = await fetch(`/api/brands?name=${encodeURIComponent(name)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success && Array.isArray(data.brands)) {
        setBrands(data.brands);
      } else {
        alert(data.error || "Failed to delete brand");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting brand");
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = newCatName.trim().toUpperCase();
    if (!formatted || categories.includes(formatted)) return;

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formatted }),
      });
      const data = await res.json();
      if (res.ok && data.success && Array.isArray(data.categories)) {
        setCategories(data.categories);
        setNewCatName("");
      } else {
        alert(data.error || "Failed to add category");
      }
    } catch (err) {
      console.error(err);
      alert("Error adding category");
    }
  };

  const handleDeleteCategory = async (cat: string) => {
    if (!confirm(`Delete category "${cat}"?`)) return;
    try {
      const res = await fetch(`/api/categories?name=${encodeURIComponent(cat)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success && Array.isArray(data.categories)) {
        setCategories(data.categories);
      } else {
        alert(data.error || "Failed to delete category");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting category");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to remove this piece from inventory?")) return;
    try {
      const res = await fetch(`/api/products?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success && Array.isArray(data.products)) {
        setProducts(data.products);
      } else {
        alert(data.error || "Failed to delete product");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
    }
  };

  // Loading state
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#f6f2ec] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2a201c]" />
      </div>
    );
  }

  // Login Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f6f2ec] text-[#2a201c] flex flex-col justify-center items-center px-4">
        <div className="w-full max-w-md bg-[#fdfbf7] border border-[#e2d8cb] rounded-3xl p-8 space-y-6 shadow-xl">
          <div className="text-center space-y-2">
            <div className="size-12 rounded-full bg-[#efe9e0] border border-[#e2d8cb] mx-auto flex items-center justify-center text-[#2a201c]">
              <Lock className="size-5" />
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#2a201c]">
              ZV85 Boutique
            </h1>
            <p className="text-xs text-[#8c7361] uppercase tracking-wider font-semibold">
              Restricted Concierge &amp; Admin Portal
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 text-center font-medium">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5c4738] font-bold mb-1.5">
                Username
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="admin"
                className="w-full bg-[#efe9e0]/80 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#5c4738] font-bold mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#efe9e0]/80 border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#2a201c] focus:bg-white transition"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full mt-2 py-3 rounded-xl bg-[#2a201c] text-[#f6f2ec] text-xs uppercase font-bold tracking-widest hover:bg-[#43342d] transition shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              {authLoading ? (
                <span>Verifying...</span>
              ) : (
                <>
                  <ShieldCheck className="size-4 text-[#c5eef2]" />
                  <span>Authenticate Session</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#8c7361] hover:text-[#2a201c] transition font-medium"
            >
              <ArrowLeft className="size-3.5" />
              <span>Return to Boutique</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Dashboard
  return (
    <div className="min-h-screen bg-[#f6f2ec] text-[#2a201c] flex flex-col">
      {/* Admin Top Navigation */}
      <header className="border-b border-[#e2d8cb] bg-[#efe9e0] px-6 py-4 sticky top-0 z-40">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#5c4738] hover:text-[#2a201c] transition font-bold"
            >
              <ArrowLeft className="size-4" />
              <span>Back to Boutique</span>
            </Link>
            <div className="h-4 w-px bg-[#e2d8cb]" />
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="font-display font-bold text-lg text-[#2a201c]">ZV85 Boutique Command Center</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs px-3 py-1 rounded-full bg-[#c5eef2] text-[#2a201c] border border-[#9edae1] font-semibold hidden sm:inline">
              Direct Inquiries Mode
            </span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#e2d8cb] bg-[#fdfbf7] text-xs font-bold text-[#5c4738] hover:text-[#2a201c] hover:border-[#2a201c] transition cursor-pointer"
            >
              <LogOut className="size-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 mx-auto max-w-7xl w-full p-6 space-y-8">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-5 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#8c7361]">
              <span className="text-xs uppercase tracking-wider font-semibold">Sell / Appraisal</span>
              <DollarSign className="size-4 text-[#2a201c]" />
            </div>
            <p className="text-3xl font-display font-bold text-[#2a201c]">{sellSubmissions.length}</p>
            <p className="text-xs text-amber-700 font-semibold">Pending Appraisal</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#8c7361]">
              <span className="text-xs uppercase tracking-wider font-semibold">Dealers / Partners</span>
              <Store className="size-4 text-[#2a201c]" />
            </div>
            <p className="text-3xl font-display font-bold text-[#2a201c]">
              {partnerApps.length}
            </p>
            <p className="text-xs text-[#5c4738]">Marketplace</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#8c7361]">
              <span className="text-xs uppercase tracking-wider font-semibold">Affiliate Team</span>
              <Share2 className="size-4 text-[#2a201c]" />
            </div>
            <p className="text-3xl font-display font-bold text-[#2a201c]">
              {affiliates.length}
            </p>
            <p className="text-xs text-indigo-700 font-semibold">Creators &amp; Marketing</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#8c7361]">
              <span className="text-xs uppercase tracking-wider font-semibold">VIP Leads</span>
              <Mail className="size-4 text-[#2a201c]" />
            </div>
            <p className="text-3xl font-display font-bold text-[#2a201c]">
              {leads.length}
            </p>
            <p className="text-xs text-emerald-700 font-semibold">Subscribed</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-2 shadow-sm">
            <div className="flex items-center justify-between text-[#8c7361]">
              <span className="text-xs uppercase tracking-wider font-semibold">Active Inventory</span>
              <Package className="size-4 text-[#2a201c]" />
            </div>
            <p className="text-3xl font-display font-bold text-[#2a201c]">{products.length}</p>
            <p className="text-xs text-emerald-700 font-semibold">100% Certified</p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="flex border-b border-[#e2d8cb] gap-8 overflow-x-auto pb-1 no-scrollbar">
          <button
            onClick={() => setActiveTab("products")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase transition cursor-pointer shrink-0 border-b-2 ${
              activeTab === "products"
                ? "border-[#2a201c] text-[#2a201c]"
                : "border-transparent text-[#8c7361] hover:text-[#2a201c]"
            }`}
          >
            Vault Pieces ({products.length})
          </button>

          <button
            onClick={() => setActiveTab("sell-submissions")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase transition cursor-pointer shrink-0 border-b-2 ${
              activeTab === "sell-submissions"
                ? "border-[#2a201c] text-[#2a201c]"
                : "border-transparent text-[#8c7361] hover:text-[#2a201c]"
            }`}
          >
            Sell Requests ({sellSubmissions.length})
          </button>

          <button
            onClick={() => setActiveTab("partners")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase transition cursor-pointer shrink-0 border-b-2 ${
              activeTab === "partners"
                ? "border-[#2a201c] text-[#2a201c]"
                : "border-transparent text-[#8c7361] hover:text-[#2a201c]"
            }`}
          >
            Marketplace Apps ({partnerApps.length})
          </button>

          <button
            onClick={() => setActiveTab("affiliates")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase transition cursor-pointer shrink-0 border-b-2 ${
              activeTab === "affiliates"
                ? "border-[#2a201c] text-[#2a201c]"
                : "border-transparent text-[#8c7361] hover:text-[#2a201c]"
            }`}
          >
            Affiliate Team ({affiliates.length})
          </button>

          <button
            onClick={() => setActiveTab("leads")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase transition cursor-pointer shrink-0 border-b-2 ${
              activeTab === "leads"
                ? "border-[#2a201c] text-[#2a201c]"
                : "border-transparent text-[#8c7361] hover:text-[#2a201c]"
            }`}
          >
            VIP Leads ({leads.length})
          </button>

          <button
            onClick={() => setActiveTab("brands")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase transition cursor-pointer shrink-0 border-b-2 ${
              activeTab === "brands"
                ? "border-[#2a201c] text-[#2a201c]"
                : "border-transparent text-[#8c7361] hover:text-[#2a201c]"
            }`}
          >
            Brands &amp; Logos ({brands.length})
          </button>

          <button
            onClick={() => setActiveTab("categories")}
            className={`pb-4 text-sm font-bold tracking-wider uppercase transition cursor-pointer shrink-0 border-b-2 ${
              activeTab === "categories"
                ? "border-[#2a201c] text-[#2a201c]"
                : "border-transparent text-[#8c7361] hover:text-[#2a201c]"
            }`}
          >
            Categories ({categories.length})
          </button>
        </div>

        {/* TAB 1: INVENTORY */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="size-4 text-[#8c7361] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search pieces or brands..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#fdfbf7] border border-[#e2d8cb] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                />
              </div>

              <button
                onClick={openAddModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2a201c] text-sm font-bold text-[#f6f2ec] uppercase hover:bg-[#43342d] transition shadow-md cursor-pointer"
              >
                <PlusCircle className="size-4 text-[#c5eef2]" />
                <span>Add New Piece</span>
              </button>
            </div>

            {/* Table */}
            <div className="rounded-2xl border border-[#e2d8cb] bg-[#fdfbf7] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#efe9e0] border-b border-[#e2d8cb] text-xs uppercase tracking-wider text-[#5c4738] font-bold">
                    <tr>
                      <th className="py-4 px-6">Piece</th>
                      <th className="py-4 px-6">Category</th>
                      <th className="py-4 px-6">Brand</th>
                      <th className="py-4 px-6">Price</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2d8cb]">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-[#efe9e0]/40 transition">
                        <td className="py-4 px-6 flex items-center gap-4">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="size-12 rounded-lg bg-[#efe9e0] object-contain p-1 border border-[#e2d8cb]"
                          />
                          <div>
                            <p className="font-semibold text-[#2a201c] line-clamp-1">{p.name}</p>
                            <span className="text-xs text-[#8c7361]">{p.id}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#efe9e0] text-[#5c4738] border border-[#e2d8cb]">
                            {p.category}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-[#2a201c] font-medium">
                          {p.brand}
                        </td>
                        <td className="py-4 px-6 font-display font-bold text-[#2a201c]">
                          {p.price}
                        </td>
                        <td className="py-4 px-6 text-right space-x-1">
                          <Link
                            href={p.href}
                            target="_blank"
                            className="p-2 inline-flex items-center rounded-lg hover:bg-[#efe9e0] text-[#5c4738] hover:text-[#2a201c] transition"
                            title="Preview Piece"
                          >
                            <Eye className="size-4" />
                          </Link>
                          <button
                            onClick={() => openEditModal(p)}
                            className="p-2 inline-flex items-center rounded-lg hover:bg-[#c5eef2]/60 text-[#5c4738] hover:text-[#2a201c] transition cursor-pointer"
                            title="Edit Piece"
                          >
                            <Pencil className="size-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="p-2 inline-flex items-center rounded-lg hover:bg-red-50 text-red-600 transition cursor-pointer"
                            title="Delete Piece"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SELL / APPRAISAL REQUESTS */}
        {activeTab === "sell-submissions" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#2a201c]">Customer Appraisal &amp; Sell Inquiries</h3>
              <p className="text-sm text-[#5c4738]">Inquiries received from customers wishing to consign or sell their luxury pieces.</p>
            </div>

            {sellSubmissions.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {sellSubmissions.map((sub) => (
                  <div key={sub.id} className="p-6 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-4 shadow-sm">
                    <div className="flex items-start justify-between border-b border-[#e2d8cb] pb-3">
                      <div>
                        <span className="text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#c5eef2] text-[#2a201c] font-bold">
                          {sub.category}
                        </span>
                        <h4 className="font-display text-xl font-bold text-[#2a201c] mt-1">{sub.model}</h4>
                      </div>
                      <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                        {sub.status || "Pending"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[#8c7361] block">Client Name:</span>
                        <span className="font-semibold text-[#2a201c]">{sub.name}</span>
                      </div>
                      <div>
                        <span className="text-[#8c7361] block">Target Payout:</span>
                        <span className="font-bold text-[#2a201c]">{sub.targetPrice || "Open to Offer"}</span>
                      </div>
                      <div>
                        <span className="text-[#8c7361] block">Box &amp; Papers:</span>
                        <span className="font-semibold text-[#2a201c]">{sub.boxPapers || "None"}</span>
                      </div>
                      <div>
                        <span className="text-[#8c7361] block">Date Submitted:</span>
                        <span className="text-[#5c4738]">{new Date(sub.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {sub.notes && (
                      <p className="text-xs text-[#5c4738] bg-[#efe9e0] p-3 rounded-xl italic">
                        "{sub.notes}"
                      </p>
                    )}

                    {/* Photos list if any */}
                    {sub.images && sub.images.length > 0 && (
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#8c7361] font-bold block mb-2">
                          Client Uploaded Photos ({sub.images.length}):
                        </span>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                          {sub.images.map((imgUrl: string, idx: number) => (
                            <a key={idx} href={imgUrl} target="_blank" rel="noreferrer" className="shrink-0">
                              <img
                                src={imgUrl}
                                alt={`Piece photo ${idx + 1}`}
                                className="size-16 object-cover rounded-xl border border-[#e2d8cb] hover:opacity-80 transition"
                              />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex items-center justify-between border-t border-[#e2d8cb]">
                      <a
                        href={`https://wa.me/${sub.phone.replace(/[^0-9]/g, "")}?text=Hello%20${encodeURIComponent(sub.name)},%20we%20reviewed%20your%20appraisal%20submission%20for%20the%20${encodeURIComponent(sub.model)}%20at%20ZV85%20Boutique.`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2a201c] text-xs font-bold text-[#f6f2ec] hover:bg-[#43342d] transition"
                      >
                        <MessageCircle className="size-3.5 text-[#c5eef2]" />
                        <span>Contact Client via WhatsApp</span>
                      </a>
                      <span className="text-xs text-[#8c7361]">{sub.phone}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-2">
                <DollarSign className="size-8 text-[#8c7361] mx-auto" />
                <p className="font-bold text-[#2a201c]">No sell requests yet.</p>
                <p className="text-xs text-[#5c4738]">Customer submissions from /pages/sell-with-us will appear here.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PARTNER APPLICATIONS */}
        {activeTab === "partners" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#2a201c]">Marketplace Partner Applications</h3>
              <p className="text-sm text-[#5c4738]">Dealers and collectors applying to sell their inventory on ZV85.</p>
            </div>

            {partnerApps.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {partnerApps.map((app) => (
                  <div key={app.id} className="p-6 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-4 shadow-sm">
                    <div className="flex items-start justify-between border-b border-[#e2d8cb] pb-3">
                      <div>
                        <h4 className="font-display text-xl font-bold text-[#2a201c]">{app.name}</h4>
                        <p className="text-xs text-[#8c7361]">{app.storeName || "Private Collector"}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#c5eef2] text-[10px] font-bold uppercase text-[#2a201c] border border-[#9edae1]">
                        {app.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-[#8c7361] block">WhatsApp:</span>
                        <a href={`https://wa.me/${app.phone.replace(/[^0-9]/g, "")}`} target="_blank" className="font-bold text-[#2a201c] hover:underline">
                          {app.phone}
                        </a>
                      </div>
                      <div>
                        <span className="text-[#8c7361] block">Email:</span>
                        <span className="font-semibold text-[#2a201c]">{app.email || "N/A"}</span>
                      </div>
                      <div>
                        <span className="text-[#8c7361] block">Specialty:</span>
                        <span className="font-semibold text-[#2a201c]">{app.category}</span>
                      </div>
                      <div>
                        <span className="text-[#8c7361] block">Inventory Size:</span>
                        <span className="font-semibold text-[#2a201c]">{app.inventorySize}</span>
                      </div>
                    </div>

                    {app.instagram && (
                      <p className="text-xs text-[#5c4738]">
                        <strong>Instagram / Web:</strong> {app.instagram}
                      </p>
                    )}

                    {app.message && (
                      <div className="p-3 rounded-xl bg-[#efe9e0] text-xs text-[#5c4738] leading-relaxed">
                        "{app.message}"
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-2">
                <Store className="size-8 text-[#8c7361] mx-auto" />
                <p className="font-bold text-[#2a201c]">No partner applications yet.</p>
                <p className="text-xs text-[#5c4738]">Submissions from /pages/join-marketplace will populate here.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: AFFILIATE APPLICATIONS */}
        {activeTab === "affiliates" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#2a201c]">Affiliate &amp; Creator Network</h3>
                <p className="text-sm text-[#5c4738]">Applications received from creators wishing to join the ZV85 marketing and affiliate team.</p>
              </div>
              <span className="text-xs px-3 py-1.5 rounded-full bg-[#efe9e0] border border-[#e2d8cb] font-bold text-[#2a201c] shrink-0 self-start sm:self-auto">
                {affiliates.length} Total Applications
              </span>
            </div>

            {affiliates.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {affiliates.map((aff) => (
                  <div key={aff.id} className="p-6 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] space-y-5 shadow-sm">
                    {/* Header */}
                    <div className="flex items-start justify-between border-b border-[#e2d8cb] pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-display text-xl font-bold text-[#2a201c]">{aff.fullName}</h4>
                          {aff.totalFollowers && (
                            <span className="px-2 py-0.5 rounded-full bg-[#efe9e0] text-[10px] font-bold text-[#2a201c] border border-[#e2d8cb]">
                              {aff.totalFollowers} followers
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#8c7361] mt-0.5">
                          Submitted on {new Date(aff.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-[10px] font-bold uppercase text-indigo-900 border border-indigo-200">
                        {aff.status || "Pending"}
                      </span>
                    </div>

                    {/* Social Handles Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-[#efe9e0]/60 border border-[#e2d8cb] text-xs">
                      <div>
                        <span className="text-[#8c7361] block font-medium">Instagram:</span>
                        <span className="font-bold text-[#2a201c]">{aff.instagramUsername || "—"}</span>
                      </div>
                      <div>
                        <span className="text-[#8c7361] block font-medium">TikTok:</span>
                        <span className="font-bold text-[#2a201c]">{aff.tiktokUsername || "—"}</span>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <span className="text-[#8c7361] block font-medium">Audience:</span>
                        <span className="font-bold text-[#2a201c]">{aff.audienceLocation || "Egypt"}</span>
                      </div>
                    </div>

                    {/* Question Answers Details */}
                    <div className="space-y-3 text-xs text-[#5c4738]">
                      {aff.contentType && (
                        <div>
                          <strong className="text-[#2a201c] block">Content Type:</strong>
                          <p>{aff.contentType}</p>
                        </div>
                      )}

                      {aff.audienceLuxuryInterest && (
                        <div>
                          <strong className="text-[#2a201c] block">Audience Luxury Interest (Watches/Bags/Jewelry):</strong>
                          <p className="bg-[#efe9e0]/40 p-2 rounded-lg border border-[#e2d8cb]/60">{aff.audienceLuxuryInterest}</p>
                        </div>
                      )}

                      {aff.promotionStrategy && (
                        <div>
                          <strong className="text-[#2a201c] block">Promotion Strategy for ZV85:</strong>
                          <p className="bg-[#efe9e0]/40 p-2 rounded-lg border border-[#e2d8cb]/60">{aff.promotionStrategy}</p>
                        </div>
                      )}

                      {aff.reasonToJoin && (
                        <div>
                          <strong className="text-[#2a201c] block">Why Join ZV85:</strong>
                          <p className="italic">"{aff.reasonToJoin}"</p>
                        </div>
                      )}

                      {aff.previousExperience && (
                        <div>
                          <strong className="text-[#2a201c] block">Previous Affiliate Experience:</strong>
                          <p>{aff.previousExperience}</p>
                        </div>
                      )}

                      {aff.otherSocialProfiles && (
                        <div>
                          <strong className="text-[#2a201c] block">Other Links / Website:</strong>
                          <p className="truncate text-blue-800">{aff.otherSocialProfiles}</p>
                        </div>
                      )}
                    </div>

                    {/* Direct Actions */}
                    <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2d8cb]">
                      <a
                        href={`https://wa.me/${aff.phone.replace(/[^0-9]/g, "")}?text=Hello%20${encodeURIComponent(aff.fullName)},%20we%20reviewed%20your%20Affiliate%20Application%20at%20ZV85%20Boutique.`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2a201c] text-xs font-bold text-[#f6f2ec] hover:bg-[#43342d] transition"
                      >
                        <MessageCircle className="size-3.5 text-[#c5eef2]" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <div className="text-right text-xs">
                        <span className="text-[#8c7361] block">{aff.phone}</span>
                        {aff.email && <span className="text-[#8c7361] text-[11px]">{aff.email}</span>}
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-2">
                <Share2 className="size-8 text-[#8c7361] mx-auto" />
                <p className="font-bold text-[#2a201c]">No affiliate applications yet.</p>
                <p className="text-xs text-[#5c4738]">Applications submitted through /pages/affiliate will appear here.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: VIP LEADS CAPTURED */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#2a201c]">VIP Client Leads</h3>
              <p className="text-sm text-[#5c4738]">Emails and interests captured from first-time visitors via the welcome popup.</p>
            </div>

            {leads.length > 0 ? (
              <div className="rounded-2xl border border-[#e2d8cb] bg-[#fdfbf7] overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#efe9e0] border-b border-[#e2d8cb] text-xs uppercase tracking-wider text-[#5c4738] font-bold">
                      <tr>
                        <th className="py-4 px-6">Collector Email</th>
                        <th className="py-4 px-6">Interests</th>
                        <th className="py-4 px-6">Captured At</th>
                        <th className="py-4 px-6 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2d8cb]">
                      {leads.map((l) => (
                        <tr key={l.id} className="hover:bg-[#efe9e0]/40 transition">
                          <td className="py-4 px-6 font-semibold text-[#2a201c]">
                            {l.email}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex flex-wrap gap-1.5">
                              {l.interests && l.interests.map((i: string) => (
                                <span key={i} className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#c5eef2] text-[#2a201c] border border-[#9edae1]">
                                  {i}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-4 px-6 text-xs text-[#8c7361]">
                            {new Date(l.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-6 text-right">
                            <a
                              href={`mailto:${l.email}`}
                              className="text-xs font-bold text-[#2a201c] hover:underline"
                            >
                              Send Invitation
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="p-12 rounded-3xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-2">
                <Mail className="size-8 text-[#8c7361] mx-auto" />
                <p className="font-bold text-[#2a201c]">No leads captured yet.</p>
                <p className="text-xs text-[#5c4738]">Visitor popup entries will be collected here automatically.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: BRANDS & LOGO UPLOAD */}
        {activeTab === "brands" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#2a201c]">Brand Houses &amp; Logos</h3>
                <p className="text-sm text-[#5c4738]">Manage boutique brands with custom uploaded logos.</p>
              </div>
              <button
                onClick={openAddBrandModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2a201c] text-sm font-bold text-[#f6f2ec] uppercase hover:bg-[#43342d] transition shadow-md cursor-pointer"
              >
                <PlusCircle className="size-4 text-[#c5eef2]" />
                <span>Add Brand &amp; Logo</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {brands.map((b) => {
                const linkedCount = products.filter(
                  (p) => p.brand.toLowerCase() === b.name.toLowerCase()
                ).length;
                return (
                  <div key={b.name} className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] text-center space-y-4 shadow-sm relative group">
                    <div className="aspect-[4/3] w-full flex items-center justify-center p-3 bg-[#efe9e0] rounded-xl">
                      <img src={b.image} alt={b.name} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div>
                      <h4 className="font-display text-xl font-bold text-[#2a201c]">{b.name}</h4>
                      <p className="text-xs text-[#8c7361] mt-1">
                        {linkedCount} {linkedCount === 1 ? "piece" : "pieces"} linked
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-2 pt-2 border-t border-[#e2d8cb]/60">
                      <button
                        onClick={() => openEditBrandModal(b)}
                        className="px-3 py-1.5 rounded-lg bg-[#efe9e0] hover:bg-[#c5eef2] text-xs font-semibold text-[#2a201c] inline-flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Pencil className="size-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteBrand(b.name)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 transition cursor-pointer"
                        title="Delete Brand"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 6: CATEGORIES */}
        {activeTab === "categories" && (
          <div className="space-y-6 max-w-2xl">
            <div className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] shadow-sm space-y-4">
              <h3 className="font-display text-xl font-bold text-[#2a201c]">Create New Category</h3>
              <form onSubmit={handleAddCategory} className="flex gap-4">
                <input
                  type="text"
                  required
                  placeholder="e.g. JEWELRY, SUNGLASSES, VINTAGE"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="flex-1 bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2.5 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#2a201c] text-sm font-bold text-[#f6f2ec] uppercase hover:bg-[#43342d] transition shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <FolderPlus className="size-4" />
                  <span>Add Category</span>
                </button>
              </form>
            </div>

            <div className="p-6 rounded-2xl bg-[#fdfbf7] border border-[#e2d8cb] shadow-sm space-y-4">
              <h3 className="font-display text-lg font-bold text-[#2a201c]">Active Categories</h3>
              <div className="divide-y divide-[#e2d8cb]">
                {categories.map((cat) => (
                  <div key={cat} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm text-[#2a201c]">{cat}</p>
                      <p className="text-xs text-[#8c7361]">
                        {products.filter((p) => p.category === cat).length} pieces assigned
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(cat)}
                      className="text-xs text-red-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Add / Edit Piece Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-[#fdfbf7] border border-[#e2d8cb] rounded-2xl w-full max-w-lg p-6 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#e2d8cb] pb-4">
              <h3 className="font-display text-xl font-bold text-[#2a201c]">
                {editingProduct ? "Edit Piece" : "Add Piece to Boutique"}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingProduct(null);
                }}
                className="text-[#5c4738] hover:text-[#2a201c] text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">Piece Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Longines HydroConquest Automatic 41mm"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">Brand</label>
                  <input
                    type="text"
                    required
                    list="brands-list"
                    placeholder="e.g. Longines"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                  />
                  <datalist id="brands-list">
                    {brands.map((b) => (
                      <option key={b.name} value={b.name} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">Our Price</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="e.g. 95000, EGP 95,000 or Price on Request"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="flex-1 bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                  />
                  <button
                    type="button"
                    onClick={() => setNewPrice("Price on Request")}
                    className="px-3 py-2 rounded-xl bg-[#efe9e0] border border-[#e2d8cb] text-xs font-semibold text-[#5c4738] hover:text-[#2a201c] hover:border-[#9edae1] transition cursor-pointer shrink-0"
                  >
                    Price on Request
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">
                    Retail Price (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 160000"
                    value={newRetailPrice}
                    onChange={(e) => setNewRetailPrice(e.target.value)}
                    className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">
                    Discount % (auto if empty)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    placeholder="Auto calculated"
                    value={newDiscountPercent}
                    onChange={(e) => setNewDiscountPercent(e.target.value)}
                    className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">Piece Description &amp; Condition</label>
                <textarea
                  rows={3}
                  placeholder="Details about movement, case diameter, year, box/papers provenance..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                />
              </div>

              <label className="flex items-center gap-3 p-3 rounded-xl bg-[#efe9e0]/70 border border-[#e2d8cb] cursor-pointer">
                <input
                  type="checkbox"
                  checked={newIsPreOwned}
                  onChange={(e) => setNewIsPreOwned(e.target.checked)}
                  className="size-4 accent-[#2a201c] cursor-pointer"
                />
                <div>
                  <span className="block text-xs font-bold uppercase text-[#2a201c]">
                    Pre-Owned Piece
                  </span>
                  <span className="block text-[11px] text-[#5c4738]">
                    Shows the Pre-Owned badge and hides the &ldquo;Ask about pre-owned option&rdquo; button.
                  </span>
                </div>
              </label>

              <div className="space-y-2">
                <label className="block text-xs uppercase text-[#5c4738] font-bold">
                  Piece Gallery ({newImages.length} {newImages.length === 1 ? "image" : "images"})
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Paste image URL or upload multiple files..."
                    value={newImg}
                    onChange={(e) => setNewImg(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddImageUrl();
                      }
                    }}
                    className="flex-1 bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                  />
                  {newImg.trim() && (
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="px-3 py-2 rounded-xl bg-[#efe9e0] border border-[#e2d8cb] text-xs font-bold text-[#2a201c] hover:border-[#9edae1] transition cursor-pointer"
                    >
                      Add URL
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="px-4 py-2 rounded-xl bg-[#c5eef2] border border-[#9edae1] text-xs font-bold text-[#2a201c] flex items-center gap-1.5 hover:bg-[#b2e5ea] transition cursor-pointer shrink-0"
                  >
                    <Upload className="size-3.5" />
                    <span>{uploading ? "Uploading..." : "Upload Photos"}</span>
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={(e) => handleFileUpload(e, false)}
                    accept="image/*"
                    multiple
                    className="hidden"
                  />
                </div>

                {newImages.length > 0 && (
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {newImages.map((imgUrl, idx) => (
                      <div
                        key={`${imgUrl}-${idx}`}
                        className="relative group p-1.5 rounded-xl bg-[#efe9e0] border border-[#e2d8cb] flex flex-col items-center gap-1"
                      >
                        <img
                          src={imgUrl}
                          alt={`Piece ${idx + 1}`}
                          className="h-16 w-full object-contain rounded-lg bg-white p-1"
                        />
                        <div className="flex items-center justify-between w-full px-1">
                          {idx === 0 ? (
                            <span className="text-[10px] font-bold text-[#2a201c] bg-[#c5eef2] px-1.5 py-0.5 rounded">
                              Main
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setNewImages((prev) => [
                                  imgUrl,
                                  ...prev.filter((_, i) => i !== idx),
                                ])
                              }
                              className="text-[10px] text-[#5c4738] hover:text-[#2a201c] underline cursor-pointer"
                            >
                              Set Main
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setNewImages((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-[10px] font-bold text-red-600 hover:text-red-800 cursor-pointer"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Dynamic Piece Specifications */}
              <div className="space-y-3 pt-4 border-t border-[#e2d8cb]">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs uppercase text-[#5c4738] font-bold">
                    Piece Specifications ({newSpecs.length})
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setNewSpecs((prev) => [...prev, { label: "", value: "" }])
                    }
                    className="px-3 py-1 rounded-lg bg-[#efe9e0] border border-[#e2d8cb] text-xs font-semibold text-[#2a201c] hover:border-[#2a201c] transition cursor-pointer"
                  >
                    + Add Spec
                  </button>
                </div>

                {newSpecs.length > 0 && (
                  <div className="space-y-2">
                    {newSpecs.map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="Label (e.g. Case Size)"
                          value={spec.label}
                          onChange={(e) =>
                            setNewSpecs((prev) =>
                              prev.map((s, i) =>
                                i === idx ? { ...s, label: e.target.value } : s
                              )
                            )
                          }
                          className="w-2/5 bg-[#efe9e0] border border-[#e2d8cb] rounded-lg px-3 py-1.5 text-xs text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                        />
                        <input
                          type="text"
                          placeholder="Value (e.g. 41mm)"
                          value={spec.value}
                          onChange={(e) =>
                            setNewSpecs((prev) =>
                              prev.map((s, i) =>
                                i === idx ? { ...s, value: e.target.value } : s
                              )
                            )
                          }
                          className="flex-1 bg-[#efe9e0] border border-[#e2d8cb] rounded-lg px-3 py-1.5 text-xs text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setNewSpecs((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="px-2 py-1 text-xs font-bold text-red-600 hover:text-red-800 cursor-pointer"
                          title="Remove spec"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Optional Variants (Sizes / Colors with custom prices & matching photos) */}
              <div className="space-y-3 pt-4 border-t border-[#e2d8cb]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs uppercase text-[#5c4738] font-bold">
                    Optional Variants ({newVariants.length})
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddVariant("SIZE")}
                      className="px-3 py-1 rounded-lg bg-[#efe9e0] border border-[#e2d8cb] text-xs font-semibold text-[#2a201c] hover:border-[#2a201c] transition cursor-pointer"
                    >
                      + Size Variant
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddVariant("COLOR")}
                      className="px-3 py-1 rounded-lg bg-[#c5eef2] border border-[#9edae1] text-xs font-semibold text-[#2a201c] hover:bg-[#b2e5ea] transition cursor-pointer"
                    >
                      + Color Variant
                    </button>
                  </div>
                </div>

                {newVariants.length > 0 && (
                  <div className="space-y-3">
                    {newVariants.map((variant) => (
                      <div
                        key={variant.id}
                        className="p-3 rounded-xl bg-[#efe9e0]/70 border border-[#e2d8cb] space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase tracking-wider font-bold text-[#5c4738] bg-white px-2 py-0.5 rounded border border-[#e2d8cb]">
                            {variant.type}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveVariant(variant.id)}
                            className="text-xs font-bold text-red-600 hover:text-red-800 cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder={variant.type === "COLOR" ? "Color name (e.g. Navy)" : "Size (e.g. 36mm, M)"}
                            value={variant.label}
                            onChange={(e) =>
                              handleUpdateVariant(variant.id, { label: e.target.value })
                            }
                            className="bg-white border border-[#e2d8cb] rounded-lg px-3 py-1.5 text-xs text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                          />
                          <input
                            type="text"
                            placeholder="Price override (optional)"
                            value={variant.price || ""}
                            onChange={(e) =>
                              handleUpdateVariant(variant.id, { price: e.target.value })
                            }
                            className="bg-white border border-[#e2d8cb] rounded-lg px-3 py-1.5 text-xs text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                          />
                        </div>

                        {variant.type === "COLOR" && (
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <label className="text-[11px] font-semibold text-[#5c4738]">
                                Swatch:
                              </label>
                              <input
                                type="color"
                                value={variant.colorHex || "#2a201c"}
                                onChange={(e) =>
                                  handleUpdateVariant(variant.id, { colorHex: e.target.value })
                                }
                                className="h-7 w-10 rounded border border-[#e2d8cb] cursor-pointer bg-white"
                              />
                              <label className="ml-auto px-3 py-1 rounded-lg bg-[#c5eef2] border border-[#9edae1] text-[11px] font-bold text-[#2a201c] cursor-pointer hover:bg-[#b2e5ea] transition">
                                {variantUploadingId === variant.id ? "Uploading..." : "Upload Color Photos"}
                                <input
                                  type="file"
                                  accept="image/*"
                                  multiple
                                  className="hidden"
                                  onChange={(e) => handleVariantImageUpload(variant.id, e)}
                                />
                              </label>
                            </div>

                            {variant.images && variant.images.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {variant.images.map((vImg, idx) => (
                                  <div
                                    key={`${vImg}-${idx}`}
                                    className="relative p-1 rounded-lg bg-white border border-[#e2d8cb]"
                                  >
                                    <img
                                      src={vImg}
                                      alt={`${variant.label} ${idx + 1}`}
                                      className="size-11 object-contain rounded"
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleUpdateVariant(variant.id, {
                                          images: (variant.images || []).filter((_, i) => i !== idx),
                                        })
                                      }
                                      className="absolute -top-1.5 -right-1.5 size-4 rounded-full bg-red-600 text-white text-[9px] font-bold flex items-center justify-center cursor-pointer"
                                    >
                                      ✕
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#e2d8cb]">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingProduct(null);
                  }}
                  className="px-4 py-2 rounded-xl text-sm text-[#5c4738] hover:text-[#2a201c]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="px-6 py-2 rounded-xl bg-[#2a201c] text-sm font-bold text-[#f6f2ec] uppercase shadow-md cursor-pointer hover:bg-[#43342d] disabled:opacity-50"
                >
                  {savingProduct ? "Saving..." : editingProduct ? "Save Changes" : "Add Piece"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Brand & Logo Modal */}
      {showAddBrandModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-[#fdfbf7] border border-[#e2d8cb] rounded-2xl w-full max-w-md p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2d8cb] pb-4">
              <h3 className="font-display text-xl font-bold text-[#2a201c]">
                {editingBrand ? "Edit Brand & Logo" : "Add Brand Maison & Logo"}
              </h3>
              <button
                onClick={() => {
                  setShowAddBrandModal(false);
                  setEditingBrand(null);
                }}
                className="text-[#5c4738] hover:text-[#2a201c] text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveBrand} className="space-y-4">
              <div>
                <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">Brand Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Patek Philippe or Chanel"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase text-[#5c4738] font-bold mb-1">Target Link (optional)</label>
                <input
                  type="text"
                  placeholder="/collections/all or /products/..."
                  value={brandHref}
                  onChange={(e) => setBrandHref(e.target.value)}
                  className="w-full bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs uppercase text-[#5c4738] font-bold">Brand Logo Image</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Logo URL or upload..."
                    value={brandLogo}
                    onChange={(e) => setBrandLogo(e.target.value)}
                    className="flex-1 bg-[#efe9e0] border border-[#e2d8cb] rounded-xl px-4 py-2 text-sm text-[#2a201c] focus:outline-none focus:border-[#9edae1]"
                  />
                  <button
                    type="button"
                    onClick={() => brandFileInputRef.current?.click()}
                    disabled={brandUploading}
                    className="px-4 py-2 rounded-xl bg-[#c5eef2] border border-[#9edae1] text-xs font-bold text-[#2a201c] flex items-center gap-1.5 hover:bg-[#b2e5ea] transition cursor-pointer"
                  >
                    <Upload className="size-3.5" />
                    <span>{brandUploading ? "..." : "Upload Logo"}</span>
                  </button>
                  <input
                    type="file"
                    ref={brandFileInputRef}
                    onChange={(e) => handleFileUpload(e, true)}
                    accept="image/*"
                    className="hidden"
                  />
                </div>

                {brandLogo && (
                  <div className="mt-2 p-2 rounded-xl bg-[#efe9e0] border border-[#e2d8cb] flex items-center gap-3">
                    <img src={brandLogo} alt="Logo Preview" className="size-12 object-contain rounded-lg bg-white p-1" />
                    <span className="text-xs text-[#5c4738] truncate">{brandLogo}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#e2d8cb]">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddBrandModal(false);
                    setEditingBrand(null);
                  }}
                  className="px-4 py-2 rounded-xl text-sm text-[#5c4738] hover:text-[#2a201c]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingBrand}
                  className="px-6 py-2 rounded-xl bg-[#2a201c] text-sm font-bold text-[#f6f2ec] uppercase shadow-md cursor-pointer hover:bg-[#43342d] disabled:opacity-50"
                >
                  {savingBrand ? "Saving..." : editingBrand ? "Save Changes" : "Save Brand"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
