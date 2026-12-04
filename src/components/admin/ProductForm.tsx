// src/components/admin/ProductForm.tsx
'use client';
import { useState } from 'react';
import { X, Save, Loader } from 'lucide-react';
import PhotoUpload from './PhotoUpload';
import type { Product, ProductCategory, ProductInsert, ProductUpdate } from '@/types/database';

interface ProductFormProps {
  product?: Product | null;
  onSave: (data: ProductInsert | ProductUpdate) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

const CATEGORIES: ProductCategory[] = ['toys', 'decor', 'entertainment'];

export default function ProductForm({ product, onSave, onCancel, loading }: ProductFormProps) {
  const [form, setForm] = useState({
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product?.price?.toString() ?? '',
    category: product?.category ?? 'toys' as ProductCategory,
    image_url: product?.image_url ?? '',
    is_featured: product?.is_featured ?? false,
    is_available: product?.is_available ?? true,
    stock_quantity: product?.stock_quantity?.toString() ?? '0',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});

  function validate() {
    const newErrors: typeof errors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    const price = parseFloat(form.price);
    if (isNaN(price) || price <= 0) newErrors.price = 'Price must be a positive number';
    const qty = parseInt(form.stock_quantity);
    if (isNaN(qty) || qty < 0) newErrors.stock_quantity = 'Quantity must be 0 or more';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    await onSave({
      name: form.name.trim(),
      description: form.description.trim(),
      price: parseFloat(form.price),
      category: form.category,
      image_url: form.image_url.trim() || null,
      is_featured: form.is_featured,
      is_available: form.is_available,
      stock_quantity: parseInt(form.stock_quantity),
    });
  }

  function setField<K extends keyof typeof form>(key: K, value: typeof form[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  const inputClass = (field: keyof typeof form) =>
    `w-full bg-gray-800 border rounded-xl px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? 'border-secondary-500 focus:ring-secondary-500'
        : 'border-gray-700 focus:ring-primary-500 focus:border-transparent'
    }`;

  return (
    <form
      id={product ? 'edit-product-form' : 'add-product-form'}
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
    >
      {/* Name */}
      <div>
        <label htmlFor="product-name" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
          Product Name *
        </label>
        <input
          id="product-name"
          type="text"
          value={form.name}
          onChange={(e) => setField('name', e.target.value)}
          placeholder="Fantasy Castle"
          className={inputClass('name')}
        />
        {errors.name && <p className="text-secondary-400 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="product-description" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
          Description *
        </label>
        <textarea
          id="product-description"
          value={form.description}
          onChange={(e) => setField('description', e.target.value)}
          rows={3}
          placeholder="A detailed 3D printed miniature..."
          className={`${inputClass('description')} resize-none`}
        />
        {errors.description && <p className="text-secondary-400 text-xs mt-1">{errors.description}</p>}
      </div>

      {/* Price & Category row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="product-price" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
            Price (USD) *
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
            <input
              id="product-price"
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={(e) => setField('price', e.target.value)}
              placeholder="19.99"
              className={`${inputClass('price')} pl-7`}
            />
          </div>
          {errors.price && <p className="text-secondary-400 text-xs mt-1">{errors.price}</p>}
        </div>
        <div>
          <label htmlFor="product-category" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
            Category
          </label>
          <select
            id="product-category"
            value={form.category}
            onChange={(e) => setField('category', e.target.value as ProductCategory)}
            className={inputClass('category')}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-gray-800 capitalize">
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Photo */}
      <div>
        <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
          Photo
        </span>
        <PhotoUpload value={form.image_url} onChange={(url) => setField('image_url', url)} />
        <details className="mt-2">
          <summary className="cursor-pointer text-xs text-gray-500 hover:text-gray-300">
            Or paste a photo link instead
          </summary>
          <input
            id="product-image-url"
            type="url"
            value={form.image_url}
            onChange={(e) => setField('image_url', e.target.value)}
            placeholder="https://..."
            aria-label="Photo link"
            className={`${inputClass('image_url')} mt-2`}
          />
        </details>
      </div>

      {/* Stock */}
      <div className="max-w-[50%] pr-2">
        <label htmlFor="product-stock" className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
          Stock Qty
        </label>
        <input
          id="product-stock"
          type="number"
          min="0"
          value={form.stock_quantity}
          onChange={(e) => setField('stock_quantity', e.target.value)}
          className={inputClass('stock_quantity')}
        />
        {errors.stock_quantity && <p className="text-secondary-400 text-xs mt-1">{errors.stock_quantity}</p>}
      </div>

      {/* Toggles */}
      <div className="flex items-center gap-6">
        {[
          { id: 'product-featured', label: 'Featured', key: 'is_featured' as const },
          { id: 'product-available', label: 'Available', key: 'is_available' as const },
        ].map(({ id, label, key }) => (
          <label key={id} htmlFor={id} className="flex items-center gap-2.5 cursor-pointer">
            <div
              className={`relative w-11 h-6 rounded-full transition-colors ${
                form[key] ? 'bg-primary-500' : 'bg-gray-700'
              }`}
              onClick={() => setField(key, !form[key])}
            >
              <input
                type="checkbox"
                id={id}
                checked={form[key] as boolean}
                onChange={(e) => setField(key, e.target.checked)}
                className="sr-only"
              />
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  form[key] ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </div>
            <span className="text-sm text-gray-300">{label}</span>
          </label>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          id="product-save-btn"
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 gradient-badge-green text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {product ? 'Update Product' : 'Add Product'}
        </button>
        <button
          type="button"
          id="product-cancel-btn"
          onClick={onCancel}
          disabled={loading}
          className="px-5 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-sm font-semibold transition-colors flex items-center gap-1.5"
        >
          <X className="w-4 h-4" />
          Cancel
        </button>
      </div>
    </form>
  );
}
