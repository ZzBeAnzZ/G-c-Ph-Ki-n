import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  onSubmit?: () => void;
  readOnlyTrigger?: boolean;
  onTriggerClick?: () => void;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Tìm kiếm sản phẩm...',
  autoFocus = false,
  onSubmit,
  readOnlyTrigger = false,
  onTriggerClick,
}: SearchBarProps) {
  if (readOnlyTrigger) {
    return (
      <button
        type="button"
        onClick={onTriggerClick}
        className="w-full h-10 px-3.5 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center gap-2.5 text-left text-sm text-slate-500 hover:bg-slate-200/60 transition-colors cursor-pointer"
      >
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <span className="truncate">{placeholder}</span>
      </button>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="relative w-full"
    >
      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full h-10 pl-10 pr-9 rounded-xl bg-slate-100 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Xóa từ khóa"
          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </form>
  );
}
