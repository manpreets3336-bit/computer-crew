'use strict';
// ═════════════════════════════════════════════════════════════════
//  Computer Crew — Website Builder
//  Run:    node build.js
//  Output: public/ folder (Cloudflare Pages serves this)
// ═════════════════════════════════════════════════════════════════

const fs   = require('fs');
const path = require('path');
const OUT  = path.join(__dirname, 'public');

// helpers
const mk   = d => { if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true }); };
const wr   = (f, c) => { mk(path.dirname(f)); fs.writeFileSync(f, c, 'utf8'); };
const slug = n => n.toLowerCase().replace(/ /g, '-');

// ─────────────────────────────────────────────────────────────────
//  SECTION 1 — SITE SETTINGS
//  Edit phone number, email, address, pricing here
// ─────────────────────────────────────────────────────────────────
const SITE = {
  name:  'Computer Crew',
  phone: '+61 499 468 971',
  email: 'support@computercrew.com.au',
  url:   'https://computercrew.com.au',
  logo:  'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=462,fit=crop,q=95/Yyv9EjeKKyh4MnJn/logo-Yan1MbVlqEf39JNk.png',
  hours: 'Mon–Sat 8am–7pm',
  area:  'Melbourne Western & Northern Suburbs',
};

// ─────────────────────────────────────────────────────────────────
//  SECTION 2 — PRICING
//  Change rates here — updates everywhere on the site
// ─────────────────────────────────────────────────────────────────
const PRICE = {
  remote: { rate: '$20', unit: '/15min', label: 'Remote Support',   note: 'Phone & screen share — any device' },
  onsite: { rate: '$30', unit: '/15min', label: 'Onsite Home Visit', note: 'We come to you — most popular' },
};

// ─────────────────────────────────────────────────────────────────
//  SECTION 3 — LIVE CHAT (Tawk.to — free forever)
//
//  HOW TO SET UP:
//  1. Go to https://www.tawk.to and create a FREE account
//  2. Add your website (computercrew.com.au)
//  3. Go to Admin → Property Settings → copy the Property ID
//     It looks like: 6123abc456789def01234567
//  4. Paste it below replacing YOUR_PROPERTY_ID_HERE
//  5. Run node build.js and redeploy
//
//  Set to '' (empty string) to disable live chat
// ─────────────────────────────────────────────────────────────────
const TAWK_PROPERTY_ID = 'YOUR_PROPERTY_ID_HERE';

// ─────────────────────────────────────────────────────────────────
//  SECTION 4 — WESTERN SUBURBS
//  Add suburbs here: { n: 'Suburb Name', p: 'postcode' }
// ─────────────────────────────────────────────────────────────────
const WEST = [
  // Inner West
  { n: 'Footscray',           p: '3011' },
  { n: 'West Footscray',      p: '3012' },
  { n: 'Yarraville',          p: '3013' },
  { n: 'Seddon',              p: '3011' },
  { n: 'Kingsville',          p: '3012' },
  { n: 'Maidstone',           p: '3012' },
  { n: 'Braybrook',           p: '3019' },
  { n: 'Maribyrnong',         p: '3032' },
  { n: 'Spotswood',           p: '3015' },
  { n: 'Newport',             p: '3015' },
  { n: 'Williamstown',        p: '3016' },
  { n: 'Williamstown North',  p: '3016' },
  { n: 'South Kingsville',    p: '3015' },
  // Sunshine corridor
  { n: 'Sunshine',            p: '3020' },
  { n: 'Sunshine West',       p: '3020' },
  { n: 'Sunshine North',      p: '3020' },
  { n: 'Sunshine Heights',    p: '3020' },
  { n: 'Albion',              p: '3020' },
  { n: 'Ardeer',              p: '3022' },
  { n: 'Deer Park',           p: '3023' },
  { n: 'Derrimut',            p: '3026' },
  { n: 'St Albans',           p: '3021' },
  { n: 'Cairnlea',            p: '3023' },
  { n: 'Albanvale',           p: '3021' },
  { n: 'Kings Park',          p: '3021' },
  { n: 'Kealba',              p: '3021' },
  // Keilor
  { n: 'Keilor',              p: '3036' },
  { n: 'Keilor East',         p: '3033' },
  { n: 'Keilor Downs',        p: '3038' },
  { n: 'Keilor Park',         p: '3042' },
  { n: 'Avondale Heights',    p: '3034' },
  { n: 'Airport West',        p: '3042' },
  // Melton
  { n: 'Melton',              p: '3337' },
  { n: 'Melton West',         p: '3337' },
  { n: 'Melton South',        p: '3338' },
  { n: 'Melton East',         p: '3337' },
  { n: 'Caroline Springs',    p: '3023' },
  { n: 'Burnside Heights',    p: '3023' },
  { n: 'Hillside',            p: '3037' },
  { n: 'Taylors Hill',        p: '3037' },
  { n: 'Taylors Lakes',       p: '3038' },
  { n: 'Fraser Rise',         p: '3336' },
  { n: 'Rockbank',            p: '3335' },
  { n: 'Plumpton',            p: '3335' },
  { n: 'Cobblebank',          p: '3338' },
  { n: 'Kurunjang',           p: '3337' },
  { n: 'Diggers Rest',        p: '3427' },
  { n: 'Delahey',             p: '3037' },
  { n: 'Sydenham',            p: '3037' },
  // Altona / Werribee
  { n: 'Altona',              p: '3018' },
  { n: 'Altona North',        p: '3025' },
  { n: 'Altona Meadows',      p: '3028' },
  { n: 'Seaholme',            p: '3018' },
  { n: 'Brooklyn',            p: '3025' },
  { n: 'Laverton',            p: '3028' },
  { n: 'Laverton North',      p: '3026' },
  { n: 'Seabrook',            p: '3028' },
  { n: 'Werribee',            p: '3030' },
  { n: 'Werribee South',      p: '3030' },
  { n: 'Hoppers Crossing',    p: '3029' },
  { n: 'Tarneit',             p: '3029' },
  { n: 'Truganina',           p: '3029' },
  { n: 'Point Cook',          p: '3030' },
  { n: 'Williams Landing',    p: '3027' },
  { n: 'Manor Lakes',         p: '3024' },
  { n: 'Wyndham Vale',        p: '3024' },
  { n: 'Ravenhall',           p: '3023' },
  { n: 'Lara',                p: '3212' },
  { n: 'Little River',        p: '3211' },
];

// ─────────────────────────────────────────────────────────────────
//  SECTION 5 — NORTHERN SUBURBS
//  Add suburbs here: { n: 'Suburb Name', p: 'postcode' }
// ─────────────────────────────────────────────────────────────────
const NORTH = [
  // Inner North
  { n: 'Brunswick',           p: '3056' },
  { n: 'Brunswick East',      p: '3057' },
  { n: 'Brunswick West',      p: '3055' },
  { n: 'Coburg',              p: '3058' },
  { n: 'Coburg North',        p: '3058' },
  { n: 'Northcote',           p: '3070' },
  { n: 'Thornbury',           p: '3071' },
  { n: 'Preston',             p: '3072' },
  { n: 'Reservoir',           p: '3073' },
  { n: 'Moonee Ponds',        p: '3039' },
  { n: 'Ascot Vale',          p: '3032' },
  { n: 'Flemington',          p: '3031' },
  // Essendon
  { n: 'Essendon',            p: '3040' },
  { n: 'Essendon North',      p: '3041' },
  { n: 'Essendon West',       p: '3040' },
  { n: 'Aberfeldie',          p: '3040' },
  { n: 'Strathmore',          p: '3041' },
  { n: 'Strathmore Heights',  p: '3041' },
  // Pascoe Vale / Glenroy
  { n: 'Pascoe Vale',         p: '3044' },
  { n: 'Pascoe Vale South',   p: '3044' },
  { n: 'Glenroy',             p: '3046' },
  { n: 'Oak Park',            p: '3046' },
  { n: 'Hadfield',            p: '3046' },
  { n: 'Fawkner',             p: '3060' },
  { n: 'Campbellfield',       p: '3061' },
  { n: 'Niddrie',             p: '3042' },
  // Tullamarine / Airport
  { n: 'Tullamarine',         p: '3043' },
  { n: 'Gladstone Park',      p: '3043' },
  { n: 'Gowanbrae',           p: '3043' },
  { n: 'Westmeadows',         p: '3049' },
  { n: 'Attwood',             p: '3049' },
  // Broadmeadows / Craigieburn
  { n: 'Broadmeadows',        p: '3047' },
  { n: 'Dallas',              p: '3047' },
  { n: 'Jacana',              p: '3047' },
  { n: 'Coolaroo',            p: '3048' },
  { n: 'Meadow Heights',      p: '3048' },
  { n: 'Craigieburn',         p: '3064' },
  { n: 'Roxburgh Park',       p: '3064' },
  { n: 'Greenvale',           p: '3059' },
  { n: 'Somerton',            p: '3062' },
  { n: 'Mickleham',           p: '3064' },
  { n: 'Donnybrook',          p: '3064' },
  { n: 'Kalkallo',            p: '3064' },
  // Sunbury
  { n: 'Sunbury',             p: '3429' },
  { n: 'Bulla',               p: '3428' },
  { n: 'Diggers Rest',        p: '3427' },
  // Epping / Thomastown corridor
  { n: 'Epping',              p: '3076' },
  { n: 'Lalor',               p: '3075' },
  { n: 'Thomastown',          p: '3074' },
  { n: 'Mill Park',           p: '3082' },
  { n: 'South Morang',        p: '3752' },
  { n: 'Bundoora',            p: '3083' },
  { n: 'Mernda',              p: '3754' },
  { n: 'Doreen',              p: '3754' },
  { n: 'Wollert',             p: '3750' },
  { n: 'Whittlesea',          p: '3757' },
  { n: 'Beveridge',           p: '3753' },
  { n: 'Wallan',              p: '3756' },
  // Heidelberg / Ivanhoe
  { n: 'Ivanhoe',             p: '3079' },
  { n: 'Ivanhoe East',        p: '3079' },
  { n: 'Heidelberg',          p: '3084' },
  { n: 'Heidelberg West',     p: '3081' },
  { n: 'Heidelberg Heights',  p: '3081' },
  { n: 'Bellfield',           p: '3081' },
  { n: 'Rosanna',             p: '3084' },
  { n: 'Macleod',             p: '3085' },
  // Diamond Valley
  { n: 'Greensborough',       p: '3088' },
  { n: 'Watsonia',            p: '3087' },
  { n: 'Watsonia North',      p: '3087' },
  { n: 'Briar Hill',          p: '3088' },
  { n: 'Diamond Creek',       p: '3089' },
  { n: 'Eltham',              p: '3095' },
  { n: 'Eltham North',        p: '3095' },
  { n: 'Research',            p: '3095' },
  { n: 'Lower Plenty',        p: '3093' },
  { n: 'Montmorency',         p: '3094' },
  { n: 'Plenty',              p: '3090' },
  { n: 'Hurstbridge',         p: '3099' },
  { n: 'Panton Hill',         p: '3759' },
  { n: 'Yan Yean',            p: '3755' },
];

const ALL = [
  ...WEST.map(s  => ({ ...s, region: 'Western' })),
  ...NORTH.map(s => ({ ...s, region: 'Northern' })),
];

// ─────────────────────────────────────────────────────────────────
//  SECTION 6 — SERVICES
//  Edit service descriptions and bullet points here
//  s = URL slug, cat = category, t = title, d = description
// ─────────────────────────────────────────────────────────────────
const SVCS = [

  // ── Computer Support ─────────────────────────────────────────
  { s: 'computer-repairs', cat: 'Computer Support', icon: '💻', t: 'Computer Repairs',
    d: 'We come to your home and fix your PC on the spot. All brands — HP, Dell, Lenovo, ASUS, Acer, MSI, Samsung and custom builds.',
    i: ['Full hardware and software diagnosis', 'Blue screen of death (BSOD) repair', 'System crashes and random restart fixes', 'Windows OS repair and reinstallation', 'Boot and startup problem resolution', 'Component testing and replacement', 'Driver updates and conflict resolution', 'Post-repair performance check'] },

  { s: 'laptop-repairs', cat: 'Computer Support', icon: '💻', t: 'Laptop Repairs',
    d: 'Screen cracked, battery dead, keyboard not working — we carry common parts and complete most repairs on the same visit. All brands.',
    i: ['Screen replacement — all sizes and brands', 'Battery and charging port repair', 'Keyboard and trackpad replacement', 'Overheating — fan cleaning and replacement', 'Water damage assessment and repair', 'Hard drive and SSD replacement', 'RAM upgrade and replacement', 'Motherboard diagnosis'] },

  { s: 'mac-repairs', cat: 'Computer Support', icon: '🍎', t: 'Mac & MacBook Repairs',
    d: 'MacBook Air, MacBook Pro, iMac, Mac Mini — all repaired at your Melbourne home at a fraction of Apple Store prices.',
    i: ['MacBook screen replacement', 'MacBook battery replacement', 'iMac display and hardware repair', 'macOS reinstall and full recovery', 'Apple ID and iCloud issue resolution', 'Mac running slow — diagnosis and fix', 'Liquid damage assessment', 'Logic board diagnosis'] },

  { s: 'computer-setup', cat: 'Computer Support', icon: '🖥️', t: 'New Computer Setup',
    d: 'We handle everything — data transfer, Microsoft 365, printer, email — and walk you through your new machine before we leave.',
    i: ['Full Windows or macOS initial setup', 'Complete data transfer from old computer', 'Microsoft 365 or Office installation', 'Email setup on all devices', 'Software installation and configuration', 'Printer and peripheral connection', 'Wi-Fi and internet setup', 'Security and user account configuration'] },

  { s: 'computer-tune-up', cat: 'Computer Support', icon: '⚡', t: 'Computer Tune-Up',
    d: 'Clearing junk, removing bloatware, cleaning dust and updating drivers dramatically improves performance — without buying new hardware.',
    i: ['Remove junk files, temp files and bloatware', 'Disable unnecessary startup programs', 'Clean dust from fans, vents and heatsinks', 'Update Windows, drivers and firmware', 'Scan and remove any malware', 'Optimise hard drive or SSD performance', 'Replace thermal paste if needed', 'SSD upgrade recommendation if appropriate'] },

  { s: 'virus-removal', cat: 'Computer Support', icon: '🛡️', t: 'Virus & Malware Removal',
    d: 'Professional tools remove every trace of infection — viruses, ransomware, spyware, browser hijackers — then we set up proper ongoing protection.',
    i: ['Complete virus and malware scan', 'Ransomware removal and file recovery', 'Adware and browser hijacker removal', 'Rootkit detection and removal', 'Antivirus software installation and setup', 'Safe browsing habits guidance', 'Password changes for compromised accounts', 'Email security review'] },

  { s: 'data-recovery', cat: 'Computer Support', icon: '💾', t: 'Data Recovery',
    d: 'We often retrieve data that seems permanently gone. Honest assessment of recovery chances before you commit to anything. No Fix No Fee.',
    i: ['Accidentally deleted files and folders', 'Formatted or wiped drive recovery', 'Crashed or clicking hard drive recovery', 'Corrupted SSD data recovery', 'Deleted photos and videos', 'Emptied Recycle Bin recovery', 'USB drive and memory card recovery', 'RAID and NAS assessment'] },

  { s: 'data-backup', cat: 'Computer Support', icon: '☁️', t: 'Data Backup & Transfer',
    d: 'We set up automatic backup combining cloud and local storage — so your files are always protected against hardware failure or ransomware.',
    i: ['External hard drive backup setup', 'Cloud backup — OneDrive, Google Drive, iCloud', 'PC to PC full data migration', 'Old computer to new computer transfer', 'NAS (network storage) setup', 'Automatic scheduled backup', 'Backup testing and verification', 'Photos and videos archive organisation'] },

  { s: 'hardware-upgrades', cat: 'Computer Support', icon: '⬆️', t: 'Hardware Upgrades',
    d: 'An SSD upgrade drops boot times from 3 minutes to under 15 seconds. We source and install parts, cloning your drive so nothing is lost.',
    i: ['SSD upgrade — the biggest speed improvement', 'RAM memory upgrade for faster multitasking', 'Graphics card installation', 'Power supply upgrade or replacement', 'Additional storage drive installation', 'CPU upgrade where compatible', 'Cooling system upgrade', 'Full drive cloning — zero data loss'] },

  { s: 'hardware-repair', cat: 'Computer Support', icon: '🔧', t: 'Computer Hardware Repair',
    d: 'We pinpoint the exact failed component using professional tools, then give a clear quote before touching anything.',
    i: ['Motherboard diagnosis and replacement', 'Hard drive and SSD replacement', 'Graphics card repair and replacement', 'Power supply replacement', 'RAM fault diagnosis', 'CPU replacement', 'USB port and charging port repair', 'Fan and cooling system repair'] },

  { s: 'software-installation', cat: 'Computer Support', icon: '📦', t: 'Software Installation',
    d: 'We install, configure and troubleshoot virtually any software on Windows and Mac, including tricky migrations to new machines.',
    i: ['Microsoft 365 and Office installation', 'MYOB, Xero and QuickBooks setup', 'Adobe Creative Cloud', 'Antivirus and security software', 'Windows 10 and 11 installation', 'Driver installation and updates', 'Legacy software compatibility', 'Software troubleshooting'] },

  { s: 'computer-troubleshooting', cat: 'Computer Support', icon: '🔍', t: 'Computer Troubleshooting',
    d: 'We diagnose the root cause — not band-aid fixes. Random crashes, error messages, programs not opening — all properly resolved.',
    i: ['Blue Screen of Death (BSOD) fix', 'Random shutdowns and restart diagnosis', 'Programs crashing or freezing', 'Startup and boot problem resolution', 'Error messages explained and fixed', 'Driver conflict resolution', 'Sound, display and USB issues', 'Performance and slowness problems'] },

  { s: 'tech-training', cat: 'Computer Support', icon: '🎓', t: 'Technology Training',
    d: 'Patient one-on-one training at your pace. Seniors especially welcome. Plain English, no jargon, written notes left behind.',
    i: ['Windows 10 and 11 basics for beginners', 'Mac and macOS training', 'Email — sending, receiving, organising', 'Video calls — Zoom, Teams, FaceTime', 'Smartphone and tablet training', 'Microsoft Office basics', 'Online safety and scam awareness', 'Social media setup and safe use'] },

  { s: 'insurance-reports', cat: 'Computer Support', icon: '📋', t: 'Insurance Reports',
    d: 'Professional written assessment reports accepted by all major Australian insurers. Same or next day turnaround.',
    i: ['Detailed written fault assessment', 'Component-by-component damage diagnosis', 'Repair vs replacement recommendation', 'Current market value assessment', 'Accepted by all major Australian insurers', 'Fast turnaround — same or next day', 'Covers PCs, laptops, Macs and tablets', 'Professional letterhead'] },

  // ── Mobile & Tablets ─────────────────────────────────────────
  { s: 'mobile-device-setup', cat: 'Mobile & Tablets', icon: '📱', t: 'Mobile Phone Setup',
    d: 'We handle the entire mobile migration — contacts, photos, messages, WhatsApp history — at your Melbourne home.',
    i: ['New iPhone and Android complete setup', 'Full data transfer from old phone', 'WhatsApp history transfer', 'App installation and configuration', 'iCloud and Google account setup', 'Email on mobile setup', 'Wi-Fi and accessibility settings', 'Automatic backup configuration'] },

  { s: 'tablet-repairs', cat: 'Mobile & Tablets', icon: '📲', t: 'Tablet Repairs & Setup',
    d: 'We repair, set up and optimise all tablet brands. Patient plain-English training included at no extra charge.',
    i: ['iPad repair and full setup — all models', 'Samsung Galaxy tablet repair', 'Android tablet troubleshooting', 'Slow tablet performance fix', 'App crashes and freezing', 'Wi-Fi and connectivity issues', 'Screen and display problems', 'New tablet setup with data transfer'] },

  // ── Wi-Fi & Network ──────────────────────────────────────────
  { s: 'wifi-internet-setup', cat: 'Wi-Fi & Network', icon: '📶', t: 'Wi-Fi & Internet Setup',
    d: 'We fix all connectivity issues — from basic router resets to full mesh Wi-Fi installations that eliminate every dead spot.',
    i: ['NBN modem and router setup from scratch', 'Wi-Fi not working — full diagnosis and fix', 'Dead spot elimination', 'Mesh Wi-Fi installation — Eero, Google Nest, TP-Link', 'Wi-Fi password reset and security', 'Connect all devices — phones, tablets, printers', 'Internet speed optimisation', 'Wi-Fi for smart home devices'] },

  { s: 'network-security', cat: 'Wi-Fi & Network', icon: '🔒', t: 'Network Security',
    d: 'Comprehensive security setup for homes and small businesses — computers, Wi-Fi, email and mobile devices all protected.',
    i: ['Antivirus and firewall setup', 'Home network security audit', 'Router security settings', 'VPN setup and configuration', 'Password manager setup', 'Two-factor authentication on all accounts', 'Parental controls and content filtering', 'Phishing awareness guidance'] },

  // ── Other Services ───────────────────────────────────────────
  { s: 'printer-setup', cat: 'Other Services', icon: '🖨️', t: 'Printer Setup & Repair',
    d: 'We set up brand new printers and fix existing ones, connecting wirelessly to all your devices — phone, tablet, laptop and desktop.',
    i: ['New printer setup and installation', 'Wireless connection to all devices', 'Printer offline — diagnosis and fix', 'Driver installation and updates', 'Scan and photocopy setup', 'Print quality troubleshooting', 'Paper jam and hardware repair', 'All brands: HP, Canon, Epson, Brother'] },

  { s: 'email-setup', cat: 'Other Services', icon: '✉️', t: 'Email Setup & Support',
    d: 'We set up new email accounts and fix existing ones across all providers and all devices.',
    i: ['Gmail, Outlook, Yahoo, iCloud and all providers', 'Email on phone, tablet and computer', 'Microsoft Outlook configuration', 'Cannot send or receive — fix', 'Spam filter setup', 'Email migration from old account', 'Multiple email accounts', 'Business email through Microsoft 365'] },

  { s: 'smart-home-setup', cat: 'Other Services', icon: '🏠', t: 'Smart Home Setup',
    d: 'We set up Google Home, Alexa, Philips Hue, Ring cameras and doorbells, then configure automations so everything works perfectly.',
    i: ['Google Home and Nest Hub setup', 'Amazon Alexa and Echo setup', 'Philips Hue smart lighting', 'Security camera installation and app setup', 'Video doorbell — Ring, Nest — installation', 'Smart plug configuration', 'Automation routines and scenes', 'Wi-Fi optimisation for smart devices'] },

  { s: 'smart-tv-setup', cat: 'Other Services', icon: '📺', t: 'Smart TV Setup',
    d: 'We have your TV fully ready in a single visit — Wi-Fi, streaming accounts, free-to-air channels, soundbar connected.',
    i: ['New Smart TV complete setup', 'Netflix, Stan, Disney+, Amazon Prime, Apple TV+', 'Free-to-air channel tuning', 'Soundbar and home theatre connection', 'HDMI devices — set-top box, gaming console', 'Wi-Fi and streaming optimisation', 'Remote control pairing', 'Firmware updates'] },

  { s: 'tv-wall-mounting', cat: 'Other Services', icon: '🖼️', t: 'TV Wall Mounting',
    d: 'We mount safely on brick, plaster and timber walls with the right bracket, and conceal cables neatly.',
    i: ['All TV sizes from 32" to 85" and larger', 'Brick, plaster, rendered and timber stud walls', 'Flat, tilting and full-motion brackets', 'Bracket supply or install yours', 'Cable concealment — in-wall or surface', 'HDMI device connection', 'Aerial and streaming connection', 'Above fireplace mounting'] },

  { s: 'parental-controls', cat: 'Other Services', icon: '👪', t: 'Parental Controls Setup',
    d: 'Router-level filtering affects every device in your home. Plus individual controls on computers, phones and tablets.',
    i: ['Router-level content filtering', 'Windows and Mac parental controls', 'iPhone Screen Time restrictions', 'Android parental controls and Family Link', 'App purchase restrictions', 'Safe search enforcement', 'Screen time limits and schedules', 'Location sharing setup'] },

  { s: 'digital-security-check', cat: 'Other Services', icon: '🔎', t: 'Digital Security Check',
    d: 'We check your Wi-Fi, computer, email, social media and online banking. Plain-English report with on-the-spot fixes.',
    i: ['Password security audit', 'Data breach check', 'Wi-Fi network security assessment', 'Computer malware and vulnerability scan', 'Social media privacy review', 'Email security check', 'Online banking security review', 'Written report with priority fixes'] },

  // ── Business Services ────────────────────────────────────────
  { s: 'business-it-support', cat: 'Business Services', icon: '🏢', t: 'Business IT Support',
    d: 'Responsive affordable IT support for Melbourne small businesses. No lock-in contracts. Pay for what you need.',
    i: ['Priority helpdesk — fast response', 'Same-day onsite across Melbourne West and North', 'Network setup and management', 'Microsoft 365 administration', 'Cybersecurity — antivirus, firewall, backups', 'Server setup and maintenance', 'Staff IT training', 'Hardware procurement'] },

  { s: 'managed-it-services', cat: 'Business Services', icon: '⚙️', t: 'Managed IT Services',
    d: '24/7 monitoring, proactive maintenance and fast issue resolution. Far more cost-effective than emergency repairs.',
    i: ['24/7 system monitoring and alerting', 'Proactive issue resolution', 'Patch management and security updates', 'Backup monitoring and verification', 'Security threat detection', 'Monthly IT health reports', 'Dedicated account manager', 'Predictable monthly pricing'] },

  { s: 'small-business-it', cat: 'Business Services', icon: '🏪', t: 'Small Business IT Support',
    d: 'Flexible IT support that grows with your business. Pay per visit or choose a regular monthly plan.',
    i: ['No lock-in — pay per visit or monthly', 'Microsoft 365 setup and management', 'Business email setup', 'MYOB, Xero and QuickBooks', 'Point of sale system support', 'Staff device setup', 'Office Wi-Fi and network setup', 'Cybersecurity for small business'] },

  { s: 'cloud-services', cat: 'Business Services', icon: '☁️', t: 'Cloud Services & Microsoft 365',
    d: 'We handle the entire cloud setup — creating accounts, migrating emails and files, and training your team.',
    i: ['Microsoft 365 setup and administration', 'Google Workspace setup', 'Exchange email migration', 'OneDrive and SharePoint setup', 'Microsoft Teams configuration', 'Cloud backup setup', 'Remote work setup', 'Ongoing licence management'] },
];

// ─────────────────────────────────────────────────────────────────
//  SECTION 7 — SHARED HTML COMPONENTS
// ─────────────────────────────────────────────────────────────────

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&family=Lato:wght@400;700&display=swap" rel="stylesheet">`;

const TAWK = (TAWK_PROPERTY_ID && TAWK_PROPERTY_ID !== 'YOUR_PROPERTY_ID_HERE') ? `
<script defer>
var Tawk_API=Tawk_API||{},Tawk_LoadStart=new Date();
(function(){var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;s1.src='https://embed.tawk.to/${TAWK_PROPERTY_ID}/default';
s1.charset='UTF-8';s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);})();
<\/script>` : '';

const HEAD = (title, desc, canonical, extra = '') => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE.url}${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE.url}${canonical}">
<meta property="og:image" content="${SITE.logo}">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><text y='28' font-size='28'>💻</text></svg>">
${FONTS}
${extra}
<style>
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
:root{--or:#ff6b2b;--od:#e55520;--ol:#fff4ef;--dk:#0d0d14;--mi:#5a5a72;--lt:#f5f5f8;--bl:#e2e2ec;--gn:#22c55e}
body{font-family:'Lato',sans-serif;color:var(--dk);line-height:1.65;overflow-x:hidden;background:#fff}
img{max-width:100%;display:block}
a{text-decoration:none;color:inherit}
h1,h2,h3,h4{font-family:'Poppins',sans-serif;font-weight:700;line-height:1.2}
/* Top info bar */
.topbar{background:var(--dk);padding:.38rem 5%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.4rem}
.topbar span,.topbar a{font-size:.7rem;color:rgba(255,255,255,.38)}
.topbar a:hover{color:#fff}
/* Nav */
.nav{position:sticky;top:0;z-index:900;background:rgba(255,255,255,.97);backdrop-filter:blur(10px);border-bottom:1.5px solid var(--bl);display:flex;align-items:center;justify-content:space-between;padding:0 5%;height:62px;box-shadow:0 2px 10px rgba(0,0,0,.06)}
.nav-logo img{height:36px;width:auto}
.nl{display:flex;list-style:none;align-items:center;gap:.05rem}
.nl>li{position:relative}
.nl>li>a{font-size:.82rem;font-weight:700;color:#333;padding:.5rem .7rem;display:block;border-bottom:2.5px solid transparent;transition:color .2s,border-color .2s;white-space:nowrap}
.nl>li>a:hover,.nl>li>a.on{color:var(--or);border-color:var(--or)}
.nl>li:hover .drop{opacity:1;visibility:visible;transform:translateY(0)}
.drop{position:absolute;top:calc(100% + 2px);left:0;width:215px;background:#fff;border:1.5px solid var(--bl);border-radius:10px;box-shadow:0 8px 32px rgba(0,0,0,.11);padding:.4rem 0;z-index:999;opacity:0;visibility:hidden;transform:translateY(-6px);transition:all .18s ease;max-height:70vh;overflow-y:auto}
.drop a{display:block;padding:.42rem .9rem;font-size:.79rem;color:#444;font-weight:600;transition:background .12s}
.drop a:hover{background:var(--ol);color:var(--or)}
.nav-r{display:flex;gap:.45rem;align-items:center}
/* Hamburger */
.ham{display:none;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:8px}
.ham span{display:block;width:22px;height:2px;background:var(--dk);border-radius:2px;transition:.3s}
/* Mobile menu */
.mob{display:none;position:fixed;top:62px;left:0;right:0;bottom:0;background:#fff;padding:1rem 5% 5rem;flex-direction:column;z-index:800;overflow-y:auto}
.mob a{font-weight:700;color:var(--dk);padding:.7rem 0;border-bottom:1px solid var(--bl);display:block;font-size:.9rem}
.mob a.sub-link{font-weight:400;color:var(--mi);padding:.38rem 0 .38rem 1rem;font-size:.8rem;border-bottom:1px dashed #eee}
.mob.open{display:flex}
/* Mobile sticky call bar */
.mob-call{display:none;position:fixed;bottom:0;left:0;right:0;background:var(--or);color:#fff;text-align:center;padding:1rem;font-weight:700;font-size:1rem;z-index:9999;box-shadow:0 -3px 16px rgba(255,107,43,.4)}
/* Buttons */
.btn{display:inline-flex;align-items:center;gap:.35rem;padding:.7rem 1.3rem;border-radius:8px;font-family:'Lato',sans-serif;font-size:.88rem;font-weight:700;cursor:pointer;border:2px solid transparent;transition:all .2s;white-space:nowrap}
.btn-or{background:var(--or);color:#fff;border-color:var(--or)}
.btn-or:hover{background:var(--od);transform:translateY(-2px);box-shadow:0 8px 20px rgba(255,107,43,.3)}
.btn-dk{background:var(--dk);color:#fff}
.btn-dk:hover{background:#000;transform:translateY(-2px)}
.btn-out{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}
.btn-out:hover{border-color:#fff}
.btn-lg{padding:.95rem 1.75rem;font-size:.93rem}
.btn-full{width:100%;justify-content:center}
/* Layout */
.sec{padding:4rem 5%}
.con{max-width:1120px;margin:0 auto;padding:0 4%}
.center{text-align:center}
.label{font-size:.67rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--or);margin-bottom:.45rem;display:block}
.h2{font-size:clamp(1.55rem,2.8vw,2.4rem);margin-bottom:.8rem;letter-spacing:-.02em}
.lead{color:var(--mi);max-width:560px;line-height:1.75;margin-bottom:1.8rem;font-size:.92rem}
.center .lead{margin-left:auto;margin-right:auto}
/* Hero */
.hero{background:var(--dk);padding:3.8rem 5% 4.8rem;position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 65% 50%,rgba(255,107,43,.13) 0%,transparent 70%)}
.hero .con{position:relative}
.hero h1{font-size:clamp(1.75rem,4.2vw,3rem);color:#fff;margin-bottom:.8rem;letter-spacing:-.025em;line-height:1.12;max-width:780px}
.hero h1 em{color:var(--or);font-style:normal}
.hero p{color:rgba(255,255,255,.6);max-width:600px;font-size:.93rem;margin-bottom:1.5rem;line-height:1.75}
.pills{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1.8rem}
.pill{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:rgba(255,255,255,.78);font-size:.73rem;font-weight:700;padding:.26rem .78rem;border-radius:100px}
.hero-btns{display:flex;gap:.9rem;flex-wrap:wrap}
/* Orange bar */
.obar{background:var(--or);padding:.65rem 5%;display:flex;justify-content:center;gap:1.8rem;flex-wrap:wrap}
.obar-item{color:#fff;font-size:.77rem;font-weight:700;display:flex;align-items:center;gap:.35rem}
/* Grids */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:start}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:1.15rem}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
/* Cards */
.card{background:#fff;border:1.5px solid var(--bl);border-radius:12px;padding:1.5rem;transition:all .2s}
.card:hover{box-shadow:0 4px 24px rgba(0,0,0,.09);transform:translateY(-4px);border-color:var(--or)}
.card-ico{width:42px;height:42px;background:var(--ol);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;margin-bottom:.8rem}
/* Checklist */
.cl{list-style:none;display:flex;flex-direction:column;gap:.35rem;margin:.8rem 0 1.2rem}
.cl li{display:flex;align-items:flex-start;gap:.45rem;font-size:.87rem;color:#444}
.cl li::before{content:"✓";color:var(--gn);font-weight:700;flex-shrink:0;margin-top:1px}
/* Feature rows */
.fi{display:flex;gap:.85rem;align-items:flex-start;padding:.85rem .95rem;border-radius:10px;border:1.5px solid var(--bl);margin-bottom:.65rem;transition:all .2s}
.fi:hover{border-color:var(--or);background:var(--ol)}
.fi-ico{width:36px;height:36px;background:var(--or);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:.9rem;flex-shrink:0}
.fi h4{font-size:.88rem;margin-bottom:.12rem}
.fi p{font-size:.8rem;color:var(--mi);line-height:1.6}
/* Pricing box */
.px{background:var(--lt);border-radius:14px;padding:1.5rem}
.px h3{font-size:.98rem;margin-bottom:.85rem}
.px-row{background:#fff;border:1.5px solid var(--bl);border-radius:10px;padding:.82rem .95rem;display:flex;justify-content:space-between;align-items:center;margin-bottom:.6rem}
.px-row.hi{border-color:var(--or)}
.px-label{font-weight:700;font-size:.86rem;margin-bottom:.1rem}
.px-sub{font-size:.72rem;color:var(--mi)}
.px-rate{font-family:'Poppins',sans-serif;font-size:1.35rem;font-weight:700;color:var(--or)}
.px-rate small{font-size:.68rem;color:var(--mi);font-family:'Lato',sans-serif;font-weight:400}
.px-note{font-size:.7rem;color:var(--mi);text-align:center;margin-top:.4rem}
.px-cta{background:var(--or);border-radius:9px;padding:.8rem;text-align:center;margin-top:.8rem}
.px-cta p{color:#fff;font-weight:700;font-size:.8rem;margin-bottom:.18rem}
.px-cta a{color:#fff;font-size:.95rem;font-weight:700}
/* Reviews */
.rv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.15rem}
.rv-card{background:var(--lt);border-radius:12px;padding:1.35rem}
.stars{color:var(--or);font-size:.85rem;margin-bottom:.6rem;letter-spacing:2px}
.rv-card p{font-size:.82rem;color:var(--mi);line-height:1.7;font-style:italic;margin-bottom:.75rem}
.rv-name{font-weight:700;font-size:.78rem}
.rv-loc{font-size:.68rem;color:var(--mi)}
/* Steps */
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:1.4rem;max-width:880px;margin:0 auto}
.step{text-align:center;padding:1.2rem .8rem}
.step-n{width:48px;height:48px;background:var(--or);color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-size:1.15rem;font-weight:700;margin:0 auto .8rem;box-shadow:0 4px 14px rgba(255,107,43,.35)}
.step h4{font-size:.86rem;color:#fff;margin-bottom:.2rem}
.step p{font-size:.76rem;color:rgba(255,255,255,.42);line-height:1.6}
/* Suburb grid */
.sg{display:grid;grid-template-columns:repeat(4,1fr);gap:.8rem}
.sc{background:#fff;border:1.5px solid var(--bl);border-radius:12px;padding:.95rem;transition:all .2s;display:block}
.sc:hover{border-color:var(--or);box-shadow:0 4px 18px rgba(255,107,43,.1);transform:translateY(-3px)}
.sc h4{font-size:.86rem;margin-bottom:.04rem}
.sc-pc{font-size:.62rem;color:var(--mi);margin-bottom:.25rem}
.sc-more{font-size:.69rem;font-weight:700;color:var(--or)}
/* Contact form */
.form-wrap{background:#fff;border:1.5px solid var(--bl);border-radius:12px;padding:1.75rem;box-shadow:0 4px 24px rgba(0,0,0,.07)}
.form-wrap h3{font-size:1.3rem;margin-bottom:.22rem}
.form-wrap .sub{margin-bottom:.95rem}
.fg{margin-bottom:.68rem}
.fg label{display:block;font-size:.68rem;font-weight:700;margin-bottom:.18rem;color:#555;text-transform:uppercase;letter-spacing:.4px}
.fg input,.fg select,.fg textarea{width:100%;padding:.68rem .88rem;border:1.5px solid var(--bl);border-radius:8px;font-family:'Lato',sans-serif;font-size:.97rem;color:var(--dk);background:#fff;transition:border-color .2s;-webkit-appearance:none}
.fg input:focus,.fg select:focus,.fg textarea:focus{outline:none;border-color:var(--or);box-shadow:0 0 0 3px rgba(255,107,43,.1)}
.fg textarea{resize:vertical;min-height:84px}
.fg2{display:grid;grid-template-columns:1fr 1fr;gap:.65rem}
.form-note{font-size:.68rem;color:var(--mi);text-align:center;margin-top:.4rem}
.fmsg{padding:.65rem 1rem;border-radius:8px;font-weight:700;font-size:.83rem;margin-bottom:.5rem;display:none}
.fmsg.ok{background:#dcfce7;color:#15803d;border:1.5px solid #86efac}
.fmsg.err{background:#fee2e2;color:#dc2626;border:1.5px solid #fca5a5}
/* Pricing page */
.pg{display:grid;grid-template-columns:repeat(2,1fr);gap:1.15rem;max-width:660px;margin:0 auto}
.pc{border:2px solid var(--bl);border-radius:12px;padding:1.75rem;text-align:center;background:#fff}
.pc.hi{border-color:var(--or);box-shadow:0 8px 32px rgba(255,107,43,.12)}
.pc h4{font-size:.98rem;margin-bottom:.45rem}
.pc-rate{font-family:'Poppins',sans-serif;font-size:2.3rem;font-weight:700;color:var(--or);line-height:1;margin:.18rem 0 .08rem}
.pc-rate span{font-size:.82rem;color:var(--mi);font-family:'Lato',sans-serif;font-weight:400}
.pc>p{font-size:.8rem;color:var(--mi);margin-bottom:1rem}
/* CTA band */
.cta{background:linear-gradient(135deg,var(--dk) 0%,#1a1a24 100%);padding:4rem 5%;text-align:center;position:relative;overflow:hidden}
.cta::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 55% 70% at 50% 50%,rgba(255,107,43,.1) 0%,transparent 70%)}
.cta h2{font-size:clamp(1.55rem,2.8vw,2.4rem);color:#fff;margin-bottom:.75rem;position:relative}
.cta p{color:rgba(255,255,255,.5);max-width:480px;margin:0 auto 1.75rem;position:relative;font-size:.9rem;line-height:1.7}
.cta-btns{display:flex;gap:.9rem;justify-content:center;flex-wrap:wrap;position:relative}
/* FAQ */
.faq-item{border-bottom:1.5px solid var(--bl)}
.faq-q{display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-weight:700;font-size:.87rem;color:var(--dk);gap:1rem;padding:.85rem 0;user-select:none}
.faq-icon{color:var(--or);transition:transform .3s;font-size:1.1rem;flex-shrink:0;font-style:normal}
.faq-a{max-height:0;overflow:hidden;transition:max-height .35s ease,padding .3s;font-size:.84rem;color:var(--mi);line-height:1.78}
.faq-item.open .faq-a{max-height:300px;padding-bottom:.75rem}
.faq-item.open .faq-icon{transform:rotate(45deg)}
/* Footer */
.footer{background:var(--dk);padding:3.2rem 5% 1.6rem}
.ft-g{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr 1fr;gap:1.6rem;margin-bottom:1.8rem}
.ft-brand img{height:30px;filter:brightness(0) invert(1);margin-bottom:.75rem}
.ft-brand p{font-size:.76rem;color:rgba(255,255,255,.28);line-height:1.7;max-width:210px}
.ft-col h4{font-size:.82rem;color:#fff;margin-bottom:.65rem;font-weight:700}
.ft-col ul{list-style:none}
.ft-col ul li{margin-bottom:.28rem}
.ft-col ul a{font-size:.74rem;color:rgba(255,255,255,.3);transition:color .2s}
.ft-col ul a:hover{color:#fff}
.ft-ci{display:flex;align-items:flex-start;gap:.4rem;margin-bottom:.42rem;font-size:.74rem}
.ft-ci .ico{color:var(--or);flex-shrink:0}
.ft-ci a,.ft-ci span{color:rgba(255,255,255,.36)}
.ft-ci a:hover{color:#fff}
.ft-suburbs{margin-bottom:.55rem}
.ft-suburbs-title{font-size:.58rem;color:rgba(255,255,255,.18);text-transform:uppercase;letter-spacing:1px;margin-bottom:.15rem}
.ft-suburbs-list{font-size:.67rem;color:rgba(255,255,255,.22)}
.ft-suburbs-list a{color:rgba(255,255,255,.22)}
.ft-suburbs-list a:hover{color:#fff}
.ft-bot{border-top:1px solid rgba(255,255,255,.06);padding-top:1.1rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.7rem;font-size:.71rem;color:rgba(255,255,255,.2)}
.ft-bot a{color:rgba(255,255,255,.25)}
.ft-bot a:hover{color:#fff}
.ft-links{display:flex;gap:1.3rem}
/* Scroll reveal */
.rv{opacity:0;transform:translateY(16px);transition:opacity .5s ease,transform .5s ease}
.rv.in{opacity:1;transform:none}
/* ── Responsive ── */
@media(max-width:1080px){.ft-g{grid-template-columns:1fr 1fr 1fr}}
@media(max-width:900px){.g3{grid-template-columns:1fr 1fr}.g2{grid-template-columns:1fr;gap:2rem}.rv-grid{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr 1fr}.sg{grid-template-columns:1fr 1fr}.ft-g{grid-template-columns:1fr 1fr}.drop{display:none!important}}
@media(max-width:768px){
  body{padding-bottom:62px}
  .topbar{display:none}
  .nav{height:56px;padding:0 4%}
  .nl{display:none}
  .nav-r .btn-dk{display:none}
  .ham{display:flex}
  .mob-call{display:block}
  .hero{padding:2.4rem 4% 3rem}
  .hero h1{font-size:clamp(1.4rem,6.5vw,1.95rem)}
  .hero-btns{flex-direction:column}
  .hero-btns .btn{width:100%;justify-content:center;padding:1rem}
  .sec{padding:2.6rem 4%}
  .obar{gap:.7rem;padding:.6rem 4%}
  .g3{grid-template-columns:1fr}
  .g4{grid-template-columns:1fr 1fr}
  .rv-grid{grid-template-columns:1fr}
  .steps{grid-template-columns:1fr 1fr}
  .sg{grid-template-columns:1fr 1fr}
  .pg{grid-template-columns:1fr}
  .fg2{grid-template-columns:1fr}
  .cta-btns{flex-direction:column;align-items:center}
  .cta-btns .btn{width:100%;max-width:310px}
  .h2{font-size:clamp(1.3rem,5.5vw,1.85rem)}
  .cta{padding:2.8rem 4%}
  .ft-g{grid-template-columns:1fr 1fr;gap:1.3rem}
}
@media(max-width:480px){.g4{grid-template-columns:1fr}.sg{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr}.ft-g{grid-template-columns:1fr}}
</style>
</head>
<body>`;

const FOOT_JS = `<script>
// Menu toggle
function openMenu(){
  var m=document.getElementById('mob');
  var spans=document.querySelector('.ham').querySelectorAll('span');
  var open=m.classList.toggle('open');
  spans[0].style.transform=open?'translateY(7px) rotate(45deg)':'';
  spans[1].style.opacity=open?'0':'1';
  spans[2].style.transform=open?'translateY(-7px) rotate(-45deg)':'';
}
document.querySelectorAll('#mob a').forEach(function(a){
  a.addEventListener('click',function(){document.getElementById('mob').classList.remove('open');});
});
// FAQ accordion
document.querySelectorAll('.faq-q').forEach(function(q){
  q.addEventListener('click',function(){
    var item=q.closest('.faq-item');
    var wasOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');});
    if(!wasOpen) item.classList.add('open');
  });
});
// Scroll reveal
var observer=new IntersectionObserver(function(entries){
  entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target);}});
},{threshold:.06});
document.querySelectorAll('.rv').forEach(function(el){observer.observe(el);});
// Contact form
var form=document.getElementById('ccForm');
if(form){
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    var btn=form.querySelector('[type=submit]');
    var msg=document.getElementById('ccMsg');
    var orig=btn.innerHTML;
    btn.innerHTML='Sending…';btn.disabled=true;
    if(msg)msg.style.display='none';
    try{
      var data={};
      new FormData(form).forEach(function(v,k){data[k]=v;});
      data.page=window.location.pathname;
      var res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      var json=await res.json();
      if(json.success){
        if(msg){msg.className='fmsg ok';msg.textContent='Thanks! We will call you back shortly.';msg.style.display='block';}
        form.reset();
        btn.innerHTML='Sent ✓';btn.style.background='#22c55e';btn.style.borderColor='#22c55e';
        setTimeout(function(){btn.innerHTML=orig;btn.style.cssText='';btn.disabled=false;},6000);
      } else throw new Error();
    }catch(err){
      if(msg){msg.className='fmsg err';msg.textContent='Could not send — please call us directly on ${SITE.phone}';msg.style.display='block';}
      btn.innerHTML=orig;btn.disabled=false;
    }
  });
}
<\/script>
${TAWK}
</body></html>`;

// ─────────────────────────────────────────────────────────────────
// NAV component
// ─────────────────────────────────────────────────────────────────
const NAV = (active = '') => {
  const links = [
    ['/', 'Home'], ['/services', 'Services'], ['/personal', 'Personal'],
    ['/business', 'Business'], ['/areas', 'Areas'], ['/contact', 'Contact'],
  ];
  const svcDrop = SVCS.map(s => `<a href="/services/${s.s}">${s.icon} ${s.t}</a>`).join('');
  return `
<div class="topbar">
  <span>${SITE.area} &mdash; 140+ Suburbs</span>
  <div style="display:flex;gap:1.1rem">
    <a href="tel:${SITE.phone}">${SITE.phone}</a>
    <a href="mailto:${SITE.email}">${SITE.email}</a>
  </div>
</div>
<nav class="nav">
  <a href="/" class="nav-logo"><img src="${SITE.logo}" alt="${SITE.name}" width="150" height="36" loading="eager"></a>
  <ul class="nl">
    ${links.map(([href, label]) => `
    <li>
      ${href === '/services'
        ? `<a href="/services"${active === '/services' ? ' class="on"' : ''}>Services &#9660;</a><div class="drop">${svcDrop}</div>`
        : `<a href="${href}"${active === href ? ' class="on"' : ''}>${label}</a>`
      }
    </li>`).join('')}
  </ul>
  <div class="nav-r">
    <a href="tel:${SITE.phone}" class="btn btn-or" style="padding:.5rem 1rem;font-size:.8rem">📞 Call Now</a>
    <a href="/contact" class="btn btn-dk" style="padding:.5rem 1rem;font-size:.8rem">Free Quote</a>
  </div>
  <button class="ham" onclick="openMenu()" aria-label="Menu"><span></span><span></span><span></span></button>
</nav>
<div class="mob" id="mob">
  ${links.map(([href, label]) =>
    `<a href="${href}">${label}</a>` +
    (href === '/services' ? SVCS.map(s => `<a href="/services/${s.s}" class="sub-link">${s.icon} ${s.t}</a>`).join('') : '')
  ).join('')}
  <a href="tel:${SITE.phone}" style="color:var(--or);font-size:1rem;margin-top:.5rem;border-bottom:none">📞 ${SITE.phone}</a>
  <a href="/contact" class="btn btn-or btn-full" style="margin-top:.75rem">Get a Free Quote</a>
</div>
<a class="mob-call" href="tel:${SITE.phone}">📞 Call Now &mdash; ${SITE.phone}</a>`;
};

// ─────────────────────────────────────────────────────────────────
// FOOTER component
// ─────────────────────────────────────────────────────────────────
const FOOTER = () => {
  const wLinks = WEST.slice(0, 18).map(s => `<a href="/areas/${slug(s.n)}">${s.n}</a>`).join(' &middot; ');
  const nLinks = NORTH.slice(0, 18).map(s => `<a href="/areas/${slug(s.n)}">${s.n}</a>`).join(' &middot; ');
  return `
<footer class="footer">
  <div class="con">
    <div class="ft-g">
      <div class="ft-brand">
        <img src="${SITE.logo}" alt="${SITE.name}" loading="lazy">
        <p>Melbourne&rsquo;s most affordable computer repairs and tech support &mdash; western and northern suburbs. No Fix, No Fee guaranteed.</p>
      </div>
      <div class="ft-col"><h4>Repairs</h4><ul>${SVCS.filter(s=>s.cat==='Computer Support').slice(0,7).map(s=>`<li><a href="/services/${s.s}">${s.t}</a></li>`).join('')}</ul></div>
      <div class="ft-col"><h4>Setup &amp; Wi-Fi</h4><ul>${SVCS.filter(s=>['Mobile & Tablets','Wi-Fi & Network','Other Services'].includes(s.cat)).slice(0,7).map(s=>`<li><a href="/services/${s.s}">${s.t}</a></li>`).join('')}</ul></div>
      <div class="ft-col"><h4>Business</h4><ul>${SVCS.filter(s=>s.cat==='Business Services').map(s=>`<li><a href="/services/${s.s}">${s.t}</a></li>`).join('')}<li><a href="/personal">Home Users</a></li></ul></div>
      <div class="ft-col"><h4>Contact</h4>
        <div class="ft-ci"><span class="ico">📞</span><a href="tel:${SITE.phone}">${SITE.phone}</a></div>
        <div class="ft-ci"><span class="ico">✉</span><a href="mailto:${SITE.email}">${SITE.email}</a></div>
        <div class="ft-ci"><span class="ico">📍</span><span>Melbourne West &amp; North</span></div>
        <div class="ft-ci"><span class="ico">🕐</span><span>${SITE.hours}</span></div>
        <a href="/contact" class="btn btn-or btn-full" style="margin-top:.85rem;padding:.62rem 1rem;font-size:.8rem">Get Free Quote &rarr;</a>
      </div>
    </div>
    <div class="ft-suburbs"><p class="ft-suburbs-title">Western Suburbs</p><p class="ft-suburbs-list">${wLinks} &middot; <a href="/areas">view all &rarr;</a></p></div>
    <div class="ft-suburbs" style="margin-top:.4rem"><p class="ft-suburbs-title">Northern Suburbs</p><p class="ft-suburbs-list">${nLinks} &middot; <a href="/areas">view all &rarr;</a></p></div>
    <div class="ft-bot">
      <p>&copy; ${new Date().getFullYear()} Computer Crew. All rights reserved. Melbourne VIC Australia.</p>
      <div class="ft-links"><a href="/contact">Privacy Policy</a><a href="/contact">Terms of Service</a></div>
    </div>
  </div>
</footer>`;
};

// ─────────────────────────────────────────────────────────────────
// PRICING BOX component
// ─────────────────────────────────────────────────────────────────
const PRICING_BOX = () => `
<div class="px">
  <h3>Our Pricing</h3>
  <div class="px-row">
    <div><p class="px-label">${PRICE.remote.label}</p><p class="px-sub">${PRICE.remote.note}</p></div>
    <div class="px-rate">${PRICE.remote.rate}<small>${PRICE.remote.unit}</small></div>
  </div>
  <div class="px-row hi">
    <div><p class="px-label">${PRICE.onsite.label}</p><p class="px-sub">${PRICE.onsite.note}</p></div>
    <div class="px-rate">${PRICE.onsite.rate}<small>${PRICE.onsite.unit}</small></div>
  </div>
  <p class="px-note">No call-out fee &middot; No minimum &middot; Billed per 15 minutes worked</p>
  <div class="px-cta"><p>Free phone consultation &mdash; always</p><a href="tel:${SITE.phone}">${SITE.phone}</a></div>
</div>`;

// ─────────────────────────────────────────────────────────────────
// CONTACT FORM component
// ─────────────────────────────────────────────────────────────────
const FORM = () => `
<div class="form-wrap">
  <h3>Get a Free Quote</h3>
  <p class="sub" style="font-size:.83rem;color:var(--mi);margin-bottom:.95rem">A technician calls back within 30 minutes.</p>
  <div id="ccMsg" class="fmsg"></div>
  <form id="ccForm" novalidate>
    <div class="fg"><label>Your Name</label><input type="text" name="name" placeholder="John Smith" autocomplete="name"></div>
    <div class="fg2">
      <div class="fg"><label>Phone *</label><input type="tel" name="phone" placeholder="+61 4XX XXX XXX" required autocomplete="tel"></div>
      <div class="fg"><label>Email</label><input type="email" name="email" placeholder="you@email.com" autocomplete="email"></div>
    </div>
    <div class="fg"><label>Service Needed</label>
      <select name="service">
        <option value="">Select service&hellip;</option>
        ${SVCS.map(s => `<option value="${s.s}">${s.t}</option>`).join('')}
        <option value="other">Other / Not sure</option>
      </select>
    </div>
    <div class="fg"><label>Your Suburb</label><input type="text" name="suburb" placeholder="e.g. Footscray" autocomplete="address-level2"></div>
    <div class="fg"><label>Tell us more</label><textarea name="message" placeholder="Briefly describe your tech problem&hellip;"></textarea></div>
    <button type="submit" class="btn btn-or btn-full btn-lg">Send Request &rarr;</button>
    <p class="form-note">No Fix, No Fee &middot; Same-day service &middot; 14-Day Guarantee</p>
  </form>
</div>`;

// ─────────────────────────────────────────────────────────────────
// REVIEWS component
// ─────────────────────────────────────────────────────────────────
const REVIEWS = `
<div class="rv-grid">
  <div class="rv-card rv"><div class="stars">★★★★★</div><p>"Same-day visit to Hoppers Crossing. Fixed my slow PC in 45 minutes. The 15-minute billing was incredibly fair — I only paid for time actually worked."</p><div class="rv-name">Sarah M.</div><div class="rv-loc">Hoppers Crossing</div></div>
  <div class="rv-card rv"><div class="stars">★★★★★</div><p>"Set up our entire office network, Microsoft 365 and all printers in Broadmeadows. Professional, fast and much cheaper than any other IT company we tried."</p><div class="rv-name">James T.</div><div class="rv-loc">Business Owner, Broadmeadows</div></div>
  <div class="rv-card rv"><div class="stars">★★★★★</div><p>"My Mac completely died in Tarneit — same-day visit, all data recovered. Also mounted our TV and set up the smart home system. Absolutely brilliant."</p><div class="rv-name">Priya K.</div><div class="rv-loc">Tarneit</div></div>
  <div class="rv-card rv"><div class="stars">★★★★★</div><p>"Came out to help my mum in Craigieburn — set up her iPad, email and FaceTime. So patient and kind. She can now video call the grandkids every day."</p><div class="rv-name">David R.</div><div class="rv-loc">Craigieburn</div></div>
  <div class="rv-card rv"><div class="stars">★★★★★</div><p>"Removed a horrible virus from my laptop in Sunshine in under an hour and set up proper antivirus protection. No fuss, no jargon. Highly recommend."</p><div class="rv-name">Angela C.</div><div class="rv-loc">Sunshine</div></div>
  <div class="rv-card rv"><div class="stars">★★★★★</div><p>"Set up our whole smart home — Google Home, Philips Hue lights, Ring doorbell, all connected. Everything works perfectly first time. Worth every cent."</p><div class="rv-name">Mark &amp; Lisa</div><div class="rv-loc">Point Cook</div></div>
</div>`;


// ═════════════════════════════════════════════════════════════════
//  PAGE BUILDERS
// ═════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────
// HOME PAGE
// ─────────────────────────────────────────────────────────────────
function buildHome() {
  const schema = JSON.stringify({
    "@context": "https://schema.org", "@type": "LocalBusiness",
    name: SITE.name, telephone: SITE.phone, email: SITE.email,
    url: SITE.url, image: SITE.logo, priceRange: "$",
    address: { "@type": "PostalAddress", addressLocality: "Melbourne", addressRegion: "VIC", addressCountry: "AU" },
    openingHours: ["Mo-Sa 08:00-19:00"],
  });
  const svcCards = SVCS.map(s => `
    <div class="card rv">
      <div class="card-ico">${s.icon}</div>
      <h3 style="font-size:.93rem;margin-bottom:.3rem">${s.t}</h3>
      <p style="font-size:.8rem;color:var(--mi);line-height:1.6;margin-bottom:.7rem">${s.d}</p>
      <a href="/services/${s.s}" style="font-size:.76rem;font-weight:700;color:var(--or)">Learn more &rarr;</a>
    </div>`).join('');

  const html = HEAD(
    `Computer Repairs Melbourne — Same Day | ${SITE.name}`,
    `Melbourne's most affordable computer repairs and tech support. Remote ${PRICE.remote.rate}/15min, onsite ${PRICE.onsite.rate}/15min. No Fix No Fee. Same-day across 140+ western and northern suburbs.`,
    '/',
    `<script type="application/ld+json">${schema}<\/script>`
  ) + NAV('/') + `
<section class="hero">
  <div class="con">
    <span class="label">Melbourne's Most Affordable IT Support</span>
    <h1>Fast, Affordable <em>Computer Repairs</em><br>&amp; Tech Support in Melbourne</h1>
    <p>Remote support from <strong style="color:#fff">${PRICE.remote.rate}/15min</strong>. Onsite visits from <strong style="color:#fff">${PRICE.onsite.rate}/15min</strong>. Same-day across 140+ Melbourne suburbs. No Fix, No Fee &mdash; guaranteed.</p>
    <div class="pills">
      <span class="pill">✓ No Fix, No Fee</span><span class="pill">✓ Same-Day Service</span>
      <span class="pill">✓ 14-Day Guarantee</span><span class="pill">✓ 140+ Suburbs</span>
      <span class="pill">✓ All Brands</span><span class="pill">✓ Free Phone Quote</span>
    </div>
    <div class="hero-btns">
      <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 Call Now &mdash; Free Quote</a>
      <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
    </div>
  </div>
</section>
<div class="obar">
  <span class="obar-item">⚡ Same-Day Service</span>
  <span class="obar-item">🛡 No Fix, No Fee</span>
  <span class="obar-item">✓ 14-Day Guarantee</span>
  <span class="obar-item">📍 140+ Suburbs</span>
  <span class="obar-item">💬 Free Phone Consultation</span>
</div>

<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="center">
      <span class="label">All Services</span>
      <h2 class="h2">Complete Tech Support for Home &amp; Business</h2>
      <p class="lead">From computer repairs to smart home setup — we fix, install and support everything. All suburbs, all devices, all brands.</p>
    </div>
    <div class="g4">${svcCards}</div>
    <div class="center" style="margin-top:2rem"><a href="/services" class="btn btn-or btn-lg">View All Services &rarr;</a></div>
  </div>
</section>

<section class="sec" style="background:var(--dk)">
  <div class="con">
    <div class="center"><span class="label">How It Works</span><h2 class="h2" style="color:#fff">Simple, Transparent Service</h2></div>
    <div class="steps">
      <div class="step"><div class="step-n">1</div><h4>Call or Book Online</h4><p>Call ${SITE.phone} or use our form. We confirm within minutes.</p></div>
      <div class="step"><div class="step-n">2</div><h4>We Come to You</h4><p>A technician arrives at your home or office — usually same day.</p></div>
      <div class="step"><div class="step-n">3</div><h4>Problem Diagnosed</h4><p>We diagnose the issue and give a clear upfront quote. No surprises.</p></div>
      <div class="step"><div class="step-n">4</div><h4>Fixed &amp; Guaranteed</h4><p>We fix it. You pay only for time worked. 14-day guarantee included.</p></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <span class="label">Our Pricing</span>
        <h2 class="h2">Fair, Transparent Pricing</h2>
        <p style="color:var(--mi);line-height:1.75;margin-bottom:1.5rem">We bill in 15-minute increments — you only pay for the exact time worked. No hidden fees, no call-out charges, no minimum hours.</p>
        <div class="fi"><div class="fi-ico">🛡</div><div><h4>No Fix, No Fee</h4><p>If we can't fix your problem, you pay absolutely nothing.</p></div></div>
        <div class="fi"><div class="fi-ico">✓</div><div><h4>14-Day Work Guarantee</h4><p>Same issue returns within 14 days? We fix it again free of charge.</p></div></div>
        <div class="fi"><div class="fi-ico">💲</div><div><h4>Pay Per 15 Minutes</h4><p>Fair billing — a 20-minute fix costs $40–$60, not a full hour minimum.</p></div></div>
      </div>
      <div>${PRICING_BOX()}</div>
    </div>
  </div>
</section>

<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="center"><span class="label">Customer Reviews</span><h2 class="h2">What Melbourne Clients Say</h2></div>
    ${REVIEWS}
  </div>
</section>

<section class="sec">
  <div class="con">
    <div class="center">
      <span class="label">Service Areas</span>
      <h2 class="h2">Covering 140+ Melbourne Suburbs</h2>
      <p class="lead">Onsite visits across western and northern Melbourne. Remote support available Australia-wide.</p>
    </div>
    <div class="sg">
      ${ALL.slice(0, 16).map(s => `
      <a href="/areas/${slug(s.n)}" class="sc rv">
        <p class="sc-pc">${s.p} &middot; ${s.region}</p>
        <h4>${s.n}</h4>
        <p class="sc-more">Computer repairs &rarr;</p>
      </a>`).join('')}
    </div>
    <div class="center" style="margin-top:1.5rem"><a href="/areas" class="btn btn-or btn-lg">View All 140+ Suburbs &rarr;</a></div>
  </div>
</section>

<div class="cta">
  <h2>Need a Technician Today?</h2>
  <p>Same-day service across Melbourne's western and northern suburbs. Call now for a free phone consultation.</p>
  <div class="cta-btns">
    <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 ${SITE.phone}</a>
    <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
  </div>
</div>
` + FOOTER() + FOOT_JS;
  wr(OUT + '/index.html', html);
}

// ─────────────────────────────────────────────────────────────────
// SERVICES INDEX
// ─────────────────────────────────────────────────────────────────
function buildServicesIndex() {
  const cats = {};
  SVCS.forEach(s => { if (!cats[s.cat]) cats[s.cat] = []; cats[s.cat].push(s); });
  const body = Object.entries(cats).map(([cat, svcs]) => `
    <div style="margin-bottom:3rem" class="rv">
      <h2 class="h2">${cat}</h2>
      <div class="g3" style="margin-top:1.1rem">
        ${svcs.map(s => `
        <div class="card">
          <div class="card-ico">${s.icon}</div>
          <h3 style="font-size:.93rem;margin-bottom:.28rem">${s.t}</h3>
          <p style="font-size:.8rem;color:var(--mi);line-height:1.6;margin-bottom:.7rem">${s.d}</p>
          <a href="/services/${s.s}" class="btn btn-or" style="padding:.52rem .95rem;font-size:.79rem">Learn More &rarr;</a>
        </div>`).join('')}
      </div>
    </div>`).join('');

  const html = HEAD(
    `All Services — Computer Repairs Melbourne | ${SITE.name}`,
    `Full list of Computer Crew services across Melbourne. Computer repairs, virus removal, Wi-Fi setup, smart home, business IT. Same-day.`,
    '/services'
  ) + NAV('/services') + `
<section class="hero">
  <div class="con">
    <span class="label">All Services</span>
    <h1>Computer Repair &amp; <em>Tech Support</em> Services</h1>
    <p>Everything from basic repairs to full smart home installations. All suburbs, all devices, all brands. Remote ${PRICE.remote.rate}/15min, onsite ${PRICE.onsite.rate}/15min.</p>
    <div class="hero-btns">
      <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 Call Now</a>
      <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
    </div>
  </div>
</section>
<section class="sec"><div class="con">${body}</div></section>
<div class="cta">
  <h2>Not Sure Which Service You Need?</h2>
  <p>Call us and describe your problem — we'll tell you exactly what's needed and give a free quote.</p>
  <div class="cta-btns">
    <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 ${SITE.phone}</a>
    <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
  </div>
</div>
` + FOOTER() + FOOT_JS;
  wr(OUT + '/services/index.html', html);
}

// ─────────────────────────────────────────────────────────────────
// INDIVIDUAL SERVICE PAGES
// ─────────────────────────────────────────────────────────────────
function buildServicePage(sv) {
  const html = HEAD(
    `${sv.t} Melbourne — Same Day | ${SITE.name}`,
    `Expert ${sv.t.toLowerCase()} in Melbourne. Remote ${PRICE.remote.rate}/15min, onsite ${PRICE.onsite.rate}/15min. No Fix No Fee. Same day.`,
    `/services/${sv.s}`
  ) + NAV('/services') + `
<section style="background:var(--dk);padding:3.2rem 5% 4.2rem;position:relative;overflow:hidden">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 70% at 70% 50%,rgba(255,107,43,.11) 0%,transparent 70%)"></div>
  <div style="position:relative;display:grid;grid-template-columns:1fr 350px;gap:2.2rem;align-items:start;max-width:1120px;margin:0 auto;padding:0 4%">
    <div>
      <span class="label">${sv.cat}</span>
      <h1 style="font-size:clamp(1.55rem,3vw,2.6rem);color:#fff;margin-bottom:.75rem;line-height:1.15">${sv.t} Melbourne</h1>
      <p style="color:rgba(255,255,255,.6);font-size:.91rem;line-height:1.75;margin-bottom:1.4rem">${sv.d}</p>
      <div class="hero-btns">
        <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 Call Now &mdash; Free Quote</a>
        <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
      </div>
    </div>
    <div>${PRICING_BOX()}</div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <span class="label">What We Cover</span>
        <h2 class="h2">What's Included</h2>
        <ul class="cl">${sv.i.map(i => `<li>${i}</li>`).join('')}</ul>
        <div class="fi"><div class="fi-ico">🛡</div><div><h4>No Fix, No Fee</h4><p>If we can't resolve the issue, you pay nothing at all.</p></div></div>
        <div class="fi"><div class="fi-ico">✓</div><div><h4>14-Day Guarantee</h4><p>Same issue within 14 days? We fix it again at no charge.</p></div></div>
        <a href="tel:${SITE.phone}" class="btn btn-or btn-lg" style="margin-top:1.2rem">📞 Call for a Free Quote</a>
      </div>
      <div>${FORM()}</div>
    </div>
  </div>
</section>
<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="center"><span class="label">Reviews</span><h2 class="h2">What Our Clients Say</h2></div>
    ${REVIEWS}
  </div>
</section>
<div class="cta">
  <h2>Book ${sv.t} Today</h2>
  <p>Same-day service across 140+ Melbourne suburbs. No Fix, No Fee guaranteed.</p>
  <div class="cta-btns">
    <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 ${SITE.phone}</a>
    <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
  </div>
</div>
` + FOOTER() + FOOT_JS;
  wr(OUT + `/services/${sv.s}/index.html`, html);
}

// ─────────────────────────────────────────────────────────────────
// SUBURB PAGES (all static — no functions, no 404)
// ─────────────────────────────────────────────────────────────────
function buildSuburbPage(suburb) {
  const { n, p, region } = suburb;
  const nearby = ALL.filter(s => s.region === region && s.n !== n).slice(0, 9);
  const schema = JSON.stringify({
    "@context": "https://schema.org", "@type": "LocalBusiness",
    name: SITE.name, telephone: SITE.phone, url: `${SITE.url}/areas/${slug(n)}`, image: SITE.logo,
    address: { "@type": "PostalAddress", addressLocality: n, addressRegion: "VIC", postalCode: p, addressCountry: "AU" },
  });

  const html = HEAD(
    `Computer Repairs ${n} ${p} — Same Day | ${SITE.name}`,
    `Expert computer repairs and tech support in ${n} ${p}. Same-day onsite from ${PRICE.onsite.rate}/15min. No Fix No Fee. All brands. Call ${SITE.phone}.`,
    `/areas/${slug(n)}`,
    `<script type="application/ld+json">${schema}<\/script>`
  ) + NAV('/areas') + `
<section class="hero">
  <div class="con">
    <span class="label">Melbourne ${region} Suburbs</span>
    <h1>Computer Repairs &amp; Tech Support<br><em>${n} ${p}</em></h1>
    <p>Same-day onsite computer repairs in ${n}. Remote from <strong style="color:#fff">${PRICE.remote.rate}/15min</strong>, home visits from <strong style="color:#fff">${PRICE.onsite.rate}/15min</strong>. No Fix, No Fee &mdash; guaranteed.</p>
    <div class="pills">
      <span class="pill">✓ Same-Day in ${n}</span><span class="pill">✓ No Fix, No Fee</span>
      <span class="pill">✓ 14-Day Guarantee</span><span class="pill">✓ All Brands</span>
    </div>
    <div class="hero-btns">
      <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 Call Now &mdash; Free Quote</a>
      <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
    </div>
  </div>
</section>

<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <span class="label">Services in ${n}</span>
        <h2 class="h2">All Tech Services in ${n}</h2>
        <div class="g3" style="margin-top:1.2rem">
          ${SVCS.slice(0, 12).map(s => `
          <div class="card rv">
            <div class="card-ico">${s.icon}</div>
            <h3 style="font-size:.88rem;margin-bottom:.22rem">${s.t}</h3>
            <p style="font-size:.78rem;color:var(--mi);line-height:1.6">Available same-day in ${n}.</p>
          </div>`).join('')}
        </div>
      </div>
      <div>
        ${PRICING_BOX()}
        <div style="margin-top:1.2rem">${FORM()}</div>
      </div>
    </div>
  </div>
</section>

<section class="sec" style="background:var(--lt)">
  <div class="con">
    <span class="label">Nearby Areas</span>
    <h2 class="h2">We Also Cover These Nearby Suburbs</h2>
    <div class="sg" style="margin-top:1rem">
      ${nearby.map(s => `
      <a href="/areas/${slug(s.n)}" class="sc rv">
        <p class="sc-pc">${s.p}</p><h4>${s.n}</h4>
        <p class="sc-more">Computer repairs &rarr;</p>
      </a>`).join('')}
      <a href="/areas" class="sc" style="border-color:var(--or);display:flex;align-items:center;justify-content:center">
        <p style="font-size:.8rem;font-weight:700;color:var(--or)">View All Areas &rarr;</p>
      </a>
    </div>
  </div>
</section>

<div class="cta">
  <h2>Book Tech Support in ${n} Today</h2>
  <p>Same-day service in ${n} ${p}. All tech services. No Fix, No Fee guaranteed.</p>
  <div class="cta-btns">
    <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 ${SITE.phone}</a>
    <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
  </div>
</div>
` + FOOTER() + FOOT_JS;
  wr(OUT + `/areas/${slug(n)}/index.html`, html);
}

// ─────────────────────────────────────────────────────────────────
// AREAS INDEX
// ─────────────────────────────────────────────────────────────────
function buildAreasIndex() {
  const html = HEAD(
    `Computer Repairs Melbourne Suburbs — 140+ Areas | ${SITE.name}`,
    `Same-day computer repairs across 140+ Melbourne western and northern suburbs. Onsite from ${PRICE.onsite.rate}/15min. No Fix No Fee.`,
    '/areas'
  ) + NAV('/areas') + `
<section class="hero">
  <div class="con">
    <span class="label">Service Areas</span>
    <h1>Computer Repairs Across <em>140+ Melbourne</em> Suburbs</h1>
    <p>Same-day onsite visits across Melbourne's western and northern suburbs. Remote support available everywhere in Australia.</p>
    <div class="hero-btns">
      <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 Call Now</a>
      <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
    </div>
  </div>
</section>

<section class="sec">
  <div class="con">
    <span class="label">Western Suburbs</span>
    <h2 class="h2" style="margin-bottom:1.4rem">Melbourne Western Suburbs</h2>
    <div class="sg">
      ${WEST.map(s => `
      <a href="/areas/${slug(s.n)}" class="sc rv">
        <p class="sc-pc">${s.p}</p><h4>${s.n}</h4>
        <p class="sc-more">Computer repairs &rarr;</p>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="sec" style="background:var(--lt)">
  <div class="con">
    <span class="label">Northern Suburbs</span>
    <h2 class="h2" style="margin-bottom:1.4rem">Melbourne Northern Suburbs</h2>
    <div class="sg">
      ${NORTH.map(s => `
      <a href="/areas/${slug(s.n)}" class="sc rv">
        <p class="sc-pc">${s.p}</p><h4>${s.n}</h4>
        <p class="sc-more">Computer repairs &rarr;</p>
      </a>`).join('')}
    </div>
  </div>
</section>

<div class="cta">
  <h2>Need a Technician in Your Suburb?</h2>
  <p>Call us — we confirm availability and give a free quote in under 2 minutes.</p>
  <div class="cta-btns">
    <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 ${SITE.phone}</a>
    <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
  </div>
</div>
` + FOOTER() + FOOT_JS;
  wr(OUT + '/areas/index.html', html);
}

// ─────────────────────────────────────────────────────────────────
// PERSONAL PAGE
// ─────────────────────────────────────────────────────────────────
function buildPersonal() {
  const html = HEAD(
    `Home Computer Repairs Melbourne | ${SITE.name}`,
    `Home computer repairs, laptop fixes, Wi-Fi setup and tech training across Melbourne. Remote ${PRICE.remote.rate}/15min, onsite ${PRICE.onsite.rate}/15min. No Fix No Fee.`,
    '/personal'
  ) + NAV('/personal') + `
<section class="hero">
  <div class="con">
    <span class="label">For Home Users</span>
    <h1>Home Computer Support &amp; <em>Repairs</em> Melbourne</h1>
    <p>Patient, friendly tech support for Melbourne home users. We come to you — no need to carry your computer anywhere. Plain English, fair prices, No Fix No Fee.</p>
    <div class="pills">
      <span class="pill">✓ We Come to Your Home</span><span class="pill">✓ All Devices &amp; Brands</span>
      <span class="pill">✓ Seniors Welcome</span><span class="pill">✓ No Fix, No Fee</span>
    </div>
    <div class="hero-btns">
      <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 Call Now</a>
      <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
    </div>
  </div>
</section>

<section class="sec">
  <div class="con">
    <div class="center"><span class="label">Pricing</span><h2 class="h2">Simple, Fair Pricing</h2></div>
    <div class="pg">
      <div class="pc">
        <h4>Remote Support</h4>
        <div class="pc-rate">${PRICE.remote.rate}<span>/15min</span></div>
        <p>${PRICE.remote.note}</p>
        <ul class="cl" style="text-align:left"><li>No travel time</li><li>Most software issues</li><li>Email and account help</li><li>Available same day</li></ul>
        <a href="tel:${SITE.phone}" class="btn btn-or btn-full" style="margin-top:1rem">Call Now</a>
      </div>
      <div class="pc hi">
        <div style="display:inline-block;background:var(--or);color:#fff;font-size:.62rem;font-weight:700;padding:.14rem .5rem;border-radius:100px;margin-bottom:.28rem">Most Popular</div>
        <h4>Onsite Home Visit</h4>
        <div class="pc-rate">${PRICE.onsite.rate}<span>/15min</span></div>
        <p>${PRICE.onsite.note}</p>
        <ul class="cl" style="text-align:left"><li>No call-out fee</li><li>All hardware and software</li><li>We bring tools and parts</li><li>Same-day available</li></ul>
        <a href="tel:${SITE.phone}" class="btn btn-or btn-full" style="margin-top:1rem">Book Now</a>
      </div>
    </div>
  </div>
</section>

<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="center"><span class="label">Popular Home Services</span><h2 class="h2">How We Help Melbourne Households</h2></div>
    <div class="g3">
      ${SVCS.filter(s => s.cat !== 'Business Services').slice(0, 9).map(s => `
      <div class="card rv">
        <div class="card-ico">${s.icon}</div>
        <h3 style="font-size:.93rem;margin-bottom:.28rem">${s.t}</h3>
        <p style="font-size:.8rem;color:var(--mi);line-height:1.6;margin-bottom:.7rem">${s.d}</p>
        <a href="/services/${s.s}" class="btn btn-or" style="padding:.52rem .95rem;font-size:.79rem">Learn More &rarr;</a>
      </div>`).join('')}
    </div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="center"><span class="label">Reviews</span><h2 class="h2">What Home Clients Say</h2></div>
    ${REVIEWS}
  </div>
</section>
<div class="cta">
  <h2>Book a Home Visit Today</h2>
  <p>Same-day service available across 140+ Melbourne suburbs.</p>
  <div class="cta-btns">
    <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 ${SITE.phone}</a>
    <a href="/contact" class="btn btn-out btn-lg">Book Online &rarr;</a>
  </div>
</div>
` + FOOTER() + FOOT_JS;
  wr(OUT + '/personal/index.html', html);
}

// ─────────────────────────────────────────────────────────────────
// BUSINESS PAGE
// ─────────────────────────────────────────────────────────────────
function buildBusiness() {
  const html = HEAD(
    `Business IT Support Melbourne | ${SITE.name}`,
    `Affordable IT support for Melbourne small businesses. Same-day onsite, Microsoft 365, networking, cybersecurity. No lock-in contracts.`,
    '/business'
  ) + NAV('/business') + `
<section class="hero">
  <div class="con">
    <span class="label">For Businesses</span>
    <h1>Business IT Support <em>Melbourne</em> &mdash; Affordable &amp; Reliable</h1>
    <p>IT support for Melbourne small businesses — from sole traders to teams of 50. Same-day response. No lock-in contracts. Plain English, fair prices.</p>
    <div class="pills">
      <span class="pill">✓ Same-Day Response</span><span class="pill">✓ No Lock-In Contracts</span>
      <span class="pill">✓ Microsoft 365 Experts</span><span class="pill">✓ Onsite Across Melbourne</span>
    </div>
    <div class="hero-btns">
      <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 Call Now</a>
      <a href="/contact" class="btn btn-out btn-lg">Get a Quote &rarr;</a>
    </div>
  </div>
</section>

<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <span class="label">Why Computer Crew</span>
        <h2 class="h2">IT Support That Fits Your Business</h2>
        <div class="fi"><div class="fi-ico">⚡</div><div><h4>Same-Day Response</h4><p>Urgent IT issues get same-day onsite or remote support. Downtime costs money.</p></div></div>
        <div class="fi"><div class="fi-ico">💲</div><div><h4>No Lock-In Contracts</h4><p>Pay per visit or choose a monthly plan. No minimum terms.</p></div></div>
        <div class="fi"><div class="fi-ico">💬</div><div><h4>Plain English, Always</h4><p>No jargon. We explain what's wrong and what it costs before we start.</p></div></div>
        <div class="fi"><div class="fi-ico">🔒</div><div><h4>Cybersecurity Built In</h4><p>Every engagement includes a basic security review. We protect your data.</p></div></div>
      </div>
      <div>${FORM()}</div>
    </div>
  </div>
</section>

<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="center"><span class="label">Business Services</span><h2 class="h2">IT Services for Melbourne Businesses</h2></div>
    <div class="g3">
      ${SVCS.filter(s => s.cat === 'Business Services').map(s => `
      <div class="card rv">
        <div class="card-ico">${s.icon}</div>
        <h3 style="font-size:.93rem;margin-bottom:.28rem">${s.t}</h3>
        <p style="font-size:.8rem;color:var(--mi);line-height:1.6;margin-bottom:.7rem">${s.d}</p>
        <a href="/services/${s.s}" class="btn btn-or" style="padding:.52rem .95rem;font-size:.79rem">Learn More &rarr;</a>
      </div>`).join('')}
    </div>
  </div>
</section>

<div class="cta">
  <h2>Get Business IT Support Today</h2>
  <p>Free phone assessment. Same-day response for urgent issues. No lock-in.</p>
  <div class="cta-btns">
    <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 ${SITE.phone}</a>
    <a href="/contact" class="btn btn-out btn-lg">Get a Free Quote &rarr;</a>
  </div>
</div>
` + FOOTER() + FOOT_JS;
  wr(OUT + '/business/index.html', html);
}

// ─────────────────────────────────────────────────────────────────
// CONTACT PAGE
// ─────────────────────────────────────────────────────────────────
function buildContact() {
  const html = HEAD(
    `Contact Computer Crew Melbourne | ${SITE.name}`,
    `Contact Computer Crew for same-day computer repairs across Melbourne. Call ${SITE.phone} or use our online form. Free quote.`,
    '/contact'
  ) + NAV('/contact') + `
<section class="hero">
  <div class="con">
    <span class="label">Contact Us</span>
    <h1>Get Fast <em>Tech Support</em> Today</h1>
    <p>Call us or fill in the form — a technician calls back within 30 minutes. Free phone consultation always included.</p>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <h2 class="h2">How to Reach Us</h2>
        <div class="fi" style="margin-bottom:1rem"><div class="fi-ico">📞</div><div><h4>Call or Text</h4><p><a href="tel:${SITE.phone}" style="color:var(--or);font-weight:700;font-size:1.1rem">${SITE.phone}</a><br>${SITE.hours}. Free phone consultation.</p></div></div>
        <div class="fi" style="margin-bottom:1rem"><div class="fi-ico">✉</div><div><h4>Email</h4><p><a href="mailto:${SITE.email}" style="color:var(--or)">${SITE.email}</a><br>Response within a few hours.</p></div></div>
        <div class="fi" style="margin-bottom:1rem"><div class="fi-ico">📍</div><div><h4>Service Area</h4><p>Melbourne Western &amp; Northern Suburbs — 140+ areas. Remote support available nationally.</p></div></div>
        <div class="fi"><div class="fi-ico">🕐</div><div><h4>Hours</h4><p>Monday to Saturday: 8:00am &ndash; 7:00pm<br>Same-day service available most days.</p></div></div>
      </div>
      <div>${FORM()}</div>
    </div>
  </div>
</section>
` + FOOTER() + FOOT_JS;
  wr(OUT + '/contact/index.html', html);
}

// ─────────────────────────────────────────────────────────────────
// 404 PAGE
// ─────────────────────────────────────────────────────────────────
function build404() {
  const html = HEAD(`Page Not Found | ${SITE.name}`, 'The page you were looking for does not exist.', '/404') + NAV() + `
<section class="sec" style="text-align:center;min-height:55vh;display:flex;align-items:center">
  <div class="con">
    <div style="font-size:4rem;margin-bottom:1rem">💻</div>
    <h1 class="h2">Page Not Found</h1>
    <p style="color:var(--mi);margin:1rem auto 2rem;max-width:380px">The page you were looking for doesn't exist. Try one of the links below.</p>
    <div class="cta-btns" style="justify-content:center">
      <a href="/" class="btn btn-or btn-lg">Go Home</a>
      <a href="/services" class="btn btn-dk btn-lg">View Services</a>
      <a href="tel:${SITE.phone}" class="btn btn-or btn-lg">📞 Call Us</a>
    </div>
  </div>
</section>
` + FOOTER() + FOOT_JS;
  wr(OUT + '/404.html', html);
}

// ─────────────────────────────────────────────────────────────────
// META FILES (sitemap, robots, headers)
// ─────────────────────────────────────────────────────────────────
function buildMeta() {
  const urls = [
    '/', '/services', '/personal', '/business', '/areas', '/contact',
    ...SVCS.map(s => `/services/${s.s}`),
    ...ALL.map(s => `/areas/${slug(s.n)}`),
  ];
  wr(OUT + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE.url}${u}</loc><changefreq>monthly</changefreq><priority>${u === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}\n</urlset>`);
  wr(OUT + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
  wr(OUT + '/_headers', `/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/*.html\n  Cache-Control: public, max-age=0, must-revalidate\n`);
  // _redirects: 404 fallback only — static files take priority automatically in Cloudflare Pages
  // The /404 line ensures missing pages show our custom 404 page
  wr(OUT + '/_redirects', `/404    /404.html   404\n`);
}

// ═════════════════════════════════════════════════════════════════
//  RUN — builds all pages
// ═════════════════════════════════════════════════════════════════
mk(OUT);
console.log('\n🔨 Building Computer Crew website...\n');

buildHome();           console.log('  ✓ Home page');
buildServicesIndex();  console.log('  ✓ Services index');
SVCS.forEach(s => buildServicePage(s));
console.log(`  ✓ ${SVCS.length} service pages`);
buildPersonal();       console.log('  ✓ Personal page');
buildBusiness();       console.log('  ✓ Business page');
buildAreasIndex();     console.log('  ✓ Areas index');
ALL.forEach(s => buildSuburbPage(s));
console.log(`  ✓ ${ALL.length} suburb pages (static HTML — guaranteed no 404)`);
buildContact();        console.log('  ✓ Contact page');
build404();            console.log('  ✓ 404 page');
buildMeta();           console.log('  ✓ Sitemap, robots.txt, headers');

// Count output files
let fileCount = 0;
(function count(dir) { fs.readdirSync(dir).forEach(f => { const p = path.join(dir,f); fs.statSync(p).isDirectory() ? count(p) : fileCount++; }); })(OUT);

console.log(`\n✅ Done! Built ${fileCount} files`);
console.log(`   📁 ${WEST.length} western suburbs`);
console.log(`   📁 ${NORTH.length} northern suburbs`);
console.log(`   📁 ${ALL.length} suburb pages total`);
console.log(`   📁 ${SVCS.length} service pages`);
console.log(`\n💬 Live chat: ${TAWK_PROPERTY_ID === 'YOUR_PROPERTY_ID_HERE' ? 'NOT SET — see SECTION 3 in build.js' : 'ENABLED ✓'}\n`);
// Note: _redirects is also written in buildMeta — adding area routes explicitly
