'use client';
// src/components/admin/AdminDashboard.tsx
// Admin Dashboard client component — CRUD for products
import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import AdminNavbar from '@/components/admin/AdminNavbar';
import ProductForm from '@/components/admin/ProductForm';
import {
  Plus, Edit2, Trash2, Package, TrendingUp,
  Star, AlertTriangle, Search, Filter,
} from 'lucide-react';
import type { Product, ProductCategory, ProductInsert, ProductUpdate } from '@/types/database';

type FilterState = 'all' | ProductCategory;

export default function AdminDashboard() {
  const supabase = createClient();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterState>('all');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error: fetchError } = await (supabase.from('products') as any)
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setProducts((data ?? []) as Product[]);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  function showSuccess(msg: string) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  }

  async function handleSave(data: ProductInsert | ProductUpdate) {
    setSaving(true);
    setError(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = supabase.from('products') as any;

    if (editingProduct) {
      const { error: updateError } = await table
        .update(data)
        .eq('id', editingProduct.id);
      if (updateError) {
        setError(updateError.message);
      } else {
        showSuccess('Product updated successfully!');
        setShowForm(false);
        setEditingProduct(null);
        fetchProducts();
      }
    } else {
      const { error: insertError } = await table.insert(data);
      if (insertError) {
        setError(insertError.message);
      } else {
        showSuccess('Product added successfully!');
        setShowForm(false);
        fetchProducts();
      }
    }
    setSaving(false);
  }

  async function handleDelete(id: string) {
    setSaving(true);
    setError(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error: deleteError } = await (supabase.from('products') as any)
      .delete()
      .eq('id', id);
    if (deleteError) {
      setError(deleteError.message);
    } else {
      showSuccess('Product deleted.');
      setDeleteConfirm(null);
      fetchProducts();
    }
    setSaving(false);
  }

  function handleEdit(product: Product) {
    setEditingProduct(product);
    setShowForm(true);
  }

  function handleCancelForm() {
    setShowForm(false);
    setEditingProduct(null);
  }

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || p.category === filter;
    return matchesSearch && matchesFilter;
  });

  const totalProducts = products.length;
  const featuredCount = products.filter((p) => p.is_featured).length;
  const lowStockCount = products.filter((p) => p.stock_quantity > 0 && p.stock_quantity <= 5).length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock_quantity, 0);

  const categoryColors: Record<string, string> = {
    toys: 'bg-green-900/50 text-green-400 border-green-800',
    decor: 'bg-amber-900/50 text-amber-400 border-amber-800',
    entertainment: 'bg-red-900/50 text-red-400 border-red-800',
  };

  return (
    <>
      <AdminNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page title */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Product Management
            </h1>
            <p className="text-gray-400 text-sm mt-1">Manage your MakerSprout3D catalog</p>
          </div>
          <button
            id="add-product-btn"
            onClick={() => { setEditingProduct(null); setShowForm(true); }}
            className="flex items-center gap-2 gradient-badge-green text-white font-bold px-4 py-2.5 rounded-xl shadow-lg hover:opacity-90 transition-opacity active:scale-95"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Add Product</span>
          </button>
        </div>

        {/* Alerts */}
        {error && (
          <div role="alert" className="flex items-start gap-3 bg-red-950 border border-red-800 text-red-300 rounded-2xl p-4 text-sm mb-6">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-400" />
            <p>{error}</p>
          </div>
        )}
        {successMsg && (
          <div role="status" className="flex items-center gap-3 bg-green-950 border border-green-800 text-green-300 rounded-2xl p-4 text-sm mb-6">
            <span className="w-4 h-4 rounded-full bg-green-500 flex-shrink-0" />
            <p>{successMsg}</p>
          </div>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: <Package className="w-5 h-5" />, label: 'Total Products', value: totalProducts, color: 'text-blue-400' },
            { icon: <Star className="w-5 h-5" />, label: 'Featured', value: featuredCount, color: 'text-amber-400' },
            { icon: <AlertTriangle className="w-5 h-5" />, label: 'Low Stock', value: lowStockCount, color: 'text-red-400' },
            { icon: <TrendingUp className="w-5 h-5" />, label: 'Inventory Value', value: `$${totalValue.toFixed(0)}`, color: 'text-green-400' },
          ].map((stat) => (
            <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-2xl p-4">
              <div className={`${stat.color} mb-2`}>{stat.icon}</div>
              <p className="text-2xl font-extrabold text-white">{stat.value}</p>
              <p className="text-xs text-gray-400 font-medium mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form panel */}
          {showForm && (
            <div className="lg:col-span-1">
              <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 sticky top-24">
                <h2 className="font-bold text-white mb-5 text-lg">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <ProductForm
                  product={editingProduct}
                  onSave={handleSave}
                  onCancel={handleCancelForm}
                  loading={saving}
                />
              </div>
            </div>
          )}

          {/* Product list */}
          <div className={showForm ? 'lg:col-span-2' : 'lg:col-span-3'}>
            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  id="product-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
                <select
                  id="product-filter"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as FilterState)}
                  className="bg-gray-900 border border-gray-700 text-sm text-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="all">All Categories</option>
                  <option value="toys">Toys</option>
                  <option value="decor">Decor</option>
                  <option value="entertainment">Entertainment</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="skeleton h-20 rounded-2xl opacity-30" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-gray-900 rounded-3xl border border-gray-800">
                <Package className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 font-medium">No products found</p>
                <p className="text-gray-600 text-sm mt-1">
                  {search ? 'Try a different search term' : 'Add your first product to get started!'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    id={`product-row-${product.id}`}
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex items-center gap-4 hover:border-gray-700 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-semibold text-white text-sm truncate">{product.name}</h3>
                        {product.is_featured && (
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border capitalize ${categoryColors[product.category] ?? ''}`}>
                          {product.category}
                        </span>
                        <span className="text-green-400 text-sm font-bold">${product.price.toFixed(2)}</span>
                        <span className="text-gray-500 text-xs">Qty: {product.stock_quantity}</span>
                        {!product.is_available && (
                          <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full">Unavailable</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {deleteConfirm === product.id ? (
                        <>
                          <button
                            id={`confirm-delete-${product.id}`}
                            onClick={() => handleDelete(product.id)}
                            disabled={saving}
                            className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors"
                          >
                            Confirm
                          </button>
                          <button
                            id={`cancel-delete-${product.id}`}
                            onClick={() => setDeleteConfirm(null)}
                            className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded-lg font-semibold transition-colors"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            id={`edit-product-${product.id}`}
                            onClick={() => handleEdit(product)}
                            className="p-2 text-gray-400 hover:text-green-400 hover:bg-gray-800 rounded-xl transition-colors"
                            aria-label={`Edit ${product.name}`}
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            id={`delete-product-${product.id}`}
                            onClick={() => setDeleteConfirm(product.id)}
                            className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded-xl transition-colors"
                            aria-label={`Delete ${product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

