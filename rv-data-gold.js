/* RV Computer (Gold) - shared product data layer
   Used by: RV-Computer-Gold.html, RV-Computer-Products-Gold.html,
            RV-Product-Gold.html, RV-Admin-Gold.html
   Data is stored in this browser's localStorage under STORAGE_KEY.
   NOTE: because this site has no server/database, changes made in
   RV-Admin-Gold.html are saved only in the browser used to make them.
   They will not automatically appear for other visitors unless this
   site is later connected to a real backend. */

const STORAGE_KEY = "rv_products_gold";

const DEFAULT_PRODUCTS = [
  { id:"laptop", name:"RV Predator X15 Gaming Laptop — RTX 4060, 16GB RAM", cat:"Laptops", price:"285000", tag:"New", featured:true,
    img:"https://images.pexels.com/photos/19012045/pexels-photo-19012045.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"A powerful gaming laptop built for high frame rates and heavy multitasking, featuring a fast refresh display and efficient cooling for long gaming sessions.",
    specs:["RTX 4060 8GB Graphics","16GB DDR5 RAM","512GB NVMe SSD","15.6\" 144Hz Display","1 Year Warranty"] },
  { id:"desktop", name:"RV Titan Tower Custom Gaming Desktop PC", cat:"Desktops", price:"350000", tag:"", featured:true,
    img:"https://images.pexels.com/photos/33693785/pexels-photo-33693785.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"Fully custom-built gaming desktop assembled and tested in-house, configured for smooth 1440p gaming and creative workloads.",
    specs:["Latest-gen Processor","16GB / 32GB RAM Options","RGB Tempered Glass Case","750W 80+ Bronze PSU","1 Year Warranty + Free Assembly"] },
  { id:"monitor", name:"RV Vision 27\" 165Hz Gaming Monitor", cat:"Monitors", price:"45000", tag:"Hot", featured:true,
    img:"https://images.pexels.com/photos/1383833/pexels-photo-1383833.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"A fast 165Hz gaming monitor with crisp visuals and smooth motion, ideal for competitive gaming and everyday use.",
    specs:["27\" Full HD / QHD Panel","165Hz Refresh Rate","1ms Response Time","FreeSync Compatible","2 Year Warranty"] },
  { id:"headset", name:"RV Sonic H7 Wired Gaming Headset", cat:"Headsets", price:"7500", tag:"", featured:true,
    img:"https://images.pexels.com/photos/30428610/pexels-photo-30428610.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"Comfortable over-ear gaming headset with clear audio and a noise-cancelling microphone for calls and gaming.",
    specs:["Stereo Sound with Deep Bass","Noise-Cancelling Microphone","Padded Ear Cushions","3.5mm Universal Connector"] },
  { id:"keyboard", name:"RV Strike K1 RGB Mechanical Keyboard", cat:"Keyboards", price:"8500", tag:"", featured:true,
    img:"https://images.pexels.com/photos/33168007/pexels-photo-33168007.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"RGB backlit mechanical keyboard with responsive switches, built for fast typing and gaming.",
    specs:["Mechanical Blue/Red Switches","Per-Key RGB Lighting","Anti-Ghosting N-Key Rollover","Durable Aluminum Frame"] },
  { id:"mouse", name:"RV Glide M3 Wireless Gaming Mouse", cat:"Mouse", price:"4500", tag:"", featured:true,
    img:"https://images.pexels.com/photos/35623109/pexels-photo-35623109.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"Lightweight wireless gaming mouse with a high-precision sensor and long battery life.",
    specs:["Tri-Mode Connectivity (2.4G / BT / Wired)","Up to 10,000 DPI","6 Programmable Buttons","60 Hour Battery Life"] },
  { id:"ssd", name:"RV SpeedDrive 1TB NVMe SSD", cat:"Storage", price:"12000", tag:"Sale", featured:true,
    img:"https://images.pexels.com/photos/5222605/pexels-photo-5222605.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"High-speed NVMe SSD for faster boot times, quicker load screens, and snappier file transfers.",
    specs:["1TB Capacity","NVMe PCIe Gen3/4","Read Speeds up to 3,500MB/s","3 Year Warranty"] },
  { id:"gpu", name:"RV GX 4060 Graphics Card 8GB", cat:"Graphics Cards", price:"165000", tag:"", featured:true,
    img:"https://images.pexels.com/photos/18338417/pexels-photo-18338417.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"Mid-range graphics card that delivers strong 1080p / 1440p gaming performance with ray tracing support.",
    specs:["8GB GDDR6 VRAM","Ray Tracing & DLSS Support","Triple Fan Cooling","3 Year Warranty"] },
  { id:"cpu", name:"RV Core Ultra Processor — 14 Core, 24 Thread", cat:"Processors", price:"98000", tag:"", featured:false,
    img:"https://images.pexels.com/photos/2582935/pexels-photo-2582935.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"High core-count processor suited for gaming, streaming, and content creation.",
    specs:["14 Cores / 24 Threads","Up to 5.5GHz Boost Clock","Unlocked for Overclocking","3 Year Warranty"] },
  { id:"motherboard", name:"RV ProBoard Gaming Motherboard — DDR5", cat:"Motherboards", price:"55000", tag:"", featured:false,
    img:"https://images.pexels.com/photos/2582932/pexels-photo-2582932.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"Feature-packed DDR5 motherboard with strong VRM design for stable performance.",
    specs:["DDR5 Support","PCIe 5.0 Slot","WiFi 6 Built-in","Reinforced PCIe Slots"] },
  { id:"case", name:"RV Fortress Mid Tower PC Case — Tempered Glass", cat:"PC Cases", price:"22000", tag:"", featured:false,
    img:"https://images.pexels.com/photos/31857028/pexels-photo-31857028.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"Mid-tower case with tempered glass side panel and excellent airflow for a clean gaming build.",
    specs:["Tempered Glass Side Panel","Supports up to 6 Fans","Cable Management System","ATX / mATX / ITX Compatible"] },
  { id:"powerbank", name:"RV Nexode 20000mAh 130W Power Bank", cat:"Power Banks", price:"22000", tag:"", featured:false,
    img:"https://images.pexels.com/photos/10104318/pexels-photo-10104318.jpeg?auto=compress&cs=tinysrgb&w=1000",
    desc:"High-capacity power bank with fast charging for phones, tablets, and laptops on the go.",
    specs:["20,000mAh Capacity","130W Fast Charging","Built-in Digital Display","Multiple Ports"] }
];

function loadProducts(){
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch(e) {}
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS.slice();
}

function saveProducts(list){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function formatPrice(p){
  const n = parseFloat(p);
  if (isNaN(n)) return p;
  return "Rs. " + n.toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2});
}

function slugify(s){
  return String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"") || "item";
}

function generateId(name, list){
  const base = slugify(name);
  let candidate = base;
  let i = 2;
  const ids = list.map(p => p.id);
  while (ids.includes(candidate)) {
    candidate = base + "-" + i;
    i++;
  }
  return candidate;
}
