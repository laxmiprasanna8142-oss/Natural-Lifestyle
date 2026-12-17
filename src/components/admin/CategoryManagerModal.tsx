import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import type { Category } from '../../types/health';

interface CategoryManagerModalProps {
  categories: Category[];
  onSaveCategory: (category: Category) => Promise<void>;
  onDeleteCategory: (id: string) => Promise<void>;
  onClose: () => void;
}

const ICONS = [
  'HeartPulse',
  'Moon',
  'ShieldCheck',
  'Apple',
  'Brain',
  'Activity',
  'Sun',
  'Sparkles',
  'Stethoscope',
  'BriefcaseMedical',
];

export const CategoryManagerModal: React.FC<CategoryManagerModalProps> = ({
  categories,
  onSaveCategory,
  onDeleteCategory,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('HeartPulse');
  const [accentColor, setAccentColor] = useState<Category['accentColor']>('teal');
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      await onSaveCategory({
        id: `${slug}-${Date.now().toString(36)}`,
        name: name.trim(),
        slug,
        description: description.trim() || 'Health awareness and preventive education.',
        icon,
        accentColor,
        order: categories.length + 1,
        isDefault: false,
      });
      setName('');
      setDescription('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-tv">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Manage Health Categories
            </h2>
            <p className="text-xs text-slate-500">
              Add new categories or organize existing health awareness topics.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={(e) => void handleCreate(e)} className="mt-5 grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label className="text-xs font-semibold text-slate-600">New Category Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Respiratory Care"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="text-xs font-semibold text-slate-600">Icon</label>
            <select
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm"
            >
              {ICONS.map((ic) => (
                <option key={ic} value={ic}>
                  {ic}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-slate-600">Accent</label>
            <select
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value as Category['accentColor'])}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm"
            >
              <option value="blue">Blue</option>
              <option value="teal">Teal</option>
              <option value="green">Green</option>
              <option value="sky">Sky</option>
            </select>
          </div>
          <div className="sm:col-span-2 flex items-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-medical-600 px-3 py-2 text-sm font-semibold text-white hover:bg-medical-700"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>
          <div className="sm:col-span-12">
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description of this health category..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>
        </form>

        <div className="mt-5 max-h-72 space-y-2 overflow-y-auto pr-1">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3"
            >
              <div>
                <div className="text-sm font-bold text-slate-900">
                  {cat.name}{' '}
                  {cat.isDefault && (
                    <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                      Core
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500">{cat.description}</div>
              </div>
              {!cat.isDefault && (
                <button
                  type="button"
                  onClick={() => void onDeleteCategory(cat.id)}
                  className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                  title="Delete category"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
