export type Lang = "en" | "fr";

export const LANGS: readonly Lang[] = ["en", "fr"];

const T = {
  en: {
    // Nav / header
    shop: "Shop",
    ourStory: "Our story",
    traceABag: "Trace a bag",
    myOrder: "My order",
    // Shop page
    shopHeading: "Coffee from the Bui highlands",
    shopLead: "Roasted coffee, a single-farm micro-lot, green coffee by the kilo for roasters and a monthly subscription. Every bag carries a lot code you can trace to the farms.",
    allCoffee: "All coffee",
    // Category labels
    categoryRoasted: "Roasted coffee",
    categoryGreen: "Green coffee",
    categoryMicroLot: "Micro-lots",
    categorySubscription: "Subscriptions",
    // Product page labels
    tastesLike: "Tastes like",
    aboutTheBag: "About the bag",
    weight: "Weight",
    roast: "Roast",
    otherCoffee: "Other coffee from this harvest",
    shopBreadcrumb: "Shop",
    rotateLots: "Rotating lots",
    // Actions
    addToOrder: "Add to order",
    soldOut: "Sold out",
    added: "Added",
    inStock: "In stock",
    onlyXLeft: (n: number) => `Only ${n.toLocaleString("en-GB")} left`,
    orderOnWhatsApp: "Order now on WhatsApp",
    askOnWhatsApp: "Ask on WhatsApp",
    soldOutMessage: "Sold out until the next harvest.",
    allInYourOrder: "All in your order",
    viewMyOrder: "View my order",
    payNote: (showRef: boolean) =>
      `Add to order, send it on WhatsApp, then pay by MTN MoMo or Orange Money once we confirm.${showRef ? " You pay in FCFA; other currencies are shown for reference." : ""}`,
    // Home page
    heroHeading: "Highland Arabica from the family farms around Kumbo.",
    heroLead: "Our member families grow it on the volcanic slopes of the Bui highlands, between 1,600 and 2,000 metres. We process and sell it together, so every family earns a fair price and every bag tells you exactly where it came from.",
    shopHarvest: "Shop the harvest",
    meetFarmers: "Meet the farmers",
    fromHarvestYear: (y: number) => `From the ${y} harvest`,
    harvestOrderNote: "Order on WhatsApp or by phone. We confirm stock and the delivery fee, then you pay by MTN MoMo or Orange Money.",
    traceHeading: "Every bag is traceable",
    traceLead: "Each bag carries a QR code with its lot number. Scan it with your phone camera to see who grew your coffee, which village and altitude it came from, how it was processed and how it scored.",
    shippingHeading: (price: string) => `Delivered across Cameroon from ${price}, and shipped worldwide.`,
    cafesRoasters: "Cafés and roasters: ask us about green coffee by the bag.",
    startSubscription: "Start a subscription",
    messageOnWhatsApp: "Message on WhatsApp",
    callUs: "Call",
    whatsAppOrPhoneLabel: "WhatsApp or phone",
    emailLabel: "Email",
    whereWeAreLabel: "Where we are",
    // Our story page
    storyHeading: "A cooperative of coffee families in the Bui highlands",
    storyLead1: "Selling together earns members more than selling cherries alone to middlemen. Training in selective picking and drying lifts quality, and with it the price each farmer receives. Every lot is recorded and open for you to see.",
    fromPickingToPayment: "From picking to payment",
    step1Title: "Grown on family plots",
    step1Text: "Member families farm Arabica on plots of 0.5 to 2 hectares between 1,600 and 2,000 m, often intercropped with beans and plantain.",
    step2Title: "Hand-picked and collected",
    step2Text: "Only ripe red cherries are picked. Collection agents weigh each delivery and record it against the farmer's name and lot.",
    step3Title: "Processed at our stations",
    step3Text: "Cherries are washed, honey-processed or dried whole on raised beds, then rested and hulled to green coffee.",
    step4Title: "Graded and cupped",
    step4Text: "Each lot is checked for moisture, screen size and defects, then cupped and scored.",
    step5Title: "Roasted and packed in Kumbo",
    step5Text: "We roast in small batches and print a QR code with the lot number on every bag before it leaves the cooperative.",
    step6Title: "Farmers paid",
    step6Text: "Farmers are paid once their lot is sold, mostly by MTN MoMo or Orange Money, and each payment is recorded against the lot.",
    memberFamiliesLead: "Some of the families whose coffee is in this season's lots, from the highest farm to the lowest.",
    orderFromFarms: "Order from these farms",
    orderFromFarmsCopy: "Order direct from the cooperative, delivered across Cameroon and abroad.",
    // Process page
    ourProcess: "Our process",
    processHeading: "From cherry to green bean",
    processLead: "Good coffee is made long before it is roasted. These are the four stages every lot goes through after the trees, from the day the cherries are picked to the day the green beans are bagged.",
    processStepsLink: "See each processing stage",
    processOrderHeading: "Taste where it all ends up",
    stage_harvesting: "Harvesting",
    stage_wetMill: "Wet mill",
    stage_dryMill: "Dry mill",
    stage_sorting: "Green bean sorting",
    // Business
    priceOnRequest: "Price on request",
    askPrice: "Ask for the price",
    meetCooperative: "Our story",
    ourCoffee: "Our coffee",
    coffeeOrderNote: "Ask us on WhatsApp for prices and availability. We confirm your order and the delivery fee, then you pay by MTN MoMo or Orange Money.",
    deliveryHeading: "Delivered across Cameroon, and shipped abroad on request.",
    offerHeading: "What we supply",
    offerLead: "Highland Arabica from one cooperative, for homes, offices, cafés and roasters.",
    offerRoasted: "Roasted and ready to brew, at home or at work.",
    offerMicroLot: "Small lots kept apart from the rest, for buyers who want one distinct coffee.",
    offerGreen: "Unroasted beans by the kilo for roasters and cafés.",
    offerSubscription: "A regular delivery, so the office or the kitchen never runs out.",
    seeRange: "See the range",
    orderStripTitle: "Order on WhatsApp or by phone",
    orderStripText: "Pay by MTN Mobile Money or Orange Money once we confirm your order.",
    lotsComingTitle: "Lot records go online with our first traced harvest",
    lotsComingText: "Each bag will carry a lot code and a QR code that opens its record here. Until then, ask us on WhatsApp where any coffee came from.",
    signIn: "Sign in",
    howHeading: "How to order",
    howLead: "No account and no bank card needed, just your phone.",
    how1Title: "Choose your coffee",
    how1Text: "Browse the range, or tell us what you need: a bag for home, or green coffee by the kilo.",
    how2Title: "Message us on WhatsApp",
    how2Text: "We reply with the price, what is available and the delivery fee to your town.",
    how3Title: "Pay by mobile money",
    how3Text: "Once we confirm, pay by MTN Mobile Money or Orange Money, and we send your coffee.",
    orderOnWhatsAppShort: "Order on WhatsApp",
    storyMore: "Read our story",
    footerTagline: "Highland Arabica from the Bui highlands, grown, processed and sold together by our members.",
    footerCoffee: "Coffee",
    footerCooperative: "Cooperative",
    footerContact: "Contact",
    footerPay: "We accept MTN Mobile Money and Orange Money.",
    trackMyOrder: "Track my order",
    myAccount: "My account",
    ourFarmers: "Our farmers",
    allRightsReserved: "All rights reserved.",
    factOrigin: "Origin",
    factOriginValue: "Kumbo, Bui highlands, Cameroon",
    factAltitude: "Altitude",
    factAltitudeValue: "1,600 to 2,000 m",
    factSold: "Sold as",
    factSoldValue: "Green Arabica, by the bag",
    factOrder: "Order by",
    factOrderValue: "WhatsApp, phone or email",
    atCoopHeading: "At the cooperative",
    buyNav: "Buy green coffee",
    getQuote: "Get a quote",
    requestSample: "Request a sample",
    buyHeading: "Green Arabica from Kumbo, for roasters and exporters",
    buyLead: "We sell our members' green coffee by the bag. Ask for a sample, then a quote for the volume you need.",
    heroBuyLead: "Our member families grow Arabica on the volcanic slopes of the Bui highlands, between 1,600 and 2,000 metres. We process it together and sell it as green coffee by the bag.",
    lotsHeading: "Current lots",
    lotsLead: "Green coffee we have in store now, by lot.",
    lotCodeLabel: "Lot",
    lotProcess: "Process",
    lotOrigin: "Origin",
    lotAltitude: "Altitude",
    lotGrade: "Grade",
    lotHarvest: "Harvest",
    lotBags: "Bags available",
    lotBagSize: "kg bags",
    lotsSoonTitle: "This season's lots are being graded",
    lotsSoonText: "Ask for a sample now and we will tell you what is in store, with its grade and the bags available.",
    buyStepsHeading: "How buying works",
    buyStep1Title: "Request a sample",
    buyStep1Text: "Tell us which lot, or what you are looking for, and where to send it.",
    buyStep2Title: "Get a quote",
    buyStep2Text: "Tell us the volume and where it should go. We reply with the price, packing and delivery.",
    buyStep3Title: "Confirm and ship",
    buyStep3Text: "Once you confirm, we prepare your bags in Kumbo and agree the payment and shipping with you.",
    formHeading: "Ask for a sample or a quote",
    formLead: "Fill in what you know. Your request opens in WhatsApp, ready to send, or you can email it.",
    formWant: "I would like",
    formSample: "A sample",
    formQuote: "A quote",
    formName: "Your name",
    formCompany: "Company (optional)",
    formPlace: "Town and country",
    formLot: "Coffee",
    formAnyLot: "Any green Arabica",
    formQty: "Quantity",
    formUnitKg: "kg",
    formUnitBags: "bags",
    formDelivery: "Deliver to",
    formNotes: "Anything else (optional)",
    formSendWhatsApp: "Send on WhatsApp",
    formSendEmail: "Email it instead",
    formNeedName: "Add your name and town to send.",
    trustHeading: "Where your beans come from",
    trustLead: "Every bag starts on a member's family plot around Kumbo, and goes through our own wet mill, dry mill and hand sorting.",
    quoteOnWhatsApp: "Get a quote",
    forBuyers: "For buyers",
    traceHeroLead: "Every bag of GREENVENTURES coffee carries a lot code. Scan the QR code or type the code below to see who grew your coffee, where, when it was harvested and how it scored.",
    traceHero: "Trace your bag to the farm",
    traceHowHeading: "How traceability works",
    traceHowLead: "Each step is recorded by the cooperative against the lot code.",
    traceStep1Title: "Picked on the farm",
    traceStep1Text: "Members hand-pick only ripe red cherries on their family plots across the Bui highlands.",
    traceStep2Title: "Weighed and recorded",
    traceStep2Text: "At collection, every delivery is weighed and logged against the farmer who grew it.",
    traceStep3Title: "Processed as a lot",
    traceStep3Text: "Cherries are washed, honey-processed or sun-dried together and given a unique lot code.",
    traceStep4Title: "Cupped and graded",
    traceStep4Text: "Each lot is tested for moisture, screen size and defects, then cupped and scored.",
    traceStep5Title: "Printed on your bag",
    traceStep5Text: "The lot code and QR code on your bag link straight back to this record.",
    trackLead: "Type the reference from your WhatsApp order message. It looks like GV-7K3PQ.",
    trackBadRef: "That does not look like an order reference. Check the letters after GV-.",
    trackNoDb: "Order tracking starts once the shop is connected to its database.",
    tryAgainLater: "The order list could not be reached just now. Try again in a minute.",
    accountLead: "Sign in to see every order you have sent, and where each one is.",
    continueWithGoogle: "Continue with Google",
    accountsOff: "Accounts are not switched on yet.",
    accountWelcome: "Welcome back",
    accountPerk1: "Every order you have sent, in one place",
    accountPerk2: "See where each order is, step by step",
    accountPerk3: "No new password: sign in with Google",
    accountPrivacy: "We only use your name and email to show your orders.",
    accountNoSignIn: "Just want to follow one order? No account needed.",
    accountPhotoCaption: "Highland Arabica, Kumbo, Cameroon",
    accountSignInTitle: "Sign in",
    accountGuestTitle: "No account? Follow one order",
    accountHelp: "Questions about an order?",
    accountHelpAction: "Message us on WhatsApp",
    trackAction: "Track",
    myOrders: "My orders",
    ordersLoadFailed: "Your orders could not be loaded just now. Try again in a minute.",
    browseCoffee: "Browse the coffee",
    signOut: "Sign out",
    backToOrder: "Back to your order",
    sendYourOrder: "Send your order",
    sendOrderLead: "Add your name and town. Your order opens in WhatsApp, ready to send.",
    thanksPressSend: "Thank you. Now press Send in WhatsApp.",
    trackThisOrder: "Track this order",
    startNewOrder: "Start a new order",
    backToShop: "Back to the shop",
    signInWithGoogle: "Sign in with Google",
    yourDetails: "Your details",
    fullName: "Full name",
    townOrCity: "Town or city",
    delivery: "Delivery",
    yourOrder: "Your order",
    coffeeTotal: "Coffee total",
    deliveryEstimate: "Delivery (estimate)",
    estimatedTotal: "Estimated total",
    sendOrderOnWhatsApp: "Send order on WhatsApp",
    noPaymentNow: "No payment now. We confirm your order, then you pay by MTN MoMo or Orange Money.",
    orderEmpty: "Your order is empty",
    orderEmptyLead: "Pick a coffee from this harvest, then send the order on WhatsApp.",
    notSaving: "Your browser is not saving your order. Send it before you leave this page.",
    coffeeInOrder: "Coffee in your order",
    noLongerAvailable: "No longer available",
    leftOut: "These are left out of your order.",
    continueShopping: "Continue shopping",
    feeNextStep: "The fee for your town is shown on the next step and confirmed on WhatsApp.",
    continueToSend: "Continue to send order",
    orderPayLine: "Order on WhatsApp or by phone. Pay by MTN MoMo or Orange Money.",
    atCooperative: "At the cooperative",
    capSorting: "Sorting green coffee by hand, bean by bean, before it is bagged.",
    capMill: "Our mill, where dried coffee is processed.",
    capElevators: "Elevators carry the coffee from one machine to the next.",
    notOnSale: "This coffee is not on sale at the moment.",
    notOnSaleLead: "Browse the shop for coffee available now, or ask us on WhatsApp when it will be back.",
    showAllCoffee: "Show all coffee",
    noCoffeeHere: "No coffee on sale here right now. Ask us on WhatsApp about the next roast, or browse the whole shop.",
    browseShop: "Browse the shop",
    share: "Share:",
  },
  fr: {
    // Nav / header
    shop: "Boutique",
    ourStory: "Notre histoire",
    traceABag: "Tracer un sac",
    myOrder: "Ma commande",
    // Shop page
    shopHeading: "Café des hauts plateaux du Bui",
    shopLead: "Café torréfié, micro-lot d'une seule ferme, café vert au kilo et abonnement mensuel. Chaque sac porte un code de lot traçable jusqu'aux fermes.",
    allCoffee: "Tout le café",
    // Category labels
    categoryRoasted: "Café torréfié",
    categoryGreen: "Café vert",
    categoryMicroLot: "Micro-lots",
    categorySubscription: "Abonnements",
    // Product page labels
    tastesLike: "Notes de dégustation",
    aboutTheBag: "Détails du sac",
    weight: "Poids",
    roast: "Torréfaction",
    otherCoffee: "Autre café de cette récolte",
    shopBreadcrumb: "Boutique",
    rotateLots: "Lots tournants",
    // Actions
    addToOrder: "Ajouter",
    soldOut: "Épuisé",
    added: "Ajouté",
    inStock: "En stock",
    onlyXLeft: (n: number) => `Plus que ${n.toLocaleString("fr-FR")}`,
    orderOnWhatsApp: "Commander sur WhatsApp",
    askOnWhatsApp: "Demander sur WhatsApp",
    soldOutMessage: "Épuisé jusqu'à la prochaine récolte.",
    allInYourOrder: "Tout dans la commande",
    viewMyOrder: "Voir ma commande",
    payNote: (showRef: boolean) =>
      `Ajoutez à la commande, envoyez sur WhatsApp, puis payez par MTN MoMo ou Orange Money.${showRef ? " Vous payez en FCFA ; les autres devises sont indicatives." : ""}`,
    // Home page
    heroHeading: "Arabica des hautes terres, des familles autour de Kumbo.",
    heroLead: "Nos familles membres le cultivent sur les pentes volcaniques du Bui, entre 1 600 et 2 000 mètres. Nous le transformons et le vendons ensemble, pour que chaque famille reçoive un prix juste et que chaque sac vous indique exactement d'où il vient.",
    shopHarvest: "Acheter la récolte",
    meetFarmers: "Rencontrer les agriculteurs",
    fromHarvestYear: (y: number) => `De la récolte ${y}`,
    harvestOrderNote: "Commandez sur WhatsApp ou par téléphone. Nous confirmons le stock et les frais de livraison, puis vous payez par MTN MoMo ou Orange Money.",
    traceHeading: "Chaque sac est traçable",
    traceLead: "Chaque sac porte un code QR avec son numéro de lot. Scannez-le avec l'appareil photo de votre téléphone pour voir qui a cultivé votre café, de quel village il vient, comment il a été traité et comment il a été noté.",
    shippingHeading: (price: string) => `Livré dans tout le Cameroun à partir de ${price}, et expédié dans le monde entier.`,
    cafesRoasters: "Cafés et torréfacteurs : renseignez-vous sur le café vert au sac.",
    startSubscription: "Démarrer un abonnement",
    messageOnWhatsApp: "Écrire sur WhatsApp",
    callUs: "Appeler",
    whatsAppOrPhoneLabel: "WhatsApp ou téléphone",
    emailLabel: "E-mail",
    whereWeAreLabel: "Où nous sommes",
    // Our story page
    storyHeading: "Une coopérative de familles caféicoles dans le Bui",
    storyLead1: "Vendre ensemble permet aux membres de gagner davantage qu'en vendant les cerises à des intermédiaires. La formation à la cueillette sélective et au séchage améliore la qualité, et donc le prix reçu par chaque agriculteur. Chaque lot est enregistré et vous est accessible.",
    fromPickingToPayment: "De la cueillette au paiement",
    step1Title: "Cultivé sur des parcelles familiales",
    step1Text: "Les familles membres cultivent l'Arabica sur des parcelles de 0,5 à 2 hectares entre 1 600 et 2 000 m, souvent en association avec des haricots et des plantains.",
    step2Title: "Cueillette manuelle et collecte",
    step2Text: "Seules les cerises rouges mûres sont cueillies. Les agents de collecte pèsent chaque livraison et l'enregistrent au nom de l'agriculteur et du lot.",
    step3Title: "Traitement dans nos stations",
    step3Text: "Les cerises sont lavées, traitées au miel ou séchées entières sur des lits surélevés, puis mises à reposer et décortiquées en café vert.",
    step4Title: "Calibré et dégusté",
    step4Text: "Chaque lot est contrôlé pour l'humidité, la taille et les défauts, puis dégusté et noté.",
    step5Title: "Torréfié et emballé à Kumbo",
    step5Text: "Nous torréfions en petits lots et imprimons un code QR avec le numéro du lot sur chaque sac avant qu'il ne quitte la coopérative.",
    step6Title: "Agriculteurs payés",
    step6Text: "Les agriculteurs sont payés une fois leur lot vendu, principalement par MTN MoMo ou Orange Money, et chaque paiement est enregistré.",
    memberFamiliesLead: "Certaines des familles dont le café se trouve dans les lots de cette saison, de la ferme la plus haute à la plus basse.",
    orderFromFarms: "Commander depuis ces fermes",
    orderFromFarmsCopy: "Commandez directement à la coopérative, livré dans tout le Cameroun et à l'étranger.",
    // Process page
    ourProcess: "Notre procédé",
    processHeading: "De la cerise au café vert",
    processLead: "Un bon café se fait bien avant la torréfaction. Voici les quatre étapes que suit chaque lot après l'arbre, du jour de la cueillette des cerises au jour où le café vert est mis en sac.",
    processStepsLink: "Voir chaque étape du traitement",
    processOrderHeading: "Goûtez le résultat",
    stage_harvesting: "Récolte",
    stage_wetMill: "Voie humide",
    stage_dryMill: "Voie sèche",
    stage_sorting: "Tri du café vert",
    // Business
    priceOnRequest: "Prix sur demande",
    askPrice: "Demander le prix",
    meetCooperative: "Notre histoire",
    ourCoffee: "Notre café",
    coffeeOrderNote: "Demandez-nous les prix et la disponibilité sur WhatsApp. Nous confirmons votre commande et les frais de livraison, puis vous payez par MTN MoMo ou Orange Money.",
    deliveryHeading: "Livré dans tout le Cameroun, et expédié à l'étranger sur demande.",
    offerHeading: "Ce que nous proposons",
    offerLead: "De l'Arabica des hautes terres, d'une seule coopérative, pour les foyers, les bureaux, les cafés et les torréfacteurs.",
    offerRoasted: "Torréfié et prêt à infuser, à la maison ou au travail.",
    offerMicroLot: "De petits lots gardés à part, pour qui cherche un café bien distinct.",
    offerGreen: "Des grains non torréfiés au kilo pour les torréfacteurs et les cafés.",
    offerSubscription: "Une livraison régulière, pour que le bureau ou la cuisine ne manque jamais de café.",
    seeRange: "Voir la gamme",
    orderStripTitle: "Commandez sur WhatsApp ou par téléphone",
    orderStripText: "Payez par MTN Mobile Money ou Orange Money une fois votre commande confirmée.",
    lotsComingTitle: "Les fiches de lot seront en ligne dès notre première récolte tracée",
    lotsComingText: "Chaque sac portera un code de lot et un code QR qui ouvre sa fiche ici. D'ici là, demandez-nous sur WhatsApp d'où vient chaque café.",
    signIn: "Se connecter",
    howHeading: "Comment commander",
    howLead: "Ni compte ni carte bancaire, juste votre téléphone.",
    how1Title: "Choisissez votre café",
    how1Text: "Parcourez la gamme, ou dites-nous ce qu'il vous faut : un sachet pour la maison, ou du café vert au kilo.",
    how2Title: "Écrivez-nous sur WhatsApp",
    how2Text: "Nous répondons avec le prix, la disponibilité et les frais de livraison jusqu'à votre ville.",
    how3Title: "Payez par mobile money",
    how3Text: "Une fois la commande confirmée, payez par MTN Mobile Money ou Orange Money, et nous expédions votre café.",
    orderOnWhatsAppShort: "Commander sur WhatsApp",
    storyMore: "Lire notre histoire",
    footerTagline: "De l'Arabica des hautes terres du Bui, cultivé, transformé et vendu ensemble par nos membres.",
    footerCoffee: "Café",
    footerCooperative: "Coopérative",
    footerContact: "Contact",
    footerPay: "Nous acceptons MTN Mobile Money et Orange Money.",
    trackMyOrder: "Suivre ma commande",
    myAccount: "Mon compte",
    ourFarmers: "Nos agriculteurs",
    allRightsReserved: "Tous droits réservés.",
    factOrigin: "Origine",
    factOriginValue: "Kumbo, hautes terres du Bui, Cameroun",
    factAltitude: "Altitude",
    factAltitudeValue: "1 600 à 2 000 m",
    factSold: "Vendu en",
    factSoldValue: "Arabica vert, au sac",
    factOrder: "Commande par",
    factOrderValue: "WhatsApp, téléphone ou e-mail",
    atCoopHeading: "À la coopérative",
    buyNav: "Acheter du café vert",
    getQuote: "Demander un devis",
    requestSample: "Demander un échantillon",
    buyHeading: "Arabica vert de Kumbo, pour torréfacteurs et exportateurs",
    buyLead: "Nous vendons le café vert de nos membres au sac. Demandez un échantillon, puis un devis pour le volume souhaité.",
    heroBuyLead: "Nos familles membres cultivent l'Arabica sur les pentes volcaniques du Bui, entre 1 600 et 2 000 mètres. Nous le transformons ensemble et le vendons en café vert, au sac.",
    lotsHeading: "Lots disponibles",
    lotsLead: "Le café vert disponible en ce moment, par lot.",
    lotCodeLabel: "Lot",
    lotProcess: "Traitement",
    lotOrigin: "Origine",
    lotAltitude: "Altitude",
    lotGrade: "Grade",
    lotHarvest: "Récolte",
    lotBags: "Sacs disponibles",
    lotBagSize: "sacs de kg",
    lotsSoonTitle: "Les lots de cette saison sont en cours de classement",
    lotsSoonText: "Demandez un échantillon dès maintenant et nous vous dirons ce qui est en stock, avec le grade et les sacs disponibles.",
    buyStepsHeading: "Comment acheter",
    buyStep1Title: "Demandez un échantillon",
    buyStep1Text: "Dites-nous quel lot, ou ce que vous cherchez, et où l'envoyer.",
    buyStep2Title: "Recevez un devis",
    buyStep2Text: "Indiquez le volume et la destination. Nous répondons avec le prix, l'emballage et la livraison.",
    buyStep3Title: "Confirmez et expédiez",
    buyStep3Text: "Une fois confirmé, nous préparons vos sacs à Kumbo et convenons du paiement et de l'expédition avec vous.",
    formHeading: "Demandez un échantillon ou un devis",
    formLead: "Remplissez ce que vous savez. Votre demande s'ouvre dans WhatsApp, prête à envoyer, ou vous pouvez l'envoyer par e-mail.",
    formWant: "Je souhaite",
    formSample: "Un échantillon",
    formQuote: "Un devis",
    formName: "Votre nom",
    formCompany: "Entreprise (facultatif)",
    formPlace: "Ville et pays",
    formLot: "Café",
    formAnyLot: "Tout Arabica vert",
    formQty: "Quantité",
    formUnitKg: "kg",
    formUnitBags: "sacs",
    formDelivery: "Livrer à",
    formNotes: "Autre chose (facultatif)",
    formSendWhatsApp: "Envoyer sur WhatsApp",
    formSendEmail: "L'envoyer par e-mail",
    formNeedName: "Ajoutez votre nom et votre ville pour envoyer.",
    trustHeading: "D'où viennent vos grains",
    trustLead: "Chaque sac commence sur la parcelle familiale d'un membre autour de Kumbo, et passe par notre propre dépulpage, notre usine de décorticage et le tri à la main.",
    quoteOnWhatsApp: "Demander un devis",
    forBuyers: "Pour les acheteurs",
    traceHeroLead: "Chaque sac de café GREENVENTURES porte un code de lot. Scannez le code QR ou saisissez le code ci-dessous pour voir qui a cultivé votre café, où, quand il a été récolté et comment il a été noté.",
    traceHero: "Retracez votre sac jusqu'à la ferme",
    traceHowHeading: "Comment fonctionne la traçabilité",
    traceHowLead: "Chaque étape est enregistrée par la coopérative avec le code du lot.",
    traceStep1Title: "Cueilli à la ferme",
    traceStep1Text: "Les membres ne cueillent à la main que les cerises rouges et mûres sur leurs parcelles familiales des hautes terres du Bui.",
    traceStep2Title: "Pesé et enregistré",
    traceStep2Text: "À la collecte, chaque livraison est pesée et enregistrée au nom de l'agriculteur qui l'a cultivée.",
    traceStep3Title: "Transformé en lot",
    traceStep3Text: "Les cerises sont lavées, traitées en honey ou séchées au soleil ensemble, et reçoivent un code de lot unique.",
    traceStep4Title: "Dégusté et classé",
    traceStep4Text: "Chaque lot est contrôlé pour l'humidité, le calibre et les défauts, puis dégusté et noté.",
    traceStep5Title: "Imprimé sur votre sac",
    traceStep5Text: "Le code de lot et le code QR de votre sac renvoient directement à cette fiche.",
    trackLead: "Saisissez la référence de votre message de commande WhatsApp. Elle ressemble à GV-7K3PQ.",
    trackBadRef: "Cela ne ressemble pas à une référence de commande. Vérifiez les lettres après GV-.",
    trackNoDb: "Le suivi des commandes démarre une fois la boutique reliée à sa base de données.",
    tryAgainLater: "La liste des commandes est inaccessible pour le moment. Réessayez dans une minute.",
    accountLead: "Connectez-vous pour voir toutes vos commandes et où en est chacune.",
    continueWithGoogle: "Continuer avec Google",
    accountsOff: "Les comptes ne sont pas encore activés.",
    accountWelcome: "Bon retour parmi nous",
    accountPerk1: "Toutes vos commandes, au même endroit",
    accountPerk2: "Où en est chaque commande, étape par étape",
    accountPerk3: "Aucun nouveau mot de passe : connexion avec Google",
    accountPrivacy: "Nous utilisons seulement votre nom et votre e-mail pour afficher vos commandes.",
    accountNoSignIn: "Vous voulez juste suivre une commande ? Pas besoin de compte.",
    accountPhotoCaption: "Arabica des hauts plateaux, Kumbo, Cameroun",
    accountSignInTitle: "Se connecter",
    accountGuestTitle: "Pas de compte ? Suivez une commande",
    accountHelp: "Une question sur une commande ?",
    accountHelpAction: "Écrivez-nous sur WhatsApp",
    trackAction: "Suivre",
    myOrders: "Mes commandes",
    ordersLoadFailed: "Vos commandes n'ont pas pu être chargées. Réessayez dans une minute.",
    browseCoffee: "Voir le café",
    signOut: "Se déconnecter",
    backToOrder: "Retour à votre commande",
    sendYourOrder: "Envoyez votre commande",
    sendOrderLead: "Ajoutez votre nom et votre ville. Votre commande s'ouvre dans WhatsApp, prête à être envoyée.",
    thanksPressSend: "Merci. Appuyez maintenant sur Envoyer dans WhatsApp.",
    trackThisOrder: "Suivre cette commande",
    startNewOrder: "Nouvelle commande",
    backToShop: "Retour à la boutique",
    signInWithGoogle: "Se connecter avec Google",
    yourDetails: "Vos coordonnées",
    fullName: "Nom complet",
    townOrCity: "Ville",
    delivery: "Livraison",
    yourOrder: "Votre commande",
    coffeeTotal: "Total café",
    deliveryEstimate: "Livraison (estimation)",
    estimatedTotal: "Total estimé",
    sendOrderOnWhatsApp: "Envoyer la commande sur WhatsApp",
    noPaymentNow: "Aucun paiement maintenant. Nous confirmons votre commande, puis vous payez par MTN MoMo ou Orange Money.",
    orderEmpty: "Votre commande est vide",
    orderEmptyLead: "Choisissez un café de cette récolte, puis envoyez la commande sur WhatsApp.",
    notSaving: "Votre navigateur n'enregistre pas votre commande. Envoyez-la avant de quitter cette page.",
    coffeeInOrder: "Café dans votre commande",
    noLongerAvailable: "Plus disponible",
    leftOut: "Ces articles sont retirés de votre commande.",
    continueShopping: "Continuer vos achats",
    feeNextStep: "Les frais pour votre ville s'affichent à l'étape suivante et sont confirmés sur WhatsApp.",
    continueToSend: "Continuer vers l'envoi",
    orderPayLine: "Commandez sur WhatsApp ou par téléphone. Payez par MTN MoMo ou Orange Money.",
    atCooperative: "À la coopérative",
    capSorting: "Tri du café vert à la main, grain par grain, avant l'ensachage.",
    capMill: "Notre usine, où le café séché est transformé.",
    capElevators: "Des élévateurs transportent le café d'une machine à l'autre.",
    notOnSale: "Ce café n'est pas en vente pour le moment.",
    notOnSaleLead: "Parcourez la boutique pour le café disponible, ou demandez-nous sur WhatsApp quand il reviendra.",
    showAllCoffee: "Voir tout le café",
    noCoffeeHere: "Aucun café en vente ici pour le moment. Demandez-nous la prochaine torréfaction sur WhatsApp, ou parcourez toute la boutique.",
    browseShop: "Parcourir la boutique",
    share: "Partager :",
  },
} as const;

export interface Translations {
  // Nav / header
  shop: string;
  ourStory: string;
  traceABag: string;
  myOrder: string;
  // Shop page
  shopHeading: string;
  shopLead: string;
  allCoffee: string;
  // Category labels
  categoryRoasted: string;
  categoryGreen: string;
  categoryMicroLot: string;
  categorySubscription: string;
  // Product page labels
  tastesLike: string;
  aboutTheBag: string;
  weight: string;
  roast: string;
  otherCoffee: string;
  shopBreadcrumb: string;
  rotateLots: string;
  // Actions
  addToOrder: string;
  soldOut: string;
  added: string;
  inStock: string;
  onlyXLeft: (n: number) => string;
  orderOnWhatsApp: string;
  askOnWhatsApp: string;
  soldOutMessage: string;
  allInYourOrder: string;
  viewMyOrder: string;
  payNote: (showRef: boolean) => string;
  // Home page
  heroHeading: string;
  heroLead: string;
  shopHarvest: string;
  meetFarmers: string;
  fromHarvestYear: (y: number) => string;
  harvestOrderNote: string;
  traceHeading: string;
  traceLead: string;
  shippingHeading: (price: string) => string;
  cafesRoasters: string;
  startSubscription: string;
  messageOnWhatsApp: string;
  callUs: string;
  whatsAppOrPhoneLabel: string;
  emailLabel: string;
  whereWeAreLabel: string;
  // Our story page
  storyHeading: string;
  storyLead1: string;
  fromPickingToPayment: string;
  step1Title: string;
  step1Text: string;
  step2Title: string;
  step2Text: string;
  step3Title: string;
  step3Text: string;
  step4Title: string;
  step4Text: string;
  step5Title: string;
  step5Text: string;
  step6Title: string;
  step6Text: string;
  memberFamiliesLead: string;
  orderFromFarms: string;
  orderFromFarmsCopy: string;
  // Process page
  ourProcess: string;
  processHeading: string;
  processLead: string;
  processStepsLink: string;
  processOrderHeading: string;
  stage_harvesting: string;
  stage_wetMill: string;
  stage_dryMill: string;
  stage_sorting: string;
  priceOnRequest: string;
  askPrice: string;
  meetCooperative: string;
  ourCoffee: string;
  coffeeOrderNote: string;
  deliveryHeading: string;
  offerHeading: string;
  offerLead: string;
  offerRoasted: string;
  offerMicroLot: string;
  offerGreen: string;
  offerSubscription: string;
  seeRange: string;
  orderStripTitle: string;
  orderStripText: string;
  lotsComingTitle: string;
  lotsComingText: string;
  signIn: string;
  howHeading: string;
  howLead: string;
  how1Title: string;
  how1Text: string;
  how2Title: string;
  how2Text: string;
  how3Title: string;
  how3Text: string;
  orderOnWhatsAppShort: string;
  storyMore: string;
  footerTagline: string;
  footerCoffee: string;
  footerCooperative: string;
  footerContact: string;
  footerPay: string;
  trackMyOrder: string;
  myAccount: string;
  ourFarmers: string;
  allRightsReserved: string;
  factOrigin: string;
  factOriginValue: string;
  factAltitude: string;
  factAltitudeValue: string;
  factSold: string;
  factSoldValue: string;
  factOrder: string;
  factOrderValue: string;
  atCoopHeading: string;
  buyNav: string;
  getQuote: string;
  requestSample: string;
  buyHeading: string;
  buyLead: string;
  heroBuyLead: string;
  lotsHeading: string;
  lotsLead: string;
  lotCodeLabel: string;
  lotProcess: string;
  lotOrigin: string;
  lotAltitude: string;
  lotGrade: string;
  lotHarvest: string;
  lotBags: string;
  lotBagSize: string;
  lotsSoonTitle: string;
  lotsSoonText: string;
  buyStepsHeading: string;
  buyStep1Title: string;
  buyStep1Text: string;
  buyStep2Title: string;
  buyStep2Text: string;
  buyStep3Title: string;
  buyStep3Text: string;
  formHeading: string;
  formLead: string;
  formWant: string;
  formSample: string;
  formQuote: string;
  formName: string;
  formCompany: string;
  formPlace: string;
  formLot: string;
  formAnyLot: string;
  formQty: string;
  formUnitKg: string;
  formUnitBags: string;
  formDelivery: string;
  formNotes: string;
  formSendWhatsApp: string;
  formSendEmail: string;
  formNeedName: string;
  trustHeading: string;
  trustLead: string;
  quoteOnWhatsApp: string;
  forBuyers: string;
  traceHeroLead: string;
  traceHero: string;
  traceHowHeading: string;
  traceHowLead: string;
  traceStep1Title: string;
  traceStep1Text: string;
  traceStep2Title: string;
  traceStep2Text: string;
  traceStep3Title: string;
  traceStep3Text: string;
  traceStep4Title: string;
  traceStep4Text: string;
  traceStep5Title: string;
  traceStep5Text: string;
  trackLead: string;
  trackBadRef: string;
  trackNoDb: string;
  tryAgainLater: string;
  accountLead: string;
  continueWithGoogle: string;
  accountsOff: string;
  accountWelcome: string;
  accountPerk1: string;
  accountPerk2: string;
  accountPerk3: string;
  accountPrivacy: string;
  accountNoSignIn: string;
  accountPhotoCaption: string;
  accountSignInTitle: string;
  accountGuestTitle: string;
  accountHelp: string;
  accountHelpAction: string;
  trackAction: string;
  myOrders: string;
  ordersLoadFailed: string;
  browseCoffee: string;
  signOut: string;
  backToOrder: string;
  sendYourOrder: string;
  sendOrderLead: string;
  thanksPressSend: string;
  trackThisOrder: string;
  startNewOrder: string;
  backToShop: string;
  signInWithGoogle: string;
  yourDetails: string;
  fullName: string;
  townOrCity: string;
  delivery: string;
  yourOrder: string;
  coffeeTotal: string;
  deliveryEstimate: string;
  estimatedTotal: string;
  sendOrderOnWhatsApp: string;
  noPaymentNow: string;
  orderEmpty: string;
  orderEmptyLead: string;
  notSaving: string;
  coffeeInOrder: string;
  noLongerAvailable: string;
  leftOut: string;
  continueShopping: string;
  feeNextStep: string;
  continueToSend: string;
  orderPayLine: string;
  atCooperative: string;
  capSorting: string;
  capMill: string;
  capElevators: string;
  notOnSale: string;
  notOnSaleLead: string;
  showAllCoffee: string;
  noCoffeeHere: string;
  browseShop: string;
  share: string;
}

export function getT(lang: Lang): Translations {
  return T[lang] as Translations;
}
