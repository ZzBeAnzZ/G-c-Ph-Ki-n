import { useState } from 'react';
import { Package } from 'lucide-react';
import { ProductVisualKind } from '../../types';

interface ProductVisualProps {
  image?: string;
  visualKind: ProductVisualKind;
  alt: string;
  className?: string;
}

export function ProductVisual({ image, visualKind, alt, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className={`relative w-full h-full bg-slate-100 overflow-hidden ${className}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-200"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full bg-slate-100 flex items-center justify-center overflow-hidden ${className}`}
    >
      <StudioVectorIllustration kind={visualKind} />
    </div>
  );
}

function StudioVectorIllustration({ kind }: { kind: ProductVisualKind }) {
  switch (kind) {
    case 'case_silicone':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <defs>
            <linearGradient id="silCase" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <rect x="54" y="20" width="92" height="160" rx="20" fill="url(#silCase)" />
          <rect x="61" y="27" width="38" height="38" rx="10" fill="#0B1324" stroke="#334155" strokeWidth="1.5" />
          <circle cx="72" cy="38" r="6" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="72" cy="54" r="6" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="88" cy="46" r="6" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="100" cy="108" r="22" fill="none" stroke="#334155" strokeWidth="2.5" strokeDasharray="4 2" />
        </svg>
      );
    case 'cable_lightning':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <circle cx="100" cy="106" r="52" fill="none" stroke="#CBD5E1" strokeWidth="10" />
          <circle cx="100" cy="106" r="42" fill="none" stroke="#E2E8F0" strokeWidth="7" />
          <circle cx="100" cy="106" r="33" fill="none" stroke="#F8FAFC" strokeWidth="5" />
          <rect x="68" y="34" width="16" height="24" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="71" y="20" width="10" height="14" rx="2" fill="#94A3B8" />
          <rect x="116" y="34" width="16" height="24" rx="4" fill="#1E293B" />
          <rect x="120" y="22" width="8" height="12" rx="1.5" fill="#CBD5E1" />
          <rect x="92" y="148" width="16" height="20" rx="4" fill="#64748B" />
        </svg>
      );
    case 'charger_gan65':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <rect x="52" y="42" width="96" height="116" rx="16" fill="#1E293B" />
          <rect x="58" y="48" width="84" height="104" rx="12" fill="#0F172A" />
          <rect x="74" y="66" width="24" height="8" rx="4" fill="#3B82F6" />
          <rect x="74" y="84" width="24" height="8" rx="4" fill="#3B82F6" />
          <rect x="74" y="102" width="32" height="10" rx="3" fill="#475569" />
          <text x="100" y="138" textAnchor="middle" fill="#94A3B8" fontSize="13" fontWeight="700" fontFamily="sans-serif">
            65W GaN
          </text>
          <rect x="68" y="158" width="8" height="18" rx="3" fill="#94A3B8" />
          <rect x="124" y="158" width="8" height="18" rx="3" fill="#94A3B8" />
        </svg>
      );
    case 'glass_privacy':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <rect x="56" y="22" width="88" height="156" rx="16" fill="#0F172A" stroke="#334155" strokeWidth="2.5" />
          <rect x="62" y="28" width="76" height="144" rx="12" fill="#1E293B" />
          <path d="M62 60 L138 28 L138 75 L62 110 Z" fill="#334155" opacity="0.45" />
          <rect x="86" y="34" width="28" height="6" rx="3" fill="#0F172A" />
          <text x="100" y="105" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="600" fontFamily="sans-serif">
            28° ANTI-SPY
          </text>
          <text x="100" y="122" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="sans-serif">
            9H GLASS
          </text>
        </svg>
      );
    case 'glass_clear':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <rect x="56" y="22" width="88" height="156" rx="16" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <rect x="62" y="28" width="76" height="144" rx="12" fill="#EFF6FF" />
          <path d="M66 56 L134 28 L134 52 L66 84 Z" fill="#FFFFFF" opacity="0.85" />
          <rect x="86" y="34" width="28" height="5" rx="2.5" fill="#CBD5E1" />
          <text x="100" y="108" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="700" fontFamily="sans-serif">
            99% HD
          </text>
          <text x="100" y="124" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="sans-serif">
            0.33mm · 9H
          </text>
        </svg>
      );
    case 'earbuds_sport':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <rect x="44" y="64" width="112" height="72" rx="26" fill="#1E293B" />
          <line x1="46" y1="98" x2="154" y2="98" stroke="#334155" strokeWidth="2" />
          <circle cx="76" cy="98" r="14" fill="#0F172A" stroke="#475569" strokeWidth="2" />
          <circle cx="124" cy="98" r="14" fill="#0F172A" stroke="#475569" strokeWidth="2" />
          <rect x="92" y="114" width="16" height="4" rx="2" fill="#3B82F6" />
          <text x="100" y="156" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="600" fontFamily="sans-serif">
            SPORT IPX5 · 30H
          </text>
        </svg>
      );
    case 'powerbank_magsafe':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <rect x="58" y="32" width="84" height="136" rx="16" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="64" y="38" width="72" height="124" rx="12" fill="#F8FAFC" />
          <circle cx="100" cy="88" r="24" fill="none" stroke="#94A3B8" strokeWidth="5" />
          <rect x="97" y="118" width="6" height="16" rx="3" fill="#94A3B8" />
          <text x="100" y="150" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700" fontFamily="sans-serif">
            5.000mAh MagSafe
          </text>
        </svg>
      );
    case 'holder_car':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <circle cx="100" cy="86" r="42" fill="#1E293B" stroke="#475569" strokeWidth="3" />
          <circle cx="100" cy="86" r="30" fill="#0F172A" stroke="#3B82F6" strokeWidth="2" strokeDasharray="6 3" />
          <rect x="92" y="128" width="16" height="32" rx="4" fill="#334155" />
          <rect x="76" y="154" width="48" height="12" rx="6" fill="#1E293B" />
        </svg>
      );
    case 'cleaning_kit':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <rect x="52" y="42" width="96" height="118" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="64" y="54" width="72" height="58" rx="10" fill="#E0F2FE" />
          <rect x="68" y="124" width="28" height="22" rx="4" fill="#1E293B" />
          <rect x="104" y="124" width="28" height="22" rx="4" fill="#94A3B8" />
          <text x="100" y="88" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700" fontFamily="sans-serif">
            7 IN 1 KIT
          </text>
        </svg>
      );
    case 'wallet_magsafe':
      return (
        <svg viewBox="0 0 200 200" className="w-4/5 h-4/5 drop-shadow-sm">
          <rect x="58" y="34" width="84" height="130" rx="12" fill="#78350F" />
          <path d="M58 58 Q100 72 142 58 L142 152 Q142 164 130 164 L70 164 Q58 164 58 152 Z" fill="#92400E" />
          <rect x="64" y="40" width="72" height="118" rx="8" fill="none" stroke="#B45309" strokeWidth="1.5" strokeDasharray="3 3" />
          <ellipse cx="100" cy="138" rx="14" ry="7" fill="#451A03" opacity="0.55" />
        </svg>
      );
    default:
      return <Package className="w-12 h-12 text-slate-400" />;
  }
}
