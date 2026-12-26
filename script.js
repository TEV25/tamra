// ===================================================================
// =============== إعدادات عامة ومتغيرات الموقع ====================
// ===================================================================

// رقم الواتساب الخاص بالمتجر (بصيغة دولية صحيحة للروابط)
const WHATSAPP_NUMBER = "966539836477";

// سلة المشتريات: يتم تخزينها في localStorage عشان تفضل محفوظة بعد إعادة تحميل الصفحة
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// حالة التصفية والبحث في صفحات القوائم
let activePageType = null;
let activeFilter = "all";
let activeSearch = "";

// ===================================================================
// =============== بيانات المنتجات (محفوظة بالكامل) ==================
// ===================================================================

const sakhanatProducts = [
    { id: 1, name: "حنيني", type: "sakhanat", category: "سخانات", subGroup: "حلويات ساخنة", mainImage: "images/حنيني.webp", images: ["images/حنيني.webp"], description: "حنيني تقليدي لذيذ" },
    { id: 2, name: "مشغوثة (عيش جنوبي)", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/مشغوثه.webp", images: ["images/مشغوثه.webp"], description: "" },
    { id: 3, name: "عريكة جنوبية", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/عريكه.webp", images: ["images/عريكه.webp"], description: "" },
    { id: 4, name: "عصيدة حساوية", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/عصيده حساويه.webp", images: ["images/عصيده حساويه.webp"], description: "" },
    { id: 5, name: "عصيدة", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/عصيده.webp", images: ["images/عصيده.webp"], description: "" },
    { id: 6, name: "جريش أبيض", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/جريش ابيض.webp", images: ["images/جريش ابيض.webp"], description: "" },
    { id: 7, name: "جريش أحمر", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/جريش احمر.webp", images: ["images/جريش احمر.webp"], description: "" },
    { id: 8, name: "مرسه", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/مرسه.webp", images: ["images/مرسه.webp"], description: "" },
    { id: 9, name: "فته تمر", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/فته تمر.webp", images: ["images/فته تمر.webp"], description: "" },
    { id: 10, name: "مفتوت سمن وحليب", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/مفتوت بالسمن والحليب.webp", images: ["images/مفتوت بالسمن والحليب.webp"], description: "" },
    { id: 11, name: "مرقوق", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/مرقوق.webp", images: ["images/مرقوق.webp"], description: "" },
    { id: 12, name: "قرصان", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/قرصان.webp", images: ["images/قرصان.webp"], description: "" },
    { id: 13, name: "الميقعه", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/الميقعه.webp", images: ["images/الميقعه.webp"], description: "" },
    { id: 14, name: "المليحيه", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/المليحيه.webp", images: ["images/المليحيه.webp"], description: "" },
    { id: 15, name: "مفلق", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/مفلق.webp", images: ["images/مفلق.webp"], description: "" },
    { id: 16, name: "مفروكه بالسمن والعسل", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/مفروكه بالسمن والعسل.webp", images: ["images/مفروكه بالسمن والعسل.webp"], description: "" },
    { id: 17, name: "مراصيع بالخضار", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/مراصيع بالخضار.webp", images: ["images/مراصيع بالخضار.webp"], description: "" },
    { id: 18, name: "مكرونة باشميل", type: "sakhanat", category: "سخانات", subGroup: "مكرونات وإدامات", mainImage: "images/مكرونه باشميل.webp", images: ["images/مكرونه باشميل.webp"], description: "" },
    { id: 19, name: "مكرونة كانالوني جبنه", type: "sakhanat", category: "سخانات", subGroup: "مكرونات وإدامات", mainImage: "images/مكرونه كانالوني.webp", images: ["images/مكرونه كانالوني.webp"], description: "" },
    { id: 20, name: "مكرونة لازانيا لحم", type: "sakhanat", category: "سخانات", subGroup: "مكرونات وإدامات", mainImage: "images/مكرونه لازانيا.webp", images: ["images/مكرونه لازانيا.webp"], description: "" },
    { id: 21, name: "مكرونة فتوش بالسبانخ", type: "sakhanat", category: "سخانات", subGroup: "مكرونات وإدامات", mainImage: "images/مكرونه فتوش بالسبانخ.webp", images: ["images/مكرونه فتوش بالسبانخ.webp"], description: "" },
    { id: 22, name: "مكرونة سباغيتي (عادي - باللحم)", type: "sakhanat", category: "سخانات", subGroup: "مكرونات وإدامات", mainImage: "images/مكرونه سباغيتي.webp", images: ["images/مكرونه سباغيتي.webp"], description: "" },
    { id: 23, name: "ادام (لحم - بطاطس - رجله - مشكل - بامية - فاصوليا)", type: "sakhanat", category: "سخانات", subGroup: "مكرونات وإدامات", mainImage: "images/ادام.webp", images: ["images/ادام.webp", "images/ادام لحم.webp", "images/ادام بطاطس.webp", "images/ادام رجله.webp", "images/ادام بامية.webp", "images/ادام فاصوليا.webp"], description: "" },
    { id: 24, name: "مفلج", type: "sakhanat", category: "سخانات", subGroup: "أكلات شعبية", mainImage: "images/مفلج.webp", images: ["images/مفلج.webp"], description: "" },
    { id: 25, name: "معرق لحم", type: "sakhanat", category: "سخانات", subGroup: "مكرونات وإدامات", mainImage: "images/معرق لحم.webp", images: ["images/معرق لحم.webp"], description: "" },
    { id: 26, name: "قشد ملكي", type: "sakhanat", category: "سخانات", subGroup: "حلويات ساخنة", mainImage: "images/قشد ملكي.webp", images: ["images/قشد ملكي.webp"], description: "" },
    { id: 27, name: "لقيمات", type: "sakhanat", category: "سخانات", subGroup: "حلويات ساخنة", mainImage: "images/لقيمات.webp", images: ["images/لقيمات.webp"], description: "" },
    { id: 28, name: "ام علي", type: "sakhanat", category: "سخانات", subGroup: "حلويات ساخنة", mainImage: "images/ام علي.webp", images: ["images/ام علي.webp"], description: "" },
    { id: 29, name: "رز بالحليب", type: "sakhanat", category: "سخانات", subGroup: "حلويات ساخنة", mainImage: "images/ارز بالحليب.webp", images: ["images/ارز بالحليب.webp"], description: "" }
];

const sohonProducts = [
    { id: 201, name: "صحن مشكل مراصيع مع ميني ملة", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "images/صحن مشكل مله محشيه مع المراصيع.webp", images: ["images/صحن مشكل مله محشيه مع المراصيع.webp"], description: "صحن تراثي يجمع بين المراصيع والمله المحشية" },
    { id: 202, name: "صحن مشكل مله محشيه مع المراصيع (كبير)", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "images/صحن مشكل مله محشيه مع المراصيع (كبير).webp", images: ["images/صحن مشكل مله محشيه مع المراصيع (كبير).webp"], description: "حجم كبير مناسب للعزائم" },
    { id: 203, name: "خبز ملة", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "images/خبز مله.webp", images: ["images/خبز مله.webp"], description: "" },
    { id: 204, name: "مراصيع - مصابيب (بالسمن والعسل)", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "images/مراصيع.webp", images: ["images/مراصيع.webp"], description: "" },
    { id: 206, name: "كبه (دجاج و لحم و خضار)", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "images/كبه.webp", images: ["images/كبه.webp"], description: "" },
    { id: 207, name: "بنت الصحن", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/بنت الصحن.webp", images: ["images/بنت الصحن.webp"], description: "" },
    { id: 208, name: "ميني مله محشيه", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "images/ميني مله محشيه.webp", images: ["images/ميني مله محشيه.webp"], description: "" },
    { id: 209, name: "خلية نحل", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "images/خليه نحل.webp", images: ["images/خليه نحل.webp"], description: "" },
    { id: 210, name: "معمول", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/معمول.webp", images: ["images/معمول.webp"], description: "" },
    { id: 211, name: "قطايف محشية", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/قطايف محشيه بالقشطه.webp", images: ["images/قطايف محشيه بالقشطه.webp"], description: "" },
    { id: 212, name: "لبنيه", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/لبنيه.webp", images: ["images/لبنيه.webp"], description: "" },
    { id: 213, name: "أصابع زينب", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/اصابع زينب.webp", images: ["images/اصابع زينب.webp"], description: "" },
    { id: 214, name: "كيكة الدخن بالتمر", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/كيكة الدخن بالتمر.webp", images: ["images/كيكة الدخن بالتمر.webp"], description: "" },
    { id: 215, name: "كور التمر المحشيه بالطحينه", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/كور التمر المحشيه بالطحينه.webp", images: ["images/كور التمر المحشيه بالطحينه.webp"], description: "" },
    { id: 216, name: "تمريه جنوبيه", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "", images: [], icon: "fas fa-cookie-bite", description: "" },
    { id: 217, name: "بسبوسة (سادة - بالقشطة)", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/بسبوسة.webp", images: ["images/بسبوسة.webp"], description: "" },
    { id: 218, name: "الغريبية", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/الغريبية.webp", images: ["images/الغريبية.webp"], description: "" },
    { id: 219, name: "شعثه", type: "sohon", category: "صحون", subGroup: "حلويات تراثية", mainImage: "images/شعثه.webp", images: ["images/شعثه.webp"], description: "" },
    { id: 220, name: "مراصيع عادي", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "images/مراصيع.webp", images: ["images/مراصيع.webp"], description: "مراصيع عادي بالسمن والعسل" },
    { id: 205, name: "ارز (كبسه - مضغوط - لحم دجاج - برياني - كشري - سليق - مندي - معدوس)", type: "sohon", category: "صحون", subGroup: "صحون ومخبوزات", mainImage: "", images: [], icon: "fas fa-utensils", description: "يشمل: كبسة، مضغوط، لحم دجاج، برياني، كشري، سليق، مندي، معدوس" }
];

const eventsProducts = [
    { id: 316, name: "مباشرين ومباشرات", type: "events", category: "تجهيزات المناسبات", subGroup: "الضيافة والخدمة", mainImage: "images/مباشرين ومباشرات.webp", images: ["images/مباشرين ومباشرات.webp", "images/مباشرين ومباشرات (1).webp", "images/مباشرين ومباشرات (2).webp", "images/مباشرين ومباشرات (3).webp", "images/مباشرين ومباشرات (4).webp"], description: "" },
    { id: 301, name: "كراسي ملبسه و بدون ", type: "events", category: "تجهيزات المناسبات", subGroup: "الكراسي والطاولات", mainImage: "images/كراسي ملبسه و بدون (1).webp", images: ["images/كراسي ملبسه و بدون (1).webp", "images/كراسي ملبسه و بدون (2).webp"], description: "" },
    { id: 303, name: "طاوله كبير", type: "events", category: "تجهيزات المناسبات", subGroup: "الكراسي والطاولات", mainImage: "images/طاوله كبير.webp", images: ["images/طاوله كبير.webp"], description: "" },
    { id: 304, name: "طاولات فرديه", type: "events", category: "تجهيزات المناسبات", subGroup: "الكراسي والطاولات", mainImage: "images/طاولات فردية.webp", images: ["images/طاولات فردية.webp"], description: "" },
    { id: 305, name: "كرسي ملكي", type: "events", category: "تجهيزات المناسبات", subGroup: "الكراسي والطاولات", mainImage: "images/كراسي ملكي.webp", images: ["images/كراسي ملكي.webp"], description: "" },
    { id: 306, name: "كراسي VIP", type: "events", category: "تجهيزات المناسبات", subGroup: "الكراسي والطاولات", mainImage: "images/كراسي vip (1).webp", images: ["images/كراسي vip (1).webp", "images/كراسي vip (2).webp", "images/كراسي vip (3).webp"], description: "" },
    { id: 307, name: "فرشات", type: "events", category: "تجهيزات المناسبات", subGroup: "التجهيزات والديكور", mainImage: "images/فرشات.webp", images: ["images/فرشات.webp"], description: "" },
    { id: 308, name: "ممر بنفسجي", type: "events", category: "تجهيزات المناسبات", subGroup: "التجهيزات والديكور", mainImage: "images/ممر بنفسجي.webp", images: ["images/ممر بنفسجي.webp"], description: "" },
    { id: 309, name: "عقود إضاءه", type: "events", category: "تجهيزات المناسبات", subGroup: "التجهيزات والديكور", mainImage: "images/عقود إضاءه.webp", images: ["images/عقود إضاءه.webp"], description: "" },
    { id: 310, name: "ستيج", type: "events", category: "تجهيزات المناسبات", subGroup: "التجهيزات والديكور", mainImage: "images/ستيج.webp", images: ["images/ستيج.webp"], description: "" },
    { id: 311, name: "سماعات", type: "events", category: "تجهيزات المناسبات", subGroup: "التبريد والصوتيات", mainImage: "images/سماعات.webp", images: ["images/سماعات.webp"], description: "" },
    { id: 312, name: "مراوح", type: "events", category: "تجهيزات المناسبات", subGroup: "التبريد والصوتيات", mainImage: "images/مراوح.webp", images: ["images/مراوح.webp"], description: "" },
    { id: 313, name: "مكيف صحراوي", type: "events", category: "تجهيزات المناسبات", subGroup: "التبريد والصوتيات", mainImage: "images/مكيف صحراوي.webp", images: ["images/مكيف صحراوي.webp"], description: "" },
    { id: 314, name: "دي جي", type: "events", category: "تجهيزات المناسبات", subGroup: "التبريد والصوتيات", mainImage: "images/ديجي DJ.webp", images: ["images/ديجي DJ.webp"], description: "" },
    { id: 315, name: "كوش", type: "events", category: "تجهيزات المناسبات", subGroup: "التجهيزات والديكور", mainImage: "images/كوش.webp", images: ["images/كوش.webp"], description: "" }
];

const beveragesProducts = [
    { id: 401, name: "قهوة عربية فاخرة", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 402, name: "شاهي أحمر", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "بالنعناع والحبق" },
    { id: 403, name: "زنجبيل بالأناناس", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 404, name: "شاي أخضر", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "عادي أو بالنعناع" },
    { id: 405, name: "شاهي بالزعتر", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 406, name: "شاهي طائفي", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 407, name: "شاهي كرك", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 408, name: "يانسون", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 409, name: "زنجبيل بالعسل", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 410, name: "زنجبيل بالليمون", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 411, name: "كركديه", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 412, name: "شاهي الورد الأزرق", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 413, name: "رمان ساخن", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 414, name: "فواكه مشكلة ساخنة", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 415, name: "مانجا ساخنة", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 416, name: "قهوة تركي", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 417, name: "كابتشينو", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 418, name: "آيس كوفي", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 419, name: "سبانيش لاتيه", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 420, name: "سحلب", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 421, name: "هوت شوكليت", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 422, name: "موهيتو", type: "beverages", category: "القهوة والمشروبات الساخنة", description: "" },
    { id: 423, name: "جوافه", type: "beverages", category: "العصيرات البارده", description: "" },
    { id: 424, name: "كوكتيل", type: "beverages", category: "العصيرات البارده", description: "" },
    { id: 425, name: "أفوكادو", type: "beverages", category: "العصيرات البارده", description: "" },
    { id: 426, name: "فراوله", type: "beverages", category: "العصيرات البارده", description: "" },
    { id: 427, name: "رمان", type: "beverages", category: "العصيرات البارده", description: "" }
];

const allProducts = [...sakhanatProducts, ...sohonProducts, ...eventsProducts, ...beveragesProducts];

// ===================================================================
// =============== مساعدات البحث العربي والأيقونات ===================
// ===================================================================

function normalizeArabic(text) {
    return (text || "")
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/[\u064B-\u065F]/g, "")
        .trim();
}

function getBeverageIcon(product) {
    if (product.category === "العصيرات البارده") return "fas fa-snowflake";
    const n = product.name;
    if (n.includes("قهوة") || n.includes("كابتشينو") || n.includes("لاتيه") || n.includes("كوفي")) return "fas fa-mug-hot";
    if (n.includes("شاهي") || n.includes("شاي") || n.includes("يانسون") || n.includes("كركديه")) return "fas fa-leaf";
    if (n.includes("موهيتو")) return "fas fa-lemon";
    return "fas fa-coffee";
}

function createEmblemHTML(name, iconClass = "fas fa-utensils") {
    return `
        <div class="product-emblem">
            <i class="${iconClass}"></i>
            <span>${name}</span>
        </div>
    `;
}

// ===================================================================
// =============== بناء شريط التصفية والبحث ==========================
// ===================================================================

function buildFilterTabsConfig(type, items) {
    if (type === "beverages") {
        const hotCount = items.filter(p => p.category === "القهوة والمشروبات الساخنة").length;
        const coldCount = items.filter(p => p.category === "العصيرات البارده").length;
        return [
            { id: "all", label: "الكل", icon: "fas fa-border-all", count: items.length },
            { id: "القهوة والمشروبات الساخنة", label: "القهوة والمشروبات الساخنة", icon: "fas fa-mug-hot", count: hotCount },
            { id: "العصيرات البارده", label: "العصيرات البارده", icon: "fas fa-snowflake", count: coldCount }
        ];
    }

    const groups = [];
    items.forEach(item => {
        if (item.subGroup && !groups.includes(item.subGroup)) {
            groups.push(item.subGroup);
        }
    });

    const tabs = [{ id: "all", label: "الكل", icon: "fas fa-border-all", count: items.length }];
    groups.forEach(group => {
        tabs.push({
            id: group,
            label: group,
            icon: "",
            count: items.filter(p => p.subGroup === group).length
        });
    });
    return tabs;
}

function renderMenuControls(type, items) {
    const controlsEl = document.getElementById("menuControls");
    if (!controlsEl) return;

    const tabs = buildFilterTabsConfig(type, items);
    const searchPlaceholderMap = {
        beverages: "ابحث عن مشروب أو قهوة...",
        sakhanat: "ابحث في السخانات التراثية...",
        sohon: "ابحث في الصحون والحلويات...",
        events: "ابحث في تجهيزات المناسبات..."
    };

    const tabsHTML = tabs.map(tab => `
        <button
            type="button"
            class="filter-tab ${activeFilter === tab.id ? "active" : ""}"
            data-filter="${tab.id}"
            onclick="setMenuFilter('${tab.id.replace(/'/g, "\\'")}')"
        >
            ${tab.icon ? `<i class="${tab.icon}"></i>` : ""}
            <span>${tab.label}</span>
            <span class="filter-count">${tab.count}</span>
        </button>
    `).join("");

    controlsEl.innerHTML = `
        <div class="menu-controls-row">
            <div class="filter-tabs" role="tablist" aria-label="تصنيفات القسم">
                ${tabsHTML}
            </div>
            <div class="search-box">
                <i class="fas fa-search"></i>
                <input
                    id="menuSearchInput"
                    type="search"
                    class="search-input"
                    placeholder="${searchPlaceholderMap[type] || "ابحث..."}"
                    value="${activeSearch}"
                    autocomplete="off"
                    aria-label="البحث في القائمة"
                />
                <button
                    type="button"
                    id="menuSearchClear"
                    class="search-clear ${activeSearch ? "visible" : ""}"
                    aria-label="مسح البحث"
                    onclick="clearMenuSearch()"
                ><i class="fas fa-times"></i></button>
            </div>
        </div>
    `;

    const input = document.getElementById("menuSearchInput");
    if (input) {
        input.addEventListener("input", function () {
            activeSearch = this.value;
            const clearBtn = document.getElementById("menuSearchClear");
            if (clearBtn) clearBtn.classList.toggle("visible", activeSearch.trim().length > 0);
            renderProductsGrid();
        });
    }
}

function setMenuFilter(filterId) {
    activeFilter = filterId;
    document.querySelectorAll(".filter-tab").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-filter") === filterId);
    });
    renderProductsGrid();
}

function clearMenuSearch() {
    activeSearch = "";
    const input = document.getElementById("menuSearchInput");
    if (input) {
        input.value = "";
        input.focus();
    }
    const clearBtn = document.getElementById("menuSearchClear");
    if (clearBtn) clearBtn.classList.remove("visible");
    renderProductsGrid();
}

// ===================================================================
// =============== عرض المنتجات حسب النوع ============================
// ===================================================================

function displayProductsByType(type) {
    activePageType = type;
    activeFilter = "all";
    activeSearch = "";
    const items = allProducts.filter(p => p.type === type);
    renderMenuControls(type, items);
    renderProductsGrid();
    updateCartDisplay();
}

function renderProductsGrid() {
    const grid = document.getElementById("productsGrid");
    if (!grid || !activePageType) return;

    const baseItems = allProducts.filter(p => p.type === activePageType);
    const query = normalizeArabic(activeSearch);

    const filtered = baseItems.filter(p => {
        const matchesFilter =
            activeFilter === "all" ||
            (activePageType === "beverages" ? p.category === activeFilter : p.subGroup === activeFilter);
        if (!matchesFilter) return false;
        if (!query) return true;
        return (
            normalizeArabic(p.name).includes(query) ||
            normalizeArabic(p.description).includes(query) ||
            normalizeArabic(p.category).includes(query)
        );
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="products-empty">
                <i class="fas fa-search"></i>
                <p>لم نجد أصنافًا مطابقة لبحثك. جرّب كلمة أخرى أو تواصل معنا عبر الواتساب.</p>
            </div>
        `;
        return;
    }

    if (activePageType === "beverages") {
        const hotDrinks = filtered.filter(p => p.category === "القهوة والمشروبات الساخنة");
        const coldDrinks = filtered.filter(p => p.category === "العصيرات البارده");

        function createDrinkCard(product, idx) {
            const isCold = product.category === "العصيرات البارده";
            const iconClass = getBeverageIcon(product);
            const delay = Math.min(idx * 28, 280);
            return `
                <article class="product-card beverage-card" style="animation-delay:${delay}ms">
                    <div class="beverage-medallion ${isCold ? "is-cold" : ""}">
                        <div class="beverage-icon-chip"><i class="${iconClass}"></i></div>
                        <h3 class="beverage-title">${product.name}</h3>
                        <span class="beverage-rule"></span>
                        ${product.description ? `<div class="beverage-subtitle">${product.description}</div>` : ""}
                    </div>
                    <div class="beverage-meta">${product.category}</div>
                    <div class="product-actions">
                        <div class="quantity-selector">
                            <button type="button" class="quantity-btn" aria-label="إنقاص الكمية" onclick="changeQuantity(${product.id}, -1)">−</button>
                            <span class="quantity-value" id="qty_${product.id}">1</span>
                            <button type="button" class="quantity-btn" aria-label="زيادة الكمية" onclick="changeQuantity(${product.id}, 1)">+</button>
                        </div>
                        <button type="button" class="btn-add" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i>
                            <span>أضف للسلة</span>
                        </button>
                    </div>
                </article>
            `;
        }

        let html = "";
        if (hotDrinks.length > 0) {
            html += `<h2 class="beverages-section-title"><i class="fas fa-mug-hot"></i><span>القهوة والمشروبات الساخنة</span></h2>`;
            hotDrinks.forEach((p, idx) => { html += createDrinkCard(p, idx); });
        }
        if (coldDrinks.length > 0) {
            html += `<h2 class="beverages-section-title cold"><i class="fas fa-snowflake"></i><span>العصيرات البارده</span></h2>`;
            coldDrinks.forEach((p, idx) => { html += createDrinkCard(p, idx); });
        }
        grid.innerHTML = html;
        return;
    }

    const hideQty = activePageType === "events";
    let html = "";
    filtered.forEach((product, idx) => {
        const delay = Math.min(idx * 26, 260);
        const galleryCount = (product.images && product.images.length) || 0;
        let mediaHTML = "";

        if (!product.mainImage) {
            mediaHTML = createEmblemHTML(product.name, product.icon || "fas fa-utensils");
        } else {
            mediaHTML = `
                <img
                    class="product-image"
                    src="${product.mainImage}"
                    alt="${product.name}"
                    loading="${idx < 6 ? "eager" : "lazy"}"
                    decoding="async"
                    onerror="handleImageFallback(this, '${product.name.replace(/'/g, "\\'")}')"
                >
                ${galleryCount > 1 ? `<span class="product-gallery-badge"><i class="fas fa-images"></i> ${galleryCount}</span>` : ""}
            `;
        }

        html += `
            <article class="product-card" style="animation-delay:${delay}ms">
                <div class="product-media" onclick="showDetails(${product.id})">
                    ${mediaHTML}
                </div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-category">${product.category}</div>
                <div class="product-actions">
                    <button type="button" class="btn-details" onclick="showDetails(${product.id})">
                        <i class="fas fa-eye"></i>
                        <span>التفاصيل</span>
                    </button>
                    ${!hideQty ? `
                        <div class="quantity-selector">
                            <button type="button" class="quantity-btn" aria-label="إنقاص الكمية" onclick="changeQuantity(${product.id}, -1)">−</button>
                            <span class="quantity-value" id="qty_${product.id}">1</span>
                            <button type="button" class="quantity-btn" aria-label="زيادة الكمية" onclick="changeQuantity(${product.id}, 1)">+</button>
                        </div>
                    ` : ""}
                    <button type="button" class="btn-add" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i>
                        <span>أضف للسلة</span>
                    </button>
                </div>
            </article>
        `;
    });

    grid.innerHTML = html;
}

function handleImageFallback(imgEl, productName) {
    const parent = imgEl.parentElement;
    if (!parent) return;
    parent.innerHTML = createEmblemHTML(productName);
}

// ===================================================================
// =============== إدارة الكمية والسلة ==============================
// ===================================================================

function changeQuantity(id, delta) {
    const span = document.getElementById(`qty_${id}`);
    if (!span) return;
    let val = parseInt(span.innerText, 10) + delta;
    if (val < 1) val = 1;
    if (val > 50) val = 50;
    span.innerText = val;
}

function pulseCartBadge() {
    const badge = document.getElementById("cartCountNav");
    if (!badge) return;
    badge.classList.remove("pop");
    void badge.offsetWidth;
    badge.classList.add("pop");
}

function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    if (!product) return;
    let qty = 1;
    const qtySpan = document.getElementById(`qty_${id}`);
    if (qtySpan) qty = parseInt(qtySpan.innerText, 10) || 1;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty += qty;
    else cart.push({ id: product.id, name: `${product.name} (${product.category})`, qty });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
    pulseCartBadge();
    showToast(`تمت إضافة ${product.name} × ${qty}`, "success");
    if (qtySpan) qtySpan.innerText = "1";
}

function addPackageToCart(packageName) {
    const existing = cart.find(i => i.name === packageName);
    if (existing) existing.qty += 1;
    else cart.push({ id: Date.now(), name: packageName, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
    pulseCartBadge();
    showToast(`تمت إضافة ${packageName} إلى السلة`, "success");
}

function updateCartItemQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
        showToast(`تم حذف ${item.name}`, "success");
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
}

function removeFromCart(id) {
    const item = cart.find(i => i.id === id);
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
    if (item) showToast(`تم حذف ${item.name}`, "success");
}

function clearCart() {
    if (cart.length === 0) return;
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
    showToast("تم تفريغ السلة بنجاح", "success");
}

function updateCartDisplay() {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartCount = document.getElementById("cartCountNav");
    if (cartCount) cartCount.innerText = total;

    const container = document.getElementById("cartItemsList");
    const cartTotalElement = document.getElementById("cartTotal");
    const clearBtn = document.getElementById("btnClearCart");
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <p>السلة فارغة حاليًا</p>
            </div>
        `;
        if (cartTotalElement) cartTotalElement.innerHTML = "";
        if (clearBtn) clearBtn.style.display = "none";
        return;
    }

    let html = "";
    cart.forEach(item => {
        html += `
            <div class="cart-item">
                <div class="cart-item-top">
                    <div class="cart-item-name">${item.name}</div>
                </div>
                <div class="cart-item-bottom">
                    <div class="cart-qty-controls">
                        <button type="button" class="cart-qty-btn" aria-label="إنقاص" onclick="updateCartItemQty(${item.id}, -1)">−</button>
                        <span class="cart-qty-num">${item.qty}</span>
                        <button type="button" class="cart-qty-btn" aria-label="زيادة" onclick="updateCartItemQty(${item.id}, 1)">+</button>
                    </div>
                    <button type="button" class="btn-remove" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash-alt"></i>
                        <span>حذف</span>
                    </button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    if (cartTotalElement) cartTotalElement.innerHTML = `إجمالي القطع: ${total}`;
    if (clearBtn) clearBtn.style.display = "inline-flex";
}

function sendOrder() {
    if (cart.length === 0) {
        showToast("السلة فارغة! أضف بعض الأصناف أولاً", "error");
        return;
    }
    let msg = `🏕️ طلب جديد من خيمة وتمرة 🏕️\n━━━━━━━━━━━━━━━━━━\n📦 المنتجات:\n\n`;
    cart.forEach(i => { msg += `• ${i.name} × ${i.qty}\n`; });
    msg += `\n━━━━━━━━━━━━━━━━━━\n👤 معلومات العميل:\nالاسم: \nالعنوان: \nرقم الجوال: \n\n━━━━━━━━━━━━━━━━━━\n📱 TikTok: @rayan1xc\n※ ※ ※ ※ ※ ※ ※ ※ ※ ※`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

function sendInquiry() {
    const inquiryMessage = `السلام عليكم،\nحاب أستفسر عن خدمة أو طلب غير موجود بالموقع.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(inquiryMessage)}`, "_blank");
}

// ===================================================================
// =============== نافذة التفاصيل (Modal) ============================
// ===================================================================

function showDetails(id) {
    const p = allProducts.find(item => item.id === id);
    if (!p) return;
    const modal = document.getElementById("detailsModal");
    const detailsDiv = document.getElementById("modalDetails");
    if (!modal || !detailsDiv) return;

    let galleryHTML = "";
    if (!p.mainImage) {
        galleryHTML = `<div class="main-image" style="overflow:hidden">${createEmblemHTML(p.name, p.icon || "fas fa-utensils")}</div>`;
    } else {
        const imgs = (p.images && p.images.length > 0) ? p.images : [p.mainImage];
        galleryHTML = `
            <img class="main-image" id="mainModalImage" src="${p.mainImage}" alt="${p.name}" decoding="async" onerror="handleImageFallback(this, '${p.name.replace(/'/g, "\\'")}')">
            ${imgs.length > 1 ? `
                <div class="image-gallery">
                    ${imgs.map((img, i) => `
                        <img class="gallery-img ${i === 0 ? "active" : ""}" src="${img}" alt="${p.name}" loading="lazy" decoding="async" onclick="changeModalImage('${img.replace(/'/g, "\\'")}', this)" onerror="this.style.display='none'">
                    `).join("")}
                </div>
            ` : ""}
        `;
    }

    const desc = p.description && p.description.trim() !== ""
        ? p.description
        : "أحد أصناف خيمة وتمرة المحضّرة بعناية وجودة عالية. يمكنك إضافته للسلة أو التواصل معنا عبر الواتساب لأي استفسار إضافي.";

    detailsDiv.innerHTML = `
        ${galleryHTML}
        <h2>${p.name}</h2>
        <div class="details-description"><strong>الوصف:</strong><br>${desc}</div>
        <div class="modal-actions-row">
            <div class="quantity-selector">
                <button type="button" class="quantity-btn" onclick="changeModalQty(-1)">−</button>
                <span class="quantity-value" id="modalQty">1</span>
                <button type="button" class="quantity-btn" onclick="changeModalQty(1)">+</button>
            </div>
            <button type="button" class="btn-add" onclick="addFromModal(${p.id})">
                <i class="fas fa-cart-plus"></i>
                <span>أضف للسلة</span>
            </button>
        </div>
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function changeModalImage(src, thumbEl) {
    const main = document.getElementById("mainModalImage");
    if (main) main.src = src;
    document.querySelectorAll(".gallery-img").forEach(el => el.classList.remove("active"));
    if (thumbEl) thumbEl.classList.add("active");
}

function changeModalQty(delta) {
    const span = document.getElementById("modalQty");
    if (!span) return;
    let val = parseInt(span.innerText, 10) + delta;
    if (val < 1) val = 1;
    if (val > 50) val = 50;
    span.innerText = val;
}

function addFromModal(id) {
    const p = allProducts.find(item => item.id === id);
    if (!p) return;
    const qtySpan = document.getElementById("modalQty");
    const qty = qtySpan ? parseInt(qtySpan.innerText, 10) || 1 : 1;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty += qty;
    else cart.push({ id: p.id, name: `${p.name} (${p.category})`, qty });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
    pulseCartBadge();
    closeModal();
    showToast(`تمت إضافة ${p.name} × ${qty}`, "success");
}

function closeModal() {
    const modal = document.getElementById("detailsModal");
    if (modal) {
        modal.classList.remove("open");
        document.body.style.overflow = "";
    }
}

// ===================================================================
// =============== القوائم الجانبية (السلة + القائمة الجوال) ==========
// ===================================================================

function toggleCart() {
    const sidebar = document.getElementById("cartSidebar");
    const overlay = document.getElementById("cartOverlay");
    if (!sidebar) return;
    const isOpening = !sidebar.classList.contains("open");
    if (isOpening) closeMobileMenu();
    sidebar.classList.toggle("open", isOpening);
    if (overlay) overlay.classList.toggle("show", isOpening);
    document.body.style.overflow = isOpening ? "hidden" : "";
    updateCartDisplay();
}

function toggleMobileMenu() {
    const drawer = document.getElementById("mobileDrawer");
    const overlay = document.getElementById("mobileDrawerOverlay");
    if (!drawer) return;
    const isOpening = !drawer.classList.contains("open");
    if (isOpening) {
        const cartSidebar = document.getElementById("cartSidebar");
        if (cartSidebar && cartSidebar.classList.contains("open")) toggleCart();
    }
    drawer.classList.toggle("open", isOpening);
    if (overlay) overlay.classList.toggle("show", isOpening);
    document.body.style.overflow = isOpening ? "hidden" : "";
}

function closeMobileMenu() {
    const drawer = document.getElementById("mobileDrawer");
    const overlay = document.getElementById("mobileDrawerOverlay");
    if (drawer) drawer.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
    document.body.style.overflow = "";
}

// ===================================================================
// =============== الثيم (فاتح / داكن) والإشعارات ====================
// ===================================================================

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.querySelector(".theme-toggle i");
    if (icon) {
        icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
}

let toastTimer = null;
function showToast(message, type = "success") {
    const oldToast = document.querySelector(".toast-notification");
    if (oldToast) oldToast.remove();
    if (toastTimer) clearTimeout(toastTimer);

    const toast = document.createElement("div");
    toast.className = `toast-notification ${type}`;
    const icon = type === "error" ? "fas fa-exclamation-circle" : "fas fa-check-circle";
    toast.innerHTML = `<i class="${icon}"></i><span>${message}</span>`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 280);
    }, 2400);
}

// ===================================================================
// =============== السلايدرات والبنرات المتحركة =======================
// ===================================================================

function initHeroAndBannerSliders() {
    // Hero slideshow (index.html)
    const heroSlides = document.querySelectorAll(".hero-bg-slide");
    if (heroSlides.length > 1) {
        let idx = 0;
        heroSlides.forEach((s, i) => s.classList.toggle("active", i === 0));
        setInterval(() => {
            idx = (idx + 1) % heroSlides.length;
            heroSlides.forEach((s, i) => s.classList.toggle("active", i === idx));
        }, 5200);
    }

    // Page banner slideshow
    const bannerSlides = document.querySelectorAll(".banner-bg-slide");
    if (bannerSlides.length > 1) {
        let bIdx = 0;
        bannerSlides.forEach((s, i) => s.classList.toggle("active", i === 0));
        setInterval(() => {
            bIdx = (bIdx + 1) % bannerSlides.length;
            bannerSlides.forEach((s, i) => s.classList.toggle("active", i === bIdx));
        }, 4200);
    }

    // Interactive Gallery Showcase (index.html)
    const sliderContainer = document.querySelector(".slider-container");
    const imgs = document.querySelectorAll(".slider-frame img");
    if (sliderContainer && imgs.length > 0) {
        let current = 0;
        const total = imgs.length;
        const counterEl = document.getElementById("sliderCounter");
        const fillEl = document.getElementById("sliderTrackFill");

        function showSlide(n) {
            current = (n + total) % total;
            imgs.forEach((img, i) => img.classList.toggle("active", i === current));
            if (counterEl) counterEl.textContent = `${current + 1} / ${total}`;
            if (fillEl) fillEl.style.width = `${((current + 1) / total) * 100}%`;
        }

        window.prevImage = () => showSlide(current - 1);
        window.nextImage = () => showSlide(current + 1);

        showSlide(0);
        let autoTimer = setInterval(() => showSlide(current + 1), 5000);

        // Touch swipe support on mobile
        let startX = 0;
        sliderContainer.addEventListener("touchstart", e => {
            startX = e.changedTouches[0].clientX;
        }, { passive: true });
        sliderContainer.addEventListener("touchend", e => {
            const diff = e.changedTouches[0].clientX - startX;
            if (Math.abs(diff) > 40) {
                clearInterval(autoTimer);
                if (diff > 0) showSlide(current - 1);
                else showSlide(current + 1);
                autoTimer = setInterval(() => showSlide(current + 1), 5000);
            }
        }, { passive: true });
    }
}

// ===================================================================
// =============== التمرير، الظهور السلس، وتفاعلات الجوال ============
// ===================================================================

function initScrollEnhancements() {
    const navbar = document.querySelector(".navbar");

    // شريط تقدم القراءة
    let progressBar = document.getElementById("progressBar");
    if (!progressBar) {
        progressBar = document.createElement("div");
        progressBar.id = "progressBar";
        progressBar.className = "progress-bar";
        document.body.appendChild(progressBar);
    }

    // زر الرجوع للأعلى
    let backBtn = document.getElementById("backToTop");
    if (!backBtn) {
        backBtn = document.createElement("button");
        backBtn.id = "backToTop";
        backBtn.type = "button";
        backBtn.className = "back-to-top";
        backBtn.setAttribute("aria-label", "العودة للأعلى");
        backBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        backBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
        document.body.appendChild(backBtn);
    }

    let ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
            progressBar.style.width = `${pct}%`;
            if (navbar) navbar.classList.toggle("scrolled", y > 24);
            backBtn.classList.toggle("visible", y > 320);
            ticking = false;
        });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // IntersectionObserver لظهور الأقسام والبطاقات بسلاسة (60fps)
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
        reveals.forEach(el => observer.observe(el));
    } else {
        reveals.forEach(el => el.classList.add("active"));
    }
}

function initSwipeGesturesAndKeys() {
    // سحب السلة لإغلاقها
    const cartSidebar = document.getElementById("cartSidebar");
    if (cartSidebar) {
        let startX = 0;
        cartSidebar.addEventListener("touchstart", e => {
            startX = e.changedTouches[0].clientX;
        }, { passive: true });
        cartSidebar.addEventListener("touchend", e => {
            if (startX - e.changedTouches[0].clientX > 55 && cartSidebar.classList.contains("open")) {
                toggleCart();
            }
        }, { passive: true });
    }

    // سحب القائمة الجانبية لإغلاقها
    const drawer = document.getElementById("mobileDrawer");
    if (drawer) {
        let startX = 0;
        drawer.addEventListener("touchstart", e => {
            startX = e.changedTouches[0].clientX;
        }, { passive: true });
        drawer.addEventListener("touchend", e => {
            if (e.changedTouches[0].clientX - startX > 55 && drawer.classList.contains("open")) {
                closeMobileMenu();
            }
        }, { passive: true });
    }

    // إغلاق النوافذ بالضغط خارجها أو زر Escape
    window.addEventListener("click", e => {
        if (e.target === document.getElementById("detailsModal")) closeModal();
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeModal();
            closeMobileMenu();
            const cartSidebar = document.getElementById("cartSidebar");
            if (cartSidebar && cartSidebar.classList.contains("open")) toggleCart();
        }
    });
}

// ===================================================================
// =============== التهيئة عند تحميل الصفحة ==========================
// ===================================================================

document.addEventListener("DOMContentLoaded", function () {
    const savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme);
    updateCartDisplay();
    initHeroAndBannerSliders();
    initScrollEnhancements();
    initSwipeGesturesAndKeys();

    const activeQuickPill = document.querySelector(".quick-nav-strip .quick-pill.active");
    if (activeQuickPill) {
        activeQuickPill.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
    }
});