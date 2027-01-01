/**
 * SP TOOLS - Centralized Product Data Store
 * Industrial Cutting Tools & Professional Workshop Hand Tools
 * Coimbatore, Tamil Nadu, India
 */

export const productCategories = [
  // ==========================================
  // CUTTING & MACHINING SYSTEMS (5 Core Families)
  // ==========================================
  {
    id: 'turning',
    slug: 'turning',
    name: 'Turning',
    shortName: 'Turning',
    group: 'cutting',
    iconType: 'turning',
    image: '/images/Turning/External-Turning.webp',
    shortDescription: 'Precision lathe toolholders, boring bars, and high-performance indexable turning inserts.',
    tagline: 'Lathe Toolholders, Precision Boring Bars & Indexable Turning Systems',
    description:
      'High-rigidity alloy steel toolholders, anti-vibration internal boring bars, thread turning systems, and indexable carbide inserts engineered for precision metallurgical turning across engine lathes and CNC machining centers.',
    standards: 'ISO 1832 Clamping Standards • 42CrMo Quenched Alloy Core • Wire-EDM Shim Pockets',
    subcategories: [
      'All',
      'External Turning',
      'Internal Turning',
      'Thread Turning',
      'Turning Inserts',
      'Turning Tool Holders'
    ],
    featuredVisual: {
      title: 'Heavy Roughing & Precision Profiling Systems',
      subtitle: 'Engineered for continuous metallurgical stability and high chip loads',
      badge: 'ISO Certified Shanking'
    },
    products: [
      {
        id: 'external-turning-toolholder-crv',
        name: 'External Turning Toolholder Shank System (20x20mm & 25x25mm)',
        sku: 'SPT-TRN-EX25',
        series: 'SPT-TRN-EX25',
        application: 'External Turning',
        productType: 'Toolholders',
        image: '/images/Turning/External-Turning.webp',
        shortDescription:
          'Rigid 42CrMo alloy steel toolholders for heavy roughing and precision finishing operations.',
        description:
          'Precision CNC-machined from heat-treated alloy steel, these turning toolholders offer maximum rigidity and chatter resistance during aggressive metal removal across steel, cast iron, and non-ferrous alloys. Incorporates a hardened steel shim seat and wire-EDM insert pocket.',
        specs: {
          'Shank Dimensions': '20x20mm / 25x25mm Square Shank',
          'Insert Pocket': 'Precision Wire-EDM Machined with Hardened Shim Seat',
          'Clamping System': 'Top-Clamp and Screw-Down Rigid Lock Options',
          'Material Grade': '42CrMo High-Tensile Quenched & Tempered Alloy Steel',
          'Hardness Rating': '44 – 48 HRC Body Core Rigidity',
          'Surface Finish': 'Corrosion-Resistant Black Oxide Passivation',
          'Lead Angle': '95° (MWLNR) / 93° (MDJNR) / 75° (MSSNR)',
          'Insert Compatibility': 'WNMG 080408 / DNMG 150608 / SNMG 120408'
        },
        highlights: [
          'Superior pocket dimensional tolerance prevents insert vibration and premature corner chipping',
          'Streamlined chip evacuation path prevents chip nesting on workpieces',
          'Precision hardened shim absorbs cutting shocks, protecting the main shank'
        ]
      },
      {
        id: 'heavy-duty-carbide-boring-bar',
        name: 'Heavy-Duty Internal Boring Bar System (16mm to 32mm Diameter)',
        sku: 'SPT-TRN-BB32',
        series: 'SPT-TRN-BB32',
        application: 'Internal Turning',
        productType: 'Boring Bars',
        image: '/images/Turning/Internal-Turning.webp',
        shortDescription:
          'Anti-vibration internal boring bars designed for deep hole internal diameter turning up to 5xD.',
        description:
          'Engineered for precision deep-bore machining. High core rigidity maintains exact tolerances on internal cylinder sleeves, bearing housings, and gear hubs up to 5xD machining depth. Features through-tool internal coolant delivery directly to the cutting edge.',
        specs: {
          'Bar Diameters': '16mm, 20mm, 25mm, 32mm Steel Shank Options',
          'Length-to-Diameter Ratio': 'Up to 5xD Stable Machining Depth',
          'Coolant Port': 'Through-Tool Axial Internal Coolant Passage Capable',
          'Material Grade': 'High-Modulus Hardened Alloy Steel Core',
          'Hardness': '48 – 52 HRC Case Hardened',
          'Lead Angle': '95° Internal Profiling Angle (S-SCLCR / S-PWLNR)',
          'Insert Compatibility': 'CCMT 09T304 / WNMG 060408'
        },
        highlights: [
          'Through-coolant passage flushes chips out of deep blind holes',
          'Optimized lead angle delivers chatter-free bore finishes',
          'Machined flats on shank for rapid CNC turret indexing and height alignment'
        ]
      },
      {
        id: 'precision-thread-turning-toolholder-16er',
        name: 'Precision Thread Turning Toolholder System (16ER / 16IR)',
        sku: 'SPT-TRN-TH16',
        series: 'SPT-TRN-TH16',
        application: 'Thread Turning',
        productType: 'Toolholders',
        image: '/images/Turning/Threading.webp',
        shortDescription:
          'Rigid threading toolholders with interchangeable anvil shims for precision metric and UN threads.',
        description:
          'Designed for clean, burr-free thread cutting on shafts, couplings, and pipe fittings. Features interchangeable anvil shims from -1.5° to +4.5° inclination to perfectly match thread helix angles, ensuring equal flank wear on both sides of the insert.',
        specs: {
          'Shank Size': '20x20mm & 25x25mm External / 20mm & 25mm Internal Bore',
          'Insert Size': 'Standard 16ER / 16IR Triangular Threading Inserts',
          'Helix Angle Adjustment': 'Interchangeable Anvil Shims (+1.5° Standard)',
          'Thread Pitches': '0.5mm – 3.0mm Metric Pitch / 8 – 48 TPI Whitworth & UN',
          'Clamping Screw': 'High-Tensile Torx Plus (T15) Locking Screw',
          'Material': 'Nickel-Chromium Quenched Alloy Steel'
        },
        highlights: [
          'Interchangeable inclination anvil prevents rub on thread trailing flanks',
          'Direct top screw clamp provides 100% unobstructed chip clearance',
          'Precise insert repeat accuracy within ±0.01 mm'
        ]
      },
      {
        id: 'tnmg-cnmg-carbide-turning-inserts-grade-sp30',
        name: 'Indexable Carbide Turning Inserts (CNMG / TNMG Grade SP-30)',
        sku: 'SPT-INS-TN16',
        series: 'Grade SP-30',
        application: 'General Turning',
        productType: 'Carbide Inserts',
        image: '/images/Turning/Inserts_Grades.webp',
        shortDescription:
          'Multi-layer TiAlN PVD coated carbide inserts with 3D chipbreakers for steel and stainless.',
        description:
          'SP-30 premium micrograin substrate combined with advanced nano-structured TiAlN coating delivers exceptional thermal resistance and flank wear longevity. The dual-side 3D chipbreaker maintains tight curl control across variable depths of cut.',
        specs: {
          'Insert Geometry': 'CNMG 120408 / TNMG 160408 Double-Sided Inserts',
          'Corner Radii': '0.4mm (Finishing) / 0.8mm (Medium) / 1.2mm (Roughing)',
          'Coating Type': 'Multi-Layer Nano TiAlN + TiCN PVD Shield',
          'Cutting Speed Range (Vc)': '120 – 260 m/min on Low & Medium Carbon Steels',
          'Feed Range (fn)': '0.15 – 0.45 mm/rev',
          'Substrate Toughness': 'K10-K25 Submicron Tungsten Carbide Matrix'
        },
        highlights: [
          'High thermal crack resistance during interrupted cuts and heavy scale removal',
          'Double-sided geometry provides 4 to 6 usable cutting corners per insert',
          'Mirror-smooth rake face prevents built-up edge (BUE) formation'
        ]
      },
      {
        id: 'quick-change-lathe-toolholder-block-system',
        name: 'Quick-Change Lathe Toolholder Post & Block System (Series 250)',
        sku: 'SPT-TRN-QC40',
        series: 'Series 250',
        application: 'Lathe Toolholding',
        productType: 'Toolposts & Blocks',
        image: '/images/Turning/Small-Parts-Machining.webp',
        shortDescription:
          'Precision wedge-type quick-change toolpost delivering 0.005mm repetitive positioning accuracy.',
        description:
          'Eliminates shimming on conventional center lathes. Wedge-locking mechanism guarantees 0.005mm repetitive positioning accuracy, allowing operators to change from external roughing to threading or boring in under 10 seconds.',
        specs: {
          'Series': '250-200 / 250-300 Wedge Type System',
          'Center Height': 'Adjustable via Fine-Thread Micro Ring Nut',
          'Repeatability': 'Within 0.005 mm at Tool Tip',
          'Holder Types Included': 'Turning & Facing Block, Boring Bar Holder, Parting Blade Block',
          'Body Construction': 'Case-Hardened & Precision Ground Alloy Steel',
          'Mounting Base': 'T-Nut Machinable to Lathe Compound Slide Dimensions'
        },
        highlights: [
          'Rigid wedge locking exerts uniform downward pressure across the dovetail',
          'Instant tool height adjustment without searching for packing shims',
          'Dramatically reduces setup and tool change downtime on production lathes'
        ]
      }
    ]
  },

  {
    id: 'grooving',
    slug: 'grooving',
    name: 'Grooving',
    shortName: 'Grooving',
    group: 'cutting',
    iconType: 'grooving',
    image: '/images/grove/Groove-Turn_Parting.webp',
    shortDescription: 'Deep cut-off blades, internal circlip bars, and vibration-free parting-off systems.',
    tagline: 'Deep Cut-Off Blades, External & Internal Circlip Grooving Systems',
    description:
      'Engineered for deep parting-off, external snap-ring grooves, internal circlip channels, and precision face grooving with superior blade rigidity, self-centering insert pockets, and high tracking stability.',
    standards: 'High-Rigidity V-Prism Blade System • High Clamping Stability • DIN 471/472 Compatible',
    subcategories: [
      'All',
      'External Grooving',
      'Internal Grooving',
      'Parting Tools',
      'Grooving Inserts'
    ],
    featuredVisual: {
      title: 'Precision Parting & Circlip Systems',
      subtitle: 'Rigid V-prism clamping prevents blade deflection and burr formation',
      badge: 'Up to 65mm Solid Cut'
    },
    products: [
      {
        id: 'parting-off-blade-block-system',
        name: 'Heavy-Duty Parting-Off Blade & Toolblock System (26mm / 32mm)',
        sku: 'SPT-GRV-PB32',
        series: 'SPT-GRV-PB32',
        application: 'Parting-Off',
        productType: 'Parting Blades',
        image: '/images/grove/Groove-Turn_Parting.webp',
        shortDescription:
          'Rigid V-prism parting blade system for clean square cut-offs up to 65mm solid bar stock.',
        description:
          'Features a robust V-prism self-centering clamping channel that locks inserts firmly under heavy plunge feed rates, preventing side drift, tool deflection, and burr accumulation on parted shafts and tubes.',
        specs: {
          'Blade Heights': '26mm & 32mm Standard European Profile',
          'Max Cut-Off Diameter': 'Up to 65mm Solid Round Bar Stock',
          'Insert Width': '2.0mm, 3.0mm, 4.0mm Compatibility',
          'Block Mounting': 'Standard 20x20mm / 25x25mm Square Shank Toolblock',
          'Material Grade': 'Spring-Hardened High-Alloy Tool Steel (50-52 HRC)',
          'Coolant': 'Coolant-Direct Channeling along the Upper Blade Edge'
        },
        highlights: [
          'Self-locking V-prism seat ensures straight, square-faced cut-off surfaces',
          'High thermal dissipation steel prevents blade sagging under friction',
          'Double-ended blade design doubles tool body service life'
        ]
      },
      {
        id: 'external-grooving-toolholder-system-shallow-deep',
        name: 'External Grooving & Turning Toolholder (20x20mm & 25x25mm)',
        sku: 'SPT-GRV-EX20',
        series: 'SPT-GRV-EX20',
        application: 'External Grooving',
        productType: 'Toolholders',
        image: '/images/catalogue/grooving-parting-tools.jpg',
        shortDescription:
          'Integral shank grooving toolholders designed for external circlips, shallow grooves, and profiling.',
        description:
          'Engineered for shallow and deep external grooves, O-ring recesses, and multi-directional side turning. The top-screw prism clamping holds inserts rigid against both radial plunge forces and axial turning side loads.',
        specs: {
          'Shank Dimensions': '20x20mm / 25x25mm Square Shank',
          'Max Grooving Depth (CDX)': 'Up to 18mm Radial Plunge Depth',
          'Groove Widths': '2mm, 3mm, 4mm, 5mm',
          'Clamping Mechanism': 'High-Tensile Torx Top Clamping Screw',
          'Insert Pocket': 'Dual V-Prism Ground Pocket',
          'Material': '42CrMo Quenched & Tempered Tool Body'
        },
        highlights: [
          'Withstands heavy side-turning forces without insert shifting or pocket spread',
          'Precision ground reference face ensures consistent groove centerlines'
        ]
      },
      {
        id: 'internal-circlip-bore-grooving-bar-12mm',
        name: 'Internal Circlip & O-Ring Boring Bar (12mm to 20mm Min Bore)',
        sku: 'SPT-GRV-IN12',
        series: 'SPT-GRV-IN12',
        application: 'Internal Grooving',
        productType: 'Boring Bars',
        image: '/images/catalogue/boring-bars.jpg',
        shortDescription:
          'Precision internal grooving bars for machining retaining ring grooves in cylinder bores.',
        description:
          'Engineered for deep-set internal retaining ring grooves. Designed with a ground flat on the top and bottom to maximize internal chip flushing while maintaining maximum torsional bar cross-section.',
        specs: {
          'Minimum Bore Diameter (Dmin)': '12mm, 16mm, 20mm Minimum Entry Holes',
          'Max Radial Groove Depth': 'Up to 3.5mm Internal Step',
          'Width Capability': '1.0mm to 2.5mm Circlip Widths',
          'Coolant Capability': 'Through-Tool Internal Coolant Passage',
          'Insert Style': 'Single-Point Internal Grooving Insert System'
        },
        highlights: [
          'Eliminates chip jams in blind cylinder bores with internal through-coolant',
          'Precise width control ensures tight snap-ring seating without axial play'
        ]
      },
      {
        id: 'precision-ground-grooving-inserts-2mm-3mm',
        name: 'Precision Ground Grooving Inserts (2.0mm & 3.0mm TiAlN)',
        sku: 'SPT-INS-GR03',
        series: 'SPT-INS-GR03',
        application: 'Grooving & Parting',
        productType: 'Carbide Inserts',
        image: '/images/catalogue/carbide-inserts.jpg',
        shortDescription:
          'TiAlN coated carbide grooving inserts with curved rake geometry for controlled chip evacuation.',
        description:
          'Manufactured with CNC peripheral grinding to ±0.02mm width tolerance. The concave rake face forces the hot ribbon chip to curl into a tight width narrower than the groove, preventing sidewall scratching and tool seizure.',
        specs: {
          'Insert Widths': '2.0mm, 2.5mm, 3.0mm, 4.0mm (±0.02mm Tolerance)',
          'Corner Radius': '0.2mm Precision Corner Radius',
          'Grade': 'SP-45 PVD TiAlN Micrograin Tungsten Carbide',
          'Application': 'Medium Carbon Steels, Stainless 304/316, Alloy Steels'
        },
        highlights: [
          'Curved chipformer narrows chips for drag-free evacuation from deep slots',
          'Sharp ground cutting edges minimize burrs on delicate tube walls'
        ]
      }
    ]
  },

  {
    id: 'milling',
    slug: 'milling',
    name: 'Milling',
    shortName: 'Milling',
    group: 'cutting',
    iconType: 'milling',
    image: '/images/Milling/Face-Milling.webp',
    shortDescription: 'High-feed face mills, solid carbide end mills, and square shoulder cutters.',
    tagline: 'Indexable Face Mills, 90° Shoulder Cutters & Solid Carbide End Mills',
    description:
      'Industrial milling cutter bodies, high-speed face mills, true 90-degree square shoulder mills, and 4-flute solid carbide end mills engineered for heavy slotting, pocketing, and planar surface facing on VMCs and horizontal machining centers.',
    standards: 'DIN 69871 / BT40 Compatible • Differential Pitch Anti-Chatter • Electroless Nickel Plated',
    subcategories: [
      'All',
      'Face Milling',
      'Shoulder Milling',
      'Slot Milling',
      'End Mills',
      'Milling Inserts'
    ],
    featuredVisual: {
      title: 'High-Efficiency Planar & Shoulder Milling',
      subtitle: 'Differential tooth spacing breaks harmonic resonance during heavy VMC cuts',
      badge: 'BT40 / BT50 Ready'
    },
    products: [
      {
        id: '90-degree-square-shoulder-face-mill',
        name: '90° Square Shoulder Indexable Face Mill (50mm & 63mm Diameter)',
        sku: 'SPT-MIL-SM63',
        series: 'SPT-MIL-SM63',
        application: 'Shoulder Milling',
        productType: 'Indexable Cutters',
        image: '/images/Milling/Shoulder-Milling.webp',
        shortDescription:
          'True 90° square shoulder face mill delivering clean step walls and mirror floor finishes.',
        description:
          'Built with differential tooth pitch to break harmonic chatter. Electroless nickel plating protects against corrosive coolant mist and abrasive hot chips. Delivers a mirror floor and perfectly perpendicular vertical step wall in a single pass.',
        specs: {
          'Cutter Diameters': '50mm (4-Tooth) & 63mm (5-Tooth)',
          'Mounting Arbor': 'Standard 22mm / 27mm Shell Mill Bore with Keyways',
          'Lead Angle': 'True 90° Square Shoulder Profile',
          'Insert Compatibility': 'APMT 1135 / APMT 1604 Indexable Inserts',
          'Max Depth of Cut (ap)': 'Up to 14mm Axial Step',
          'Plating': 'High-Corrosion Electroless Nickel Coating',
          'Coolant': 'Direct Coolant Port Exit Behind Every Tooth'
        },
        highlights: [
          'Differential tooth spacing suppresses resonant chatter at high RPM',
          'Direct coolant ports deliver high-pressure fluid directly to each cutting tip',
          'True 90° wall geometry eliminates secondary bench finishing passes'
        ]
      },
      {
        id: '45-degree-octagonal-heavy-face-milling-cutter-80mm',
        name: '45° Heavy-Duty Planar Face Mill (80mm & 100mm Diameter)',
        sku: 'SPT-MIL-FM80',
        series: 'SPT-MIL-FM80',
        application: 'Face Milling',
        productType: 'Indexable Cutters',
        image: '/images/Milling/Face-Milling.webp',
        shortDescription:
          'High-stability 45° planar face mill with 8-corner octagonal inserts for heavy roughing.',
        description:
          'The 45-degree lead angle thins chips by 30%, enabling machine shops to run 40% higher table feed rates without overloading VMC spindle bearings. Perfect for cast iron machine bases, diesel cylinder blocks, and mold die plates.',
        specs: {
          'Cutter Diameters': '80mm (6-Tooth) & 100mm (8-Tooth)',
          'Lead Angle': '45° Chip-Thinning Entry Angle',
          'Insert Type': 'SEET / SEKT 1204 4-Corner or Octagonal 8-Corner Inserts',
          'Arbor Fitting': '27mm & 32mm DIN 1880 Milling Spindle Arbors',
          'Body Material': 'Hardened Alloy Steel with Cryogenic Treatment'
        },
        highlights: [
          'Chips are thinned allowing higher table feed and lower spindle load',
          '8 cutting edges per insert delivers lowest cost per machined square meter',
          'Superb surface flatness within 0.008mm over 500mm face length'
        ]
      },
      {
        id: 'solid-carbide-4-flute-altin-coated-end-mill-set',
        name: 'Solid Carbide 4-Flute AlTiN Micrograin End Mill Set (3mm – 12mm)',
        sku: 'SPT-MIL-EM4F',
        series: 'SPT-MIL-EM4F',
        application: 'Profiling & Slotting',
        productType: 'Solid End Mills',
        image: '/images/Milling/Endmill.webp',
        shortDescription:
          'Unequal helix 4-flute carbide end mills with AlTiN coating for hardened steel up to 55 HRC.',
        description:
          'Manufactured from submicron 0.6μm carbide rods with high cobalt binder content. Features an unequal helix angle (35°/38°) that eliminates regenerative chatter during deep slotting and pocket profiling in tool steels and pre-hardened mold blocks.',
        specs: {
          'Diameters Included': '3mm, 4mm, 5mm, 6mm, 8mm, 10mm, 12mm (7-Piece Set)',
          'Flutes': '4 Flutes with Unequal Helix (35° / 38°)',
          'Coating': 'AlTiN Nano-Composite (Hardness 3300 HV, Heat Proof 900°C)',
          'Workpiece Hardness': 'Up to 55 HRC (Tool Steels, Die Steels, P20, D2)',
          'Shank Standard': 'DIN 6535 HA Ground Shank (h6 Tolerance)'
        },
        highlights: [
          'Unequal helix geometry disrupts harmonic chatter during deep pocketing',
          'High thermal hardness AlTiN coating permits dry machining and MQL runs',
          'Mirror-polished flute valleys guarantee seamless chip evacuation'
        ]
      },
      {
        id: 't-slot-side-and-face-milling-cutter-100mm',
        name: 'Staggered-Tooth Side & Face Slotting Cutter (100mm x 12mm)',
        sku: 'SPT-MIL-TS10',
        series: 'SPT-MIL-TS10',
        application: 'Slot Milling',
        productType: 'Slotting Cutters',
        image: '/images/Milling/Slot-Milling.webp',
        shortDescription:
          'Staggered-tooth side and face milling cutter for vibration-free deep slot machining.',
        description:
          'Alternating left and right helical teeth balance cutting forces, preventing the cutter from wandering or binding inside deep slots. Ideal for machining machine tool T-slots, keyways, and drive couplings.',
        specs: {
          'Outer Diameter': '100mm',
          'Cutter Width': '12mm / 16mm / 20mm',
          'Arbor Bore': '32mm Standard Keyway Fit',
          'Tooth Design': 'Staggered Alternate Angle Teeth',
          'Material': 'M2 High Speed Steel / Cobalt HSS-Co8'
        },
        highlights: [
          'Staggered tooth configuration eliminates binding in deep slots',
          'Leaves perfectly flat slot floors with sharp 90-degree internal corners'
        ]
      },
      {
        id: 'apmt-sekt-carbide-milling-inserts-pack-10',
        name: 'APMT 1604 / 1135 Carbide Milling Inserts (Pack of 10)',
        sku: 'SPT-INS-AP16',
        series: 'APMT 1604',
        application: 'General Milling',
        productType: 'Carbide Inserts',
        image: '/images/Milling/Grades.webp',
        shortDescription:
          'Precision parallelogram milling inserts with positive rake for low cutting resistance.',
        description:
          'Coated with our proprietary multi-layer TiAlN PVD barrier, these inserts excel in face milling and 90° shoulder cuts across stainless steel, alloy steels, and gray cast iron.',
        specs: {
          'Insert Size': 'APMT 160408-PDER / APMT 1135-PDER',
          'Rake Geometry': 'Positive Rake Ground Helix Cutting Edge',
          'Grade': 'SP-60 Multi-Layer PVD for General Steel and Stainless',
          'Quantity': '10 Inserts per Protective Sealed Plastic Case'
        },
        highlights: [
          'Low cutting force design reduces spindle deflection on smaller VMCs',
          'Parallelogram shape with helical side edge guarantees straight walls'
        ]
      }
    ]
  },

  {
    id: 'hole-making',
    slug: 'hole-making',
    name: 'Hole Making',
    shortName: 'Hole Making',
    group: 'cutting',
    iconType: 'hole-making',
    image: '/images/Hole making/Indexable-Drills.webp',
    shortDescription: 'Indexable U-drills, cobalt drill sets, precision machine reamers, and boring heads.',
    tagline: 'M35 Cobalt Drills, Indexable U-Drills, Machine Reamers & Bi-Metal Hole Saws',
    description:
      'Engineered for rapid hole penetration, tight positional repeatability, and burr-free round holes across stainless steel, structural carbon steel, cast iron, and high-tensile alloys. Featuring self-centering points, through-coolant U-drills, and H7 precision chucking reamers.',
    standards: 'DIN 338 / DIN 345 • 5% Cobalt HSS-Co5 • ISO H7 Bore Tolerances',
    subcategories: [
      'All',
      'Drilling Tools',
      'Indexable Drills',
      'Reaming Tools',
      'Boring Tools'
    ],
    featuredVisual: {
      title: 'Precision Drilling & Reaming Systems',
      subtitle: 'Self-centering 135° split points eliminate center punching and pilot drilling',
      badge: 'M35 Cobalt 5%'
    },
    products: [
      {
        id: 'indexable-u-drill-system-3xd-through-coolant',
        name: 'Indexable U-Drill System 3xD (20mm to 36mm Diameter)',
        sku: 'SPT-HOL-UD25',
        series: 'SPT-HOL-UD25',
        application: 'Hole Drilling',
        productType: 'Indexable Drills',
        image: '/images/Hole making/Indexable-Drills.webp',
        shortDescription:
          'High-feed through-coolant indexable insert drill for rapid hole making in solid steel.',
        description:
          'Replaces traditional twist drills on CNC machining centers and CNC lathes. Equipped with internal helical coolant flutes that blast high-pressure fluid directly to both the center and peripheral inserts, ejecting short coiled chips effortlessly.',
        specs: {
          'Drill Diameters': '20mm, 25mm, 32mm, 36mm Solid Diameters',
          'Depth-to-Diameter': '3xD Machining Depth Ratio',
          'Insert Configuration': '1 Center Insert + 1 Peripheral Insert (WCMX / SPMX)',
          'Coolant': 'Dual Internal Helical Coolant Holes',
          'Shank Type': 'Weldon Shank (DIN 1835-B) with Clamping Flat',
          'Body Treatment': 'Nickel-Coated Hardened Tool Steel Body (45 HRC)'
        },
        highlights: [
          'Penetrates solid alloy stock at 4x the feed rate of conventional twist drills',
          'Inserts provide 4 usable cutting corners with balanced radial force distribution',
          'Helical through-coolant ports prevent chip congestion in deep holes'
        ]
      },
      {
        id: '25pc-m35-cobalt-drill-bit-set',
        name: '25-Piece M35 5% Cobalt Drill Bit Set (1mm – 13mm by 0.5mm)',
        sku: 'SPT-HOL-25CB',
        series: 'M35 Cobalt',
        application: 'Solid Drilling',
        productType: 'Solid Drills',
        image: '/images/Hole making/2-Effective-Drill.webp',
        shortDescription:
          'Heavy-duty 135° split point cobalt drills engineered for stainless and tool steels.',
        description:
          'M35 grade high-speed steel with 5% cobalt resists heat hardening when cutting tough stainless steels and abrasive high-tensile alloys. The 135° self-centering split point bites immediately without walking or center punching.',
        specs: {
          'Sizes': '1.0mm to 13.0mm in 0.5mm increments (25 Total Drills)',
          'Point Angle': '135° Self-Centering Split Point (DIN 1412C)',
          'Material Grade': 'M35 Grade High Speed Steel with 5% Cobalt (HSS-Co5)',
          'Heat Treatment': '65 – 67 HRC Extreme Red-Hardness',
          'Surface Finish': 'Bronze Oxide Tempered Heat Shield',
          'Case Type': 'Indexed Heavy-Gauge Steel Dispenser Box'
        },
        highlights: [
          '135° split point eliminates wandering and pilot drill requirements',
          'Cobalt alloy withstands red-hardness temperatures when drilling dry stainless steel',
          'Ground flutes offer rapid spiral chip evacuation without packing'
        ]
      },
      {
        id: 'h7-precision-hss-e-machine-chucking-reamer-set',
        name: 'H7 Precision Machine Chucking Reamer Set (3mm – 12mm)',
        sku: 'SPT-HOL-RM12',
        series: 'H7 Precision',
        application: 'Reaming & Sizing',
        productType: 'Reamers',
        image: '/images/Hole making/Reamer.webp',
        shortDescription:
          'Ground HSS-E spiral flute reamers for precision H7 tolerance hole sizing.',
        description:
          'Engineered for final sizing and mirror finishing of dowel holes, bearing seats, and valve guide bores. The left-hand slow helix pushes chips forward ahead of the cut, protecting bore walls from scratches.',
        specs: {
          'Sizes Included': '3mm, 4mm, 5mm, 6mm, 8mm, 10mm, 12mm',
          'Tolerance Class': 'ISO H7 (+0.010mm / -0.000mm)',
          'Flute Design': 'Unequal Pitch Helical Flutes (Anti-Chatter)',
          'Material': 'Cobalt HSS-E Alloyed Tool Steel',
          'Shank': 'Cylindrical Chucking Shank with DIN 212 Standards'
        },
        highlights: [
          'Produces mirror Ra 0.4 surface finishes in pre-drilled holes',
          'Unequal pitch tooth spacing eliminates polygonal hole distortion'
        ]
      },
      {
        id: 'micro-adjustable-twin-cutter-boring-head',
        name: 'Precision Twin-Cutter & Finish Boring Head System (25mm – 70mm)',
        sku: 'SPT-HOL-BH50',
        series: 'Series BH50',
        application: 'Precision Boring',
        productType: 'Boring Heads',
        image: '/images/Hole making/Deep-Hole-Drills.webp',
        shortDescription:
          'Micrometer dial finish boring head for ultra-precise internal cylinder sizing.',
        description:
          'Modular boring head featuring synchronized twin cutters for balanced heavy roughing, or single-cutter micro-adjustment for finishing bores to tight tolerances within 0.005mm.',
        specs: {
          'Boring Range': '25mm to 70mm Diameter Bores',
          'Dial Graduations': '0.01mm Vernier Micrometer Resolution',
          'Mounting Shank': 'BT40 / BT50 or Morse Taper Shank Fitting',
          'Insert Style': 'CCMT 060204 / TPGB Triangular Carbide Inserts'
        },
        highlights: [
          'High rigidity sliding dovetail mechanism maintains precision under heavy cuts',
          'Micro-fine adjustment dial enables direct operator compensation for insert wear'
        ]
      }
    ]
  },

  {
    id: 'tooling',
    slug: 'tooling',
    name: 'Tooling',
    shortName: 'Tooling',
    group: 'cutting',
    iconType: 'tooling',
    image: '/images/Tooling/Tooling-Systems.webp',
    shortDescription: 'High-concentricity ER collet chucks, CNC machine vices, and modular fixtures.',
    tagline: 'Modular Machine Vices, BT40/BT50 Holders, ER Collets & Fixtures',
    description:
      'Precision CNC machine vices with ground guide-ways, BT40/BT50 toolholders, ultra-precision ER collet chucks, and steel modular clamping sets engineered for rigid workpiece holding and micrometer repeatability on precision machine tools.',
    standards: 'DIN 6499 ER Collet System • BT40 JIS B 6339 • 0.005mm Runout Standard',
    subcategories: [
      'All',
      'Tool Holders',
      'Collets',
      'Machine Vices',
      'Accessories'
    ],
    featuredVisual: {
      title: 'Precision Workholding & Tool Clamping',
      subtitle: 'Ground guideways and high-concentricity ER collets ensure sub-micron stability',
      badge: '< 0.005mm Runout'
    },
    products: [
      {
        id: 'bt40-er32-collet-chuck-toolholder-system',
        name: 'BT40-ER32 Ultra-Precision Collet Chuck Toolholder (70mm & 100mm)',
        sku: 'SPT-TLG-BT40',
        series: 'BT40-ER32',
        application: 'Spindle Tooling',
        productType: 'Toolholders',
        image: '/images/Tooling/Tooling-Systems.webp',
        shortDescription:
          'Dynamically balanced BT40 collet chuck certified to < 0.003mm runout at 25,000 RPM.',
        description:
          'Forged from 20CrMnTi alloy steel with cryogenic stress relief. Core carburized and precision ground taper guarantees AT3 taper contact area greater than 85%, preventing spindle fretting corrosion and chatter during high-speed machining.',
        specs: {
          'Spindle Taper': 'BT40 (JIS B 6339 Standard with Pull Stud Thread)',
          'Collet Capacity': 'ER32 Collets (2mm to 20mm Tool Shanks)',
          'Gage Length (L)': '70mm & 100mm Projection Options',
          'Dynamic Balance': 'Balanced to G2.5 @ 25,000 RPM',
          'Runout Tolerance': 'Total Indicated Runout (TIR) < 0.003 mm at Taper',
          'Nut Type': 'Ball-Bearing Friction-Free ER32 Slotted Hex Nut'
        },
        highlights: [
          'Dynamically balanced for chatter-free performance at speeds exceeding 20,000 RPM',
          'High taper contact area protects expensive CNC machine spindle bearings',
          'Ball bearing clamping nut generates 25% higher clamping torque with lower effort'
        ]
      },
      {
        id: 'er32-ultra-precision-spring-collet-set-18pc',
        name: '18-Piece ER32 Ultra-Precision Spring Collet Set (3mm – 20mm)',
        sku: 'SPT-TLG-ER32',
        series: 'DIN 6499B',
        application: 'Tool Clamping',
        productType: 'Collets',
        image: '/images/catalogue/tool-holders.jpg',
        shortDescription:
          '65Mn spring steel collets certified to 0.005mm concentricity for high repeatability.',
        description:
          'Precision CNC ground inside and out. High-elasticity spring steel accommodates both standard drill shanks and carbide end mill shanks with maximum gripping friction and minimal runout.',
        specs: {
          'Sizes Included': '3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20 mm',
          'Collet Standard': 'DIN 6499B ER32 Profile',
          'Concentricity Runout': 'Certified < 0.005 mm (5 Microns)',
          'Material': '65Mn High Elasticity Quenched Spring Steel',
          'Case Type': 'Fitted Aluminum Travel Case with Clear Size Slots'
        },
        highlights: [
          'Sub-micron runout extends carbide end mill tip life by up to 40%',
          'Wide clamping collapse range (1mm per collet) simplifies workshop tool setups'
        ]
      },
      {
        id: 'precision-modular-machine-vice-6-inch',
        name: '6" Precision CNC Modular Machine Vice with Ground Jaws',
        sku: 'SPT-TLG-VC06',
        series: 'Series VC06',
        application: 'Workholding',
        productType: 'Machine Vices',
        image: '/images/Tooling/Tooling-Systems.webp',
        shortDescription:
          'Case-hardened modular CNC vice with pull-down jaws preventing workpiece climb.',
        description:
          'Manufactured from spheroidal graphite ductile cast iron with induction-hardened ground guide-ways. The movable jaw incorporates an internal mechanical pull-down wedge that draws workpieces flush against the vice bed as clamping pressure increases, eliminating workpiece climb.',
        specs: {
          'Jaw Width': '150 mm (6 Inches)',
          'Max Jaw Opening': '200 mm',
          'Jaw Height': '50 mm Hardened & Ground Step Jaws',
          'Parallelism & Squareness': 'Within 0.01mm / 100mm tolerance',
          'Clamping Force': 'Up to 4,500 kg Hydraulic / Screw Force',
          'Bed Hardness': 'HRC 55 Induction Hardened Rails',
          'Base Type': 'Ground Modular Base for Side-by-Side Gang Mounting'
        },
        highlights: [
          'Anti-lift downward jaw design prevents workpiece climb during heavy milling cuts',
          'Interchangeable step jaws accommodate rough blanks or ground parallels',
          'Ground sides allow multiple vices to be aligned parallel on CNC machine tables'
        ]
      },
      {
        id: '58-piece-deluxe-steel-clamping-kit-m12-m14',
        name: '58-Piece Deluxe Steel Clamping Kit (M12 & M14 T-Slot Compatible)',
        sku: 'SPT-TLG-CK58',
        series: 'M12 / M14',
        application: 'Workpiece Fixturing',
        productType: 'Clamping Sets',
        image: '/images/catalogue/tool-holders.jpg',
        shortDescription:
          'Complete forged steel clamp and stud kit for rapid machine table setup.',
        description:
          'Supplied in a rugged wall-mount steel rack. Provides every component needed to quickly fixture complex castings, steel plates, and jigs securely to machine tool beds.',
        specs: {
          'Thread Size': 'M12 & M14 High-Tensile Studs',
          'T-Slot Nut Size': '14mm / 16mm Ground Machine Table T-Nuts',
          'Components Included': '24 Studs, 6 Step Clamps, 12 Step Blocks, 6 T-Nuts, 6 Flange Nuts, 4 Coupling Nuts',
          'Material': 'Forged S45C Medium Carbon Steel (Black Oxide Treated)'
        },
        highlights: [
          'Eliminates dangerous makeshift clamping setups on machine tables',
          'Heavy black oxide finish resists workshop coolant corrosion'
        ]
      }
    ]
  },

  {
    id: 'industrial-products',
    slug: 'industrial-products',
    name: 'Industrial Products & Heavy Maintenance',
    shortName: 'Industrial Products',
    group: 'cutting',
    iconType: 'industrial',
    tagline: 'Heavy Planetary Torque Multipliers, Hydraulic Bearing Pullers & Plant Equipment',
    description:
      'Engineered for plant maintenance, heavy fabrication yards, commercial fleet depots, and structural machinery servicing across Coimbatore and South India. Built for safe, high-tonnage torque application and heavy component extraction.',
    standards: 'Industrial Heavy-Duty Service Rated • Proof Tested 1,500+ Nm • CE / ISO Compliant',
    subcategories: [
      'All',
      'Torque Multipliers',
      'Mechanical Pullers',
      'Hydraulic Tools',
      'Impact Wrenches'
    ],
    featuredVisual: {
      title: 'High-Tonnage Plant Maintenance Solutions',
      subtitle: 'Safe, controlled torque multiplication without hazardous cheater pipes',
      badge: 'Up to 3,000 Nm'
    },
    products: [
      {
        id: 'planetary-gear-torque-multiplier-3000nm',
        name: 'Heavy-Duty 3000 Nm Planetary Gear Torque Multiplier (5:1 Ratio)',
        sku: 'SPT-IND-TM30',
        subcategory: 'Torque Multipliers',
        shortDescription:
          'High-torque geared multiplier enabling a single technician to safely achieve up to 3000 Nm on heavy wheel hubs and pipe flanges.',
        description:
          'Replaces dangerous cheater pipes and sledgehammers. Precision epicyclic planetary gearing multiplies input torque with a 5:1 mechanical ratio, allowing an operator using a standard torque wrench to achieve high tightening torques effortlessly and accurately.',
        specs: {
          'Max Output Torque': '3,000 Nm (2,200 ft-lb)',
          'Input Drive': '1/2" Square Female Drive',
          'Output Drive': '1" Square Male Drive with Retaining Pin Hole',
          'Multiplication Ratio': '5:1 Mechanical Epicyclic Gear Ratio',
          'Reaction Arm': 'Heavy-Duty 360° Adjustable Tubular Reaction Bar',
          'Gear Material': 'Chromium-Molybdenum Carburized Epicyclic Gears',
          'Accuracy': '±5% Output Torque Repeatability',
          'Case Type': 'Steel-Latched Heavy-Duty Blow Mould Transport Case'
        },
        highlights: [
          'Compact gearbox design fits into tight wheel rim clearances',
          'Anti-backlash pawl system protects operator from stored strain energy',
          'Enables single-operator servicing on heavy commercial transport and tractors'
        ]
      },
      {
        id: '10-tonne-hydraulic-bearing-and-gear-puller-set',
        name: '10-Tonne Integrated Hydraulic Bearing & Gear Puller Set',
        sku: 'SPT-IND-PL10',
        subcategory: 'Hydraulic Tools',
        shortDescription:
          'Integrated hydraulic ram puller with interchangeable 2-jaw and 3-jaw configurations for pulling stubborn gears, pulleys, and bearings.',
        description:
          'Features a self-contained 10-tonne hydraulic cylinder and pump handle. Eliminates hammering and torch heating when dismounting tight press-fit industrial bearings and shaft-mounted couplings.',
        specs: {
          'Pulling Capacity': '10 Tonnes (100 kN Hydraulic Force)',
          'Max Reach': '250 mm',
          'Max Spread': '350 mm Diameter',
          'Jaw Configurations': 'Reversible 2-Jaw or 3-Jaw High-Tensile Forged Arms',
          'Ram Stroke': '50 mm with 360° Swiveling Pump Head'
        },
        highlights: [
          'Smooth hydraulic pressure draws components off shafts without scoring journals',
          'Self-contained cylinder requires no external hoses or hydraulic power packs'
        ]
      },
      {
        id: '1-inch-drive-heavy-duty-industrial-impact-sockets',
        name: '1" Drive 8-Piece Deep Industrial Impact Socket Set (32mm – 55mm)',
        sku: 'SPT-IND-IS10',
        subcategory: 'Impact Wrenches',
        shortDescription:
          'Drop-forged Chrome Molybdenum (Cr-Mo) deep impact sockets designed for pneumatic and hydraulic impact wrenches.',
        description:
          'Built with extra-thick sidewalls to absorb repetitive high-frequency impact cycles. Cross-hole and groove collar secures with safety pins and O-rings for overhead industrial bolting safety.',
        specs: {
          'Drive Size': '1" Square Drive',
          'Sizes Included': '32, 36, 41, 46, 50, 55 mm Deep Sockets (90mm Length)',
          'Material': 'Drop-Forged High-Impact Chrome Molybdenum (Cr-Mo 4140)',
          'Finish': 'Manganese Phosphate Anti-Galling Black Coating',
          'Safety Locking': 'Cross-Drilled Pin Hole with Retaining O-Ring Groove'
        },
        highlights: [
          'Cr-Mo steel absorbs peak impact shocks without shattering or splitting',
          'Deep well clears long protruding foundation bolts and wheel studs'
        ]
      }
    ]
  },

  // ==========================================
  // WORKSHOP HAND TOOLS & STORAGE SYSTEMS
  // ==========================================
  {
    id: 'socket-sets',
    slug: 'socket-sets',
    name: 'Socket Sets & Ratchets',
    shortName: 'Socket Sets',
    group: 'workshop',
    iconType: 'socket-sets',
    tagline: 'High-Torque Cr-V Sockets & Micro Ratchet Systems',
    description:
      'Precision drop-forged sockets in metric and SAE standard sizes, 72-tooth micro-engagement ratchets, sliding T-bars, and extension accessories housed in fitted heavy-duty blow-mould cases.',
    standards: 'DIN 3120 / ISO 1174 Compliant • Chrome Vanadium (Cr-V 50BV30)',
    subcategories: ['All', '1/4" Drive', '3/8" Drive', '1/2" Drive', '3/4" Heavy Duty'],
    featuredVisual: {
      title: 'Flank-Drive High Torque Systems',
      subtitle: 'Contacts fastener flats to prevent corner rounding under extreme loads',
      badge: 'Cr-V 50BV30'
    },
    products: [
      {
        id: '1-2-drive-24pc-metric-socket-set',
        name: '1/2" Drive 24-Piece Metric Socket Set (Cr-V)',
        sku: 'SPT-SKT-1224M',
        subcategory: '1/2" Drive',
        shortDescription:
          'Comprehensive 24-piece metric mechanic set featuring 10mm to 32mm flank-drive sockets and 72-tooth quick-release ratchet.',
        description:
          'The SP TOOLS 1/2" Drive 24-Piece Socket Set is engineered for heavy automotive and industrial maintenance. Forged from certified Chrome Vanadium steel with induction-hardened drive walls, every socket features our 6-point Flank Drive profile that grips flat fastener sides to eliminate rounding under high torque loads.',
        specs: {
          'Drive Size': '1/2 Inch (12.7mm)',
          'Sockets Included': '10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 27, 30, 32 mm',
          'Ratchet Mechanism': '72-Tooth Fine Gear (5° Swing Arc) with Quick-Release',
          'Accessories': '5" & 10" Extension Bars, Universal Joint, 10" Sliding T-Bar',
          'Material Grade': 'Certified Chrome Vanadium (Cr-V 50BV30)',
          'Surface Finish': 'Micro-Polished Mirror Chrome Corrosion Shield',
          'Hardness Rating': '44 – 48 HRC Core Toughness',
          'Case Type': 'Steel-Latched High-Density PE Blow Mould Case'
        },
        highlights: [
          'Flank Drive profile directs torque to fastener flats, not corners',
          '72-tooth reversible ratchet allows operation in tight 5-degree increments',
          'Cold-forged from premium Cr-V steel for maximum burst resistance',
          'Deep knurled outer band on sockets for easy finger spinning'
        ]
      },
      {
        id: '1-4-drive-46pc-micro-ratchet-set',
        name: '1/4" Drive 46-Piece Precision Ratchet & Bit Set',
        sku: 'SPT-SKT-1446P',
        subcategory: '1/4" Drive',
        shortDescription:
          'Precision 46-piece set with shallow & deep sockets, Torx, Hex, and screwdriver bits for fine mechanical and electrical assemblies.',
        description:
          'Designed for precision mechanics, electronics, motorcycle service, and instrumentation repair. Includes 1/4" shallow sockets from 4mm to 14mm, a comprehensive selection of S2 alloy bit sockets, extension bars, and a 72-tooth teardrop ratchet.',
        specs: {
          'Drive Size': '1/4 Inch (6.35mm)',
          'Sockets Included': '4, 4.5, 5, 5.5, 6, 7, 8, 9, 10, 11, 12, 13, 14 mm',
          'Bit Sockets': 'Torx (T10-T40), Hex (H3-H8), Phillips (PH1-PH3), Pozidriv, Slotted',
          'Accessories': 'Flexible Extension, 2" & 4" Rigid Bars, Spinner Handle, T-Bar, Bit Adapter',
          'Material Grade': 'Cr-V Sockets with S2 Tool Steel Bits',
          'Surface Finish': 'Satin Matte Chrome with Blackened Bit Tips',
          'Case Type': 'Compact Shock-Resistant Polymer Travel Case'
        },
        highlights: [
          'Ultra-compact ratchet head designed for constricted engine bays',
          'High-precision S2 bits resist cam-out and tip rounding',
          'Clear laser-etched metric markings for rapid size identification'
        ]
      },
      {
        id: '3-8-drive-32pc-mechanics-set',
        name: '3/8" Drive 32-Piece Automotive Technician Set',
        sku: 'SPT-SKT-3832A',
        subcategory: '3/8" Drive',
        shortDescription:
          'Versatile 3/8" mechanic set with standard and deep well sockets, spark plug sockets, and wobble extensions.',
        description:
          'The ideal balance of compact profile and robust torque delivery. Covers standard 6mm to 22mm sockets, deep-well variants for recessed studs, and rubber-retained magnetic spark plug sockets.',
        specs: {
          'Drive Size': '3/8 Inch (9.5mm)',
          'Standard Sockets': '6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22 mm',
          'Deep Sockets': '8, 10, 12, 13, 14, 17, 19 mm (63mm length)',
          'Spark Plug Sockets': '16mm (5/8") & 21mm (13/16") with Neoprene Insert',
          'Ratchet Mechanism': '72-Tooth Low Profile Sealed Head',
          'Accessories': '3" & 6" Wobble Extensions, Universal Joint',
          'Material Grade': 'Drop-Forged Chrome Vanadium Steel',
          'Case Type': 'Heavy-Gauge Moulded Carry Case'
        },
        highlights: [
          'Dual-function wobble extensions allow 15° angled drive engagement',
          'Deep well sockets clear protruding automotive studs and motor mounts',
          'Full-polish finish wipes clean of grease and workshop oils instantly'
        ]
      },
      {
        id: '3-4-drive-14pc-heavy-duty-truck-set',
        name: '3/4" Drive 14-Piece Industrial Heavy-Duty Socket Set',
        sku: 'SPT-SKT-3414H',
        subcategory: '3/4" Heavy Duty',
        shortDescription:
          'Heavy industrial 3/4" drive set spanning 22mm to 50mm, designed for commercial fleet, tractor, and plant machinery repair.',
        description:
          'Engineered for extreme torque applications on truck hubs, earthmoving equipment, agricultural tractors, and structural piping flanges. Built from heavy-section Cr-V alloy capable of withstanding over 1,500 Nm proof loads.',
        specs: {
          'Drive Size': '3/4 Inch (19.05mm)',
          'Sockets Included': '22, 24, 27, 30, 32, 36, 38, 41, 46, 50 mm',
          'Ratchet / Handle': '20" Heavy-Duty Reversible Ratchet + 18" Sliding T-Handle',
          'Accessories': '4" & 8" Heavy-Wall Extension Bars',
          'Material Grade': 'Heat-Treated Alloy Steel (Cr-V / Chrome Molybdenum)',
          'Surface Finish': 'Industrial Black Phosphate / Satin Chrome',
          'Proof Load': 'Exceeds ANSI/ASME B107.10 Heavy Industrial Standards',
          'Case Type': 'Reinforced Welded Heavy Metal Box with Metal Latches'
        },
        highlights: [
          'Massive wall thickness engineered to handle high-tonnage breaker bars',
          'Positive spring-loaded ball detent holds heavy sockets safely aloft',
          'Designed specifically for bus, truck, and hydraulic equipment operators'
        ]
      }
    ]
  },

  {
    id: 'spanners',
    slug: 'spanners',
    name: 'Spanners & Wrenches',
    shortName: 'Spanners',
    group: 'workshop',
    iconType: 'spanners',
    tagline: 'Chrome Vanadium Combination, Ring & Open-End Spanners',
    description:
      'Engineered with cold-forged Chrome Vanadium steel, 15° offset knuckle clearance, and anti-slip jaw teeth for maximum torque transfer without damaging fastener edges.',
    standards: 'DIN 3113 / ISO 7738 • Cr-V Full Hardened 46-50 HRC',
    subcategories: ['All', 'Combination Spanners', 'Double Open-End', 'Ring Spanners', 'Jumbo Wrenches'],
    featuredVisual: {
      title: 'Precision Cold-Forged Spanners',
      subtitle: '15° offset angle provides knuckle clearance over flat workpieces',
      badge: 'DIN 3113 Type A'
    },
    products: [
      {
        id: '12pc-combination-spanner-set-6-24mm',
        name: '12-Piece Metric Combination Spanner Set (6mm – 24mm)',
        sku: 'SPT-SPN-12CM',
        subcategory: 'Combination Spanners',
        shortDescription:
          'Most popular workshop spanner set with open end and 15° offset 12-point ring in heavy-duty ballistic canvas roll.',
        description:
          'Drop-forged from selected Chrome Vanadium steel with uniform heat treatment. Each spanner combines a 15-degree open jaw for rapid spinning with a 12-point box end for high final tightening torque.',
        specs: {
          'Sizes Included': '6, 8, 10, 11, 12, 13, 14, 15, 17, 19, 22, 24 mm',
          'Box End Profile': '12-Point Maxi-Drive with 15° Knuckle Clearance Offset',
          'Open End Angle': '15° Standard Offset Angle for Tight Rotational Flips',
          'Material Grade': 'Premium Chrome Vanadium (Cr-V 6140)',
          'Finish': 'Double-Nickel Chrome Plated Full Satin Polish',
          'Standard': 'Meets or Exceeds DIN 3113 Type A / ISO 7738',
          'Holder': 'Reinforced Heavy Ballistic Nylon Organizer Pouch'
        },
        highlights: [
          'Slim-profile heads access constricted recesses between engine mounts',
          'Satin finish resists fingerprint marks and ensures sure grip with oily hands',
          'Chamfered ring profile allows instant engagement onto hex bolt heads'
        ]
      },
      {
        id: '8pc-double-open-end-spanner-set',
        name: '8-Piece Double Open-End Metric Spanner Set (6x7mm – 20x22mm)',
        sku: 'SPT-SPN-08OE',
        subcategory: 'Double Open-End',
        shortDescription:
          'Low-profile double open-ended spanners ideal for hydraulic piping nuts and confined machinery clearances.',
        description:
          'Built with reinforced throat webbing to prevent jaw spreading under heavy lever loads. Provides two popular metric sizes on each tool, reducing technician pouch weight.',
        specs: {
          'Sizes Included': '6x7, 8x9, 10x11, 12x13, 14x15, 16x17, 18x19, 20x22 mm',
          'Material': 'Drop-Forged Carbon Alloy / Cr-V Steel',
          'Hardness': '46 – 49 HRC',
          'Surface': 'Corrosion-Resistant Industrial Matte Chrome'
        },
        highlights: [
          'Thin head profile fits narrow hydraulic union locknuts',
          'I-beam shank cross section delivers high bending resistance'
        ]
      }
    ]
  },

  {
    id: 'screwdrivers',
    slug: 'screwdrivers',
    name: 'Screwdrivers & Bits',
    shortName: 'Screwdrivers',
    group: 'workshop',
    iconType: 'screwdrivers',
    tagline: 'Magnetic-Tip S2 Tool Steel Screwdrivers & Impact Bits',
    description:
      'Engineered with hardened S2 alloy tool steel blades, precision-milled CNC magnetic tips, and dual-compound ergonomic handles designed for maximum hand torque transfer with zero blister fatigue.',
    standards: 'DIN ISO 8764 (PH) / DIN ISO 2380 (SL) • S2 Alloy Steel',
    subcategories: ['All', 'Mechanic Sets', 'Insulated VDE 1000V', 'Precision & Torx', 'Impact Screwdrivers'],
    featuredVisual: {
      title: 'Precision S2 Alloy Fastening',
      subtitle: 'CNC-milled magnetic tips prevent fastener drop and screw head stripping',
      badge: 'S2 Tool Steel'
    },
    products: [
      {
        id: '8pc-heavy-duty-mechanic-screwdriver-set',
        name: '8-Piece Heavy-Duty Mechanic Screwdriver Set with Hex Bolster',
        sku: 'SPT-SD-08HD',
        subcategory: 'Mechanic Sets',
        shortDescription:
          'Go-through steel cap screwdrivers with hex bolster for wrench-assisted torque on frozen, rusted screws.',
        description:
          'Engineered for aggressive workshop use. Full-length through-shank design extends directly into a solid steel striking cap on the handle butt, permitting mallet strikes to loosen seized fasteners.',
        specs: {
          'Blades Included': 'Slotted: 5.5x100mm, 6.5x125mm, 8.0x150mm; Phillips: PH1x75mm, PH2x100mm, PH3x150mm; Stubby: SL6.5x38mm, PH2x38mm',
          'Blade Material': 'S2 Silicon-Manganese Modified Tool Steel',
          'Tip Finish': 'Blackened CNC-Milled Magnetic Anti-Camout Tips',
          'Handle': 'Dual-Component Ergonomic TPR / High-Impact PP Grip',
          'Hex Bolster': 'Integrated Base Bolster for Spanner Leverage'
        },
        highlights: [
          'Steel strike cap transfers mallet impact directly to screw tip without shattering handle',
          'Integrated hex bolster allows spanner engagement for 3x breakout torque',
          'Black magnetic tip holds long screws securely at awkward angles'
        ]
      }
    ]
  },

  {
    id: 'pliers',
    slug: 'pliers',
    name: 'Pliers & Cutters',
    shortName: 'Pliers',
    group: 'workshop',
    iconType: 'pliers',
    tagline: 'High-Leverage Induction-Hardened Pliers & Cutters',
    description:
      'Drop-forged Chrome Vanadium pliers featuring high-leverage offset pivot pins, precision induction-hardened cutting edges (60-64 HRC), and non-slip multi-layer insulated grips.',
    standards: 'DIN ISO 5746 / 5749 • High-Frequency Induction Hardened',
    subcategories: ['All', 'Combination Pliers', 'Long-Nose Pliers', 'Diagonal Cutters', 'Circlip Pliers'],
    featuredVisual: {
      title: 'High-Leverage Pivot Systems',
      subtitle: 'High pivot placement delivers 35% more cutting leverage with less hand force',
      badge: '62-64 HRC Edges'
    },
    products: [
      {
        id: '8-inch-high-leverage-combination-pliers',
        name: '8" (200mm) High-Leverage Linesman Combination Pliers',
        sku: 'SPT-PLR-08CB',
        subcategory: 'Combination Pliers',
        shortDescription:
          'Heavy-duty combination pliers with high-leverage pivot design for cutting piano wire, copper cables, and hard bolts.',
        description:
          'Engineered for heavy electrical, industrial, and automotive maintenance. The pivot rivet is positioned closer to the cutting jaws, multiplying hand grip force by 35% compared to conventional pliers.',
        specs: {
          'Length': '200 mm (8 Inches)',
          'Cutting Capacities': 'Piano Wire up to 2.2mm, Hard Steel Wire up to 2.8mm, Copper/AL Cable up to 13mm',
          'Cutting Edge Hardness': '62 – 64 HRC High-Frequency Induction Hardened',
          'Material': 'Forged Chrome Vanadium Steel (Cr-V)',
          'Jaws': 'Serrated Pipe Grip + Flat Gripping Zone',
          'Grip': 'Ergonomic Bi-Material Heavy-Duty Slip-Guard Sleeves'
        },
        highlights: [
          'High-leverage pivot pin reduces operator hand fatigue during repetitive wire cuts',
          'Induction-hardened cutters stay sharp through thousands of cycles',
          'Serrated gripping zone provides non-slip traction on round pipes and rods'
        ]
      }
    ]
  },

  {
    id: 'hammers',
    slug: 'hammers',
    name: 'Hammers & Striking Tools',
    shortName: 'Hammers',
    group: 'workshop',
    iconType: 'hammers',
    tagline: 'Drop-Forged Carbon Steel Ball-Pein, Dead-Blow & Mallets',
    description:
      'Engineered for structural machinery fitting, alignment, and metal fabrication. Features drop-forged high-carbon steel heads, precision crowned striking faces, and unbreakable graphite-core fibreglass handles.',
    standards: 'DIN 1041 / BS 876 Compliant • Carbon Steel Hardened Heads',
    subcategories: ['All', 'Ball-Pein', 'Claw Hammers', 'Dead Blow & Mallets', 'Chisels & Punches'],
    featuredVisual: {
      title: 'Vibration-Damping Striking Tools',
      subtitle: 'Epoxy-bonded graphite fiberglass handles absorb vibration to protect joints',
      badge: 'DIN 1041 Standard'
    },
    products: [
      {
        id: '16oz-ball-pein-fibreglass-hammer',
        name: '16 oz (450g) Industrial Ball-Pein Hammer with Fibreglass Handle',
        sku: 'SPT-HMR-16BP',
        subcategory: 'Ball-Pein',
        shortDescription:
          'Mechanic ball-pein hammer with drop-forged carbon steel head, polished hemisphere pein, and shock-absorbing fiberglass shaft.',
        description:
          'Essential striking tool for machinists, toolmakers, and panel beaters. The flat striking face is induction hardened for driving cold chisels and setting pins, while the hemispherical pein is shaped for riveting and metal expanding.',
        specs: {
          'Head Weight': '16 oz / 450 grams (Total weight: 680g)',
          'Head Material': 'Drop-Forged C45 High-Carbon Steel',
          'Striking Face': 'Induction Hardened 50 – 55 HRC with Chamfered Anti-Chip Rim',
          'Handle Material': 'Solid Fibreglass Core with Ribbed TPR Rubber Comfort Grip',
          'Head Attachment': 'Epoxy Resin Chemical Bond Exceeding 10kN Pull-Off Force'
        },
        highlights: [
          'Chamfered striking face edges prevent steel fragmentation and chipping',
          'Shock-absorbing handle core drastically dampens vibration into wrists and elbows',
          'Chemical epoxy joint guarantees the head will never separate under extreme swings'
        ]
      }
    ]
  },

  {
    id: 'tool-storage',
    slug: 'tool-storage',
    name: 'Tool Storage & Trolleys',
    shortName: 'Tool Storage',
    group: 'workshop',
    iconType: 'tool-storage',
    tagline: 'Heavy-Gauge Roller Cabinets, Mobile Trolleys & Organizers',
    description:
      'Heavy-duty workshop storage systems engineered from reinforced sheet steel with powder-coated anti-scratch finishes, full-extension ball-bearing drawer slides, central barrel locks, and oil-resistant industrial casters.',
    standards: 'Heavy Industrial Workshop Grade • 45kg Slide Capacity',
    subcategories: ['All', 'Roller Cabinets', 'Tool Chests', 'Portable Boxes', 'Modular Trays'],
    featuredVisual: {
      title: 'Heavy Workshop Mobility Systems',
      subtitle: 'Smooth ball-bearing slides and heavy-duty braking casters built for shop floors',
      badge: '45kg Per Drawer'
    },
    products: [
      {
        id: '7-drawer-heavy-duty-roller-cabinet-trolley',
        name: '7-Drawer Industrial Roller Cabinet Tool Trolley (Heavy-Duty Steel)',
        sku: 'SPT-STR-07RC',
        subcategory: 'Roller Cabinets',
        shortDescription:
          'Flagship workshop mobile cabinet with 7 full-extension ball-bearing drawers, central cylinder lock, and 5" heavy PU casters.',
        description:
          'Built for demanding automotive workshops and industrial machine shops. Double-wall steel construction provides unmatched torsional rigidity. Each drawer glides smoothly on heavy ball-bearing slides rated for 45 kg loads and includes custom non-slip EVA liners.',
        specs: {
          'Dimensions': '680mm (W) x 460mm (D) x 1000mm (H)',
          'Drawer Configuration': '5 Shallow Drawers (75mm height) + 2 Deep Drawers (155mm height)',
          'Slide Type': 'Full-Extension Ball Bearing Slides (45kg Rated Per Drawer)',
          'Casters': '4 x 5" Heavy-Duty PU Wheels (2 Swivel with Total-Lock Brakes, 2 Fixed)',
          'Locking System': 'Internal Central Locking Bar with 2 Folding Keys',
          'Steel Thickness': '1.0mm Heavy Gauge Cold-Rolled Steel Body / 1.2mm Frame',
          'Top Work Surface': 'Heavy Grooved Rubber Worktop Mat with Perimeter Lip',
          'Finish': 'Industrial Powder-Coat in Signature SP Blue & Deep Navy'
        },
        highlights: [
          'Double-wall reinforced steel structure withstands heavy workshop floor impacts',
          'Full-extension drawer glides allow 100% access to tools stored at the very back',
          'Heavy braking casters lock both wheel rotation and swivel direction simultaneously'
        ]
      }
    ]
  }
];

// ==========================================
// Centralized Data Helpers & Queries
// ==========================================

/**
 * Fetch all categories
 */
export function getAllCategories() {
  return productCategories;
}

/**
 * Fetch categories by group ('cutting' or 'workshop')
 */
export function getCategoriesByGroup(group) {
  if (!group || group === 'all') return productCategories;
  return productCategories.filter((cat) => cat.group === group);
}

/**
 * Fetch a category by slug or ID
 */
export function getCategoryById(slugOrId) {
  if (!slugOrId) return null;
  const normalized = slugOrId.toLowerCase().trim();
  return (
    productCategories.find(
      (cat) => cat.id.toLowerCase() === normalized || cat.slug.toLowerCase() === normalized
    ) || null
  );
}

/**
 * Fetch a product by category ID and product ID
 */
export function getProductById(categorySlug, productId) {
  const category = getCategoryById(categorySlug);
  if (!category) return null;
  const normalizedProd = productId.toLowerCase().trim();
  return (
    category.products.find(
      (p) => p.id.toLowerCase() === normalizedProd || p.sku.toLowerCase() === normalizedProd
    ) || null
  );
}

/**
 * Search across all products and categories
 */
export function searchAllProducts(query) {
  if (!query || !query.trim()) return { categories: [], products: [] };
  const q = query.toLowerCase().trim();

  const matchingCategories = productCategories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(q) ||
      cat.tagline.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q) ||
      cat.subcategories.some((s) => s.toLowerCase().includes(q))
  );

  const matchingProducts = [];
  productCategories.forEach((cat) => {
    cat.products.forEach((prod) => {
      if (
        prod.name.toLowerCase().includes(q) ||
        prod.sku.toLowerCase().includes(q) ||
        prod.subcategory.toLowerCase().includes(q) ||
        prod.shortDescription.toLowerCase().includes(q)
      ) {
        matchingProducts.push({
          ...prod,
          categoryName: cat.name,
          categorySlug: cat.slug
        });
      }
    });
  });

  return {
    categories: matchingCategories,
    products: matchingProducts
  };
}

/**
 * Returns the 5 core industrial tooling categories
 */
export const MAIN_CATEGORY_IDS = ['turning', 'grooving', 'hole-making', 'milling', 'tooling'];

export function getMainCategories() {
  return productCategories.filter((cat) => MAIN_CATEGORY_IDS.includes(cat.id));
}

/**
 * Returns all products within the 5 core industrial tooling categories
 */
export function getAllMachiningProducts() {
  const result = [];
  getMainCategories().forEach((cat) => {
    cat.products.forEach((prod) => {
      result.push({
        ...prod,
        categoryName: cat.name,
        categorySlug: cat.slug,
        categoryGroup: cat.group
      });
    });
  });
  return result;
}

