import {
  BatteryCharging,
  Cable,
  Headphones,
  MonitorSmartphone,
  PlugZap,
  Shield,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CategoryName } from '../../types';

const CATEGORY_ICONS: Record<CategoryName, typeof Smartphone> = {
  'Ốp lưng': Smartphone,
  'Cáp sạc': Cable,
  'Củ sạc': PlugZap,
  'Kính cường lực': Shield,
  'Tai nghe': Headphones,
  'Pin dự phòng': BatteryCharging,
  'Giá đỡ điện thoại': MonitorSmartphone,
  'Phụ kiện khác': Sparkles,
};

interface CategoryCardProps {
  name: CategoryName;
  onClick: () => void;
}

export function CategoryCard({ name, onClick }: CategoryCardProps) {
  const Icon = CATEGORY_ICONS[name];

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center justify-start gap-2 p-2.5 rounded-xl bg-white border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/30 transition-colors min-h-[86px] cursor-pointer text-center"
    >
      <span className="w-10 h-10 rounded-xl bg-slate-100 text-blue-600 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5" />
      </span>
      <span className="text-xs font-medium text-slate-800 leading-tight line-clamp-2">
        {name}
      </span>
    </button>
  );
}
