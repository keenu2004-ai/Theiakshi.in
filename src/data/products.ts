import type { Application, Category, Product, SpecTable } from '../types'
const YA = 'yateks', JI = 'jinuosh', LE = 'leica-microsystems', MA = 'magnafield', NK = 'nippon-medical-chemical-instruments', AS = 'asone'
const I = '/images/products/'
export const divisions = [{ slug: 'industrial', name: 'Industrial' }, { slug: 'life-science', name: 'Life Science' }] as const

export const categories: Category[] = [
  { slug: 'videoscopes', division: 'industrial', name: 'Videoscopes & Borescopes', image: I + '3d-measurement-borescope.webp',
    summary: 'Fast, accurate, non-destructive visual inspection of hard-to-reach areas, without dismantling equipment.',
    highlights: ['Diameters from 0.75 mm to 8.4 mm', 'Lengths from 0.3 m to 20 m', 'Front-view, side-view and dual-view options', 'White LED, fibre LED, IR and UV illumination', 'Articulated, non-articulated and 3D measurement series'] },
  { slug: 'pipe-inspection', division: 'industrial', name: 'Pipe Inspection Systems', image: I + 'telescopic-pole-inspection.webp',
    summary: 'Inspection of underground pipelines, sewer networks, drainage systems and process pipelines, plus elevated, confined and hard-to-reach spaces.' },
  { slug: 'microscopes', division: 'industrial', name: 'Industrial Microscopes', image: I + 'industrial-microscope.webp',
    summary: 'High-precision inspection, measurement and quality analysis of small components and intricate surfaces.' },
  { slug: 'hardness-testers', division: 'industrial', name: 'Portable Hardness Testers', image: I + 'portable-hardness-tester.webp',
    summary: 'Fast, accurate hardness measurement across a wide range of metallic materials, on site.',
    highlights: ['Large TFT colour display', 'ASTM A956 Leeb and ASTM A1038 UCI methods', 'Interchangeable impact devices and diamond probes', 'Rechargeable battery, 230 g lightweight handheld design'] },
  { slug: 'metrology', division: 'industrial', name: '3D Scanners & Vision Systems', image: I + 'jinuosh-vertex-3d.png',
    summary: 'Handheld blue-laser 3D scanners and automated vision measuring machines for high-precision industrial dimensional metrology.',
    highlights: ['Up to 0.020 mm 3D scanning accuracy (0.025 mm tracking mode)', 'Optical tracking up to 7,100,000 measurements/s without markers', 'Manual, Semi-Auto & Full 3-Axis CNC Vision Measuring Systems', '0.1–0.5 µm linear scale resolution with granite base & column'] },
  { slug: 'microscopes', division: 'life-science', name: 'Life Science Microscopes', image: I + 'upright-microscope.webp',
    summary: 'Leica light microscopes for scientific research, clinical diagnostics, industrial inspection and education.',
    highlights: ['Premium Leica optical technology', 'High resolution with exceptional contrast and colour fidelity', 'Modular configurations', 'Digital imaging and camera integration', 'Software for capture, analysis and documentation'] },
  { slug: 'plant-growth-chambers', division: 'life-science', name: 'Plant Growth Chambers', image: I + 'plant-growth-chamber.webp',
    summary: 'Environmental chambers and tools for plant research, tissue culture and controlled growth studies.' },
  { slug: 'laboratory-equipment', division: 'life-science', name: 'Laboratory Equipment', image: I + 'laboratory-equipment.webp',
    summary: 'Heating and cooling equipment, separation tools, dispensing devices, stirring equipment, pure water systems, pumps and more.' },
]

export const applications: Application[] = [
  { slug: 'plant-research', name: 'Plant research and tissue culture', division: 'life-science', summary: 'Controlled-environment growth studies, tissue culture, germination and plant sectioning.' },
  { slug: 'biological-research', name: 'Biological research and laboratory analysis', division: 'life-science', summary: 'Light microscopy for research, diagnostics, laboratory analysis and education.' },
  { slug: 'internal-inspection', name: 'Internal inspection of confined spaces', division: 'industrial', summary: 'Non-destructive visual inspection of cavities and hard-to-reach areas without dismantling equipment.' },
  { slug: 'pipeline-inspection', name: 'Pipeline and sewer inspection', division: 'industrial', summary: 'Inspection of pipelines, sewer networks, drainage and process lines for cracks, corrosion, blockages and leaks.' },
  { slug: 'metal-testing', name: 'Non-destructive testing of metals', division: 'industrial', summary: 'On-site hardness measurement of metallic materials for quality control, inspection and maintenance.' },
  { slug: 'material-analysis', name: 'Material analysis and quality inspection', division: 'industrial', summary: 'Microscopic inspection of components, surfaces and materials in manufacturing and quality control.' },
  { slug: 'dimensional-metrology', name: '3D scanning and vision metrology', division: 'industrial', summary: 'Non-contact blue-laser 3D scanning, GD&T measurement and micron-level optical coordinate inspection.' },
]

const lt = (rows: string[][], columns?: string[], title?: string): SpecTable => ({ rows, columns, title })
const c240 = ['LH-241PFT-S', 'LPH-241PFT-S', 'LH-241PFT-SP', 'LPH-241PFT-SP']
const c410 = ['LH-411PFT-S', 'LPH-411PFT-S', 'LH-411PFT-SP', 'LPH-411PFT-SP']
const photon = 'White: 0–330 μmol/m²/s\nYellow: 0–280 μmol/m²/s\nPink: 0–260 μmol/m²/s'
const illum = 'White & Yellow: 0–20,000 lx\nPink: 0–12,000 lx\nContinuously dimmable from 20% to 100% (or 0% when lights are OFF)'
const lamp = 'White: Straight tube sun-like LED (SUNRAY LIGHT)\nYellow & Pink: Straight tube plant growth LED (PLANTFLEC)'
const method = 'Three-position control method\nRefrigerator & humidifier: ON/OFF control\nHeater: proportional control'
const sp = 'Real-time program control (24 hours) / cumulative time control (up to 999 h 59 min per step)\n24 steps / 5 patterns with pattern link function'
const s4 = (a: string, b: string) => [a, b, a, b]
const mk = (slug: string, name: string, division: 'industrial' | 'life-science', category: string, brand: string | undefined, image: string, summary: string, apps: string[], legacy: string, rest: Partial<Product> = {}): Product =>
  ({ slug, name, division, category, brand, image, summary, apps, legacy, ...rest })

export const products: Product[] = [
  // ——— Industrial · Videoscopes ———
  mk('g-series-portable-industrial-borescope', 'G Series Portable Industrial Borescope', 'industrial', 'videoscopes', YA, I + 'g-series-borescope.png',
    'A versatile portable borescope for fast, non-destructive visual inspection of confined and hard-to-reach areas.', ['internal-inspection'], '/g-series-portable-industrial-borescope/', {
      group: 'Non-articulated',
      description: 'The Yateks G Series Portable Industrial Borescope is built for portability and ease of use, enabling engineers and maintenance professionals to inspect confined and hard-to-reach areas with high-definition image quality. It suits routine maintenance, troubleshooting and equipment diagnostics.',
      features: [
        '5-inch IPS full-viewing-angle LCD touchscreen (800 × 480) with intuitive controls',
        'Interchangeable plug-and-play insertion tubes from 1.2 mm to 8.4 mm (front, side & dual view)',
        'Tungsten-braided IP67 waterproof insertion tube with slip-ring manual rotation option',
        '2-level High Light Compensation (HLC) and 2-level Back Light Compensation (BLC)',
        '4× digital zoom, 180° image mirror/flip, freeze frame and 1920 × 1080 photo/MP4 capture',
      ],
      applications: [
        'Automotive engine cylinder, valve and manifold inspection',
        'Casting, weld seam and internal bore verification',
        'Turbine, heat exchanger and process pipe diagnostics',
        'Routine plant maintenance and quality assurance checks',
      ],
      sections: [
        { title: 'Supported tube options', items: ['Small diameter: 1.2 mm, 2.0 mm, 2.8 mm and 3.0 mm (side view)', 'High sensitivity: 3.7 mm, 4.5 mm, 6.0 mm and 9.0 mm (dual view)', 'High pixel: 4.0 mm, 4.5 mm (side view) and 6.0 mm'] },
        { title: 'Technical advantage', items: ['5-inch HD touchscreen with advanced image processing', 'Plug-and-play tube socket design for quick diameter changes on the same host'] },
      ],
      specs: [
        lt([
          ['Display', '5" IPS full viewing angle LCD with touch screen'],
          ['Screen resolution', '800 (RGB) × 480'],
          ['High light compensation (HLC)', '2 levels of glare suppression (reflective surfaces)'],
          ['Back light compensation (BLC)', '2 levels of low light compensation'],
          ['Image sharpness adjustment', '6 levels'],
          ['Image exposure modes', 'Center exposure, spot exposure'],
          ['Image mirror & flip', '180° mirror & flip'],
          ['Zoom', '4× digital zoom'],
          ['Image freeze & effects', 'Freeze available; Normal, B/W, Negative modes'],
          ['White balance', 'Auto white balance, manual white balance'],
          ['Languages', 'Chinese, English, Spanish, French, German, Russian, Japanese, Korean'],
          ['Photo capture', 'JPEG (1280×720 / 1920×1080)'],
          ['Video recording', 'MP4 (1280×720 / 1920×1080)'],
          ['USB port & I/O', 'Micro USB 2.0 (DC 5 V charging & PC transfer), HDMI output'],
          ['Internal storage', 'TF card (supports up to 32 GB)'],
          ['Battery & standby time', 'Two replaceable, rechargeable 18650 lithium batteries (≥ 6 hours)'],
        ], undefined, 'Host'),
        lt([
          ['Monitor working temperature', '-10°C to 50°C'],
          ['Probe working temperature', '-20°C to 60°C'],
          ['Relative humidity', '90%'],
          ['Waterproof grade', 'Probe: IP67'],
        ], undefined, 'Operation environment'),
        lt([
          ['G1010FN-N (1.2 mm × 1 m)', 'Tungsten braid | Front H4 | 400×400 | DOF 3–50 mm | 120° FOV | 1,500 lx'],
          ['G2010–G2030FN-N (2.0 mm × 1–3 m)', 'Tungsten braid | Front H3 | 400×400 | DOF 3–50 mm | 90° FOV | 3,000 lx'],
          ['G3010–G3030FN-N (2.8 mm × 1–3 m)', 'Tungsten braid | Front H5 | 400×400 | DOF 5–50 mm | 120° FOV | 5,000 lx'],
          ['G3010–G3030SN-N/R (3.0 mm × 1–3 m)', 'Tungsten braid | Side H1 | 400×400 | DOF 3–50 mm | 120° FOV | 5,000 lx'],
        ], undefined, 'Insertion tube modules'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/Yateks-G-Series-Brochure-2025.pdf',
      sourceUrl: 'https://yateks.com/product/yateks-g-series-portable-industrial-borescope/',
    }),

  mk('g-series-video-box', 'G Series Video Box', 'industrial', 'videoscopes', YA, I + 'g-series-video-box.jpg',
    'Modular desktop/bench borescope control unit with interchangeable 1–6 mm probes, 360° slip-ring option and HDMI output.', ['internal-inspection'], '/g-series-video-box/', {
      group: 'Non-articulated',
      description: 'The G Series Video Box connects directly with interchangeable Yateks insertion tubes to provide real-time high-definition inspection visuals on external HDMI monitors or laptops.\n\nSupporting 1 mm to 6 mm probe diameters with 30–50 cm working lengths, forward-view and side-view cameras, and 360° slip-ring rotation, it streamlines workshop bench inspection and inline quality control.',
      features: [
        'Supports 1–6 mm interchangeable insertion tubes with 30–50 cm customizable lengths',
        'Forward-view, side-view and dual-view (front & side) camera configurations',
        '360° slip-ring capability enabling continuous all-round internal wall viewing',
        'HDMI output to external monitors and laptops with image/video documentation',
        'Up to 1280 × 720 HD resolution and 20,000 lx LED illumination (probe dependent)',
      ],
      applications: [
        'Precision nozzle, fuel injector and micro-bore inspection',
        'Fixed-station mold, casting and machined-part cavity verification',
        'Cylinder wall and internal thread inspection using 360° side-view probes',
        'Workshop bench diagnostics with large external HD displays',
      ],
      specs: [
        lt([
          ['Architecture', 'Modular video control box for interchangeable insertion tubes'],
          ['Supported tube diameters', '1.0 mm, 1.2 mm, 1.5 mm, 1.6 mm, 2.0 mm, 2.8 mm, 3.0 mm, 3.7 mm, 4.0 mm, 4.5 mm, 6.0 mm'],
          ['Working length', '30–50 cm (customizable per inspection station)'],
          ['Viewing orientation', 'Front-view, Side-view, and Front + Side dual-view options; 360° slip-ring capable'],
          ['Video output', 'HDMI output for external monitors, laptops and display systems'],
          ['Illumination range', '500 lx (1.0 mm) up to 20,000 lx (4.5 mm side-view) high-brightness LED'],
        ], undefined, 'System specifications'),
        lt([
          ['1.0 / 1.2 / 1.6 mm (Front)', '400×400 px | DOF 3–50 mm | 120° FOV | 500–1,500 lx | 30–50 cm'],
          ['1.5 mm (Side) & 3.0 mm (Side)', '400×400 / 720×720 px | DOF 3–50 mm | 120° FOV | 2,000–5,000 lx | 30–50 cm'],
          ['2.0 mm & 2.8 mm (Front)', '720×720 px | DOF 3–50 mm | 120° FOV | 3,000–10,000 lx | 30–50 cm'],
          ['3.0 mm (Front & Side)', '400×400 px | DOF 3–50 mm | 120° FOV | 8,000 lx | 30–50 cm'],
          ['4.0 mm (Front) & 4.5 mm (Side)', '1280×720 px | DOF 10–100 / 5–50 mm | 90° / 120° FOV | 10,000–20,000 lx | 30–50 cm'],
          ['6.0 mm (Front & Side)', '1280×720 px | DOF Front 10–100 mm / Side 5–50 mm | 120° FOV | 10,000 lx | 30–50 cm'],
        ], undefined, 'Insertion tube options'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/08/Yateks-G-Series-Video-Box-Brochure.pdf',
      sourceUrl: 'https://yateks.com/product/g-series-video-box/',
    }),

  mk('x-plus-videoscope', 'X-plus Videoscope', 'industrial', 'videoscopes', YA, I + 'x-plus-videoscope.png',
    'High-performance motorized RVI system built for gas turbines, aerospace engines and demanding industrial environments.', ['internal-inspection'], '/x-plus-videoscope/', {
      group: 'Articulated',
      description: 'The Yateks X-plus Videoscope delivers conclusive remote visual inspections in harsh industrial environments. Its contrast-rich display adapts automatically to ambient brightness while lag-free motorized joystick articulation provides precise probe tip positioning.\n\nBuilt with upgradeable software architecture, interchangeable camera probes and Android/NPU hardware support, it serves aviation, power generation, automotive and security teams.',
      features: [
        '5.5-inch Full HD OLED display with ambient-adaptive brightness control',
        'Up to 1920 × 1080 Full HD Multi-Pixel Technology (MPT) CMOS imaging',
        'Lag-free motorized joystick articulation with automated locking brake and Steering Map',
        'Android OS with 8 GB RAM, 128 GB SSD, 3D measurement & upgradeable software functions',
        'Supports interchangeable small-diameter, dual-view, IR and UV inspection probes',
      ],
      applications: [
        'Aviation Inspection – Safely inspect aircraft engines and critical internal components',
        'Power Generation – Examine gas/steam turbines, generators and boiler headers',
        'Automotive Engineering – Diagnose engines, transmissions and vehicle assemblies',
        'Security & Surveillance – Access confined areas for rapid visual verification',
      ],
      specs: [
        lt([
          ['Display', '5.5" Full HD OLED capacitive touchscreen, ambient-adaptive brightness'],
          ['Sensor resolution', 'Up to 1920 × 1080 (Full HD) MPT CMOS'],
          ['Probe diameters', '2.3 mm to 8.4 mm interchangeable probes'],
          ['Illumination options', 'White-light fiber, LED, IR and UV probe configurations'],
          ['Articulation control', 'Motorized joystick with automated locking brake and Steering Map'],
          ['Platform & memory', 'Android OS, 8 GB RAM, 128 GB internal SSD'],
          ['Software & analytics', 'Upgradeable inspection software, 3D measurement & NPU AI support'],
          ['Connectivity', 'USB-A, USB-C, Mini-HDMI, SD card slot, audio/mic jack, WLAN & Bluetooth'],
        ], undefined, 'System specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/Yateks-X-Plus-Product-Brief.pdf',
      sourceUrl: 'https://yateks.com/product/yateks-xplus-series-videoscope/',
    }),

  mk('q-series-hd-portable-industrial-borescope', 'Q Series HD Portable Industrial Borescope', 'industrial', 'videoscopes', YA, I + 'q-series-borescope.webp',
    'Compact 950 g HD portable borescope with 5.5" 1920×1080 OLED touchscreen and interchangeable 0.75–8.4 mm probes.', ['internal-inspection'], '/q-series-hd-portable-industrial-borescope/', {
      group: 'Articulated',
      description: 'The Yateks Q Series HD Portable Industrial Borescope combines a bright 5.5-inch 1920 × 1080 OLED touchscreen with responsive 360° mechanical articulation in a 950 g handheld chassis.\n\nInterchangeable tungsten-braided probes ranging from 0.75 mm up to 8.4 mm (lengths up to 20 m) enable multi-sector NDT across aviation, power generation, automotive and process piping.',
      features: [
        '5.5-inch OLED touchscreen (1920 × 1080) readable even in bright sunlight',
        'Mechanical rocker 360° articulation (0°–180° bending) with automatic probe locking',
        '2.5× digital zoom (10 levels), 180° image rotation/mirror and 2D comparison measurement',
        'Interchangeable tungsten-braided probes (0.75 mm to 8.4 mm, 1 m to 20 m)',
        '10-level brightness adjustment, 32 GB storage, HDMI & Type-C (~4 h battery runtime)',
      ],
      applications: [
        'Power Generation – Inspection of turbines, generators and power equipment',
        'Automotive Technology – Engine and internal component inspection',
        'Transportation – Maintenance of rail, marine and heavy vehicles',
        'Process Industry – Inspection of pipelines, tanks and machinery',
        'Aviation – Aircraft engine and turbine component inspection',
      ],
      specs: [
        lt([
          ['Product dimensions & weight', '345 × 157 × 185 mm | 950 g (main unit)'],
          ['Display screen', '5.5" OLED touch screen, 1920 × 1080 resolution'],
          ['Joystick & locking', 'Mechanical rocker for 360° rotation with automatic probe locking'],
          ['Image control', 'Rotate 180°, mirror, 2.5× zoom (10 levels), Color / Negative modes'],
          ['White balance & brightness', 'Auto and Manual White Balance; 10-degree brightness adjustment'],
          ['Memory & I/O ports', '32 GB internal memory; SD card, HDMI video out, USB Type-C charging, USB, earphone'],
          ['Battery & runtime', 'Two rechargeable 18650 lithium batteries (~4 hours standby)'],
        ], undefined, 'Host specifications'),
        lt([
          ['Insertion tube material', 'Tungsten-braided insertion tube'],
          ['Camera articulation / bend', '360° rotation; 0° to 180° bending angle'],
          ['Effective pixels', '450,000 px to Megapixels (2 MP HD options)'],
          ['Supported diameters & lengths', '0.75 / 0.85 / 1.1 mm (1 m) | 1.7 / 2.2 / 2.8 / 4.0 mm (1–3 m) | 6.0 mm (1–10 m) | 8.4 mm (1–20 m)'],
          ['Front probe modularity', 'Replaceable front/side/dual probe modules on the same host'],
        ], undefined, 'Insertion tube specifications'),
        lt([
          ['Operating system & UI', 'Real-Time Multitasking OS with pop-up menu navigation & graffiti annotation'],
          ['Photo / Video formats', 'Photo: BMP, PNG, JPG | Video: AVI, MP4'],
          ['Measurement & updates', '2D Comparison Measurement; firmware upgrade via SD card service pack'],
          ['Monitor / Probe temp', '-20°C to 50°C (monitor) | -20°C to 70°C (probe) | Up to 95% RH'],
          ['Waterproof rating', 'Probe: IP67'],
        ], undefined, 'Software & operating environment'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/Yateks-Q-series-industrial-borescope-Brochure-HD-2-mega-pixels.pdf',
      sourceUrl: 'https://yateks.com/product/yateks-q-series-hd-portable-industrial-borescope/',
    }),

  mk('m-series-articulating-borescope', 'M Series Articulating Borescope', 'industrial', 'videoscopes', YA, I + 'm-series-borescope.png',
    'Portable 0.75 kg mechanical 360° articulating borescope with interchangeable 3.9 mm and 6 mm insertion tubes.', ['internal-inspection'], '/m-series-articulating-borescope/', {
      group: 'Articulated',
      description: 'The Yateks M Series Articulating Borescope is a portable industrial videoscope featuring 360° mechanical joystick articulation and a removable host/support base for handheld or desktop inspection.\n\nInterchangeable insertion tubes across 3.9 mm, 6.0 mm and IR infrared options work on the same 0.75 kg host for flexible, economical maintenance diagnostics.',
      features: [
        '360° mechanical joystick articulation (up to 170°±10° bending depending on length)',
        'Interchangeable 3.9 mm (1–3 m) and 6.0 mm (1–8 m) tubes plus 6.0 mm IR night-vision options',
        'Removable 0.75 kg host and support base for convenient handheld or bench operation',
        '3.5-inch TFT LCD (640 × 480) with 6-level brightness adjustment up to 20,000 lx',
        '16 GB storage (expandable to 32 GB), SD slot, TV-OUT, Micro USB and up to 4 h battery life',
      ],
      applications: [
        'Gearbox, bearing and hydraulic block internal inspection',
        'Heat exchanger tube and boiler header checks',
        'Castings, machined ports and cross-drilled passage cleaning verification',
        'Preventive plant maintenance and HVAC diagnostics',
      ],
      specs: [
        lt([
          ['Dimensions / weight', '315 × 111 × 173 mm / 0.75 kg'],
          ['Display screen', '3.5-inch TFT LCD (640 × 480 resolution)'],
          ['Articulation', 'Mechanical joystick with 360° probe articulation'],
          ['Functions', 'Photography, video recording, brightness control, menu, zoom in/out, freeze, flip'],
          ['Storage & I/O ports', '16 GB (up to 32 GB); SD card slot, headset, TV-OUT, Micro USB'],
          ['Battery / standby time', '1 × 18650 Li-ion battery / up to 4 hours'],
          ['Brightness control', '6-level brightness adjustment (up to 20,000 lx on 6 mm LED probes)'],
          ['Operating environment', 'Monitor: -10°C to 50°C | Probe: -20°C to 70°C | Max 90% RH (no condensation)'],
        ], undefined, 'System specifications'),
        lt([
          ['M410FM–M430FM (3.9 mm × 1–3 m)', 'Front | 720×576 | DOF 7–80 mm | 110° FOV | 6,000 lx LED | 130°–170° bend'],
          ['M610FM–M680FM (6.0 mm × 1–8 m)', 'Front | 720×576 | DOF 7–80 mm | 80° FOV | 20,000 lx LED | 100°–170° bend'],
          ['M610RF / M615RF (6.0 mm × 1–1.5 m)', 'Front | 720×576 | DOF 50 mm–∞ | 80° FOV | Infrared (100 lx eq.) | 150°±10° bend'],
        ], undefined, 'Model matrix'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/M-Series-Brochure-2026.pdf',
      sourceUrl: 'https://yateks.com/product/yateks-m-series-articulating-borescope/',
    }),

  mk('m-adv-series-industrial-videoscope', 'M-ADV Series Industrial Videoscope', 'industrial', 'videoscopes', YA, I + 'm-adv-videoscope.webp',
    'Upgraded 0.75 kg handheld articulating videoscope with IPS screen, glare suppression and 10,000 lx LED lighting.', ['internal-inspection'], '/m-adv-series-industrial-videoscope/', {
      group: 'Articulated',
      description: 'The M-ADV Series upgrades the portable M platform with a high-brightness 3.5-inch IPS LCD (640 × 480), HD digital image processing and 10,000 lx LED illumination for identifying hairline cracks, corrosion and deposits.\n\nFeaturing 2-level strong light inhibition, weak light compensation, automatic joystick locking and HDMI output, it delivers reliable inspection in reflective metallic cavities.',
      features: [
        'High-brightness 3.5-inch IPS LCD (640 × 480) in a 0.75 kg (315 × 103 × 173 mm) chassis',
        '360° mechanical rocker articulation with automatic probe direction locking',
        '2-level strong light inhibition (glare suppression) and 2-level weak light compensation',
        '4× digital zoom, 180° mirror/flip, Normal / B&W / Negative effects and 6-level brightness',
        '16 GB RAM, SD card slot, HDMI, Micro USB and 1 × 18650 replaceable battery (≥ 4 hours)',
      ],
      applications: [
        'Automotive engine, transmission and exhaust diagnostics',
        'Small-bore industrial piping and valve seat inspection',
        'Precision machining burr and internal thread verification',
        'Field service maintenance in tight equipment compartments',
      ],
      specs: [
        lt([
          ['Dimensions & weight', '315 × 103 × 173 mm | 0.75 kg'],
          ['Display screen', 'High-brightness 3.5-inch IPS LCD (640 × 480)'],
          ['Strong / weak light boost', '2-level strong light inhibition & 2-level weak light compensation'],
          ['Image mirror / flip / zoom', '180° mirror and flip; 4× digital zoom; Normal, B&W, Negative'],
          ['White balance', 'Automatic and manual white balance'],
          ['Joystick control', 'Mechanical rocker with 360° articulation and automatic lock'],
          ['Illumination', 'High-efficiency LED up to 10,000 lx with 6-level adjustment'],
          ['RAM & I/O ports', '16 GB RAM; SD card slot, 3.5 mm audio, HDMI interface, Micro USB'],
          ['Battery & runtime', '1 × 18650 replaceable battery; ≥ 4 hours standby'],
        ], undefined, 'System specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/M-ADV-Series-Brochure-Type-A.pdf',
      sourceUrl: 'https://yateks.com/product/yateks-m-adv-series-industrial-videoscope/',
    }),

  mk('3d-measurement-borescope', 'Yateks Realta 3D Measurement Borescope', 'industrial', 'videoscopes', YA, I + 'realta-3d-borescope.png',
    'Yateks Realta 3D Measurement Borescope with 3–4 s on-device 3D point-cloud modeling, AI defect detection and ≤ 0.05 mm accuracy.', ['internal-inspection'], '/3d-measurement-borescope/', {
      group: 'Realta 3D measurement',
      description: 'The Yateks Realta 3D Measurement Borescope brings quantitative 3D optical metrology and AI-assisted defect analysis directly into remote visual inspection—measuring cracks, corrosion pits, dents, missing edge material and rotor clearances without equipment tear-down.\n\nEquipped with a 7-inch IPS eye-care HD touchscreen (1920 × 1080), dual high-sensitivity industrial cameras, 360° electric joystick articulation and modular interchangeable probes, it generates a calibrated 3D point cloud in 3–4 seconds on device with automated PDF inspection reporting.',
      features: [
        'On-device 3D point-cloud modeling in 3–4 seconds with ≤ 0.05 mm accuracy (≤ 5% measuring error) and 80% imaging coverage',
        '10+ 3D measurement tools: Point-to-Point, Point-to-Line, Point-to-Plane, Polyline, Area, Line & Dihedral Angle, Depth & Region Profiles, Missing Area Compensation and Radius Gauge',
        'On-device AI defect detection, automatic quantitative analysis, aircraft engine blade analysis, custom defect types & one-click AI model update',
        'Dual FHD industrial cameras (160,000 px to 2 MP); Forward FOV 120° ± 10°, Side FOV 110° ± 10°; 1–100× zoom & dynamic negative film',
        '0.85–8.4 mm modular 4-layer tungsten-braided probes (1–10 m; 4 mm & 6 mm 3D probes 1–5 m); hot-swappable ≥ 4 h battery; Host IP54 / Probe IP67',
      ],
      applications: [
        'Aircraft engine blade inspection, missing-material edge compensation and FOD depth measurement',
        'Power-generation turbine rotor, stator and compressor clearance metrology',
        'Petrochemical pressure-vessel corrosion pitting and weld undercut quantification',
        'Defense, aerospace MRO and heavy-engineering acceptance inspection with PDF report export',
      ],
      specs: [
        lt([
          ['Point-cloud modeling speed', '3–4 seconds on-device 3D modeling'],
          ['Measurement accuracy & coverage', '≤ 0.05 mm accuracy (≤ 5% measuring error); 80% imaging area coverage; real-time central area ranging'],
          ['3D measurement toolset (10+)', 'Point-to-Point, Point-to-Line, Point-to-Plane, Polyline / Line Segments, Area, Line Angle, Dihedral Angle, Depth Profile, Area Depth / Region Profile, Missing Area Compensation, Radius Gauge'],
          ['AI & defect analytics', 'On-device AI defect detection, automatic 3D quantitative analysis, aircraft blade analysis, customizable defect types, one-click AI model update'],
          ['Reporting & annotations', 'Automated PDF inspection report generator; JPG/PNG & AVI/MP4 with timestamp & text annotation'],
        ], undefined, '3D measurement & AI capabilities'),
        lt([
          ['Camera & optical performance', 'Dual FHD high-sensitivity industrial cameras (160,000 px to 2 MP); Forward FOV 120° ± 10°, Side FOV 110° ± 10°'],
          ['Image processing & zoom', '1–100× digital zoom; dynamic negative film; near/medium/far/custom color modes'],
          ['Compatible probe range', '0.85 mm, 1.1 mm, 1.7 mm, 2.2 mm, 2.8 mm, 4.0 mm, 6.0 mm, 8.4 mm diameters; 1–10 m lengths'],
          ['3D probe configurations', '4.0 mm & 6.0 mm 3D probes (1–5 m); Front/Side view; White/Fiber/LED; 180° articulation; 720×720 / 1280×720 / 1920×1080'],
          ['Tube construction & control', '4-layer tungsten alloy wire braided tube; 360° electric arbitrary direction joystick articulation; modular detachable probes'],
        ], undefined, 'Camera, optics & probes'),
        lt([
          ['Display screen', '7" IPS eye-care industrial HD touch LCD, 1920 × 1080 (16:9)'],
          ['Storage & expansion', '128 GB built-in + 64 GB USB flash drive (expandable up to 256 GB)'],
          ['Connectivity & I/O', '2× USB 2.0 Host A, USB Type-C, Mini HDMI, Wi-Fi, Bluetooth'],
          ['Battery, size & weight', 'Removable hot-swappable battery (≥ 4 hours); 364 × 198.5 × 132.5 mm; < 2 kg (2 m)'],
          ['Ingress & operating temp', 'Host IP54 / Probe IP67; monitor -10°C to 50°C, probe -20°C to 70°C'],
        ], undefined, 'System, power & environmental'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/Realta-3D-series-Brochure.pdf',
      sourceUrl: 'https://yateks.com/product/yateks-realta-3d-measurement-borescope/',
    }),

  mk('realta-industrial-borescope', 'Yateks Realta Industrial Borescope', 'industrial', 'videoscopes', YA, I + 'realta-industrial-borescope.png',
    'Modular 7" Full HD industrial videoscope supporting 0.85–8.4 mm probes up to 20 m with White, UV and Dual illumination.', ['internal-inspection'], '/realta-industrial-borescope/', {
      group: 'Realta HD',
      description: 'The Yateks Realta Industrial Borescope pairs a 7-inch Full HD IPS touchscreen platform with an interchangeable modular probe architecture spanning ultra-slim 0.85 mm tubes up to 8.4 mm long-reach assemblies (1–20 m).\n\nSupporting up to 2 MP HD cameras in Forward (FN, FM, FF), Side (SN) and Dual (DM) viewing configurations alongside White, UV and Dual (W+UV) illumination, it delivers clear defect detection with 1–100× digital zoom, dynamic negative film, wireless connectivity and hot-swappable battery endurance.',
      features: [
        '7" IPS industrial HD touch LCD (1920 × 1080 / 1920 × 1200) supporting up to 2 MP HD probes (160,000 px – 2 MP)',
        '1–100× digital zoom, dynamic negative film and live text/timestamp inspection annotation',
        'Interchangeable 0.85 mm to 8.4 mm probes across 1–20 m lengths with 4-layer tungsten braided tubes',
        'Forward (FN, FM, FF), Side (SN) and Dual (DM) cameras with White, UV and Dual (W+UV) lighting',
        '128 GB internal + up to 256 GB USB storage, Wi-Fi, Bluetooth, Mini HDMI, USB Type-C, ≥ 4 h battery & Host IP54 / Probe IP67',
      ],
      applications: [
        'Turbine, compressor and aerospace structural visual inspection',
        'UV-assisted penetrant crack detection and dual-light surface verification',
        'Heat exchanger tube, boiler header and long pipeline internal diagnostics up to 20 m',
        'Automotive powertrain, casting and maintenance QA inspections',
      ],
      specs: [
        lt([
          ['Display & resolution', '7" IPS industrial HD touch LCD (1920 × 1080 / 1920 × 1200)'],
          ['Supported camera sensors', '160,000 px to 2 MP HD interchangeable probe modules'],
          ['Image controls', '1–100× digital zoom, dynamic negative film, on-screen text annotation'],
          ['Probe diameters', '0.85 mm, 1.1 mm, 1.7 mm, 2.2 mm, 2.8 mm, 3.9/4.0 mm, 6.0 mm, 8.4 mm'],
          ['Working lengths & tube', '1–20 m lengths; 4-layer tungsten braided wear-resistant insertion tube'],
          ['Camera & illumination options', 'Forward (FN, FM, FF), Side (SN), Dual (DM); White LED, UV & Dual (W+UV) illumination'],
          ['Articulation control', '360° electric joystick articulation with separable probe & host'],
          ['Storage & connectivity', '128 GB internal + up to 256 GB USB; Wi-Fi, Bluetooth, USB Type-C, 2× USB-A, Mini HDMI'],
          ['Power, weight & IP rating', 'Hot-swappable battery (≥ 4 hours); < 2 kg; Host IP54 / Probe IP67'],
        ], undefined, 'System & probe specifications'),
      ],
      sourceUrl: 'https://yateks.com/borescopes/',
    }),

  // ——— Industrial · Pipe inspection ———
  mk('telescopic-pole-inspection', 'Telescopic Pole Inspection', 'industrial', 'pipe-inspection', undefined, I + 'telescopic-pole-inspection.webp',
    'Theiakshi T5-TVC2350 telescopic pole inspector with Ø23 mm IP68 sapphire-lens HD camera, 12 LEDs and 5" live LCD.', ['pipeline-inspection', 'internal-inspection'], '/telescopic-pole-inspection/', {
      group: 'T5-TVC2350',
      description: 'The Theiakshi T5-TVC2350 Telescopic Pole Inspection System is built for safe, rapid visual inspection of elevated corners, customs checkpoints, vehicle undercarriages, manholes and concealed cavities without ladders or scaffolding.\n\nIts 4-section aluminium pole extends to 3 m with a stainless-steel Ø23 mm × 320 mm IP68 camera head, sapphire lens, 1/3" 1.3 MP CMOS sensor, 12 dimmable high-brightness LEDs and a built-in 5" full-colour live LCD.',
      features: [
        'Ø23 mm × 320 mm stainless-steel camera head sealed to IP68 against dust and water',
        '1/3" 1.3 MP CMOS HD sensor with scratch-resistant sapphire lens and 120° wide FOV',
        '12 high-brightness dimmable LEDs for uniform illumination in unlit cavities',
        'Built-in 5" full-colour live LCD display requiring no external monitor',
        '4-section aluminium telescopic pole (Ø28–19 mm, extends to 3 m) with up to 5 h battery runtime',
      ],
      applications: [
        'Bridge undersides, elevated industrial ductwork and overhead structural trusses',
        'Customs surveillance, vehicle undercarriage screening and security checkpoints',
        'Storage tank hatches, sumps, culverts and vertical utility manholes',
        'Facility maintenance and municipal safety inspections without scaffolding',
      ],
      specs: [
        lt([
          ['Model', 'T5-TVC2350'],
          ['Camera size', 'Ø23 mm × 320 mm (stainless-steel housing)'],
          ['Sensor', '1/3" CMOS, 1.3 MP HD with sapphire lens'],
          ['Viewing angle', '120° wide angle'],
          ['Waterproofing', 'IP68 rated'],
          ['Display', '5" full-colour live LCD (integrated)'],
          ['Illumination', '12 high-brightness LEDs with dimmable control'],
          ['Pole sections', '4-section aluminium telescopic (Ø28–19 mm, extends to 3 m)'],
          ['Battery endurance', 'Up to 5 hours continuous uninterrupted field use'],
        ], undefined, 'System specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/08/Theiakshi_T5-TVC2350_Flyer-1.pdf',
    }),

  mk('pan-tilt-pipe-inspection-camera', 'Pan Tilt Pipe Inspection Camera', 'industrial', 'pipe-inspection', undefined, I + 'pan-tilt-pipe-camera.png',
    'Theiakshi T8-PT33XX pan-tilt pipeline system with Ø33 mm 360° pan / 180° tilt 2 MP camera, 512 Hz sonde and 20–40 m reel.', ['pipeline-inspection', 'internal-inspection'], '/pan-tilt-pipe-inspection-camera/', {
      group: 'T8-PT33XX',
      description: 'The Theiakshi T8-PT33XX Pan Tilt Pipe Inspection Camera pairs a compact Ø33 × 72 mm stainless-steel 360° pan / 180° tilt camera head with sapphire lens optics and a built-in 512 Hz transmission signal for above-ground locator tracking.\n\nComplete with an 8" IPS HD DVR console, digital meter counter (<1% error), centering guide skid and Ø7.0 mm fiberglass push-rod reel (20–40 m selectable), it inspects sewers, drains and industrial piping reliably.',
      features: [
        'Ø33 × 72 mm stainless-steel camera head with 360° endless pan and 180° tilt articulation',
        '2 MP AHD CMOS sensor, sapphire lens (120° FOV), IP68 waterproofing & 4× adjustable LEDs',
        'Built-in 512 Hz sonde transmitter for accurate above-ground pipeline location',
        '8" IPS 1280 × 720 HD DVR console recording 720P MP4 video to 32 GB USB storage',
        'Portable Ø7.0 mm fiberglass cable reel (20–40 m selectable) with <1% meter counter & centering skid',
      ],
      applications: [
        'Municipal sewer lines, water mains and stormwater drainage inspection',
        'Industrial process piping and chemical conduit structural diagnostics',
        'New pipeline commissioning and post-rehabilitation integrity verification',
        'HVAC ductwork dust, mold and damage assessment in tight duct runs',
      ],
      specs: [
        lt([
          ['Model', 'T8-PT33XX / T8-PT3330'],
          ['Camera size & shell', 'Ø33 × 72 mm stainless steel body'],
          ['Sensor & lens', '2 MP AHD CMOS | Sapphire lens, 120° FOV'],
          ['Pan / tilt', '360° Pan · 180° Tilt'],
          ['Illumination', '4× LED, adjustable'],
          ['Waterproof rating', 'IP68 (camera head)'],
          ['Display', '8" IPS, 1280 × 720'],
          ['Recording & storage', '720P MP4 / HD DVR | 32 GB USB external storage'],
          ['Cable diameter & length', 'Ø7.0 mm fiberglass rod | 20–40 m selectable reel'],
          ['Battery', '6,800 mAh Li-ion (5 hours continuous operation)'],
          ['Meter counter & sonde', 'Digital meter counter (<1% error margin); built-in 512 Hz transmitter'],
        ], undefined, 'System specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/08/Theiakshi_T8-PT3330_flyer-1.pdf',
    }),

  // ——— Industrial · Microscopes ———
  mk('polarized-microscope', 'Polarized Microscope', 'industrial', 'microscopes', LE, I + 'polarized-microscope.webp',
    'Leica DM4 P, DM750 P and Visoria P polarized microscopes for birefringent materials, minerals and crystalline structures.', ['material-analysis'], '/polarized-microscope/', {
      group: 'DM750 P / Visoria P',
      description: 'Leica Polarized Microscopes (DM750 P, DM4 P and encoded Visoria P platforms) deliver strain-free infinity-corrected optics for examining birefringent minerals, polymers, ceramics, fibers and forensic trace specimens.\n\nFeaturing centerable M25 nosepieces, 360° rotatable stages, polarizer/analyzer modules and antimicrobial AgTreat™ ergonomics, they support both orthoscopic and conoscopic analysis alongside integrated tablet or camera documentation.',
      features: [
        'Strain-free infinity-corrected optical system for accurate polarized-light contrast',
        'Visoria P encoded 5× (M25) centerable nosepiece & illumination status toggle controls',
        '360° rotatable stage with vernier scale and orthoscopic / conoscopic Bertrand lens options',
        'AgTreat™ antimicrobial stand surface (ISO 22196) and 20 / 22 / 25 mm FOV eyepieces',
        'Available with phototubes (50/50, 100/50/0) or 10-inch integrated digital screen / tablet',
      ],
      applications: [
        'Petrography, mineralogy and geological thin-section identification',
        'Polymer crystallinity, fiber orientation and glass stress inspection',
        'Refractory, ceramic and composite material failure analysis',
        'Academic earth-science laboratories and forensic trace inspection',
      ],
      specs: [
        lt([
          ['Representative platforms', 'Leica DM750 P (routine/education), Leica DM4 P & Leica Visoria P'],
          ['Dimensions & weight (Visoria P)', '410 × 331 × 505 mm, approx. 18 kg (configuration dependent)'],
          ['Stand & controls', 'Illumination toggle buttons, image capture button, antimicrobial AgTreat™ (ISO 22196)'],
          ['Nosepiece & optics', 'Encoded 5× (M25), centerable, strain-free infinity polarization optics (50×–1,000×)'],
          ['Eyepieces (FOV)', '20 mm / 22 mm / 25 mm widefield options'],
          ['Tubes & digital version', 'Phototubes 50/50, 100/50/0 (fixed & variable port); 10" integrated screen / tablet option'],
          ['Ergonomic accessories', 'ErgoTubes, ErgoLift and ErgoModules for fatigue-free operation'],
        ], undefined, 'Optical & system specifications'),
      ],
    }),

  mk('metallurgical-microscopes', 'Metallurgical Microscopes', 'industrial', 'microscopes', LE, I + 'metallurgical-microscope.webp',
    'Leica DM750 M, Visoria M, DM ILM and DMi8 M metallurgical microscopes for metals, alloys, electronics and QC.', ['material-analysis'], '/metallurgical-microscopes/', {
      group: 'DM750 M / Visoria M / DMi8 M',
      description: 'Leica Metallurgical Microscopes (spanning the DM750 M upright routine stand, encoded Visoria M, inverted DM ILM and widefield DMi8 M) are built for metallography, semiconductor failure analysis and industrial quality control.\n\nFrom 4-segment oblique LED illumination on the DM750 M to encoded brightfield/darkfield/DIC lighting on the Visoria M and closed-loop hardware focus (AFC) on the DMi8 M, they integrate seamlessly with Leica cameras and LAS X / Enersight analysis software.',
      features: [
        'DM750 M: 4-segment reflected LED (BF, oblique, polarization), 25,000 h TL LED & 185 × 140 mm XY stage',
        'Visoria M: Encoded 5× (M32) / 6× (M25) nosepiece, BF/DF/DIC/Fluorescence & optional 10" tablet',
        'DM ILM / DMi8 M inverted stands supporting heavy, unmounted bulk metallurgical specimens',
        'Antimicrobial AgTreat™ surface (ISO 22196), EZSTORE™ cord wrap and ErgoTube compatibility',
        'Compatible with Leica Flexacam / DFC cameras, Enersight and LAS X Industry modules',
      ],
      applications: [
        'Ferrous and non-ferrous grain-size, phase and inclusion metallography',
        'Weld cross-section, heat-affected zone and coating thickness measurement',
        'Printed circuit board (PCB), wafer and microelectronics failure analysis',
        'Automotive, aerospace and defense metallurgical QC laboratories',
      ],
      specs: [
        lt([
          ['Stand & light axes', 'Die-cast aluminum; 4-segment reflected LED (BF, oblique, pol) + 25,000 h Koehler TL LED'],
          ['Controls & slots', 'Membrane keyboard (3-LED segment direction, intensity, power); dedicated polarizer/analyzer slot'],
          ['Eyepieces & objectives', 'High-eyepoint 10×/20 eyepieces; M25 HI PLAN / N PLAN infinity objectives (50×–1,000×)'],
          ['Stage & sample holders', '185 × 140 mm coaxial XY stage; wells for 1-inch & up to 30 mm high samples'],
          ['Focus & imaging', '300 µm/rev fine focus (3 µm steps); trinocular 50/50 split C-mount; EZSTORE™ & AGTREAT™'],
        ], undefined, 'Leica DM750 M specifications'),
        lt([
          ['Dimensions & weight', '410 × 331 × 505 mm, approx. 18 kg | Supply: 100–240 V AC, 50/60 Hz, 15 W max'],
          ['Nosepiece & FOV', 'Encoded 5× (M32) or 6× (M25); Eyepieces 20 / 22 / 25 mm FOV; 10" tablet option'],
          ['Illumination (IL & TL)', 'Encoded high-power white LED, optional 4-color fluorescence, color-coded diaphragm assistant'],
          ['Contrast methods', 'Incident & transmitted Brightfield, Darkfield, DIC, Fluorescence, Oblique & Polarization'],
          ['Stage & focus drive', 'Height-adjustable 76 × 50 mm XY / rotating / large stage; 19 mm travel, 28 mm stroke'],
          ['Analyzer / Polarizer', 'Fixed 180°/360° analyzer; Fixed 0°, 45°, 90°, 360° polarizer + rotatable lambda plate option'],
        ], undefined, 'Leica Visoria M specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/Visoria-M_brochure_EN.pdf',
      sourceUrl: 'https://www.leica-microsystems.com/products/light-microscopes/p/leica-dm750-m/',
    }),

  mk('stereo-microscopes', 'Stereo Microscopes', 'industrial', 'microscopes', LE, I + 'stereo-microscope.webp',
    'Leica Ivesta 3, M50/M60/M80 and M125 C / M205 C / M205 A stereo microscopes with FusionOptics 3D visualization.', ['material-analysis'], '/stereo-microscopes/', {
      group: 'Ivesta 3 / M-Series',
      description: 'Leica Industrial Stereo Microscopes (including the Ivesta 3 Greenough series, modular M50/M60/M80 routine systems and encoded M125 C / M205 C / M205 A CMO series) deliver crisp 3D depth perception for inspection, assembly and documentation.\n\nWith FusionOptics combining large depth of field and high resolution, a 9:1 zoom ratio (6.1×–55×) and 122 mm working distance on the Ivesta 3 give operators generous clearance alongside C-mount or integrated camera options.',
      features: [
        'Ivesta 3: 10° Greenough lead-free FusionOptics with 9:1 zoom (6.1×–55×) & 122 mm working distance',
        'Up to 500 lp/mm maximum resolution and 0.167 NA (Ivesta 3) for fine solder & trace detail',
        'Available in visual, C-mount or Integrated Camera configurations for direct imaging',
        'M50/M60/M80 & encoded M125 C / M205 C / M205 A Common Main Objective modular options',
        'Compatible with Leica Enersight (OSD/Desktop/Mobile), LAS X & LED ring/coaxial illumination',
      ],
      applications: [
        'Electronics, SMT solder-joint and micro-wire-bond assembly & rework',
        'Precision machined part, medical device and watchmaking inspection',
        'Connector, polymer molding and surface defect quality assurance',
        'Automated optical calibration, side-by-side comparison and documentation',
      ],
      specs: [
        lt([
          ['Optical system', '10° Greenough, lead-free, FusionOptics (Ivesta 3) / CMO modular options (M-Series)'],
          ['Zoom ratio & range', '9:1 zoom | 6.1× – 55× (Ivesta 3); up to 20.5:1 / 160× on M205 A/C'],
          ['Viewing angle & WD', '35° viewing angle; 122 mm standard working distance'],
          ['Resolution & NA', 'Max resolution 500 lp/mm; max numerical aperture 0.167 (Ivesta 3)'],
          ['Configurations', 'Standard eyepiece, C-Mount phototube, or Integrated Camera + Leica Enersight / LAS X'],
        ], undefined, 'Optical & system specifications'),
      ],
      sourceUrl: 'https://www.leica-microsystems.com/products/light-microscopes/stereo-microscopes/',
    }),

  // ——— Industrial · Hardness testers ———
  mk('leeb-hardness-tester', 'LEEB Hardness Tester', 'industrial', 'hardness-testers', MA, I + 'leeb-hardness-tester.webp',
    'Magnafield LEEB portable hardness tester built to ASTM A956 for rapid 360° non-destructive testing of metals.', ['metal-testing'], '/leeb-hardness-tester/', {
      group: 'ASTM A956 rebound',
      description: 'The Magnafield Leeb Hardness Tester is engineered for fast, non-destructive hardness measurement of heavy, installed or large metallic components in workshops, foundries and plant sites.\n\nComplying with ASTM A956, it features a large TFT color display, six interchangeable impact devices and automatic 360° compensation across HL, HRC, HV, HB, HRB and MPa tensile strength scales.',
      features: [
        'ASTM A956 compliant Leeb dynamic rebound measurement with ±6 HLD tolerance & 6 HLD repeatability',
        'Direct conversion across HL, HRC, HB, HV, HRB and tensile strength (MPa)',
        '360° all-angle testing orientation including vertical overhead measurements',
        'Compact 142 × 82 × 35 mm (~230 g without probe/batteries) handheld chassis with TFT color display',
        'Complete kit with D-type probe, 3× AA rechargeable batteries, charger, test block & carry case',
      ],
      applications: [
        'Heavy castings, forgings, rolls and large welded pressure vessels',
        'On-site boiler, turbine rotor and pipeline hardness verification',
        'Machine shop incoming raw-material bar and plate sorting',
        'Field heat-treatment and post-weld heat-treatment (PWHT) checks',
      ],
      specs: [
        lt([
          ['Standard & method', 'ASTM A 956 — Leeb dynamic rebound testing'],
          ['Measuring range', '190 – 900 HLD | 1.0 – 69.5 HRC'],
          ['Hardness scales', 'HL, HRC, HB, HV, HRB, MPa'],
          ['Measuring direction', 'Any direction 360°'],
          ['Tolerance & repeatability', '±6 HLD / 6 HLD repeatability (when HLD = 760 ± 30)'],
          ['Power & charging', 'Rechargeable AA battery ×3 | 3–4 hours charging | approx. 2–3 hours runtime'],
          ['Dimensions & weight', '142 × 82 × 35 mm | 230 g (without probe and batteries)'],
          ['Standard set includes', 'Main unit, D type probe, AA batteries ×3, charger, carry case & standard test block'],
        ], undefined, 'Instrument specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/08/Theiakshi-Hardness-Tester.pdf',
    }),

  mk('uci-hardness-tester', 'UCI Hardness Tester', 'industrial', 'hardness-testers', MA, I + 'uci-hardness-tester.webp',
    'Magnafield UCI ultrasonic contact impedance tester built to ASTM A1038 for thin, welded and hardened precision parts.', ['metal-testing'], '/uci-hardness-tester/', {
      group: 'ASTM A1038 ultrasonic',
      description: 'The Magnafield UCI Hardness Tester uses the Ultrasonic Contact Impedance (ASTM A1038) method for accurate, near-non-destructive hardness testing on thin sections, heat-treated surfaces, welded joints and complex geometries.\n\nCompliant with ASTM A1038 in a shockproof 230 g handheld housing, it features a large TFT color display, 150-group memory and 360° unrestricted testing across HV, HRC, HB and HRB scales.',
      features: [
        'ASTM A1038 Ultrasonic Contact Impedance method leaving minimal micro-scale indents',
        'Supports HRC, HB, HV and HRB scales with ±3% (HV/HB) & ±1.5 (HRC/HRB) repeatability',
        '360° unrestricted testing orientation for gears, shafts, welds and narrow grooves',
        'Compact 142 × 82 × 35 mm (~230 g) shockproof housing saving up to 150 data sets',
        'Supplied with D-type/UCI probe, rechargeable AA batteries ×3, charger, case & test block',
      ],
      applications: [
        'Induction-hardened, carburized and nitrided gears, shafts and bearings',
        'Weld heat-affected zone (HAZ) and cladding hardness mapping',
        'Thin-walled tubing, sheet metal and finished precision components',
        'Tool-and-die maintenance and aerospace/automotive QA inspection',
      ],
      specs: [
        lt([
          ['Standard & method', 'ASTM A 1038 — Ultrasonic Contact Impedance (UCI)'],
          ['Hardness scales', 'HRC, HB, HV, HRB'],
          ['Measuring direction', 'Any direction 360°'],
          ['Repeatability', 'Within ±3% for HV & HB; within ±1.5 for HRC & HRB'],
          ['Memory & display', 'Large TFT color display; stores up to 150 data sets'],
          ['Power & charging', 'Rechargeable AA battery ×3 | 3–4 hours charging | approx. 2–3 hours runtime'],
          ['Dimensions & weight', '142 × 82 × 35 mm | 230 g (without probe and batteries)'],
          ['Standard set includes', 'Main unit, probe, AA batteries ×3, charger, carry case & standard test block'],
        ], undefined, 'Instrument specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/08/combined-hardness-tester.pdf',
    }),

  // ——— Industrial · 3D Scanners & Vision Systems ———
  mk('jinuosh-vertex-3d-scanners', 'Jinuosh Vertex 3D & Vertex Tracker 3D Laser Scanners', 'industrial', 'metrology', JI, I + 'jinuosh-vertex-3d.png',
    'Carbon-fiber handheld blue-laser 3D scanners & optical tracking system (Vertex3D, Vertex3D Pro, Vertex Tracker) up to 0.020 mm accuracy.', ['dimensional-metrology', 'material-analysis'], '/jinuosh-vertex-3d-scanners/', {
      group: 'Vertex3D / Pro / Tracker',
      description: 'The Jinuosh Vertex series (Vertex3D, Vertex3D Pro and the marker-free optical Vertex Tracker) delivers metrology-grade blue-laser 3D scanning for reverse engineering, GD&T dimensional inspection and large-part aerospace/automotive verification.\n\nHoused in an aerospace-grade carbon-fiber chassis with built-in facial recognition security and multi-user preset recall, Vertex3D Pro captures at up to 5,400,000 measurements/s across 58 laser lines while Vertex Tracker achieves 7,100,000 measurements/s without adhesive targets using optional wireless operation and dual hot-swappable batteries.',
      features: [
        'Class II eye-safe blue laser lines: Vertex3D (34 lines: 26 crossed + 7 fine + 1 deep-hole); Vertex3D Pro (58 lines); Vertex Tracker (108 integrated lines across tracker + handheld)',
        'Highest precision 0.020 mm (0.025 mm tracking mode) and 0.01 mm max resolution at up to 7,100,000 measurements/s',
        'Marker-free optical tracking with Vertex Tracker across a 1100 × 800 mm scanning field and up to 2300 mm depth of field',
        'Aerospace-grade carbon fiber body, built-in facial recognition security, multi-user preset recall & optional wireless module with dual hot-swappable batteries',
        'Exports directly to .STL, .PLY, .ACE and .TXT for UG, SolidWorks, 3ds Max and GD&T inspection suites',
      ],
      applications: [
        'Reverse engineering and CAD surfacing across machined parts, castings and assemblies',
        'Full-field 3D GD&T dimensional inspection and non-destructive deviation mapping',
        'Mold & die validation, automotive body-in-white and rail transportation metrology',
        'Aerospace, energy turbine and large industrial machinery manufacturing + cultural relic digitization',
      ],
      specs: [
        lt([
          ['Laser configuration', '34 blue lines (26 crossed + 7 parallel fine + 1 deep-hole)', '58 blue lines (50 crossed + 7 parallel fine + 1 deep-hole)', '108 integrated lines across optical tracker + 58 handheld lines'],
          ['Laser safety class', 'Class II eye-safe blue laser', 'Class II eye-safe blue laser', 'Class II eye-safe blue laser'],
          ['Highest accuracy', '0.020 mm', '0.020 mm', '0.020 mm (0.025 mm tracking mode)'],
          ['Maximum resolution', '0.01 mm', '0.01 mm', '0.01 mm'],
          ['Volume accuracy', '0.015 mm + 0.035 mm/m (0.015 + 0.025 mm/m photogrammetry)', '0.015 mm + 0.035 mm/m (0.015 + 0.025 mm/m photogrammetry)', '0.060 mm (3.2 m) / 0.083 mm (4.5 m); 0.044 + 0.012 mm/m photogrammetry'],
          ['Maximum scanning speed', '5,400,000 measurements/s', '5,400,000 measurements/s', '7,100,000 measurements/s'],
          ['Max scanning field', '650 × 550 mm', '650 × 550 mm', '1100 × 800 mm'],
          ['Depth of field (DOF)', '550 mm', '550 mm', '400 mm (scanner) / 2300 mm (tracking mode)'],
          ['Sample size range', '> 10 mm (10 mm – 8000 mm)', '> 10 mm (10 mm – 8000 mm)', '> 10 mm (10 mm – 8000 mm)'],
          ['Reference distance', '300 mm (200 mm fine mode)', '300 mm (200 mm fine mode)', '300 mm (200 mm fine mode)'],
        ], ['Vertex3D', 'Vertex3D Pro', 'Vertex Tracker'], 'Scanner model comparison'),
        lt([
          ['Body construction', 'Aerospace-grade carbon fiber body'],
          ['Security & user presets', 'Built-in facial recognition security with multi-user preset recall'],
          ['Interface & wireless', 'USB 3.0; optional wireless module + dual hot-swappable batteries (Vertex Tracker)'],
          ['Supported output formats', '.STL, .PLY, .ACE, .TXT (compatible with UG, SolidWorks, 3ds Max)'],
        ], undefined, 'Hardware, security & file output'),
      ],
      sourceUrl: 'https://www.jinuosh.com/en/3DScanners',
    }),

  mk('jinuosh-vision-measuring-machines', 'Jinuosh Vision Measuring Machines — E, M, C & G Series', 'industrial', 'metrology', JI, I + 'jinuosh-vision-g-series.png',
    'Manual, Semi-Auto and 3-Axis CNC Bridge Vision Measuring Machines (E, M, C & G Series) with up to 0.1 µm scale resolution.', ['dimensional-metrology', 'material-analysis'], '/jinuosh-vision-measuring-machines/', {
      group: 'E / M / C / G Series',
      description: 'Jinuosh Vision Measuring Machines span manual benchtop instruments (E Series), Z-axis CNC autofocus systems (M Series), full 3-axis CNC automated & large bridge platforms (C Series) and 0.1 µm flagship high-precision metrology columns and bridges (G Series).\n\nBuilt on precision granite bases and columns with 0.5 µm to 0.1 µm linear scales, GigE industrial color cameras and 0.7–4.5× detented or motorized zoom optics, they deliver fast 2D/3D coordinate measurement, automatic edge detection and SPC reporting for electronics, precision machining, stamping and medical components.',
      features: [
        'E Series (Manual E200–E500): 200×100×200 to 500×400×200 mm range, 0.5 µm scale, 1/2" GigE 1.3 MP camera, manual 0.7–4.5× zoom (40×–250×) & double laser pointer',
        'M Series (Semi-Auto M2010H–M5040H): Z-axis closed-loop AC servo autofocus + motorized 0.7–4.5× zoom and 0.5 µm scale with JINUOSH M-VM SYSTEM',
        'C Series (Auto & Bridge C300–C500 / C650–C2600): Full 3-axis CNC closed-loop servo control from 300×200×200 up to 1600×2600×200 mm with 3-ring 8-area programmable LED',
        'G Series (High-Precision Column & Bridge G300–G500 / G650–G2600): 0.1 µm linear scale, 1.0 µm repeatability, (1.5 + L/200) µm XY accuracy, 1/1.7" GigE 2 MP camera & 7-ring 8-region LED',
        'Granite base and column construction with automatic edge grab, multi-point contour measurement and 2D/3D JINUOSH VM software',
      ],
      applications: [
        'Precision CNC machined components, gears, connectors and stamped leadframes',
        'PCB, semiconductor packaging, wafer frames and display glass dimensional QC',
        'Mobile phone housing, large automotive panels and mold cavity CMM/VMM verification (Bridge C/G650–G2600)',
        'Medical device, aerospace fastener and watchmaking laboratory inspection',
      ],
      specs: [
        lt([
          ['Series models', 'E200, E300, E400, E500', 'M2010H, M3020H, M4030H, M5040H', 'C300–C500 & Bridge C650–C2600', 'G300–G500 & Bridge G650–G2600'],
          ['Automation & drive', 'Manual X/Y/Z axis handwheel operation', 'Manual X/Y + Z-axis CNC AC servo autofocus', 'Full 3-axis CNC closed-loop AC servo control', 'Full 3-axis CNC closed-loop AC servo control'],
          ['Measuring range (XYZ)', '200×100×200 to 500×400×200 mm', '200×100×200 to 500×400×200 mm', '300×200×200 up to 1600×2600×200 mm', '300×200×200 up to 1600×2600×200 mm'],
          ['XY measuring accuracy', '(2.5 + L/200) µm', '(3.0 + L/200) µm', '(2.0 + L/200) µm (C300) / (2.3 + L/200) µm (C400–C500)', '(1.5 + L/200) µm (G300) / (1.7 + L/200) µm (G400–G500); Vector (2.0 + L/200) µm'],
          ['Z accuracy & repeatability', 'Z: (3.0 + L/50) µm', 'Z: (5.0 + L/50) µm', 'Z closed-loop autofocus CNC', 'Repeatability: 1.0 µm'],
          ['Linear scale resolution', '0.5 µm', '0.5 µm', '0.5 µm', '0.1 µm'],
        ], ['E Series (Manual)', 'M Series (Semi-Auto)', 'C Series (Auto / Bridge)', 'G Series (High-Precision)'], 'Series specifications & accuracy'),
        lt([
          ['Camera sensor', '1/2" GigE 1.3 MP color (E/C Series); 1/2" CMOS color (M Series); 1/1.7" GigE 2 MP color (G Series)'],
          ['Zoom optics & working distance', '0.7–4.5× manual/motorized zoom lens (40×–250× magnification); 90 mm WD (82 mm on G Series)'],
          ['Illumination systems', 'Double laser pointer (E Series); 3-ring 8-area programmable white LED + TL (C Series); 7-ring 8-region white LED + green TL + coaxial (G Series)'],
          ['Structure & software', 'Granite base & column; JINUOSH M-VM SYSTEM (E/M) and 3D JINUOSH A-VM SYSTEM with automatic edge grab (C/G)'],
        ], undefined, 'Optics, illumination & software'),
      ],
      sourceUrl: 'https://www.jinuosh.com/en/Image-measuring-instrument',
    }),

  // ——— Life Science · Microscopes ———
  mk('stereo-microscopes', 'Stereo Microscopes', 'life-science', 'microscopes', LE, I + 'stereo-microscope.webp',
    'Leica EZ4, Ivesta 3, M50/M60/M80 and M125 C / M205 C / M205 A stereo microscopes for life science research.', ['biological-research'], '/stereo-microscope/', {
      group: 'EZ4 / Ivesta 3 / M-Series',
      description: 'Leica Life Science Stereo Microscopes (from the EZ4 educational series and Ivesta 3 Greenough FusionOptics system to the encoded M125 C / M205 C / M205 A models) provide brilliant 3D visualization for dissection, screening and documentation.\n\nOn the Ivesta 3, 10° lead-free Greenough optics deliver a 9:1 zoom ratio (6.1×–55×), up to 500 lp/mm resolution and a 122 mm working distance to accommodate forceps, microinjectors and culture dishes.',
      features: [
        'Ivesta 3: 10° Greenough lead-free optics with 9:1 zoom (6.1×–55×) & 122 mm working distance',
        'Up to 500 lp/mm resolution and 0.167 NA (Ivesta 3); 20.5:1 zoom options in M205 series',
        'Cool LED transmitted/incident bases and ring lights protecting live biological specimens',
        'EZ4 / EZ4 W integrated LED educational models with wireless camera streaming',
        'C-mount and integrated camera support for Leica LAS X, Enersight and Airlab',
      ],
      applications: [
        'C. elegans, Drosophila, zebrafish and Arabidopsis screening & sorting',
        'Plant and animal tissue dissection, micro-manipulation and embryology',
        'Botanical taxonomy, entomology and university teaching laboratories',
        'Digital specimen documentation and collaborative classroom projection',
      ],
      specs: [
        lt([
          ['Optical system', '10° Greenough, lead-free (Ivesta 3 / EZ4) and CMO encoded (M125 C / M205 A)'],
          ['Zoom ratio & magnification', '9:1 zoom | 6.1× – 55× (Ivesta 3); up to 20.5:1 on M205 C / M205 A'],
          ['Viewing angle & WD', '35° viewing angle | 122 mm standard working distance (Ivesta 3)'],
          ['Resolution & NA', 'Up to 500 lp/mm max resolution | 0.167 max numerical aperture'],
          ['Illumination & imaging', 'Cool LED incident/transmitted stands; C-mount or integrated HD camera + LAS X / Enersight'],
        ], undefined, 'Optical & system specifications'),
      ],
      sourceUrl: 'https://www.leica-microsystems.com/products/light-microscopes/stereo-microscopes/',
    }),

  mk('upright-microscopes', 'Upright Microscopes', 'life-science', 'microscopes', LE, I + 'upright-microscope.webp',
    'Leica DM500, DM750, DM1000 LED, Visoria B and DM3000 LED upright microscopes for research and education.', ['biological-research'], '/upright-microscopes/', {
      group: 'DM500 / DM750 / Visoria B / DM3000',
      description: 'Leica Upright Microscopes span routine academic teaching (DM500, DM750) through ergonomic clinical cytology (DM1000 LED, DM3000 LED) and automated research workflows (Visoria B).\n\nEquipped with infinity-corrected HI PLAN and N PLAN optics, encoded 6× nosepieces (Visoria B), antimicrobial AgTreat™ housings (ISO 22196) and 10" digital tablet options, they deliver reliable imaging across brightfield, phase, darkfield and fluorescence.',
      features: [
        'Complete lineup: DM500, DM750, DM1000 LED, Visoria B and ergonomic DM3000 LED',
        'Visoria B: Encoded 6× (M25) nosepiece, illumination toggle & one-touch image capture buttons',
        '20 mm / 22 mm / 25 mm FOV eyepieces with standard, ergonomic and phototube beamsplitters',
        'AgTreat™ antimicrobial surface (ISO 22196) and long-life constant-color LED illumination',
        'Optional 10-inch integrated screen/tablet or trinocular C-mount for Leica DFC / Flexacam & LAS X',
      ],
      applications: [
        'Histology, pathology, cytology and hematology slide diagnostics',
        'Microbiology, bacteriology and stained tissue section imaging',
        'Multi-channel fluorescence research and Z-stack documentation (Visoria B)',
        'University life-science teaching and veterinary/medical training laboratories',
      ],
      specs: [
        lt([
          ['Representative platforms', 'Leica DM500, DM750, DM1000 LED, Visoria B & DM3000 LED'],
          ['Dimensions & weight (Visoria B)', 'Length 410 mm (456 mm w/ fluorescence) × W 331 × H 505 mm; approx. 18 kg'],
          ['Stand & controls', 'Illumination toggle with status LED, image capture button, AgTreat™ (ISO 22196)'],
          ['Nosepiece & FOV', 'Encoded 6× (M25) on Visoria B; 4/5-position on DM750; 20 / 22 / 25 mm FOV eyepieces'],
          ['Digital & ergonomics', 'Optional 10" integrated screen/tablet; ErgoTubes, ErgoLift & ErgoModules'],
          ['Contrast & software', 'Brightfield, phase contrast, darkfield, polarization & fluorescence; Leica LAS X / Enersight'],
        ], undefined, 'Optical & system specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/Leica_DM500_DM750_brochure_EN.pdf',
      sourceUrl: 'https://www.leica-microsystems.com/products/light-microscopes/upright-microscopes/',
    }),

  mk('inverted-microscopes', 'Inverted Microscopes', 'life-science', 'microscopes', LE, I + 'inverted-microscope.webp',
    'Leica DMi1, DM IL LED, Mateo TL/FL and modular DMi8 inverted microscopes for live-cell culture and imaging.', ['biological-research'], '/inverted-microscopes/', {
      group: 'DMi1 / DM IL LED / Mateo / DMi8',
      description: 'Leica Inverted Microscopes cover routine cell culture inspection (DMi1, DM IL LED, digital Mateo) through advanced automated multi-channel widefield research on the modular DMi8 platform.\n\nOffering compact incubator-side usability on the DMi1 alongside closed-loop hardware focus (AFC), QUANTUM high-speed stages and 8-dye external filter wheels on the DMi8, they adapt seamlessly from basic confluency checks to time-lapse discovery.',
      features: [
        'Range spans DMi1 (routine), DM IL LED, digital Mateo & modular DMi8 research stand',
        'DMi8 supports closed-loop AFC hardware autofocus and QUANTUM high-speed Synapse stage',
        'Transmitted contrast modes: Brightfield (BF), Darkfield, IPH, IMC and DIC',
        'Optional 8-dye external filter wheel (24 ms switch time) and Navigator workflow (DMi8)',
        'DMi1 zero-heat 5 W LED with auto brightfield/phase balancing protects live cell cultures',
      ],
      applications: [
        'Live mammalian, stem-cell and primary cell-culture confluency checks',
        'Multi-channel live-cell widefield and fluorescence time-lapse imaging (DMi8)',
        'IVF, pharmacology, biotechnology and microbiology multi-well screening',
        'Compact cleanroom or laminar-hood digital documentation (DMi1 / Mateo)',
      ],
      specs: [
        lt([
          ['Representative platforms', 'Leica DMi1 (routine), DM IL LED, Mateo (digital) & DMi8 (modular widefield)'],
          ['Imaging & workflow (DMi8)', 'Widefield with LAS X Navigator automated scanning workflow'],
          ['Focus & stage (DMi8)', 'Manual to motorized closed-loop focus with AFC; fixed, manual or QUANTUM high-speed stage'],
          ['Contrast methods', 'Brightfield (BF), Darkfield, Phase Contrast (IPH), IMC and DIC; 8-dye EFW (24 ms) option'],
          ['DMi1 cell-culture design', 'S40 (40–50 mm) & S80 (80 mm) condensers; 40×–400×; 5 W zero-heat LED with C-mount'],
        ], undefined, 'Optical & system specifications'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/07/DMi1_Brochure_EN.pdf',
      sourceUrl: 'https://www.leica-microsystems.com/products/light-microscopes/inverted-microscopes/',
    }),

  // ——— Life Science · Plant growth chambers ———
  mk('plant-growth-chamber', 'Plant Growth Chamber', 'life-science', 'plant-growth-chambers', NK, I + 'plant-growth-chamber.webp',
    'An energy-efficient, closed-type environmental chamber for precise plant research, available in 240 L and 410 L capacities.', ['plant-research'], '/plant-growth-chamber/', {
      group: '240 L and 410 L',
      description: 'Equipped with dimmable LED lighting, the chamber offers a choice of sun-like white LEDs (SUNRAY LIGHT) or plant growth LEDs (PLANTFLEC). Researchers can simulate short-day and long-day conditions with flexible environmental controls.\n\nAdvanced temperature and humidity regulation, with constant/day-night operation or programmable control, keeps conditions stable while minimizing energy consumption. It suits agricultural research, plant physiology, biotechnology and life science laboratories.',
      features: ['Dimmable LED lighting: SUNRAY LIGHT (white) or PLANTFLEC (plant growth)', 'Short-day and long-day simulation', 'Constant, day/night or programmable operation', 'Temperature and humidity regulation', '240 L and 410 L capacities'],
      applications: ['Plant cell and tissue culture', 'Seed germination, acclimation and growth studies', 'Environmental simulation and resistance testing', 'Rice, Arabidopsis and other plant growth experiments', 'Insect breeding and biological research', 'Constant temperature and humidity storage tests', 'Agricultural, botanical and life science research'],
      accessories: ['Water tank stand (for LPH models): 300 × 400 × 900 mm', 'Evaporator for drained water (for LPH models)'],
      specs: [
        lt([['Available LED types', 'White LED (LH-241PFS) / Yellow LED (LH-241PFD) / Pink LED (LH-241PFP)'], ['Outer dimensions (W × D × H)', '760 × 726 × 1,767 mm'], ['Inner dimensions (W × D × H)', '512 × 485 × 980 mm'], ['Control system', 'Constant operation and day/night switching operation', sp], ['Repeat', '—', '1–99 times or unlimited'], ['Control method', method], ['Temperature range', '+5°C to 50°C (15°C when all lights are ON)'], ['Humidity range', '—', '50–80% RH ±10% RH (15–45°C)', '—', '50–80% RH ±10% RH (15–45°C)'], ['Illuminance', illum], ['Photon flux density', photon], ['Light source', lamp], ['Number of lamps', 'Left, right & rear: 4 lamps (40 W) × 3 sides\nCeiling & door: 4 lamps (20 W) × 2 sides'], ['Refrigerator', '300 W'], ['Heater', '400 W', '500 W', '400 W', '500 W'], ['Humidifier', '—', '80 W', '—', '80 W'], ['Shelves', '5 adjustable shelves'], ['Maximum operating current', ...s4('White: 9 A\nYellow & Pink: 8 A', 'White: 13 A\nYellow & Pink: 12.5 A')], ['Power requirement', 'Single phase 100 V, 50/60 Hz, 15 A'], ['Weight', ...s4('Approx. 225 kg', 'Approx. 235 kg')]], c240, '240 L series'),
        lt([['Available LED types', 'White LED (LH-411PFS) / Yellow LED (LH-411PFD) / Pink LED (LH-411PFP)'], ['Outer dimensions (W × D × H)', '880 × 806 × 1,875 mm'], ['Inner dimensions (W × D × H)', '670 × 565 × 1,100 mm'], ['Control system', 'Changeover between constant operation and day/night switching operation', sp], ['Repeat', '—', '1–99 times or unlimited'], ['Control method', method], ['Temperature range', '+5°C to +50°C (+15°C when all lights are ON)'], ['Humidity range', '—', '50–90% RH ±10% RH (15–45°C)', '—', '50–90% RH ±10% RH (15–45°C)'], ['Illuminance', illum], ['Photon flux density', photon], ['Light source', lamp], ['Number of lamps', 'Left, right, rear & door: 4 lamps (40 W) × 4 sides\nCeiling: 6 lamps (20 W) × 1 side'], ['Refrigerator', '300 W'], ['Heater', '500 W'], ['Humidifier', '—', '80 W', '—', '80 W'], ['Shelves', '6 adjustable shelves'], ['Maximum operating current', ...s4('White: 11 A\nYellow & Pink: 10 A', 'White: 14.5 A\nYellow & Pink: 13.5 A')], ['Power requirement', 'Single phase 100 V, 50/60 Hz, 15 A'], ['Weight', ...s4('Approx. 275 kg', 'Approx. 285 kg')]], c410, '410 L series'),
      ],
      notes: ['All models support continuous LED dimming for precise light intensity control.', 'Temperature sensor: platinum resistance. Humidity sensor: polymer film capacitive. Humidifier: ultrasonic.', 'Designed to operate at an ambient temperature of 15°C to 30°C. Performance may vary with operating conditions.', 'Use only purified water, such as distilled or reverse osmosis (RO) water.', 'When the lighting system is in use, set the temperature to 15°C or higher.', 'Keep a minimum clearance of 30 cm on both sides and at the rear for ventilation and cooling.', 'Stated temperature and humidity control accuracy applies when the chamber lights are off.', 'Depending on the sample type, a drainage installation may be required. For long-term operation at high temperature and high humidity, contact us for confirmation.'],
      sourceUrl: 'https://www.nihonika.co.jp/en/e/product/4883.html',
    }),

  mk('small-plant-growth-chamber', 'Small Plant Growth Chamber', 'life-science', 'plant-growth-chambers', NK, I + 'small-plant-growth-chamber.webp',
    'A compact 120 L, energy-efficient chamber for plant research, tissue culture, germination and environmental testing, with five-side LED illumination.', ['plant-research'], '/small-plant-growth-chamber/', {
      group: '120 L',
      description: 'The Small Plant Growth Chamber (120 L) offers a choice of SUNRAY LIGHT (white LED) or PLANTFLEC (yellow/pink plant growth LED). Precise temperature control, programmable operation modes and five-side illumination give a stable environment for a wide range of agricultural and life science applications.',
      features: ['Compact 120 L plant growth chamber', 'Choice of SUNRAY LIGHT (white LED) or PLANTFLEC (plant growth LED)', 'Constant, day/night switching or programmable operation', '9-step / 3-pattern or 27-step / 1-pattern program control (Type-SP)', 'Five-side LED illumination for uniform plant growth', 'Touchscreen control panel with real-time display', 'Energy-efficient 3-position temperature control', 'Built-in forced evaporation system (Type LH) eliminates the need for drainage'],
      applications: ['Plant cell and tissue culture', 'Seed germination and plant acclimation', 'Plant growth and development studies', 'Environmental tolerance testing for plants', 'Thermostatic storage experiments', 'Environmental simulation and research'],
      accessories: ['Measuring holes for external sensors and monitoring equipment'],
      specs: [lt([['LED type', 'White LED / Yellow LED / Pink LED'], ['Outer dimensions (W × D × H)', '586 × 674 × 1,571 mm'], ['Inner dimensions (W × D × H)', '380 × 418 × 773 mm'], ['Control system', 'Constant operation and day/night switching operation', 'Step program (9 steps / 3 patterns or 27 steps / 1 pattern)'], ['Repeat', '—', '1 to 99 repetitions or infinite'], ['Control method', 'Three-position control method\nRefrigerator: ON/OFF control\nHeater: proportional control'], ['Temperature range', '+5°C to +50°C (±1°C)'], ['Illuminance', 'White: 0–18,000 lx\nYellow: 0–18,500 lx\nPink: 0–11,000 lx'], ['Photon flux density', 'White: 0–300 μmol/m²/s\nYellow: 0–250 μmol/m²/s\nPink: 0–220 μmol/m²/s'], ['Light source', lamp], ['Number of lamps', 'Left, right & rear: 4 lamps (20 W × 4 sides)\nCeiling: 1 lamp (10 W × 1 side)'], ['Refrigerator', '150 W'], ['Heater', '300 W'], ['Shelves', '4 adjustable shelves'], ['Maximum operating current', '6.5 A'], ['Power requirement', 'Single phase 100 V, 50/60 Hz, 15 A'], ['Weight', '145 kg']], ['LH-120PFS-S / LH-120PFD-S / LH-120PFP-S', 'LH-120PFS-SP / LH-120PFD-SP / LH-120PFP-SP'])],
      notes: ['The built-in internal outlet supports equipment up to 1 A and is not included in the power requirement.', 'Designed to operate at an ambient temperature of 15°C to 30°C. Performance may vary with operating conditions.', 'Keep at least 30 cm clearance on both sides and at the rear for heat dissipation.', 'Stated control accuracy applies when the chamber lights are off.'],
      sourceUrl: 'https://www.nihonika.co.jp/en/e/product/4949.html',
    }),

  mk('plant-microtome-mth-1', 'Plant Microtome MTH-1', 'life-science', 'plant-growth-chambers', NK, I + 'plant-microtome-mth-1.webp',
    'Prepares thin, uniform tissue sections directly from fresh plant samples, with no paraffin embedding or freezing.', ['plant-research'], '/plant-microtome/', {
      group: 'Sample preparation',
      description: 'The Plant Microtome enables fast, precise sample preparation for botanical, agricultural and plant science research, producing highly reproducible sections from fresh samples.',
      features: ['Thin, uniform plant tissue sections', 'No paraffin embedding or freezing required', 'High cutting precision with excellent reproducibility', 'Simple, easy-to-use operation', 'Suitable for fresh plant samples', 'Durable construction for long-term laboratory use'],
      applications: ['Plant pathology research and diagnosis', 'Plant tissue and anatomical studies', 'Agricultural and botanical research', 'Plant quarantine and inspection', 'Food texture and crop quality analysis', 'Educational laboratories and student training', 'Industrial and life science research'],
      specs: [lt([['Model', 'MTH-1'], ['Maximum sample diameter', 'Ø12 mm'], ['Section thickness', '10 μm – several mm'], ['Dimensions (W × D × H)', '200 × 385 × 230 mm'], ['Material', 'Outer panel: resin-coated stainless steel\nInner panel: stainless steel'], ['Weight', '7 kg']])],
      sourceUrl: 'https://www.nihonika.co.jp/en/e/product/4451.html',
    }),

  // ——— Life Science · Laboratory equipment ———
  mk('laboratory-equipment', 'Laboratory Equipment', 'life-science', 'laboratory-equipment', AS, I + 'laboratory-equipment.webp',
    'The full range of devices, instruments, consumables and accessories used in laboratories, from the ASONE Japan catalogue.', ['biological-research'], '/laboratory-equipments/', {
      group: 'Japan catalogue',
      description: 'Covers heating and cooling equipment (thermal baths, incubators), separation and concentration tools (centrifuges, filtration systems), dispensing and titration devices (micropipettes, burettes, precision dispensers) and stirring equipment (stirrers, homogenizers).\n\nIt also includes pure water systems, pumps (vacuum, pressurization and liquid transfer), grinding and pressing tools, UV-related equipment, glassware and instruments, along with the consumables and accessories that support each category, such as replacement tips and filters.',
      features: [
        'Comprehensive Japanese laboratory instrumentation covering 9 core facility categories',
        'Research & experimental hardware: baths, incubators, centrifuges, stirrers and pumps',
        'Precision measurement & calibration: balances, pH/conductivity meters and data loggers',
        'Cleanroom, biosafety, auto-dry desiccators and chemical storage cabinets',
        'Traceability charts, calibration certificates and material compliance documentation',
      ],
      applications: [
        'Pharmaceutical, biotechnology and life science R&D laboratories',
        'Cleanroom semiconductor, medical device and optical assembly facilities',
        'University teaching, analytical chemistry and quality control labs',
        'Environmental testing, food-safety and water-analysis departments',
      ],
      specs: [
        lt([
          ['Instrument scope', 'Heating/cooling, mixing/shaking, separation, dispensing, pure water, pumps, UV & cleanroom'],
          ['Measurement & inspection', 'Electronic balances, thermo-hygrometers, pH/EC meters, pressure gauges & loggers'],
          ['Construction materials', 'Borosilicate glass 3.3, 304/316 stainless steel, PMMA, PVC, PFA, PTFE & PP'],
          ['Power configurations', 'AC 100 V (50/60 Hz) domestic Japan specs and multi-voltage global variants'],
          ['Compliance & traceability', 'Optional calibration certificates, traceability charts & material compliance sheets'],
        ], undefined, 'Catalogue overview'),
      ],
      datasheet: 'https://theiakshi.com/wp-content/uploads/2026/08/AS-ONE-Japan-Product-Catalogue-2025.pdf',
    }),
]
