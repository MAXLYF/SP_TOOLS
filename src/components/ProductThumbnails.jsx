import React from 'react';

/**
 * High-Precision Vector Product Thumbnails inspired by Tungaloy's circular product imagery.
 * Rendered inside a circular precision frame with radial industrial lighting.
 */

// 1. External Turning Toolholder Shank
export function ExternalTurningThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="shankGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="insertGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="60%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <linearGradient id="clampSilver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      {/* Toolholder Body Shank */}
      <rect x="22" y="38" width="56" height="26" rx="2" fill="url(#shankGrad)" stroke="#64748b" strokeWidth="1.5" />
      <path d="M22 42h56M22 60h56" stroke="#475569" strokeWidth="1" strokeDasharray="2 2" />
      {/* Insert Pocket Cutout */}
      <polygon points="70,38 78,46 72,56 64,52" fill="#0f172a" />
      {/* Rhombic Gold Carbide Insert */}
      <polygon points="72,36 84,45 78,56 66,47" fill="url(#insertGold)" stroke="#f59e0b" strokeWidth="1.2" />
      <circle cx="75" cy="46" r="2.5" fill="#1e293b" stroke="#fbbf24" strokeWidth="0.8" />
      {/* Rigid Top Clamp */}
      <rect x="52" y="34" width="16" height="8" rx="2" fill="url(#clampSilver)" stroke="#cbd5e1" strokeWidth="1" />
      <circle cx="60" cy="38" r="2" fill="#334155" />
      {/* Centerline & Shims */}
      <line x1="26" y1="51" x2="60" y2="51" stroke="#38bdf8" strokeWidth="1" opacity="0.6" strokeDasharray="3 3" />
    </svg>
  );
}

// 2. Internal Boring Bar System
export function InternalBoringThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="barGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="insertTri" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      {/* Cylindrical Boring Bar Shank */}
      <rect x="18" y="42" width="60" height="16" rx="8" fill="url(#barGrad)" stroke="#64748b" strokeWidth="1.5" />
      {/* Through-Coolant Channel Indicator */}
      <line x1="18" y1="50" x2="72" y2="50" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 2" />
      <circle cx="74" cy="50" r="1.5" fill="#38bdf8" />
      {/* Boring Head Angled Neck */}
      <path d="M72 42 L84 46 L82 56 L72 58 Z" fill="#334155" stroke="#64748b" strokeWidth="1" />
      {/* Triangular Carbide Insert */}
      <polygon points="80,44 88,52 79,56" fill="url(#insertTri)" stroke="#f59e0b" strokeWidth="1.2" />
      <circle cx="82" cy="51" r="1.5" fill="#0f172a" />
      {/* Clamping Flat on Shank */}
      <line x1="28" y1="42" x2="48" y2="42" stroke="#94a3b8" strokeWidth="2.5" />
    </svg>
  );
}

// 3. Turning Inserts & Grades (TiAlN / TiCN Micro-Topography)
export function InsertsGradesThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="pvdGrad" x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="35%" stopColor="#f59e0b" />
          <stop offset="70%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      {/* Rhombic 80° CNMG Insert Body */}
      <polygon
        points="50,18 82,50 50,82 18,50"
        fill="url(#pvdGrad)"
        stroke="url(#rimGrad)"
        strokeWidth="2"
      />
      {/* Precision 3D Chipbreaker Breaker Groove */}
      <polygon
        points="50,28 72,50 50,72 28,50"
        fill="#92400e"
        stroke="#fef3c7"
        strokeWidth="0.8"
        opacity="0.8"
      />
      {/* Center Screw/Lock Hole */}
      <circle cx="50" cy="50" r="10" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="6" fill="#1e293b" />
      {/* Corner Nose Radii Highlights */}
      <circle cx="50" cy="18" r="3" fill="#fef08a" opacity="0.9" />
      <circle cx="82" cy="50" r="3" fill="#fef08a" opacity="0.9" />
      <circle cx="50" cy="82" r="3" fill="#fef08a" opacity="0.9" />
      <circle cx="18" cy="50" r="3" fill="#fef08a" opacity="0.9" />
    </svg>
  );
}

// 4. Thread Turning System (16ER / 16IR Pitch Anvil)
export function ThreadTurningThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="threadIns" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
      </defs>
      {/* Toolholder Shank */}
      <rect x="20" y="44" width="50" height="24" rx="2" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
      {/* 60° Equilateral Threading Insert */}
      <polygon points="68,36 84,52 68,68" fill="url(#threadIns)" stroke="#eab308" strokeWidth="1.5" />
      {/* V-Thread Profiles Cutout */}
      <polygon points="84,52 88,48 88,56" fill="#020617" />
      <circle cx="73" cy="52" r="3" fill="#0f172a" stroke="#fef08a" strokeWidth="0.8" />
      {/* Inclination Anvil Shim */}
      <rect x="58" y="40" width="8" height="28" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
      {/* Thread Crest Guide Lines */}
      <path d="M84 32 L92 40 M84 40 L92 48 M84 48 L92 56" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// 5. Turning Tool Holders & Quick-Change Blocks
export function ToolHoldersThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="blockGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      {/* Wedge Post Base */}
      <rect x="24" y="28" width="52" height="44" rx="3" fill="url(#blockGrad)" stroke="#94a3b8" strokeWidth="1.5" />
      {/* Tool Slot Dovetail */}
      <rect x="36" y="38" width="40" height="20" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
      {/* Adjustment Thumb Nut & Screw */}
      <circle cx="50" cy="22" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
      <line x1="50" y1="28" x2="50" y2="38" stroke="#cbd5e1" strokeWidth="2.5" />
      {/* Locking Screws */}
      <circle cx="44" cy="44" r="2.5" fill="#64748b" />
      <circle cx="56" cy="44" r="2.5" fill="#64748b" />
      <circle cx="68" cy="44" r="2.5" fill="#64748b" />
    </svg>
  );
}

// 6. Grooving & Parting Blade System
export function GroovingThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      {/* Deep Cutoff Blade */}
      <path d="M20 38h46l18 12-18 12H20z" fill="url(#bladeGrad)" stroke="#94a3b8" strokeWidth="1.5" />
      {/* Insert Clamping Jaw V-Seat */}
      <rect x="74" y="47" width="12" height="6" rx="1" fill="#f59e0b" stroke="#fef08a" strokeWidth="1" />
      <line x1="40" y1="50" x2="72" y2="50" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 3" />
      {/* Reinforced Blade Rib */}
      <circle cx="34" cy="50" r="4" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
    </svg>
  );
}

// 7. Milling Cutters & High-Feed Tools
export function MillingThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="millHead" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      {/* Face Mill Body Circle */}
      <circle cx="50" cy="50" r="28" fill="url(#millHead)" stroke="#94a3b8" strokeWidth="1.8" />
      <circle cx="50" cy="50" r="14" fill="#0f172a" stroke="#64748b" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="6" fill="#1e293b" />
      {/* Drive Keyway Slots */}
      <rect x="47" y="32" width="6" height="36" fill="#0f172a" />
      {/* Peripheral Carbide Insert Pockets */}
      <rect x="45" y="16" width="10" height="7" rx="1" fill="#f59e0b" stroke="#fef08a" strokeWidth="0.8" />
      <rect x="73" y="45" width="7" height="10" rx="1" fill="#f59e0b" stroke="#fef08a" strokeWidth="0.8" />
      <rect x="45" y="77" width="10" height="7" rx="1" fill="#f59e0b" stroke="#fef08a" strokeWidth="0.8" />
      <rect x="20" y="45" width="7" height="10" rx="1" fill="#f59e0b" stroke="#fef08a" strokeWidth="0.8" />
    </svg>
  );
}

// 8. Solid Carbide End Mill (Spiral Flutes)
export function EndMillThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="endMillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>
      {/* Shank */}
      <rect x="20" y="42" width="30" height="16" rx="1" fill="url(#endMillGrad)" stroke="#64748b" strokeWidth="1.5" />
      {/* Helical Cutting Flutes */}
      <path
        d="M50 42 C56 36, 62 48, 68 42 C74 36, 80 48, 86 42 L86 58 C80 52, 74 64, 68 58 C62 52, 56 64, 50 58 Z"
        fill="#334155"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />
      {/* Flute Spiral Ribs */}
      <path d="M52 44 Q60 50 68 44 Q76 50 84 44" stroke="#38bdf8" strokeWidth="1.2" fill="none" />
      <path d="M52 56 Q60 50 68 56 Q76 50 84 56" stroke="#ef4444" strokeWidth="1.2" fill="none" />
      {/* End Face Teeth */}
      <line x1="86" y1="42" x2="86" y2="58" stroke="#fef08a" strokeWidth="2.5" />
    </svg>
  );
}

// 9. Hole Making & Indexable Drills
export function DrillingThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="drillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
      {/* Drill Body */}
      <rect x="20" y="42" width="46" height="16" rx="2" fill="url(#drillGrad)" stroke="#94a3b8" strokeWidth="1.5" />
      {/* Spiral Flute Channel */}
      <path d="M34 42 Q46 50 58 42 L66 42 L54 58 L42 58 Z" fill="#0f172a" />
      {/* Point Angle (140°) Drill Tip */}
      <polygon points="66,42 84,50 66,58" fill="#475569" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Center & Peripheral Indexable Inserts */}
      <polygon points="76,46 82,49 76,52" fill="#f59e0b" stroke="#fef08a" strokeWidth="0.8" />
      <polygon points="68,43 74,45 71,48" fill="#f59e0b" stroke="#fef08a" strokeWidth="0.8" />
    </svg>
  );
}

// 10. Tooling Systems & BT40 / ER Collet Chucks
export function ToolingSystemsThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="taperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
      {/* 7:24 Steep Taper (BT40/BT50) */}
      <polygon points="20,44 46,38 46,62 20,56" fill="url(#taperGrad)" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* V-Flange Drive Ring */}
      <rect x="46" y="32" width="10" height="36" rx="1" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="49" y="36" width="4" height="28" fill="#0f172a" />
      {/* ER Collet Nut */}
      <rect x="56" y="36" width="18" height="28" rx="2" fill="#334155" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Slotted Spanner Slots on Nut */}
      <line x1="62" y1="36" x2="62" y2="64" stroke="#0f172a" strokeWidth="2" />
      <line x1="68" y1="36" x2="68" y2="64" stroke="#0f172a" strokeWidth="2" />
      {/* Collet Nose */}
      <polygon points="74,42 84,45 84,55 74,58" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
      <circle cx="84" cy="50" r="2.5" fill="#38bdf8" />
    </svg>
  );
}

// 11. Workshop Hand Tools (Socket & Spanner)
export function HandToolsThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="chromeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      {/* Forged Combination Spanner */}
      <path
        d="M20 36 C24 30 32 30 36 36 L72 72 C78 78 72 86 66 82 L30 46 C24 40 16 42 20 36 Z"
        fill="url(#chromeGrad)"
        stroke="#475569"
        strokeWidth="1.5"
      />
      {/* Open Jaw */}
      <polygon points="18,34 26,42 22,46 14,38" fill="#0f172a" />
      {/* Ring End 12-point Socket */}
      <circle cx="70" cy="74" r="5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1" />
      {/* SP TOOLS Brand Stamp Accent */}
      <rect x="42" y="52" width="12" height="4" rx="1" fill="#dc2626" />
    </svg>
  );
}

// 12. Heavy Workshop Storage Cabinets
export function StorageCabinetThumb({ size = 72 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="cabGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>
      {/* Cabinet Frame */}
      <rect x="28" y="24" width="44" height="52" rx="3" fill="url(#cabGrad)" stroke="#475569" strokeWidth="1.8" />
      {/* Drawers */}
      <rect x="32" y="28" width="36" height="8" rx="1" fill="#334155" stroke="#64748b" strokeWidth="1" />
      <rect x="32" y="38" width="36" height="8" rx="1" fill="#334155" stroke="#64748b" strokeWidth="1" />
      <rect x="32" y="48" width="36" height="10" rx="1" fill="#334155" stroke="#64748b" strokeWidth="1" />
      <rect x="32" y="60" width="36" height="12" rx="1" fill="#334155" stroke="#64748b" strokeWidth="1" />
      {/* Aluminum Full-Length Pull Handles */}
      <line x1="36" y1="32" x2="64" y2="32" stroke="#e2e8f0" strokeWidth="1.8" />
      <line x1="36" y1="42" x2="64" y2="42" stroke="#e2e8f0" strokeWidth="1.8" />
      <line x1="36" y1="53" x2="64" y2="53" stroke="#e2e8f0" strokeWidth="1.8" />
      <line x1="36" y1="66" x2="64" y2="66" stroke="#e2e8f0" strokeWidth="1.8" />
      {/* Red Accent Trim */}
      <rect x="28" y="22" width="44" height="3" fill="#dc2626" />
      {/* Heavy Casters */}
      <rect x="32" y="76" width="6" height="4" fill="#64748b" />
      <rect x="62" y="76" width="6" height="4" fill="#64748b" />
    </svg>
  );
}

/**
 * Resolver for subcategory visual thumbnails
 */
export function getSubcategoryThumbnail(categorySlug, subcategoryName, size = 68) {
  const normSub = (subcategoryName || '').toLowerCase();
  const normCat = (categorySlug || '').toLowerCase();

  if (normSub.includes('external')) {
    return <ExternalTurningThumb size={size} />;
  }
  if (normSub.includes('internal') || normSub.includes('boring')) {
    return <InternalBoringThumb size={size} />;
  }
  if (normSub.includes('insert') || normSub.includes('grade')) {
    return <InsertsGradesThumb size={size} />;
  }
  if (normSub.includes('thread')) {
    return <ThreadTurningThumb size={size} />;
  }
  if (normSub.includes('holder') || normSub.includes('block') || normSub.includes('quick')) {
    return <ToolHoldersThumb size={size} />;
  }
  if (normSub.includes('groov') || normSub.includes('parting')) {
    return <GroovingThumb size={size} />;
  }
  if (normSub.includes('high-feed') || normSub.includes('face mill') || normSub.includes('shoulder')) {
    return <MillingThumb size={size} />;
  }
  if (normSub.includes('end mill') || normSub.includes('slot') || normSub.includes('profile')) {
    return <EndMillThumb size={size} />;
  }
  if (normSub.includes('drill') || normSub.includes('hole') || normSub.includes('reamer') || normSub.includes('tap')) {
    return <DrillingThumb size={size} />;
  }
  if (normSub.includes('collet') || normSub.includes('chuck') || normCat === 'tooling') {
    return <ToolingSystemsThumb size={size} />;
  }
  if (normCat === 'socket-sets' || normCat === 'spanners' || normSub.includes('socket') || normSub.includes('spanner')) {
    return <HandToolsThumb size={size} />;
  }
  if (normCat === 'tool-storage' || normSub.includes('storage') || normSub.includes('cabinet')) {
    return <StorageCabinetThumb size={size} />;
  }

  // Fallback to category default
  if (normCat === 'turning') return <ExternalTurningThumb size={size} />;
  if (normCat === 'grooving') return <GroovingThumb size={size} />;
  if (normCat === 'milling') return <MillingThumb size={size} />;
  if (normCat === 'hole-making') return <DrillingThumb size={size} />;
  if (normCat === 'tooling') return <ToolingSystemsThumb size={size} />;
  return <InsertsGradesThumb size={size} />;
}
