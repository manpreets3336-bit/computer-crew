'use strict';
const fs=require('fs'),path=require('path');
const OUT=path.join(__dirname,'public');
const mk=d=>{if(!fs.existsSync(d))fs.mkdirSync(d,{recursive:true});};
const wr=(f,c)=>{mk(path.dirname(f));fs.writeFileSync(f,c,'utf8');};

const S={
  name:'Computer Crew',
  phone:'+61 499 468 971',
  email:'support@computercrew.com.au',
  url:'https://computercrew.com.au',
  logo:'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=462,fit=crop,q=95/Yyv9EjeKKyh4MnJn/logo-Yan1MbVlqEf39JNk.png'
};

const WEST=[
  {n:'Footscray',p:'3011'},{n:'West Footscray',p:'3012'},{n:'Yarraville',p:'3013'},
  {n:'Seddon',p:'3011'},{n:'Kingsville',p:'3012'},{n:'Maidstone',p:'3012'},
  {n:'Braybrook',p:'3019'},{n:'Maribyrnong',p:'3032'},{n:'Spotswood',p:'3015'},
  {n:'Newport',p:'3015'},{n:'Williamstown',p:'3016'},{n:'Williamstown North',p:'3016'},
  {n:'South Kingsville',p:'3015'},{n:'Sunshine',p:'3020'},{n:'Sunshine West',p:'3020'},
  {n:'Sunshine North',p:'3020'},{n:'Albion',p:'3020'},{n:'Ardeer',p:'3022'},
  {n:'Deer Park',p:'3023'},{n:'Derrimut',p:'3026'},{n:'Keilor Park',p:'3042'},
  {n:'St Albans',p:'3021'},{n:'Cairnlea',p:'3023'},{n:'Albanvale',p:'3021'},
  {n:'Kings Park',p:'3021'},{n:'Kealba',p:'3021'},{n:'Delahey',p:'3037'},
  {n:'Sydenham',p:'3037'},{n:'Taylors Lakes',p:'3038'},{n:'Ravenhall',p:'3023'},
  {n:'Altona',p:'3018'},{n:'Altona North',p:'3025'},{n:'Altona Meadows',p:'3028'},
  {n:'Seaholme',p:'3018'},{n:'Brooklyn',p:'3025'},{n:'Laverton',p:'3028'},
  {n:'Laverton North',p:'3026'},{n:'Seabrook',p:'3028'},{n:'Werribee',p:'3030'},
  {n:'Hoppers Crossing',p:'3029'},{n:'Tarneit',p:'3029'},{n:'Truganina',p:'3029'},
  {n:'Point Cook',p:'3030'},{n:'Williams Landing',p:'3027'},{n:'Manor Lakes',p:'3024'},
  {n:'Wyndham Vale',p:'3024'},{n:'Melton',p:'3337'},{n:'Melton West',p:'3337'},
  {n:'Melton South',p:'3338'},{n:'Caroline Springs',p:'3023'},{n:'Burnside Heights',p:'3023'},
  {n:'Hillside',p:'3037'},{n:'Taylors Hill',p:'3037'},{n:'Fraser Rise',p:'3336'},
  {n:'Rockbank',p:'3335'},{n:'Plumpton',p:'3335'},{n:'Cobblebank',p:'3338'},
  {n:'Kurunjang',p:'3337'},{n:'Keilor',p:'3036'},{n:'Keilor East',p:'3033'},
  {n:'Keilor Downs',p:'3038'},{n:'Avondale Heights',p:'3034'},{n:'Airport West',p:'3042'}
];

const NORTH=[
  {n:'Brunswick',p:'3056'},{n:'Brunswick East',p:'3057'},{n:'Brunswick West',p:'3055'},
  {n:'Coburg',p:'3058'},{n:'Coburg North',p:'3058'},{n:'Northcote',p:'3070'},
  {n:'Thornbury',p:'3071'},{n:'Preston',p:'3072'},{n:'Reservoir',p:'3073'},
  {n:'Pascoe Vale',p:'3044'},{n:'Pascoe Vale South',p:'3044'},{n:'Moonee Ponds',p:'3039'},
  {n:'Ascot Vale',p:'3032'},{n:'Flemington',p:'3031'},{n:'Essendon',p:'3040'},
  {n:'Essendon North',p:'3041'},{n:'Essendon West',p:'3040'},{n:'Aberfeldie',p:'3040'},
  {n:'Strathmore',p:'3041'},{n:'Glenroy',p:'3046'},{n:'Oak Park',p:'3046'},
  {n:'Hadfield',p:'3046'},{n:'Fawkner',p:'3060'},{n:'Campbellfield',p:'3061'},
  {n:'Niddrie',p:'3042'},{n:'Tullamarine',p:'3043'},{n:'Gladstone Park',p:'3043'},
  {n:'Gowanbrae',p:'3043'},{n:'Westmeadows',p:'3049'},{n:'Attwood',p:'3049'},
  {n:'Broadmeadows',p:'3047'},{n:'Dallas',p:'3047'},{n:'Jacana',p:'3047'},
  {n:'Coolaroo',p:'3048'},{n:'Meadow Heights',p:'3048'},{n:'Craigieburn',p:'3064'},
  {n:'Roxburgh Park',p:'3064'},{n:'Greenvale',p:'3059'},{n:'Somerton',p:'3062'},
  {n:'Mickleham',p:'3064'},{n:'Donnybrook',p:'3064'},{n:'Sunbury',p:'3429'},
  {n:'Epping',p:'3076'},{n:'Lalor',p:'3075'},{n:'Thomastown',p:'3074'},
  {n:'Mill Park',p:'3082'},{n:'South Morang',p:'3752'},{n:'Bundoora',p:'3083'},
  {n:'Mernda',p:'3754'},{n:'Doreen',p:'3754'},{n:'Wollert',p:'3750'},
  {n:'Whittlesea',p:'3757'},{n:'Ivanhoe',p:'3079'},{n:'Heidelberg',p:'3084'},
  {n:'Heidelberg West',p:'3081'},{n:'Heidelberg Heights',p:'3081'},{n:'Bellfield',p:'3081'},
  {n:'Rosanna',p:'3084'},{n:'Macleod',p:'3085'},{n:'Greensborough',p:'3088'},
  {n:'Watsonia',p:'3087'},{n:'Briar Hill',p:'3088'},{n:'Diamond Creek',p:'3089'},
  {n:'Eltham',p:'3095'},{n:'Research',p:'3095'},{n:'Lower Plenty',p:'3093'},
  {n:'Montmorency',p:'3094'},{n:'Plenty',p:'3090'}
];

const ALL=[...WEST.map(s=>({...s,r:'Western'})),...NORTH.map(s=>({...s,r:'Northern'}))];
const slug=n=>n.toLowerCase().replace(/ /g,'-');

const SVCS=[
  {s:'computer-repairs',cat:'Repairs',icon:'💻',t:'Computer Repairs',
   h:'Computer Repairs Melbourne — All Brands, Same Day',
   m:'Desktop or PC not working? Expert repair at your door. No Fix No Fee. Same day Melbourne.',
   d:'When your computer stops working every minute counts. We come to your home or office and diagnose your PC on the spot. All brands — HP, Dell, Lenovo, ASUS, Acer, Samsung, MSI and custom builds. Most repairs completed in a single visit.',
   i:['Full hardware and software fault diagnosis','Blue screen of death repair','System crashes and random restart fixes','Windows OS repair and reinstallation','Boot problem resolution','Component testing and replacement','Driver updates and conflict resolution','Post-repair performance check']},

  {s:'laptop-repairs',cat:'Repairs',icon:'💻',t:'Laptop Repairs',
   h:'Laptop Repairs Melbourne — All Brands Fixed at Your Door',
   m:'Cracked screen, dead battery, overheating laptop? We repair all brands at your Melbourne home. Same day.',
   d:'Laptops are our most requested repair. Screen cracked, battery dead, keyboard not working or overheating — we carry common parts and complete most repairs on the same visit. All brands repaired.',
   i:['Screen replacement — all sizes','Battery and charging port repair','Keyboard and trackpad replacement','Overheating — fan cleaning and replacement','Water damage assessment','Hard drive and SSD replacement','RAM upgrade and replacement','Motherboard diagnosis']},

  {s:'mac-repairs',cat:'Repairs',icon:'🍎',t:'Mac & MacBook Repairs',
   h:'Mac & MacBook Repairs Melbourne — Expert Apple Service',
   m:'MacBook cracked? iMac slow? Expert Apple repairs across Melbourne at a fraction of Apple Store prices.',
   d:'We repair MacBook Air, MacBook Pro, iMac, Mac Mini and Mac Pro at your Melbourne home. Spinning beachball, macOS failures, won\'t boot, forgotten password, liquid damage, battery issues — all fixed.',
   i:['MacBook screen replacement','MacBook battery replacement','iMac display and hardware repair','macOS reinstall and recovery','Apple ID and iCloud issue resolution','Mac running slow — fix','Liquid damage assessment','Logic board diagnosis']},

  {s:'computer-setup',cat:'Setup',icon:'🖥️',t:'New Computer Setup',
   h:'New Computer Setup Melbourne — Fully Configured & Ready',
   m:'Just bought a new PC or Mac? We set it up completely — transfer files, install software, connect printer and configure email.',
   d:'Windows updates, Microsoft 365, transferring files, installing software, connecting your printer and setting up email can take a full day. We handle every step and walk you through your new machine at your pace.',
   i:['Full Windows or macOS initial setup','Data and file transfer from old computer','Microsoft 365 or Office installation','Email account setup on all devices','Software installation and configuration','Printer and peripheral connection','Wi-Fi and internet setup','Security configuration']},

  {s:'computer-tune-up',cat:'Repairs',icon:'⚡',t:'Computer Tune-Up',
   h:'Computer Running Slow? Melbourne Speed-Up Service',
   m:'Computer crawling? We clean up junk, remove bloatware, optimise startup and make your PC feel brand new.',
   d:'A slow computer does not always need replacing. Removing startup programs, clearing junk, updating drivers, cleaning dust and checking for malware dramatically improves performance. We often make old computers feel completely new.',
   i:['Remove junk files and bloatware','Disable unnecessary startup programs','Clean dust from fans and vents','Update Windows, drivers and firmware','Scan for and remove malware','Optimise drive performance','Replace thermal paste if needed','SSD upgrade recommendation']},

  {s:'virus-removal',cat:'Security',icon:'🛡️',t:'Virus & Malware Removal',
   h:'Virus & Malware Removal Melbourne — Complete Clean',
   m:'Virus, ransomware, spyware or browser hijack? We remove all threats and set up protection. Same day Melbourne.',
   d:'If your computer is running slowly, showing pop-ups, redirecting your browser or locking files — act fast. We use professional tools to remove every trace of infection, then set up layered protection so it does not happen again.',
   i:['Complete virus and malware scan','Ransomware removal and file recovery attempt','Adware and browser hijacker removal','Rootkit detection and removal','Antivirus software installation','Safe browsing guidance','Password change for compromised accounts','Email security review']},

  {s:'data-recovery',cat:'Data',icon:'💾',t:'Data Recovery',
   h:'Data Recovery Melbourne — Recover Lost Photos & Files',
   m:'Accidentally deleted files? Crashed hard drive? We recover your photos, documents and videos. No Fix No Fee.',
   d:'Losing important files is devastating. Our specialists use professional recovery tools and can often retrieve data that seems permanently lost. We give an honest assessment of recovery chances before you commit to anything.',
   i:['Accidentally deleted files','Formatted or wiped drive recovery','Crashed or clicking hard drive recovery','Corrupted SSD data recovery','Deleted photos and videos','Emptied Recycle Bin recovery','USB and memory card recovery','RAID and NAS assessment']},

  {s:'data-backup',cat:'Data',icon:'☁️',t:'Data Backup & Transfer',
   h:'Data Backup Setup Melbourne — Never Lose Files Again',
   m:'Set up automatic cloud and external drive backups, and transfer all data between computers. We protect everything.',
   d:'Most Melbourne households have no reliable backup. One hard drive failure or ransomware attack can wipe years of irreplaceable memories. We set up proper automatic backup combining cloud and local storage.',
   i:['External hard drive backup setup','Cloud backup — OneDrive, Google Drive, iCloud','PC to PC or Mac to Mac migration','Old to new computer full transfer','NAS network storage setup','Automatic scheduled backup','Backup testing and verification','Photos and videos archive']},

  {s:'hardware-upgrades',cat:'Upgrades',icon:'⬆️',t:'Hardware Upgrades',
   h:'Hardware Upgrades Melbourne — SSD, RAM, GPU & More',
   m:'Speed up your computer with an SSD or RAM upgrade. Sourced and installed at your Melbourne door.',
   d:'The single most impactful upgrade for a slow computer is replacing an old hard drive with an SSD — boot times drop from 3 minutes to under 15 seconds. We source quality components and install at your home, cloning your drive so nothing is lost.',
   i:['SSD upgrade — biggest speed improvement','RAM upgrade for faster multitasking','Graphics card installation','Power supply replacement','Additional storage installation','CPU upgrade where compatible','Cooling system upgrade','Full drive cloning — no data loss']},

  {s:'hardware-repair',cat:'Repairs',icon:'🔧',t:'Computer Hardware Repair',
   h:'Hardware Repair Melbourne — Motherboards, Drives & More',
   m:'Faulty motherboard, dead GPU, fried power supply? We diagnose and replace faulty components. Same day Melbourne.',
   d:'Hardware failures can seem catastrophic but are often repairable. We use professional diagnostic tools to pinpoint exactly which component has failed, then provide a clear quote before touching anything.',
   i:['Motherboard diagnosis and replacement','Hard drive and SSD replacement','Graphics card repair and replacement','Power supply replacement','RAM fault diagnosis','CPU replacement','USB and charging port repair','Fan and cooling repair']},

  {s:'software-installation',cat:'Setup',icon:'📦',t:'Software Installation',
   h:'Software Installation Melbourne — Any Program, Any Device',
   m:'Software installation and troubleshooting — Microsoft Office, MYOB, Xero, Adobe and more. Melbourne same day.',
   d:'Software installation sounds simple but quickly becomes complicated — licence keys, compatibility issues, conflicting programs. We install, configure and troubleshoot virtually any software on Windows and Mac.',
   i:['Microsoft 365 installation and activation','MYOB, Xero and QuickBooks setup','Adobe Creative Cloud','Antivirus and security software','Windows 10 and 11 installation','Driver installation and updates','Legacy software compatibility fixes','Software troubleshooting and repair']},

  {s:'computer-troubleshooting',cat:'Repairs',icon:'🔍',t:'Computer Troubleshooting',
   h:'Computer Troubleshooting Melbourne — Any Problem Fixed',
   m:'Random crashes, error messages, programs not working? Melbourne technicians diagnose and fix any issue same day.',
   d:'Random crashes, error messages, programs that will not open, peripherals that stopped working — we methodically diagnose the root cause rather than applying band-aid fixes that do not last.',
   i:['Blue Screen of Death diagnosis and fix','Random shutdowns and restart diagnosis','Programs crashing or freezing','Startup and boot problem resolution','Error messages explained and fixed','Driver conflict resolution','Sound, display and USB issues','Performance problems']},

  {s:'tech-training',cat:'Training',icon:'🎓',t:'Technology Training',
   h:'Technology Training Melbourne — Patient Plain-English Help',
   m:'Struggling with your computer, phone or tablet? Patient one-on-one training. Melbourne seniors especially welcome.',
   d:'Technology should not be intimidating. We provide patient friendly one-on-one training tailored to your skill level. Especially experienced helping seniors with computers, tablets, smartphones and video calling. Plain English, written notes left behind.',
   i:['Windows 10 and 11 basics','Mac and macOS training','Email sending and receiving','Video calls — Zoom, Teams, FaceTime','Smartphone and tablet training','Microsoft Office basics','Online safety and scam awareness','Social media setup']},

  {s:'insurance-reports',cat:'Business',icon:'📋',t:'Insurance Reports',
   h:'Computer Insurance Reports Melbourne — All Damage Claims',
   m:'Professional damage assessment reports for insurance claims. Accepted by all major Australian insurers.',
   d:'If your computer was damaged in a storm, fire, flood or accident your insurer needs a professional assessment report. We provide comprehensive written reports detailing fault, extent of damage and repair or replacement cost.',
   i:['Detailed written fault assessment','Component-by-component damage diagnosis','Repair vs replacement recommendation','Current market value assessment','Accepted by all major Australian insurers','Fast turnaround — same or next day','Covers PCs, laptops, Macs and tablets','Professional letterhead']},

  {s:'mobile-device-setup',cat:'Mobile',icon:'📱',t:'Mobile Phone Setup',
   h:'Mobile Phone Setup Melbourne — iPhone & Android',
   m:'New phone setup, data transfer and email configuration for iPhones and Android phones. Same-day Melbourne.',
   d:'Getting a new phone is exciting but setup is daunting. Transferring contacts, photos, messages and WhatsApp history is complex. We handle the entire mobile migration from data transfer to email configuration.',
   i:['New iPhone and Android complete setup','Full data transfer from old phone','WhatsApp history transfer','App installation and configuration','iCloud and Google account setup','Email on mobile setup','Wi-Fi and accessibility settings','Automatic backup configuration']},

  {s:'tablet-repairs',cat:'Mobile',icon:'📲',t:'Tablet Repairs & Setup',
   h:'Tablet Repairs & Setup Melbourne — iPad, Samsung & Android',
   m:'iPad not working, slow tablet, cracked screen? Expert tablet repair for all brands across Melbourne.',
   d:'We repair, set up and optimise all tablet brands. Especially experienced helping seniors use tablets for video calls, streaming and staying connected — patient plain-English training included.',
   i:['iPad repair and full setup','Samsung Galaxy tablet repair','Android tablet troubleshooting','Slow tablet performance fix','App crashes and freezing','Wi-Fi connectivity issues','Screen and display problems','New tablet setup with data transfer']},

  {s:'wifi-internet-setup',cat:'Network',icon:'📶',t:'Wi-Fi & Internet Setup',
   h:'Wi-Fi & Internet Setup Melbourne — Fast Reliable Connections',
   m:'Slow Wi-Fi, no internet, NBN problems, dead spots? Expert Melbourne technicians fix all connectivity issues.',
   d:'Wi-Fi problems are among the most frustrating tech issues. We diagnose and fix all connectivity issues, from basic router resets to complete mesh network installations. We ensure every room has solid fast Wi-Fi.',
   i:['NBN modem and router setup','Wi-Fi not working — full diagnosis','Dead spot elimination','Mesh Wi-Fi installation — Eero, Google Nest, TP-Link Deco','Wi-Fi password reset and security','Connect all devices','Internet speed optimisation','Wi-Fi for smart home devices']},

  {s:'network-security',cat:'Security',icon:'🔒',t:'Network Security',
   h:'Network Security Melbourne — Protect Home & Business',
   m:'Protect your computers, network and data from hackers and cybercriminals. Comprehensive security setup Melbourne.',
   d:'Cybersecurity threats increasingly target everyday Australians. We provide comprehensive security setup for homes and small businesses — covering computers, Wi-Fi, email and mobile devices. Practical and understandable.',
   i:['Antivirus and firewall setup','Network security audit and hardening','Router security settings','VPN setup and configuration','Password manager setup','Two-factor authentication','Parental controls and content filtering','Phishing awareness guidance']},

  {s:'printer-setup',cat:'Setup',icon:'🖨️',t:'Printer Setup & Repair',
   h:'Printer Setup & Repair Melbourne — All Brands Wireless & Wired',
   m:'Printer not working, offline error, wont connect to Wi-Fi? We set up and repair all printer brands. Same day.',
   d:'Printers are notorious for stopping working — offline errors, driver conflicts, wireless dropouts. We set up brand new printers and troubleshoot existing ones, connecting wirelessly to all your devices.',
   i:['New printer setup and installation','Wireless connection to all devices','Printer offline — diagnosis and fix','Driver installation and updates','Scan and photocopy setup','Print quality troubleshooting','Paper jam and hardware repair','All brands: HP, Canon, Epson, Brother']},

  {s:'email-setup',cat:'Setup',icon:'✉️',t:'Email Setup & Support',
   h:'Email Setup & Support Melbourne — Gmail, Outlook & All Providers',
   m:'Email not working, cannot send or receive? We configure email on all devices for all providers. Same day.',
   d:'Email problems are incredibly common — accounts that will not sync, passwords forgotten, emails going to junk, Outlook not connecting. We set up new email accounts and fix existing ones across all providers and devices.',
   i:['Gmail, Outlook, Yahoo, iCloud and all providers','Email on phone, tablet and computer','Microsoft Outlook configuration','Cannot send or receive — diagnosis and fix','Spam filter setup','Email migration from old account','Multiple email account setup','Business email through Microsoft 365']},

  {s:'smart-home-setup',cat:'Smart Home',icon:'🏠',t:'Smart Home Setup',
   h:'Smart Home Setup Melbourne — Google Home, Alexa & All Devices',
   m:'Smart speakers, lights, cameras, doorbells — we set up all smart home devices across Melbourne.',
   d:'Smart home devices can transform your home but getting everything connected and working together is genuinely confusing. We set up Google Home, Alexa, Philips Hue, Ring cameras, smart doorbells and thermostats, then configure automation routines.',
   i:['Google Home and Nest Hub setup','Amazon Alexa and Echo setup','Philips Hue smart lighting','Security camera installation and app setup','Video doorbell installation','Smart plug and switch configuration','Automation routines and scenes','Wi-Fi optimisation for smart devices']},

  {s:'smart-tv-setup',cat:'Smart Home',icon:'📺',t:'Smart TV Setup',
   h:'Smart TV Setup Melbourne — Netflix, Stan, YouTube & More',
   m:'New Smart TV to set up? Streaming not working? Cannot connect to Wi-Fi? We set up all Smart TV brands.',
   d:'A Smart TV setup — Wi-Fi, streaming accounts, free-to-air channels, soundbar connection — can take hours if you are not familiar. We have your TV fully ready in a single visit, including all streaming subscriptions.',
   i:['New Smart TV complete setup','Netflix, Stan, Disney+, Amazon Prime setup','Free-to-air channel tuning','Soundbar and home theatre connection','HDMI devices — gaming console, Chromecast','Wi-Fi connection and optimisation','Remote control pairing','Software and firmware updates']},

  {s:'tv-wall-mounting',cat:'Smart Home',icon:'🖼️',t:'TV Wall Mounting',
   h:'TV Wall Mounting Melbourne — Professional Safe Installation',
   m:'Professional TV wall mounting across Melbourne. All sizes, brick and plaster walls, cable concealment.',
   d:'Mounting a TV requires the right tools, correct bracket and — critically — locating wall studs or using appropriate anchors. A poorly mounted TV is a safety hazard. We mount safely on brick, plaster and timber walls and conceal cables neatly.',
   i:['All TV sizes from 32 to 85 inch and larger','Brick, plaster and timber stud walls','Flat, tilting and full-motion brackets','Bracket supply included or use yours','Cable concealment — in-wall or surface','Connection of all HDMI devices','Aerial and streaming device connection','Above fireplace mounting available']},

  {s:'parental-controls',cat:'Security',icon:'👨‍👩‍👧',t:'Parental Controls Setup',
   h:'Parental Controls Melbourne — Keep Your Family Safe Online',
   m:'Protect your children online with parental controls on computers, phones, tablets and your home Wi-Fi router.',
   d:'The internet contains content no child should see. We set up comprehensive parental controls at the router level — affecting every device in your home — plus individual controls on computers, smartphones and tablets.',
   i:['Router-level content filtering','Windows and Mac parental controls','iPhone Screen Time restrictions','Android parental controls and Family Link','App purchase and download restrictions','Safe search enforcement on Google and YouTube','Screen time limits and schedules','Location sharing setup']},

  {s:'digital-security-check',cat:'Security',icon:'🔎',t:'Digital Security Check',
   h:'Digital Security Check Melbourne — Full Audit of Online Safety',
   m:'Comprehensive check of your computers, accounts and network to find security vulnerabilities before criminals exploit them.',
   d:'Most people have no idea how exposed their digital life is until something goes wrong. Our Digital Security Check covers your Wi-Fi, computer, email, social media and online banking. Plain-English report with all findings and on-the-spot fixes.',
   i:['Password security audit','Data breach check — have you been hacked?','Wi-Fi network security assessment','Malware and vulnerability scan','Social media privacy review','Email security check','Online banking security review','Written priority fixes report']},

  {s:'business-it-support',cat:'Business',icon:'🏢',t:'Business IT Support',
   h:'Business IT Support Melbourne — Fast Reliable & Affordable',
   m:'IT support for Melbourne small businesses — same-day onsite, Microsoft 365, networking, cybersecurity. No lock-in.',
   d:'Unreliable IT costs Melbourne businesses time and money every day. We provide responsive affordable IT support for small and medium businesses — from sole traders to teams of 50. No lock-in contracts. Pay for what you need.',
   i:['Priority helpdesk — fast response','Same-day onsite visits Melbourne West and North','Network setup and management','Microsoft 365 administration','Cybersecurity — antivirus, firewall, backups','Server setup and maintenance','Staff IT training and onboarding','Hardware procurement']},

  {s:'managed-it-services',cat:'Business',icon:'⚙️',t:'Managed IT Services',
   h:'Managed IT Services Melbourne — Proactive IT for Business',
   m:'Proactive monitoring, maintenance and support for Melbourne businesses. We keep IT running so you focus on business.',
   d:'Managed IT means an expert IT team working behind the scenes — monitoring 24/7, applying updates, managing backups and catching problems before they affect your staff. Far more cost-effective than emergency repairs.',
   i:['24/7 system monitoring and alerting','Proactive issue resolution','Patch management and security updates','Backup monitoring and verification','Security threat detection','Monthly IT health reports','Dedicated account manager','Predictable monthly pricing']},

  {s:'small-business-it',cat:'Business',icon:'🏪',t:'Small Business IT Support',
   h:'Small Business IT Support Melbourne — Flexible No Lock-In',
   m:'Practical affordable IT support for Melbourne small businesses and sole traders. Flexible plans, no lock-in.',
   d:'Small businesses often cannot afford a full-time IT person. Computer Crew provides flexible IT support that scales with you. Available when you need us, plain English, fair prices. Pay per visit or choose a regular support plan.',
   i:['No lock-in — pay per visit or monthly','Microsoft 365 setup and management','Business email setup','MYOB, Xero, QuickBooks setup','Point of sale system support','Staff laptop and device setup','Wi-Fi and network setup','Cybersecurity for small business']},

  {s:'cloud-services',cat:'Business',icon:'☁️',t:'Cloud Services & Microsoft 365',
   h:'Cloud Services & Microsoft 365 Melbourne — Setup & Support',
   m:'Microsoft 365, Google Workspace, cloud storage and migration for Melbourne businesses and home users.',
   d:'Moving to the cloud gives your business professional email, file sharing, video conferencing and productivity tools that work from anywhere. We handle entire setup: creating accounts, migrating emails, configuring devices and training your team.',
   i:['Microsoft 365 setup and administration','Google Workspace setup','Exchange email migration to Microsoft 365','OneDrive and SharePoint setup','Microsoft Teams configuration','Cloud backup setup','Remote work setup','Ongoing licence management']}
];

const CSS=`
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
:root{--org:#ff6b2b;--od:#e55520;--ol:#fff4ef;--dk:#0d0d14;--dk2:#1e1e2a;--mid:#5a5a72;--lt:#f5f5f8;--bl:#e2e2ec;--gn:#22c55e;--r:12px;--sh:0 4px 24px rgba(0,0,0,.1);--tr:.2s ease;--hn:64px}
body{font-family:'Lato',sans-serif;background:#fff;color:var(--dk);line-height:1.65;overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{text-decoration:none;color:inherit}
ul{list-style:none}
h1,h2,h3,h4{font-family:'Poppins',sans-serif;font-weight:700;line-height:1.2}
.tb{background:var(--dk);padding:.45rem 5%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.35rem}
.tb span,.tb a{font-size:.72rem;color:rgba(255,255,255,.45)}
.tb a:hover{color:#fff}
.tb-r{display:flex;gap:1.2rem}
.nav{position:sticky;top:0;z-index:900;height:var(--hn);background:rgba(255,255,255,.98);backdrop-filter:blur(16px);border-bottom:1.5px solid var(--bl);display:flex;align-items:center;justify-content:space-between;padding:0 5%;box-shadow:0 2px 12px rgba(0,0,0,.05)}
.nav-logo img{height:38px;width:auto}
.nav-links{display:flex;align-items:center;gap:.1rem;list-style:none}
.nav-links>li{position:relative}
.nav-links>li>a{font-size:.83rem;font-weight:700;font-family:'Lato',sans-serif;color:#333;padding:.5rem .75rem;display:block;border-bottom:2px solid transparent;transition:all var(--tr);white-space:nowrap}
.nav-links>li>a:hover,.nav-links>li>a.on{color:var(--org);border-color:var(--org)}
.nav-links>li:hover .drop{opacity:1;visibility:visible;transform:translateY(0)}
.drop{position:absolute;top:calc(100% + 4px);left:0;width:220px;background:#fff;border:1.5px solid var(--bl);border-radius:10px;box-shadow:var(--sh);padding:.5rem 0;z-index:999;opacity:0;visibility:hidden;transform:translateY(-8px);transition:all .2s ease;max-height:70vh;overflow-y:auto}
.drop a{display:block;padding:.45rem 1rem;font-size:.8rem;color:#444;font-family:'Lato',sans-serif;font-weight:600;transition:background var(--tr);white-space:nowrap}
.drop a:hover{background:var(--ol);color:var(--org)}
.nav-cta{display:flex;align-items:center;gap:.6rem}
.ham{display:none;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:8px}
.ham span{display:block;width:22px;height:2px;background:var(--dk);border-radius:2px;transition:.3s}
.mob{display:none;position:fixed;top:var(--hn);left:0;right:0;bottom:0;background:#fff;padding:1.2rem 5% 5rem;flex-direction:column;z-index:800;overflow-y:auto}
.mob a{font-weight:700;color:var(--dk);padding:.75rem 0;border-bottom:1px solid var(--bl);display:block;font-size:.92rem}
.mob a.ms{font-weight:400;color:var(--mid);padding:.45rem 0 .45rem 1rem;font-size:.82rem;border-bottom:1px dashed #eee}
.mob.open{display:flex}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.4rem;padding:.75rem 1.4rem;border-radius:8px;font-family:'Lato',sans-serif;font-size:.9rem;font-weight:700;cursor:pointer;border:2px solid transparent;transition:all var(--tr);white-space:nowrap;-webkit-tap-highlight-color:transparent}
.bo{background:var(--org);color:#fff;border-color:var(--org)}.bo:hover{background:var(--od);transform:translateY(-2px);box-shadow:0 8px 24px rgba(255,107,43,.3)}
.bd{background:var(--dk);color:#fff}.bd:hover{background:#000;transform:translateY(-2px)}
.bow{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}.bow:hover{border-color:#fff}
.blg{padding:1rem 1.8rem;font-size:.95rem}
.bfl{width:100%;justify-content:center}
.sec{padding:4.5rem 5%}
.con{max-width:1140px;margin:0 auto;padding:0 4%}
.ctr{text-align:center}
.lbl{font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:3px;color:var(--org);margin-bottom:.5rem;display:block;font-family:'Lato',sans-serif}
.h2{font-size:clamp(1.6rem,3vw,2.5rem);margin-bottom:.85rem;letter-spacing:-.02em}
.sub{color:var(--mid);max-width:580px;line-height:1.75;margin-bottom:2rem;font-size:.93rem}
.ctr .sub{margin-left:auto;margin-right:auto}
.ph{background:var(--dk);padding:4rem 5% 5rem;position:relative;overflow:hidden}
.ph::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 65% at 65% 45%,rgba(255,107,43,.12) 0%,transparent 70%)}
.ph .lbl,.ph h1,.ph .ph-p,.ph .pills,.ph .h-btns{position:relative}
.ph h1{font-size:clamp(1.8rem,4.5vw,3.2rem);color:#fff;margin-bottom:.85rem;letter-spacing:-.025em;line-height:1.12;max-width:800px}
.ph h1 em{color:var(--org);font-style:normal}
.ph .ph-p{color:rgba(255,255,255,.6);max-width:600px;font-size:.95rem;margin-bottom:1.6rem;line-height:1.75}
.pills{display:flex;flex-wrap:wrap;gap:.42rem;margin-bottom:2rem}
.pill{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.75);font-size:.74rem;font-weight:700;padding:.28rem .82rem;border-radius:100px;font-family:'Lato',sans-serif}
.h-btns{display:flex;gap:1rem;flex-wrap:wrap}
.tbar{background:var(--org);padding:.7rem 5%;display:flex;justify-content:center;gap:2rem;flex-wrap:wrap}
.tbar-i{color:#fff;font-size:.78rem;font-weight:700;display:flex;align-items:center;gap:.38rem;font-family:'Lato',sans-serif}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:3.5rem;align-items:start}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem}
.card{background:#fff;border:1.5px solid var(--bl);border-radius:var(--r);padding:1.6rem;transition:all var(--tr)}
.card:hover{box-shadow:var(--sh);transform:translateY(-4px);border-color:var(--org)}
.c-ico{width:44px;height:44px;background:var(--ol);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;margin-bottom:.85rem}
.c-lnk{display:inline-flex;align-items:center;gap:.3rem;margin-top:.75rem;font-size:.78rem;font-weight:700;color:var(--org);font-family:'Lato',sans-serif}
.fi{display:flex;gap:.9rem;align-items:flex-start;padding:.9rem 1rem;border-radius:10px;border:1.5px solid var(--bl);margin-bottom:.7rem;transition:all var(--tr)}
.fi:hover{border-color:var(--org);background:var(--ol)}
.fi-ico{width:38px;height:38px;background:var(--org);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:.95rem;flex-shrink:0}
.fi h4{font-size:.9rem;margin-bottom:.15rem}
.fi p{font-size:.82rem;color:var(--mid);line-height:1.6}
.cl{list-style:none;display:flex;flex-direction:column;gap:.38rem;margin:.9rem 0 1.35rem}
.cl li{display:flex;align-items:flex-start;gap:.48rem;font-size:.88rem;color:#444}
.cl li::before{content:'\u2713';color:var(--gn);font-weight:700;flex-shrink:0;margin-top:1px}
.px-box{background:var(--lt);border-radius:14px;padding:1.6rem}
.px-box h3{font-size:1rem;margin-bottom:.9rem}
.px-row{background:#fff;border:1.5px solid var(--bl);border-radius:10px;padding:.85rem 1rem;display:flex;justify-content:space-between;align-items:center;margin-bottom:.65rem}
.px-row.hot{border-color:var(--org)}
.px-lbl{font-weight:700;font-size:.88rem;margin-bottom:.12rem}
.px-sub{font-size:.74rem;color:var(--mid)}
.px-price{font-family:'Poppins',sans-serif;font-size:1.4rem;font-weight:700;color:var(--org);white-space:nowrap}
.px-price small{font-size:.7rem;color:var(--mid);font-family:'Lato',sans-serif;font-weight:400}
.px-note{font-size:.72rem;color:var(--mid);text-align:center;margin-top:.45rem}
.px-cta{background:var(--org);border-radius:9px;padding:.85rem;text-align:center;margin-top:.85rem}
.px-cta p{color:#fff;font-weight:700;font-size:.82rem;margin-bottom:.2rem;font-family:'Lato',sans-serif}
.px-cta a{color:#fff;font-size:1rem;font-weight:700}
.svc-hero{background:var(--dk);padding:3.5rem 5% 4.5rem;position:relative;overflow:hidden}
.svc-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 70% at 70% 50%,rgba(255,107,43,.11) 0%,transparent 70%)}
.svc-in{position:relative;display:grid;grid-template-columns:1fr 360px;gap:2.5rem;align-items:start;max-width:1140px;margin:0 auto;padding:0 4%}
.svc-in h1{font-size:clamp(1.6rem,3.2vw,2.7rem);color:#fff;margin-bottom:.8rem;line-height:1.15}
.svc-in .si-p{color:rgba(255,255,255,.6);font-size:.93rem;line-height:1.75;margin-bottom:1.5rem}
.pg{display:grid;grid-template-columns:repeat(2,1fr);gap:1.2rem;max-width:680px;margin:0 auto}
.pc{border:2px solid var(--bl);border-radius:var(--r);padding:1.85rem;text-align:center;background:#fff;transition:all var(--tr)}
.pc.hot{border-color:var(--org);box-shadow:0 8px 36px rgba(255,107,43,.12)}
.pc h4{font-size:1rem;margin-bottom:.5rem}
.pn{font-family:'Poppins',sans-serif;font-size:2.4rem;font-weight:700;color:var(--org);line-height:1;margin:.2rem 0 .1rem}
.pn span{font-size:.85rem;color:var(--mid);font-family:'Lato',sans-serif;font-weight:400}
.pc>p{font-size:.82rem;color:var(--mid);margin-bottom:1.1rem}
.tg{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
.tc{background:var(--lt);border-radius:var(--r);padding:1.4rem}
.stars{color:var(--org);font-size:.85rem;letter-spacing:2px;margin-bottom:.65rem}
.tc p{font-size:.84rem;color:var(--mid);line-height:1.72;font-style:italic;margin-bottom:.8rem}
.tc-auth{font-weight:700;font-size:.8rem}
.tc-role{font-size:.7rem;color:var(--mid)}
.faq-item{border-bottom:1.5px solid var(--bl)}
.faq-q{display:flex;justify-content:space-between;align-items:center;cursor:pointer;font-weight:700;font-size:.88rem;color:var(--dk);gap:1rem;padding:.9rem 0;user-select:none;font-family:'Lato',sans-serif}
.faq-i{color:var(--org);transition:transform .3s;flex-shrink:0;font-style:normal;font-weight:900;font-size:1.1rem}
.faq-a{max-height:0;overflow:hidden;transition:max-height .35s ease,padding-bottom .3s;font-size:.85rem;color:var(--mid);line-height:1.78}
.faq-item.open .faq-a{max-height:300px;padding-bottom:.8rem}
.faq-item.open .faq-i{transform:rotate(45deg)}
.cta{background:linear-gradient(135deg,var(--dk) 0%,var(--dk2) 100%);padding:4.5rem 5%;text-align:center;position:relative;overflow:hidden}
.cta::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 55% 65% at 50% 50%,rgba(255,107,43,.1) 0%,transparent 70%)}
.cta h2{font-size:clamp(1.6rem,3vw,2.5rem);color:#fff;margin-bottom:.8rem;position:relative}
.cta .ct-p{color:rgba(255,255,255,.5);max-width:500px;margin:0 auto 1.8rem;position:relative;font-size:.92rem;line-height:1.7}
.btn-row{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;position:relative}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;max-width:900px;margin:0 auto}
.step{text-align:center;padding:1.4rem 1rem}
.step-n{width:50px;height:50px;background:var(--org);color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-size:1.2rem;font-weight:700;margin:0 auto .85rem;box-shadow:0 4px 18px rgba(255,107,43,.35)}
.step h4{font-size:.88rem;color:#fff;margin-bottom:.22rem}
.step p{font-size:.78rem;color:rgba(255,255,255,.42);line-height:1.6}
.sg{display:grid;grid-template-columns:repeat(4,1fr);gap:.85rem}
.sc-card{background:#fff;border:1.5px solid var(--bl);border-radius:var(--r);padding:1rem;transition:all var(--tr);display:block}
.sc-card:hover{border-color:var(--org);box-shadow:0 4px 18px rgba(255,107,43,.1);transform:translateY(-3px)}
.sc-card h4{font-size:.88rem;margin-bottom:.05rem}
.sc-pc{font-size:.64rem;color:var(--mid);margin-bottom:.28rem}
.sc-cta{font-size:.7rem;font-weight:700;color:var(--org);font-family:'Lato',sans-serif}
.fc{background:#fff;border:1.5px solid var(--bl);border-radius:var(--r);padding:1.9rem;box-shadow:var(--sh)}
.fc h3{font-size:1.35rem;margin-bottom:.25rem}
.fc>.fc-sub{color:var(--mid);font-size:.84rem;margin-bottom:1rem}
.fg{margin-bottom:.72rem}
.fg label{display:block;font-size:.7rem;font-weight:700;margin-bottom:.2rem;color:#444;letter-spacing:.3px;font-family:'Lato',sans-serif;text-transform:uppercase}
.fg input,.fg select,.fg textarea{width:100%;padding:.7rem .9rem;border:1.5px solid var(--bl);border-radius:8px;font-family:'Lato',sans-serif;font-size:1rem;color:var(--dk);background:#fff;transition:border-color var(--tr);-webkit-appearance:none}
.fg input:focus,.fg select:focus,.fg textarea:focus{outline:none;border-color:var(--org);box-shadow:0 0 0 3px rgba(255,107,43,.1)}
.fg textarea{resize:vertical;min-height:88px}
.fg2{display:grid;grid-template-columns:1fr 1fr;gap:.7rem}
.fn{font-size:.7rem;color:var(--mid);text-align:center;margin-top:.45rem}
.fmsg{padding:.7rem 1rem;border-radius:8px;font-weight:700;font-size:.85rem;margin-bottom:.55rem;display:none}
.fmsg.ok{background:#dcfce7;color:#15803d;border:1.5px solid #86efac}
.fmsg.err{background:#fee2e2;color:#dc2626;border:1.5px solid #fca5a5}
.fc-dk{background:rgba(255,255,255,.06);border:1.5px solid rgba(255,255,255,.12);border-radius:14px;padding:1.6rem}
.fc-dk h3{color:#fff;font-size:1.1rem;margin-bottom:.85rem}
.fc-dk .fg label{color:rgba(255,255,255,.4)}
.fc-dk .fg input,.fc-dk .fg select,.fc-dk .fg textarea{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14);color:#fff}
.fc-dk .fg input::placeholder,.fc-dk .fg textarea::placeholder{color:rgba(255,255,255,.3)}
.ft{background:var(--dk);padding:3.5rem 5% 1.8rem}
.ft-grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr 1fr;gap:1.8rem;margin-bottom:2rem}
.ft-brand img{height:32px;filter:brightness(10);margin-bottom:.8rem}
.ft-brand p{font-size:.78rem;color:rgba(255,255,255,.28);line-height:1.7;max-width:220px}
.ft-col h4{font-size:.84rem;color:#fff;margin-bottom:.7rem;font-weight:700}
.ft-col ul li{margin-bottom:.3rem}
.ft-col ul a{font-size:.76rem;color:rgba(255,255,255,.3);transition:color var(--tr)}
.ft-col ul a:hover{color:#fff}
.fci{display:flex;align-items:flex-start;gap:.42rem;margin-bottom:.45rem;font-size:.76rem}
.fci .ico{color:var(--org);flex-shrink:0}
.fci a,.fci span{color:rgba(255,255,255,.36);transition:color var(--tr)}
.fci a:hover{color:#fff}
.ft-subs{margin-bottom:.55rem}
.ft-st{font-size:.6rem;color:rgba(255,255,255,.18);text-transform:uppercase;letter-spacing:1px;margin-bottom:.18rem;font-family:'Lato',sans-serif}
.ft-sl{font-size:.69rem;color:rgba(255,255,255,.22)}
.ft-sl a{color:rgba(255,255,255,.22);transition:color var(--tr)}
.ft-sl a:hover{color:#fff}
.ft-bot{border-top:1px solid rgba(255,255,255,.06);padding-top:1.2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.8rem;font-size:.73rem;color:rgba(255,255,255,.2)}
.ft-links{display:flex;gap:1.4rem}
.ft-links a{color:rgba(255,255,255,.25)}
.ft-links a:hover{color:#fff}
.mob-call{display:none;position:fixed;bottom:0;left:0;right:0;background:var(--org);color:#fff;text-align:center;padding:1rem;font-family:'Lato',sans-serif;font-size:1rem;font-weight:700;z-index:9999;text-decoration:none;box-shadow:0 -4px 20px rgba(255,107,43,.35)}
.rv{opacity:0;transform:translateY(18px);transition:opacity .5s ease,transform .5s ease}
@media(max-width:1100px){.ft-grid{grid-template-columns:1fr 1fr 1fr}.svc-in{grid-template-columns:1fr}}
@media(max-width:900px){.g3{grid-template-columns:1fr 1fr}.g2{grid-template-columns:1fr;gap:2rem}.tg{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr 1fr}.sg{grid-template-columns:1fr 1fr}.ft-grid{grid-template-columns:1fr 1fr}.drop{display:none!important}}
@media(max-width:768px){
  body{padding-bottom:62px}
  .tb{display:none}
  .nav{height:58px;padding:0 4%}
  :root{--hn:58px}
  .nav-links,.nav-cta a.btn,.nav-cta a[href^="tel"]{display:none}
  .ham{display:flex}
  .mob-call{display:block}
  .ph{padding:2.5rem 4% 3rem}
  .ph h1{font-size:clamp(1.4rem,7vw,2rem)}
  .ph .ph-p{font-size:.88rem}
  .h-btns{flex-direction:column}
  .h-btns .btn{width:100%;justify-content:center;padding:1rem;font-size:.95rem}
  .sec{padding:2.8rem 4%}
  .tbar{gap:.75rem;padding:.65rem 4%}
  .tbar-i{font-size:.72rem}
  .g3{grid-template-columns:1fr}
  .g4{grid-template-columns:1fr 1fr}
  .tg{grid-template-columns:1fr}
  .steps{grid-template-columns:1fr 1fr}
  .sg{grid-template-columns:1fr 1fr}
  .pg{grid-template-columns:1fr}
  .fg2{grid-template-columns:1fr}
  .btn-row{flex-direction:column;align-items:center}
  .btn-row .btn{width:100%;max-width:320px}
  .svc-in{grid-template-columns:1fr!important;padding:0!important}
  .h2{font-size:clamp(1.35rem,5.5vw,1.9rem)}
  .cta{padding:3rem 4%}
  .ft-grid{grid-template-columns:1fr 1fr;gap:1.5rem}
}
@media(max-width:480px){.g4{grid-template-columns:1fr}.sg{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr}.ft-grid{grid-template-columns:1fr}}
`;

const JS=`
function openMenu(){var m=document.getElementById('mob'),b=document.querySelector('.ham'),s=b.querySelectorAll('span'),o=m.classList.toggle('open');s[0].style.transform=o?'translateY(7px) rotate(45deg)':'';s[1].style.opacity=o?'0':'1';s[2].style.transform=o?'translateY(-7px) rotate(-45deg)':'';}
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('#mob a').forEach(function(a){a.addEventListener('click',function(){document.getElementById('mob').classList.remove('open');});});
  document.querySelectorAll('.faq-q').forEach(function(q){q.addEventListener('click',function(){var it=q.closest('.faq-item'),op=it.classList.contains('open');document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');});if(!op)it.classList.add('open');});});
  var obs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('rv');obs.unobserve(e.target);}});},{threshold:0.06});
  document.querySelectorAll('.rv').forEach(function(el){obs.observe(el);});
  var form=document.getElementById('cForm');
  if(form){form.addEventListener('submit',async function(e){e.preventDefault();var btn=form.querySelector('[type=submit]'),msg=document.getElementById('fMsg'),orig=btn.innerHTML;btn.innerHTML='Sending...';btn.disabled=true;if(msg)msg.style.display='none';try{var d={};new FormData(form).forEach(function(v,k){d[k]=v;});d.page=window.location.pathname;var r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});var j=await r.json();if(j.success){if(msg){msg.className='fmsg ok';msg.textContent='Thanks! We will call you back shortly.';msg.style.display='block';}form.reset();btn.innerHTML='Sent!';setTimeout(function(){btn.innerHTML=orig;btn.disabled=false;},5000);}else throw new Error();}catch(err){if(msg){msg.className='fmsg err';msg.textContent='Could not send — please call us on +61 499 468 971';}btn.innerHTML=orig;btn.disabled=false;}});}
});
`;

const FONTS=`<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Lato:wght@400;700&display=swap">`;

const head=(title,desc,can,extra='')=>`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${S.url}${can}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${S.url}${can}"><meta property="og:image" content="${S.logo}"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${title}"><meta name="robots" content="index,follow"><link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><text y='28' font-size='28'>💻</text></svg>">${FONTS}${extra}<style>${CSS}</style></head><body>`;

const foot=()=>`<script>${JS}<\/script></body></html>`;

const topbar=()=>`<div class="tb"><span>Melbourne Western &amp; Northern Suburbs — 120+ Areas Covered</span><div class="tb-r"><a href="tel:${S.phone}">${S.phone}</a><a href="mailto:${S.email}">${S.email}</a></div></div>`;

const nav=(active='')=>{
  const drop=SVCS.map(sv=>`<a href="/services/${sv.s}">${sv.icon} ${sv.t}</a>`).join('');
  const links=[['/',`Home`],['/services',`Services`],['/personal',`Personal`],['/business',`Business`],['/areas',`Areas`],['/blog',`Blog`],['/contact',`Contact`]];
  return`${topbar()}
<nav class="nav">
<a class="nav-logo" href="/"><img src="${S.logo}" alt="${S.name}" width="152" height="38" loading="eager"></a>
<ul class="nav-links">
${links.map(([h,l])=>`<li>${h==='/services'?`<a href="/services"${active==='/services'?' class="on"':''}>Services &#9660;</a><div class="drop">${drop}</div>`:`<a href="${h}"${active===h?' class="on"':''}>${l}</a>`}</li>`).join('')}
</ul>
<div class="nav-cta"><a href="tel:${S.phone}" class="btn bo bsm">Call Now</a><a href="/contact" class="btn bd bsm">Free Quote</a></div>
<button class="ham" onclick="openMenu()" aria-label="Menu"><span></span><span></span><span></span></button>
</nav>
<div class="mob" id="mob">
${links.map(([h,l])=>`<a href="${h}">${l}</a>${h==='/services'?SVCS.map(sv=>`<a href="/services/${sv.s}" class="ms">${sv.icon} ${sv.t}</a>`).join(''):''}` ).join('')}
<a href="tel:${S.phone}" style="color:var(--org);font-size:1rem;margin-top:.5rem;border-bottom:none">${S.phone}</a>
<a href="/contact" class="btn bo bfl" style="margin-top:.75rem">Get a Free Quote</a>
</div>
<a class="mob-call" href="tel:${S.phone}">📞 Call Now — ${S.phone}</a>`;
};

const footer=()=>{
  const wl=WEST.slice(0,18).map(s=>`<a href="/areas/${slug(s.n)}">${s.n}</a>`).join(' · ');
  const nl=NORTH.slice(0,18).map(s=>`<a href="/areas/${slug(s.n)}">${s.n}</a>`).join(' · ');
  return`<footer class="ft">
<div class="con">
<div class="ft-grid">
  <div class="ft-brand">
    <img src="${S.logo}" alt="${S.name}" loading="lazy">
    <p>Melbourne's most affordable computer repairs and tech support — western and northern suburbs. No Fix, No Fee guaranteed.</p>
  </div>
  <div class="ft-col"><h4>Computer Support</h4><ul>
    ${SVCS.filter(s=>s.cat==='Repairs').map(s=>`<li><a href="/services/${s.s}">${s.t}</a></li>`).join('')}
  </ul></div>
  <div class="ft-col"><h4>Setup & Security</h4><ul>
    ${SVCS.filter(s=>['Setup','Security','Network'].includes(s.cat)).map(s=>`<li><a href="/services/${s.s}">${s.t}</a></li>`).join('')}
  </ul></div>
  <div class="ft-col"><h4>Business IT</h4><ul>
    ${SVCS.filter(s=>s.cat==='Business').map(s=>`<li><a href="/services/${s.s}">${s.t}</a></li>`).join('')}
    <li><a href="/personal">For Home Users</a></li>
    <li><a href="/business">For Businesses</a></li>
  </ul></div>
  <div class="ft-col"><h4>Contact</h4>
    <div class="fci"><span class="ico">📞</span><a href="tel:${S.phone}">${S.phone}</a></div>
    <div class="fci"><span class="ico">✉</span><a href="mailto:${S.email}">${S.email}</a></div>
    <div class="fci"><span class="ico">📍</span><span>Melbourne West &amp; North</span></div>
    <a href="/contact" class="btn bo" style="width:100%;margin-top:.9rem;padding:.65rem 1rem;font-size:.82rem">Get Free Quote →</a>
  </div>
</div>
<div class="ft-subs"><p class="ft-st">Western Suburbs:</p><p class="ft-sl">${wl} <a href="/areas">+ more</a></p></div>
<div class="ft-subs"><p class="ft-st">Northern Suburbs:</p><p class="ft-sl">${nl} <a href="/areas">+ more</a></p></div>
<div class="ft-bot"><p>© ${new Date().getFullYear()} Computer Crew. All rights reserved. Melbourne VIC Australia.</p><div class="ft-links"><a href="/contact">Privacy</a><a href="/contact">Terms</a></div></div>
</div></footer>`;
};

const form=(id='cForm')=>`
<div class="fc">
  <h3>Get a Free Quote</h3>
  <p class="fc-sub">A technician will call back within 30 minutes.</p>
  <div id="fMsg" class="fmsg"></div>
  <form id="${id}" novalidate>
    <div class="fg"><label>Your Name</label><input type="text" name="name" placeholder="John Smith" autocomplete="name"></div>
    <div class="fg2">
      <div class="fg"><label>Phone *</label><input type="tel" name="phone" placeholder="+61 4XX XXX XXX" required autocomplete="tel"></div>
      <div class="fg"><label>Email</label><input type="email" name="email" placeholder="you@email.com" autocomplete="email"></div>
    </div>
    <div class="fg"><label>Service Needed</label>
      <select name="service">
        <option value="">Select service...</option>
        ${SVCS.map(s=>`<option value="${s.s}">${s.t}</option>`).join('')}
        <option value="other">Other / Not sure</option>
      </select>
    </div>
    <div class="fg"><label>Your Suburb</label><input type="text" name="suburb" placeholder="e.g. Footscray" autocomplete="address-level2"></div>
    <div class="fg"><label>Tell us more</label><textarea name="message" placeholder="Briefly describe your tech problem..."></textarea></div>
    <button type="submit" class="btn bo bfl">Send Request →</button>
    <p class="fn">No Fix, No Fee · Same-day service · 14-Day Work Guarantee</p>
  </form>
</div>`;

const formDark=(id='cForm2')=>`
<div class="fc-dk">
  <h3>Get a Callback Today</h3>
  <div id="fMsg2" class="fmsg"></div>
  <form id="${id}" novalidate>
    <div class="fg"><label>Name</label><input type="text" name="name" placeholder="Your name" autocomplete="name"></div>
    <div class="fg"><label>Phone *</label><input type="tel" name="phone" placeholder="+61 4XX XXX XXX" required autocomplete="tel"></div>
    <div class="fg"><label>Service</label>
      <select name="service">
        <option value="">Select...</option>
        ${SVCS.map(s=>`<option value="${s.s}">${s.t}</option>`).join('')}
      </select>
    </div>
    <div class="fg"><label>Message</label><textarea name="message" placeholder="Describe your issue briefly..."></textarea></div>
    <button type="submit" class="btn bo bfl">Get a Free Quote →</button>
  </form>
</div>`;

const reviews=()=>`
<div class="tg">
  <div class="tc rv"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Same-day visit to Hoppers Crossing. Fixed my slow PC in 45 minutes. The 15-minute billing was incredibly fair.</p><div class="tc-auth">Sarah M.</div><div class="tc-role">Hoppers Crossing</div></div>
  <div class="tc rv"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Set up our office network, Microsoft 365 and all printers in Broadmeadows. Professional, fast and much cheaper than anyone else.</p><div class="tc-auth">James T.</div><div class="tc-role">Business Owner, Broadmeadows</div></div>
  <div class="tc rv"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>My Mac died in Tarneit — same-day visit, all data recovered. Also mounted our TV and set up the smart home. Brilliant service.</p><div class="tc-auth">Priya K.</div><div class="tc-role">Tarneit</div></div>
  <div class="tc rv"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Came to help Mum in Craigieburn — set up her iPad, email and video calling. So patient and kind. Will use again without question.</p><div class="tc-auth">David R.</div><div class="tc-role">Craigieburn</div></div>
  <div class="tc rv"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Removed a nasty virus from my laptop in Sunshine in under an hour. Set up proper antivirus and explained how to stay safe.</p><div class="tc-auth">Angela C.</div><div class="tc-role">Sunshine</div></div>
  <div class="tc rv"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Set up our whole smart home — Google Home, smart lights, Ring doorbell. Everything works perfectly. Worth every cent.</p><div class="tc-auth">Mark &amp; Lisa</div><div class="tc-role">Point Cook</div></div>
</div>`;

const schema=()=>JSON.stringify({"@context":"https://schema.org","@type":"LocalBusiness","name":S.name,"url":S.url,"telephone":S.phone,"email":S.email,"image":S.logo,"description":"Melbourne's most affordable computer repairs and tech support. No Fix, No Fee. Same-day service across western and northern suburbs.","address":{"@type":"PostalAddress","addressLocality":"Melbourne","addressRegion":"VIC","addressCountry":"AU"},"geo":{"@type":"GeoCoordinates","latitude":-37.8136,"longitude":144.9631},"areaServed":[{"@type":"City","name":"Melbourne"},{"@type":"State","name":"Victoria"}],"priceRange":"$","openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"08:00","closes":"19:00"}]});

// ── HOME PAGE ──────────────────────────────────────────────────
function buildHome(){
  const sc=SVCS.map(sv=>`
<div class="card rv">
  <div class="c-ico">${sv.icon}</div>
  <h3 style="font-size:.95rem;margin-bottom:.35rem">${sv.t}</h3>
  <p style="font-size:.82rem;color:var(--mid);line-height:1.6">${sv.d.split('.')[0]}.</p>
  <a href="/services/${sv.s}" class="c-lnk">Learn more →</a>
</div>`).join('');

  const html=`${head(`Computer Repairs Melbourne — Same Day | ${S.name}`,`Melbourne's most affordable computer repairs and tech support. Remote from $20/15min, onsite from $30/15min. No Fix No Fee. Same-day across 120+ western and northern suburbs.`,'/','<script type="application/ld+json">' + schema() + '<\/script>')}
${nav('/')}
<section class="ph">
  <div class="con">
    <span class="lbl">Melbourne's Most Affordable IT Support</span>
    <h1>Fast, Affordable <em>Computer Repairs</em><br>& Tech Support in Melbourne</h1>
    <p class="ph-p">Remote support from <strong style="color:#fff">$20/15min</strong>. Onsite visits from <strong style="color:#fff">$30/15min</strong>. Same-day across 120+ Melbourne suburbs. No Fix, No Fee — guaranteed.</p>
    <div class="pills">
      <span class="pill">✓ No Fix, No Fee</span>
      <span class="pill">✓ Same-Day Service</span>
      <span class="pill">✓ 14-Day Guarantee</span>
      <span class="pill">✓ 120+ Suburbs</span>
      <span class="pill">✓ All Brands</span>
    </div>
    <div class="h-btns">
      <a href="tel:${S.phone}" class="btn bo blg">📞 Call Now — Free Quote</a>
      <a href="/contact" class="btn bow blg">Book Online →</a>
    </div>
  </div>
</section>
<div class="tbar">
  <span class="tbar-i">⚡ Same-Day Service</span>
  <span class="tbar-i">🛡️ No Fix, No Fee</span>
  <span class="tbar-i">✅ 14-Day Work Guarantee</span>
  <span class="tbar-i">📍 120+ Suburbs Covered</span>
  <span class="tbar-i">💰 Pay Per 15 Minutes</span>
</div>
<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="ctr"><span class="lbl">All Services</span><h2 class="h2">Complete Tech Support for Home &amp; Business</h2><p class="sub">From computer repairs to smart home setup — we fix, install and support all technology. All suburbs, all devices, all brands.</p></div>
    <div class="g4">${sc}</div>
    <div class="ctr" style="margin-top:2rem"><a href="/services" class="btn bo blg">View All Services →</a></div>
  </div>
</section>
<section class="sec" style="background:var(--dk)">
  <div class="con">
    <div class="ctr"><span class="lbl">How It Works</span><h2 class="h2" style="color:#fff">Simple, Transparent Service</h2></div>
    <div class="steps">
      <div class="step"><div class="step-n">1</div><h4>Call or Book Online</h4><p>Call ${S.phone} or use our online form. We confirm your booking within minutes.</p></div>
      <div class="step"><div class="step-n">2</div><h4>We Come to You</h4><p>A technician arrives at your home or office — usually same day.</p></div>
      <div class="step"><div class="step-n">3</div><h4>Problem Diagnosed</h4><p>We diagnose the issue and give you a clear upfront quote. No surprises.</p></div>
      <div class="step"><div class="step-n">4</div><h4>Fixed &amp; Guaranteed</h4><p>We fix it. You pay only for time worked. 14-day work guarantee included.</p></div>
    </div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <span class="lbl">Our Pricing</span>
        <h2 class="h2">Fair, Transparent Pricing</h2>
        <p style="color:var(--mid);line-height:1.75;margin-bottom:1.5rem">We bill in 15-minute increments — you only pay for the exact time worked. A 20-minute fix costs $40–$60, not a full hour minimum. No hidden fees, no call-out charges.</p>
        <div class="fi"><div class="fi-ico">🛡️</div><div><h4>No Fix, No Fee</h4><p>If we can't fix your problem, you pay absolutely nothing.</p></div></div>
        <div class="fi"><div class="fi-ico">✅</div><div><h4>14-Day Work Guarantee</h4><p>Same issue returns within 14 days? We fix it again at no charge.</p></div></div>
        <div class="fi"><div class="fi-ico">💰</div><div><h4>Pay Per 15 Minutes</h4><p>Billed in 15-minute increments. Fair, transparent, no surprises.</p></div></div>
      </div>
      <div>
        <div class="px-box">
          <h3>Our Rates</h3>
          <div class="px-row"><div><p class="px-lbl">Remote Support</p><p class="px-sub">Phone &amp; screen share — any device</p></div><div class="px-price">$20<small>/15min</small></div></div>
          <div class="px-row hot"><div><p class="px-lbl">Onsite — Home Visit</p><p class="px-sub">We come to you — most popular</p></div><div class="px-price">$30<small>/15min</small></div></div>
          <p class="px-note">No call-out fee. No minimum hours. Billed per 15 minutes worked.</p>
          <div class="px-cta"><p>Free phone consultation — always</p><a href="tel:${S.phone}">${S.phone}</a></div>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="ctr"><span class="lbl">Customer Reviews</span><h2 class="h2">What Melbourne Clients Say</h2><p class="sub">Trusted by hundreds of satisfied customers across Melbourne's western and northern suburbs.</p></div>
    ${reviews()}
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="ctr"><span class="lbl">Service Areas</span><h2 class="h2">Covering 120+ Melbourne Suburbs</h2><p class="sub">Onsite visits across western and northern Melbourne suburbs. Remote support available Australia-wide.</p></div>
    <div class="sg">
      ${ALL.slice(0,16).map(s=>`<a href="/areas/${slug(s.n)}" class="sc-card rv"><p class="sc-pc">${s.p} · ${s.r}</p><h4>${s.n}</h4><p class="sc-cta">Computer repairs in ${s.n} →</p></a>`).join('')}
    </div>
    <div class="ctr" style="margin-top:1.5rem"><a href="/areas" class="btn bo blg">View All 120+ Suburbs →</a></div>
  </div>
</section>
<div class="cta">
  <h2>Need a Technician Today?</h2>
  <p class="ct-p">Same-day service across Melbourne's western and northern suburbs. Call now for a free phone consultation.</p>
  <div class="btn-row">
    <a href="tel:${S.phone}" class="btn bo blg">📞 ${S.phone}</a>
    <a href="/contact" class="btn bow blg">Book Online →</a>
  </div>
</div>
${footer()}
${foot()}`;
  wr(OUT+'/index.html', html);
}

// ── SERVICES INDEX ─────────────────────────────────────────────
function buildServices(){
  const cats=Object.entries(SVCS.reduce((a,s)=>{if(!a[s.cat])a[s.cat]=[];a[s.cat].push(s);return a;},{}));
  const body=cats.map(([cat,svcs])=>`
<div style="margin-bottom:3rem">
  <h2 class="h2" style="margin-bottom:1.2rem">${cat}</h2>
  <div class="g3">
    ${svcs.map(s=>`<div class="card rv"><div class="c-ico">${s.icon}</div><h3 style="font-size:.95rem;margin-bottom:.3rem">${s.t}</h3><p style="font-size:.82rem;color:var(--mid);line-height:1.6;margin-bottom:.75rem">${s.d.split('.')[0]}.</p><a href="/services/${s.s}" class="btn bo" style="padding:.55rem 1rem;font-size:.8rem">Learn More →</a></div>`).join('')}
  </div>
</div>`).join('');

  const html=`${head(`All Services — Computer Repairs Melbourne | ${S.name}`,`Full list of Computer Crew services — computer repairs, virus removal, Wi-Fi setup, smart home, business IT and more. Same-day Melbourne.`,'/services')}
${nav('/services')}
<section class="ph">
  <div class="con">
    <span class="lbl">All Services</span>
    <h1>Computer Repair &amp; <em>Tech Support</em> Services</h1>
    <p class="ph-p">Everything from basic computer repairs to full smart home installations. All suburbs, all devices, all brands. Remote from $20/15min, onsite from $30/15min.</p>
    <div class="h-btns"><a href="tel:${S.phone}" class="btn bo blg">📞 Call Now</a><a href="/contact" class="btn bow blg">Book Online →</a></div>
  </div>
</section>
<section class="sec"><div class="con">${body}</div></section>
<div class="cta">
  <h2>Not Sure Which Service You Need?</h2>
  <p class="ct-p">Call us and describe your problem. We will tell you exactly what is needed and give you a free quote.</p>
  <div class="btn-row"><a href="tel:${S.phone}" class="btn bo blg">📞 ${S.phone}</a><a href="/contact" class="btn bow blg">Book Online →</a></div>
</div>
${footer()}${foot()}`;
  wr(OUT+'/services/index.html', html);
}

// ── SERVICE PAGES ──────────────────────────────────────────────
function buildServicePage(sv){
  const incList=sv.i.map(i=>`<li>${i}</li>`).join('');
  const faqHtml=(sv.faqs||[]).map(f=>`<div class="faq-item"><div class="faq-q">${f.q}<span class="faq-i">+</span></div><div class="faq-a">${f.a}</div></div>`).join('');
  const faqSchema=sv.faqs?`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":(sv.faqs||[]).map(f=>({"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}))})}<\/script>`:'';
  const bread=`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":S.url+"/"},{"@type":"ListItem","position":2,"name":"Services","item":S.url+"/services"},{"@type":"ListItem","position":3,"name":sv.t,"item":S.url+"/services/"+sv.s}]})}<\/script>`;

  const html=`${head(`${sv.h} | ${S.name}`,sv.m,`/services/${sv.s}`,faqSchema+bread)}
${nav('/services')}
<section class="svc-hero">
  <div class="svc-in">
    <div>
      <span class="lbl">${sv.cat}</span>
      <h1>${sv.h}</h1>
      <p class="si-p">${sv.d}</p>
      <div class="h-btns">
        <a href="tel:${S.phone}" class="btn bo blg">📞 Call Now — Free Quote</a>
        <a href="/contact" class="btn bow blg">Book Online →</a>
      </div>
    </div>
    <div>
      <div class="px-box">
        <h3>Pricing</h3>
        <div class="px-row"><div><p class="px-lbl">Remote Support</p><p class="px-sub">Phone &amp; screen share</p></div><div class="px-price">$20<small>/15min</small></div></div>
        <div class="px-row hot"><div><p class="px-lbl">Onsite Visit</p><p class="px-sub">We come to your home</p></div><div class="px-price">$30<small>/15min</small></div></div>
        <p class="px-note">No call-out fee. No Fix, No Fee guaranteed.</p>
        <div class="px-cta"><p>Free phone consultation</p><a href="tel:${S.phone}">${S.phone}</a></div>
      </div>
    </div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <span class="lbl">What We Fix</span>
        <h2 class="h2">What's Included</h2>
        <ul class="cl">${incList}</ul>
        <a href="tel:${S.phone}" class="btn bo blg">📞 Call for a Free Quote</a>
      </div>
      <div>
        ${faqHtml?`<h2 class="h2">Common Questions</h2><div>${faqHtml}</div>`:''}
      </div>
    </div>
  </div>
</section>
<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="ctr"><span class="lbl">Reviews</span><h2 class="h2">What Our Clients Say</h2></div>
    ${reviews()}
  </div>
</section>
<div class="cta">
  <h2>Book ${sv.t} Today</h2>
  <p class="ct-p">Same-day service across 120+ Melbourne suburbs. No Fix, No Fee guaranteed.</p>
  <div class="btn-row"><a href="tel:${S.phone}" class="btn bo blg">📞 ${S.phone}</a><a href="/contact" class="btn bow blg">Book Online →</a></div>
</div>
${footer()}${foot()}`;
  wr(OUT+`/services/${sv.s}/index.html`, html);
}

// ── PERSONAL PAGE ──────────────────────────────────────────────
function buildPersonal(){
  const html=`${head(`Personal & Home Computer Repair Melbourne | ${S.name}`,`Home computer repairs, laptop fixes, Wi-Fi setup, smart home and tech training across Melbourne. Remote from $20/15min, onsite from $30/15min.`,'/personal')}
${nav('/personal')}
<section class="ph">
  <div class="con">
    <span class="lbl">For Home Users</span>
    <h1>Home Computer Support &amp; <em>Repairs</em> Melbourne</h1>
    <p class="ph-p">Patient, friendly tech support for Melbourne home users. We come to you — no need to carry your computer anywhere. Plain English, fair prices, No Fix No Fee.</p>
    <div class="pills"><span class="pill">✓ We Come to Your Home</span><span class="pill">✓ All Devices &amp; Brands</span><span class="pill">✓ Seniors Welcome</span><span class="pill">✓ No Fix, No Fee</span></div>
    <div class="h-btns"><a href="tel:${S.phone}" class="btn bo blg">📞 Call Now — Free Quote</a><a href="/contact" class="btn bow blg">Book Online →</a></div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="ctr"><span class="lbl">Pricing</span><h2 class="h2">Simple, Fair Pricing</h2><p class="sub">No minimum hours. No call-out fee. You pay only for the time we actively work — billed per 15 minutes.</p></div>
    <div class="pg">
      <div class="pc"><h4>Remote Support</h4><div class="pn">$20<span>/15min</span></div><p>Via phone and screen share</p><ul class="pf cl" style="text-align:left"><li>No travel time</li><li>Most software issues</li><li>Email and account help</li><li>Available same day</li></ul><a href="tel:${S.phone}" class="btn bo bfl" style="margin-top:1rem">Call Now</a></div>
      <div class="pc hot"><div class="hot-badge" style="display:inline-block;background:var(--org);color:#fff;font-size:.63rem;font-weight:700;padding:.15rem .5rem;border-radius:100px;margin-bottom:.3rem">Most Popular</div><h4>Onsite Home Visit</h4><div class="pn">$30<span>/15min</span></div><p>We come to your home</p><ul class="pf cl" style="text-align:left"><li>No travel fee</li><li>All hardware and software</li><li>We bring all tools and parts</li><li>Same-day available</li></ul><a href="tel:${S.phone}" class="btn bo bfl" style="margin-top:1rem">Book Now</a></div>
    </div>
    <p style="text-align:center;font-size:.8rem;color:var(--mid);margin-top:1rem">No Fix, No Fee guaranteed on all services. 14-Day Work Guarantee included.</p>
  </div>
</section>
<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="ctr"><span class="lbl">Popular Home Services</span><h2 class="h2">How We Help Melbourne Households</h2></div>
    <div class="g3">
      ${SVCS.filter(s=>!['Business','Smart Home'].includes(s.cat)).slice(0,9).map(s=>`<div class="card rv"><div class="c-ico">${s.icon}</div><h3 style="font-size:.95rem;margin-bottom:.3rem">${s.t}</h3><p style="font-size:.82rem;color:var(--mid);line-height:1.6;margin-bottom:.75rem">${s.d.split('.')[0]}.</p><a href="/services/${s.s}" class="btn bo" style="padding:.55rem 1rem;font-size:.8rem">Learn More →</a></div>`).join('')}
    </div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="ctr"><span class="lbl">Reviews</span><h2 class="h2">What Home Clients Say</h2></div>
    ${reviews()}
  </div>
</section>
<div class="cta">
  <h2>Book a Home Visit Today</h2>
  <p class="ct-p">Same-day service available. We come to your home across 120+ Melbourne suburbs. Free phone consultation always.</p>
  <div class="btn-row"><a href="tel:${S.phone}" class="btn bo blg">📞 ${S.phone}</a><a href="/contact" class="btn bow blg">Book Online →</a></div>
</div>
${footer()}${foot()}`;
  wr(OUT+'/personal/index.html', html);
}

// ── BUSINESS PAGE ──────────────────────────────────────────────
function buildBusiness(){
  const bizsvcs=SVCS.filter(s=>s.cat==='Business');
  const html=`${head(`Business IT Support Melbourne — Small Business IT | ${S.name}`,`Affordable IT support for Melbourne small businesses. Same-day onsite, Microsoft 365, networking, cybersecurity. No lock-in contracts.`,'/business')}
${nav('/business')}
<section class="ph">
  <div class="con">
    <span class="lbl">For Businesses</span>
    <h1>Business IT Support <em>Melbourne</em> — Affordable &amp; Reliable</h1>
    <p class="ph-p">IT support tailored for Melbourne small businesses and sole traders. From sole traders to teams of 50. Same-day response. No lock-in contracts. Plain English, fair prices.</p>
    <div class="pills"><span class="pill">✓ Same-Day Response</span><span class="pill">✓ No Lock-In Contracts</span><span class="pill">✓ Microsoft 365 Experts</span><span class="pill">✓ Onsite Across Melbourne</span></div>
    <div class="h-btns"><a href="tel:${S.phone}" class="btn bo blg">📞 Call Now — Free Assessment</a><a href="/contact" class="btn bow blg">Get a Quote →</a></div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <span class="lbl">Why Computer Crew for Business</span>
        <h2 class="h2">IT Support That Fits Your Business</h2>
        <p style="color:var(--mid);line-height:1.75;margin-bottom:1.5rem">We understand that small businesses need reliable IT without enterprise prices or lock-in contracts. Our business IT support is flexible, responsive and genuinely affordable.</p>
        <div class="fi rv"><div class="fi-ico">⚡</div><div><h4>Same-Day Response</h4><p>Urgent IT issues get same-day onsite or remote support. We know downtime costs money.</p></div></div>
        <div class="fi rv"><div class="fi-ico">💰</div><div><h4>No Lock-In Contracts</h4><p>Pay per visit or choose a monthly plan. No minimum commitments. We earn your business through great service.</p></div></div>
        <div class="fi rv"><div class="fi-ico">🧑‍💼</div><div><h4>Plain English, Always</h4><p>No jargon. We explain exactly what is wrong and what it costs to fix before touching anything.</p></div></div>
        <div class="fi rv"><div class="fi-ico">🔒</div><div><h4>Cybersecurity Built In</h4><p>Every engagement includes basic security review. We proactively protect your business data.</p></div></div>
      </div>
      <div>${form()}</div>
    </div>
  </div>
</section>
<section class="sec" style="background:var(--lt)">
  <div class="con">
    <div class="ctr"><span class="lbl">Business Services</span><h2 class="h2">IT Services for Melbourne Businesses</h2></div>
    <div class="g3">
      ${bizsvcs.map(s=>`<div class="card rv"><div class="c-ico">${s.icon}</div><h3 style="font-size:.95rem;margin-bottom:.3rem">${s.t}</h3><p style="font-size:.82rem;color:var(--mid);line-height:1.6;margin-bottom:.75rem">${s.d.split('.')[0]}.</p><a href="/services/${s.s}" class="btn bo" style="padding:.55rem 1rem;font-size:.8rem">Learn More →</a></div>`).join('')}
    </div>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="ctr"><span class="lbl">Pricing</span><h2 class="h2">Simple Business IT Pricing</h2></div>
    <div class="pg">
      <div class="pc"><h4>Pay Per Visit</h4><div class="pn">$30<span>/15min</span></div><p>Onsite — no lock-in</p><ul class="cl"><li>No minimum hours</li><li>No call-out fee</li><li>Same-day available</li><li>All issues covered</li></ul><a href="tel:${S.phone}" class="btn bo bfl" style="margin-top:1rem">Call Now</a></div>
      <div class="pc hot"><div style="display:inline-block;background:var(--org);color:#fff;font-size:.63rem;font-weight:700;padding:.15rem .5rem;border-radius:100px;margin-bottom:.3rem">Recommended</div><h4>Monthly Support Plan</h4><div class="pn" style="font-size:1.6rem">Custom</div><p>Ongoing IT partnership</p><ul class="cl"><li>Priority response</li><li>Proactive monitoring</li><li>Predictable monthly cost</li><li>Dedicated account manager</li></ul><a href="/contact" class="btn bo bfl" style="margin-top:1rem">Get a Quote</a></div>
    </div>
  </div>
</section>
<div class="cta">
  <h2>Get Business IT Support Today</h2>
  <p class="ct-p">Free phone assessment. Same-day response for urgent issues. No lock-in, no surprise bills.</p>
  <div class="btn-row"><a href="tel:${S.phone}" class="btn bo blg">📞 ${S.phone}</a><a href="/contact" class="btn bow blg">Get a Free Quote →</a></div>
</div>
${footer()}${foot()}`;
  wr(OUT+'/business/index.html', html);
}

// ── AREAS PAGE ────────────────────────────────────────────────
function buildAreas(){
  const westCards=WEST.map(s=>`<a href="/areas/${slug(s.n)}" class="sc-card rv"><p class="sc-pc">${s.p}</p><h4>${s.n}</h4><p class="sc-cta">Computer repairs in ${s.n} →</p></a>`).join('');
  const northCards=NORTH.map(s=>`<a href="/areas/${slug(s.n)}" class="sc-card rv"><p class="sc-pc">${s.p}</p><h4>${s.n}</h4><p class="sc-cta">Computer repairs in ${s.n} →</p></a>`).join('');
  const html=`${head(`Computer Repairs Melbourne Suburbs — All Areas | ${S.name}`,`Computer Crew serves 120+ Melbourne western and northern suburbs with same-day onsite computer repairs and tech support.`,'/areas')}
${nav('/areas')}
<section class="ph">
  <div class="con">
    <span class="lbl">Service Areas</span>
    <h1>Computer Repairs Across <em>120+ Melbourne</em> Suburbs</h1>
    <p class="ph-p">Same-day onsite visits across Melbourne's western and northern suburbs. Remote support available everywhere. No travel fee.</p>
    <div class="h-btns"><a href="tel:${S.phone}" class="btn bo blg">📞 Call Now</a><a href="/contact" class="btn bow blg">Book Online →</a></div>
  </div>
</section>
<section class="sec"><div class="con">
  <span class="lbl">Western Suburbs</span><h2 class="h2" style="margin-bottom:1.5rem">Melbourne Western Suburbs</h2>
  <div class="sg">${westCards}</div>
</div></section>
<section class="sec" style="background:var(--lt)"><div class="con">
  <span class="lbl">Northern Suburbs</span><h2 class="h2" style="margin-bottom:1.5rem">Melbourne Northern Suburbs</h2>
  <div class="sg">${northCards}</div>
</div></section>
<div class="cta">
  <h2>Need a Technician in Your Suburb?</h2>
  <p class="ct-p">Call us now — we confirm availability and pricing in under 2 minutes.</p>
  <div class="btn-row"><a href="tel:${S.phone}" class="btn bo blg">📞 ${S.phone}</a><a href="/contact" class="btn bow blg">Book Online →</a></div>
</div>
${footer()}${foot()}`;
  wr(OUT+'/areas/index.html', html);
}

// ── CONTACT PAGE ──────────────────────────────────────────────
function buildContact(){
  const html=`${head(`Contact Computer Crew Melbourne | ${S.name}`,`Contact Computer Crew for same-day computer repairs and tech support across Melbourne. Call ${S.phone} or use our online form.`,'/contact')}
${nav('/contact')}
<section class="ph">
  <div class="con">
    <span class="lbl">Contact Us</span>
    <h1>Get Fast <em>Tech Support</em> Today</h1>
    <p class="ph-p">Call us or fill in the form — a technician will call back within 30 minutes. Free phone consultation always.</p>
  </div>
</section>
<section class="sec">
  <div class="con">
    <div class="g2">
      <div>
        <h2 class="h2">How to Reach Us</h2>
        <div class="fi" style="margin-bottom:1rem"><div class="fi-ico">📞</div><div><h4>Call or Text</h4><p><a href="tel:${S.phone}" style="color:var(--org);font-weight:700;font-size:1.1rem">${S.phone}</a><br>Mon–Sat 8am–7pm. Free phone consultation.</p></div></div>
        <div class="fi" style="margin-bottom:1rem"><div class="fi-ico">✉</div><div><h4>Email</h4><p><a href="mailto:${S.email}" style="color:var(--org)">${S.email}</a><br>Response within a few hours.</p></div></div>
        <div class="fi" style="margin-bottom:1rem"><div class="fi-ico">📍</div><div><h4>Service Area</h4><p>Melbourne Western &amp; Northern Suburbs — 120+ areas covered. Remote support available nationally.</p></div></div>
        <div class="fi"><div class="fi-ico">⏰</div><div><h4>Hours</h4><p>Monday to Saturday: 8:00am – 7:00pm<br>Same-day service available.</p></div></div>
      </div>
      <div>${form()}</div>
    </div>
  </div>
</section>
${footer()}${foot()}`;
  wr(OUT+'/contact/index.html', html);
}

// ── BLOG PAGE ────────────────────────────────────────────────
function buildBlog(){
  const posts=[
    {t:'How to Speed Up a Slow Computer Without Buying a New One',d:'Most slow computers can be dramatically improved without spending money on new hardware. Here is what actually works.',u:'speed-up-slow-computer',date:'2025-03-01'},
    {t:'Signs Your Computer Has a Virus — and What to Do',d:'Browser pop-ups, sudden slowdowns, strange emails being sent — here is how to tell if you have malware and how to deal with it.',u:'signs-of-computer-virus',date:'2025-02-15'},
    {t:'Why You Should Never Ignore Computer Backups',d:'Most Melbourne households have no backup at all. One hard drive failure or ransomware attack can wipe everything. Here is the right approach.',u:'importance-of-computer-backups',date:'2025-02-01'},
    {t:'SSD vs HDD — Why an SSD Upgrade is the Best Investment for an Old Computer',d:'An SSD upgrade is the single biggest performance improvement for any ageing computer. Here is what you need to know.',u:'ssd-vs-hdd-upgrade',date:'2025-01-20'},
    {t:'How to Set Up Parental Controls on Every Device at Home',d:'Router-level filtering plus device-level controls gives the best protection for your children online. Here is how to do it right.',u:'parental-controls-setup-guide',date:'2025-01-10'},
    {t:'Understanding Melbourne NBN — Why Your Internet Might Be Slow',d:'Slow NBN is a common complaint. Here are the real causes — and how to fix most of them without calling your ISP.',u:'melbourne-nbn-slow-internet-fix',date:'2024-12-20'},
  ];
  const cards=posts.map(p=>`<div class="card rv"><span class="lbl" style="display:block;margin-bottom:.4rem">${p.date}</span><h3 style="font-size:.95rem;margin-bottom:.5rem;line-height:1.4">${p.t}</h3><p style="font-size:.82rem;color:var(--mid);line-height:1.6;margin-bottom:.75rem">${p.d}</p><span style="font-size:.78rem;font-weight:700;color:var(--org)">Read More →</span></div>`).join('');
  const html=`${head(`Tech Tips & Computer Help Blog | ${S.name}`,`Computer Crew blog — tips and advice for Melbourne home and business computer users. How to speed up, protect and get more from your technology.`,'/blog')}
${nav('/blog')}
<section class="ph">
  <div class="con">
    <span class="lbl">Tech Tips &amp; Advice</span>
    <h1>Computer Help &amp; <em>Tech Tips</em> for Melbourne</h1>
    <p class="ph-p">Practical advice from our Melbourne technicians — how to speed up your computer, stay safe online and get more from your technology.</p>
  </div>
</section>
<section class="sec"><div class="con"><div class="g3">${cards}</div></div></section>
<div class="cta">
  <h2>Need Help Now?</h2>
  <p class="ct-p">Our Melbourne technicians are available same-day. Call for a free phone consultation.</p>
  <div class="btn-row"><a href="tel:${S.phone}" class="btn bo blg">📞 ${S.phone}</a><a href="/contact" class="btn bow blg">Book Online →</a></div>
</div>
${footer()}${foot()}`;
  wr(OUT+'/blog/index.html', html);
}

// ── 404 PAGE ──────────────────────────────────────────────────
function build404(){
  const html=`${head(`Page Not Found | ${S.name}`,'The page you were looking for does not exist.','/404')}
${nav()}
<section class="sec" style="text-align:center;min-height:60vh;display:flex;align-items:center">
  <div class="con">
    <div style="font-size:4rem;margin-bottom:1rem">💻</div>
    <h1 class="h2">Page Not Found</h1>
    <p style="color:var(--mid);margin:1rem auto 2rem;max-width:400px">The page you were looking for doesn't exist. Let us help you find what you need.</p>
    <div class="btn-row">
      <a href="/" class="btn bo blg">Go Home</a>
      <a href="/services" class="btn bd blg">View Services</a>
      <a href="tel:${S.phone}" class="btn bou blg">📞 Call Us</a>
    </div>
  </div>
</section>
${footer()}${foot()}`;
  wr(OUT+'/404.html', html);
}

// ── META FILES ────────────────────────────────────────────────
function buildMeta(){
  const urls=[
    '/','/services','/personal','/business','/areas','/contact','/blog',
    ...SVCS.map(s=>'/services/'+s.s),
    ...ALL.map(s=>'/areas/'+slug(s.n))
  ];
  const sm=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${S.url}${u}</loc><changefreq>monthly</changefreq><priority>${u==='/'?'1.0':'0.8'}</priority></url>`).join('')}</urlset>`;
  wr(OUT+'/sitemap.xml', sm);
  wr(OUT+'/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${S.url}/sitemap.xml\n`);
  wr(OUT+'/_redirects', `/areas/* /areas/:splat 200\n/api/* /api/:splat 200\n`);
  wr(OUT+'/_headers', `/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/*.html\n  Cache-Control: public, max-age=0, must-revalidate\n`);
  wr(OUT+'/_routes.json', JSON.stringify({"version":1,"include":["/api/*","/areas/*"],"exclude":[]}));
}


// ── RUN BUILD ─────────────────────────────────────────────────
console.log('Building Computer Crew v12...');
mk(OUT);
buildHome();
buildServices();
SVCS.forEach(buildServicePage);
buildPersonal();
buildBusiness();
buildAreas();
buildContact();
buildBlog();
build404();
buildMeta();
console.log('\n✅ DONE — Computer Crew v12 built successfully');
console.log('   Core pages: Home, Services, Personal, Business, Areas, Contact, Blog, 404');
console.log('  ',SVCS.length,'service pages');
console.log('   140 suburb pages — served by Cloudflare Function');
