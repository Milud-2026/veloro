import { Lang } from './types';

export interface TranslationSet {
  brandTag: string;
  brandSub: string;
  heroTitle: string;
  heroSpan: string;
  heroSubtitle: string;
  shopNow: string;
  ourStory: string;
  freeShippingNotice: string;
  all: string;
  polos: string;
  sets: string;
  knitPolos: string;
  summerSets: string;
  searchPlaceholder: string;
  noProducts: string;
  addToBag: string;
  quickView: string;
  cartTitle: string;
  cartEmpty: string;
  subtotal: string;
  checkoutBtn: string;
  orderWhatsApp: string;
  orderEmail: string;
  giftBoxLabel: string;
  sizeGuide: string;
  adminLogin: string;
  adminPortal: string;
  password: string;
  loginBtn: string;
  backToShop: string;
  manageCategories: string;
  phoneConfirmation: string;
  customerFormTitle: string;
  fullName: string;
  phoneWhatsapp: string;
  city: string;
  address: string;
  email: string;
  notes: string;
  confirmOrder: string;
  orderSuccessTitle: string;
  orderSuccessDesc: string;
  footerDesc: string;
  footerCollezione: string;
  footerMaison: string;
  footerAssistenza: string;
  privacy: string;
  rights: string;
  size: string;
  color: string;
  material: string;
  fit: string;
  fabricOrigin: string;
  selectSize: string;
  directPhoneConfirm: string;
  customNotesLabel: string;
}

export const translations: Record<Lang, TranslationSet> = {
  it: {
    brandTag: 'MAISON VELORO · POLO & COMPLETINI SHORT',
    brandSub: 'Specialisti in Polo & Set Coordinati',
    heroTitle: 'L\'Eleganza Estiva in',
    heroSpan: 'Polo & Completini Short',
    heroSubtitle: 'Cotone Filo di Scozia, Seta e Lino Traspirante. Maglie Polo e Completi Short + Polo realizzati su misura per uno stile sofisticato e disinvolto.',
    shopNow: 'Esplora la Collezione',
    ourStory: 'La Filosofia VELORO',
    freeShippingNotice: 'Spedizione Gratuita e Consegna con Pagamento alla Consegna in Marocco & Italia',
    all: 'Tutti i Capi',
    polos: 'Polo Sartoriali',
    sets: 'Completini Short + Polo',
    knitPolos: 'Polo in Maglia',
    summerSets: 'Set Estivi Short',
    searchPlaceholder: 'Cerca polo, completini short, colori...',
    noProducts: 'Nessuna creazione trovata per questa ricerca.',
    addToBag: 'Aggiungi al Carrello',
    quickView: 'Vista Rapida',
    cartTitle: 'Il Tuo Carrello VELORO',
    cartEmpty: 'Il carrello è vuoto.',
    subtotal: 'Subtotale',
    checkoutBtn: 'Procedi con l\'Ordine',
    orderWhatsApp: 'Ordina Subito via WhatsApp',
    orderEmail: 'Ordina via Email',
    giftBoxLabel: 'Includi Confezione Regalo VELORO Gold Ribbon (Omaggio)',
    sizeGuide: 'Guida alle Taglie Polo & Short',
    adminLogin: 'Accesso Riservato Admin',
    adminPortal: 'Pannello Amministrazione',
    password: 'Password di Accesso (ADMIN)',
    loginBtn: 'Entra nel Pannello Admin',
    backToShop: 'Torna al Catalogo',
    manageCategories: 'Gestione Categorie',
    phoneConfirmation: 'Conferma Telefonica Gratuita dopo l\'ordine',
    customerFormTitle: 'Dati Spedizione & Consegna',
    fullName: 'Nome e Cognome *',
    phoneWhatsapp: 'Telefono / WhatsApp *',
    city: 'Città *',
    address: 'Indirizzo di Consegna *',
    email: 'Email (Opzionale)',
    notes: 'Note Sartoriali o Orari Preferiti',
    confirmOrder: 'Conferma Ordine e Invia',
    orderSuccessTitle: 'Ordine Ricevuto con Successo!',
    orderSuccessDesc: 'Grazie per aver scelto VELORO. Un nostro personal shopper ti contatterà al telefono/WhatsApp per confermare la taglia e la consegna.',
    footerDesc: 'Specialisti in maglieria sartoriale, Polo in Cotone Filo di Scozia e Completini Short + Polo per un look estivo distintivo.',
    footerCollezione: 'Collezione',
    footerMaison: 'La Maison',
    footerAssistenza: 'Assistenza & Ordini',
    privacy: 'Informativa Privacy',
    rights: 'Tutti i diritti riservati.',
    size: 'Taglia',
    color: 'Colore',
    material: 'Tessuto',
    fit: 'Vestibilità',
    fabricOrigin: 'Filato',
    selectSize: 'Seleziona Taglia',
    directPhoneConfirm: 'Un nostro consulente vi contatterà al telefono per verificare taglia e dettagli prima di spedire.',
    customNotesLabel: 'Istruzioni aggiuntive'
  },
  fr: {
    brandTag: 'MAISON VELORO · POLOS & ENSEMBLES SHORTS',
    brandSub: 'Spécialiste Polos & Sets Coordonnés',
    heroTitle: 'L\'Élégance Estivale en',
    heroSpan: 'Polos & Ensembles Short',
    heroSubtitle: 'Coton Fil d\'Écosse, Soie et Lin Respirant. Polos et Ensembles Short + Polo confectionnés pour un style raffiné et décontracté.',
    shopNow: 'Découvrir la Collection',
    ourStory: 'La Philosophie VELORO',
    freeShippingNotice: 'Livraison Gratuite et Paiement à la Livraison au Maroc & Europe',
    all: 'Tous les Articles',
    polos: 'Polos Sur-Mesure',
    sets: 'Ensembles Short + Polo',
    knitPolos: 'Polos en Maille',
    summerSets: 'Sets Shorts d\'Été',
    searchPlaceholder: 'Rechercher polos, ensembles, couleurs...',
    noProducts: 'Aucun produit trouvé pour cette recherche.',
    addToBag: 'Ajouter au Panier',
    quickView: 'Aperçu Rapide',
    cartTitle: 'Votre Panier VELORO',
    cartEmpty: 'Votre panier est vide.',
    subtotal: 'Sous-total',
    checkoutBtn: 'Finaliser la Commande',
    orderWhatsApp: 'Commander via WhatsApp',
    orderEmail: 'Commander par Email',
    giftBoxLabel: 'Coffret Cadeau VELORO Gold Ribbon Offert',
    sizeGuide: 'Guide des Tailles Polos & Shorts',
    adminLogin: 'Espace Administration',
    adminPortal: 'Portail Admin VELORO',
    password: 'Mot de Passe (ADMIN)',
    loginBtn: 'Connexion au Panneau Admin',
    backToShop: 'Retour au Catalogue',
    manageCategories: 'Gestion des Catégories',
    phoneConfirmation: 'Confirmation Téléphonique Gratuite après commande',
    customerFormTitle: 'Coordonnées de Livraison',
    fullName: 'Nom et Prénom *',
    phoneWhatsapp: 'Téléphone / WhatsApp *',
    city: 'Ville *',
    address: 'Adresse de Livraison *',
    email: 'E-mail (Optionnel)',
    notes: 'Remarques ou Instructions de Taille',
    confirmOrder: 'Confirmer la Commande',
    orderSuccessTitle: 'Commande Confirmée avec Succès !',
    orderSuccessDesc: 'Merci d\'avoir choisi VELORO. Notre conseiller vous contactera par téléphone/WhatsApp pour valider la taille et la livraison.',
    footerDesc: 'Spécialiste de la maille haut de gamme, Polos en Fil d\'Écosse et Ensembles Short + Polo pour un style estival d\'exception.',
    footerCollezione: 'Collection',
    footerMaison: 'La Maison',
    footerAssistenza: 'Assistance & Commandes',
    privacy: 'Politique de Confidentialité',
    rights: 'Tous droits réservés.',
    size: 'Taille',
    color: 'Couleur',
    material: 'Matière',
    fit: 'Coupe',
    fabricOrigin: 'Fil d\'Origine',
    selectSize: 'Sélectionner la Taille',
    directPhoneConfirm: 'Notre conseiller vous appellera pour confirmer votre taille avant l\'expédition.',
    customNotesLabel: 'Instructions particulières'
  },
  en: {
    brandTag: 'MAISON VELORO · POLOS & SHORT SETS',
    brandSub: 'Polo Shirt & Matching Short Set Specialists',
    heroTitle: 'Summer Elegance in',
    heroSpan: 'Polo Shirts & Short Sets',
    heroSubtitle: 'Mercerized Cotton, Silk & Breathable Linen. Tailored polo shirts and polo + short matching sets crafted for effortless luxury.',
    shopNow: 'Explore Collection',
    ourStory: 'The VELORO Story',
    freeShippingNotice: 'Complimentary Delivery & Cash on Delivery Available',
    all: 'All Pieces',
    polos: 'Sartorial Polos',
    sets: 'Short + Polo Sets',
    knitPolos: 'Knit Polo Shirts',
    summerSets: 'Summer Short Sets',
    searchPlaceholder: 'Search polos, short sets, colors...',
    noProducts: 'No creations matched your search.',
    addToBag: 'Add to Bag',
    quickView: 'Quick View',
    cartTitle: 'Your VELORO Bag',
    cartEmpty: 'Your shopping bag is empty.',
    subtotal: 'Subtotal',
    checkoutBtn: 'Proceed to Checkout',
    orderWhatsApp: 'Order via WhatsApp',
    orderEmail: 'Order via Email',
    giftBoxLabel: 'Include Complimentary VELORO Gold Ribbon Gift Box',
    sizeGuide: 'Polo & Short Sizing Guide',
    adminLogin: 'Admin Portal Access',
    adminPortal: 'VELORO Admin Dashboard',
    password: 'Access Password (ADMIN)',
    loginBtn: 'Enter Admin Dashboard',
    backToShop: 'Back to Shop',
    manageCategories: 'Manage Categories',
    phoneConfirmation: 'Free Phone Confirmation following your order',
    customerFormTitle: 'Delivery Information',
    fullName: 'Full Name *',
    phoneWhatsapp: 'Phone / WhatsApp *',
    city: 'City *',
    address: 'Full Address *',
    email: 'Email Address (Optional)',
    notes: 'Sizing Notes or Special Requests',
    confirmOrder: 'Confirm Order',
    orderSuccessTitle: 'Order Placed Successfully!',
    orderSuccessDesc: 'Thank you for choosing VELORO. Our client advisor will contact you via phone/WhatsApp to confirm size & shipping details.',
    footerDesc: 'Specializing in premium polo shirts, Lisle cotton knits, and Polo + Short matching sets designed for quiet luxury.',
    footerCollezione: 'Collection',
    footerMaison: 'The Maison',
    footerAssistenza: 'Customer Care & Orders',
    privacy: 'Privacy Policy',
    rights: 'All rights reserved.',
    size: 'Size',
    color: 'Color',
    material: 'Material',
    fit: 'Fit',
    fabricOrigin: 'Yarn Origin',
    selectSize: 'Select Size',
    directPhoneConfirm: 'Our dedicated advisor will phone you to confirm sizing and delivery before dispatch.',
    customNotesLabel: 'Special instructions'
  },
  es: {
    brandTag: 'MAISON VELORO · POLOS Y CONJUNTOS DE SHORT',
    brandSub: 'Especialistas en Polos y Conjuntos Cortos',
    heroTitle: 'Elegancia Veraniega en',
    heroSpan: 'Polos y Conjuntos Short',
    heroSubtitle: 'Algodón Mercerizado, Seda y Lino Fresco. Camisas Polo y Conjuntos de Short + Polo confeccionados a medida para un estilo sofisticado.',
    shopNow: 'Explorar Colección',
    ourStory: 'La Filosofía VELORO',
    freeShippingNotice: 'Envío Gratis y Pago en Entrega Disponible',
    all: 'Todos los Productos',
    polos: 'Polos Sartoriales',
    sets: 'Conjuntos Short + Polo',
    knitPolos: 'Polos de Punto',
    summerSets: 'Sets de Verano',
    searchPlaceholder: 'Buscar polos, conjuntos short, colores...',
    noProducts: 'No se encontraron prendas para tu búsqueda.',
    addToBag: 'Añadir al Carrito',
    quickView: 'Vista Rápida',
    cartTitle: 'Tu Carrito VELORO',
    cartEmpty: 'Tu carrito está vacío.',
    subtotal: 'Subtotal',
    checkoutBtn: 'Realizar Pedido',
    orderWhatsApp: 'Ordenar por WhatsApp',
    orderEmail: 'Ordenar por Email',
    giftBoxLabel: 'Incluir Caja de Regalo VELORO Gold Ribbon Gratis',
    sizeGuide: 'Guía de Tallas Polo y Short',
    adminLogin: 'Acceso Privado Admin',
    adminPortal: 'Panel de Control VELORO',
    password: 'Contraseña de Acceso (ADMIN)',
    loginBtn: 'Ingresar al Panel Admin',
    backToShop: 'Volver a la Tienda',
    manageCategories: 'Gestión de Categorías',
    phoneConfirmation: 'Confirmación Telefónica Gratuita tras tu pedido',
    customerFormTitle: 'Datos de Envío',
    fullName: 'Nombre y Apellidos *',
    phoneWhatsapp: 'Teléfono / WhatsApp *',
    city: 'Ciudad *',
    address: 'Dirección Completa *',
    email: 'Correo Electrónico (Opcional)',
    notes: 'Notas de Talla o Entrega',
    confirmOrder: 'Confirmar Pedido',
    orderSuccessTitle: '¡Pedido Realizado con Éxito!',
    orderSuccessDesc: 'Gracias por elegir VELORO. Un asesor se pondrá en contacto contigo por teléfono/WhatsApp para verificar la talla y entrega.',
    footerDesc: 'Especialistas en polos de punto, algodón Filo di Scozia y conjuntos de Short + Polo para un look veraniego inconfundible.',
    footerCollezione: 'Colección',
    footerMaison: 'La Maison',
    footerAssistenza: 'Atención al Cliente',
    privacy: 'Política de Privacidad',
    rights: 'Todos los derechos reservados.',
    size: 'Talla',
    color: 'Color',
    material: 'Tejido',
    fit: 'Corte',
    fabricOrigin: 'Origen del Hilo',
    selectSize: 'Seleccionar Talla',
    directPhoneConfirm: 'Un asesor le llamará por teléfono para confirmar la talla y detalles antes de enviar.',
    customNotesLabel: 'Instrucciones adicionales'
  },
  ar: {
    brandTag: 'فيلورو · قمصان البولو وأطقم الشورت الفاخرة',
    brandSub: 'متخصصون في قمصان البولو والأطقم المتناسقة',
    heroTitle: 'الأناقة الصيفية في',
    heroSpan: 'قمصان البولو وأطقم الشورت',
    heroSubtitle: 'قطن خيط إسكوتلندا المكرسر، الحرير والكتان البارد. قمصان بولو وأطقم شورت + بولو مصممة خصيصاً لإطلالة أنيقة ومريحة.',
    shopNow: 'استكشف التشكيلة',
    ourStory: 'فلسفة فيلورو',
    freeShippingNotice: 'شحن مجاني وتوصيل سريع مع الدفع عند الاستلام في المغرب وإيطاليا',
    all: 'جميع التصاميم',
    polos: 'قمصان بولو فاخرة',
    sets: 'أطقم شورت + بولو',
    knitPolos: 'بولو محبوك',
    summerSets: 'أطقم صيفية',
    searchPlaceholder: 'ابحث عن بولو، أطقم شورت، ألوان...',
    noProducts: 'لم يتم العثور على نتائج لهذه العملية.',
    addToBag: 'إضافة إلى الحقيبة',
    quickView: 'نظرة سريعة',
    cartTitle: 'حقيبة تسوق فيلورو',
    cartEmpty: 'حقيبة التسوق فارغة.',
    subtotal: 'المجموع الفرعي',
    checkoutBtn: 'متابعة الطلب',
    orderWhatsApp: 'طلب مباشر عبر الواتساب',
    orderEmail: 'طلب عبر البريد الإلكتروني',
    giftBoxLabel: 'إضافة علبة هدية فيلورو الفاخرة بشريط ذهبي (مجاناً)',
    sizeGuide: 'دليل مقاسات البولو والشورت',
    adminLogin: 'دخول لوحة التحكم',
    adminPortal: 'لوحة إدارة فيلورو',
    password: 'كلمة المرور (ADMIN)',
    loginBtn: 'دخول لوحة الإدارة',
    backToShop: 'العودة للمتجر',
    manageCategories: 'إدارة الفئات',
    phoneConfirmation: 'تأكيد هاتفي مجاني بعد إرسال الطلب',
    customerFormTitle: 'معلومات الشحن والتوصيل',
    fullName: 'الاسم الكامل *',
    phoneWhatsapp: 'رقم الهاتف / الواتساب *',
    city: 'المدينة *',
    address: 'العنوان الكامل *',
    email: 'البريد الإلكتروني (اختياري)',
    notes: 'ملاحظات المقاس أو التوصيل',
    confirmOrder: 'تأكيد وإرسال الطلب',
    orderSuccessTitle: 'تم استلام طلبك بنجاح!',
    orderSuccessDesc: 'شكراً لاختيارك فيلورو. سيتصل بك مستشارنا عبر الهاتف/الواتساب لتأكيد المقاس وتفاصيل التوصيل.',
    footerDesc: 'متخصصون في حياكة قمصان البولو الفاخرة من قطن فيلو دي سكوتسيا وأطقم الشورت + البولو لإطلالة صيفية راقية.',
    footerCollezione: 'التشكيلة',
    footerMaison: 'الدار',
    footerAssistenza: 'خدمة العملاء والطلبات',
    privacy: 'سياسة الخصوصية',
    rights: 'جميع الحقوق محفوظة.',
    size: 'المقاس',
    color: 'اللون',
    material: 'القماش',
    fit: 'القصّة',
    fabricOrigin: 'مصدر الخيوط',
    selectSize: 'اختر المقاس',
    directPhoneConfirm: 'سيتصل بك مستشارنا هاتفياً لتأكيد المقاس والتفاصيل قبل الشحن.',
    customNotesLabel: 'تعليمات إضافية'
  }
};
