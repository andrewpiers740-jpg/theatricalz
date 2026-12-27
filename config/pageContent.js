// config/pageContent.js - SEO copy for standalone shop pages, keyed by page (see docs/keyword-map.md for keywords).
// Same shape and rules as config/categoryContent.js: `title` max 46 characters, `description` 120-158 characters,
// paragraphs and answers may contain internal links written as [text](/path/).
export const PAGE_CONTENT = {
  shop: {
    title: 'Shop Camera and Accessories, Audio & Music',
    description: 'Shop camera and accessories, microphones, lighting, guitars, drums and DJ equipment in one place. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Camera and Accessories, Audio & Music Gear',
    intro: 'Shop every camera and accessories range we stock, plus lighting, microphones, guitars, drums, keys and DJ gear. Everything is genuine Australian stock with a local manufacturer warranty, priced in AUD including GST.',
    sections: [
      {
        heading: 'How do you find the right camera and accessories?',
        paragraphs: [
          'Start with the camera, then add what the job needs. Pick the body by the work you do most, match lenses to its mount, and check battery, memory card and plate types before you order. Buying a camera and accessories together makes it easier to confirm that every part fits.',
          'For stills, a digital camera in Australia is most often a mirrorless body, so begin with [Mirrorless Cameras](/shop/photography/mirrorless-cameras/) and [Lenses](/shop/photography/lenses/). For film and video, compare [Cinema Cameras](/shop/video/cinema-cameras/), then look at [Gimbals & Tripods](/shop/video/gimbals-tripods/) and [Monitors & Recorders](/shop/video/monitors-recorders/). You can also see all [Canon cameras and gear](/brands/canon/) in one place; Canon cameras in Australia use several lens mounts, so check yours first.',
        ],
      },
      {
        heading: 'What is a mirrorless camera, and who is it for?',
        paragraphs: [
          'A mirrorless camera is an interchangeable-lens camera with no mirror inside. You see the image on a screen or electronic viewfinder instead of through an optical one. Bodies are often smaller than a DSLR, and many record strong video, so one camera can cover photos, travel and online content.',
          'If you want a camera for beginners, look for reliable autofocus, a screen that flips out and a lens mount with plenty of choice. Spend part of the budget on a second battery and a fast memory card. For most new cameras and accessories, those two basics help more on a long day than a higher resolution.',
        ],
      },
      {
        heading: 'What audio accessories do you need for clear sound?',
        paragraphs: [
          'You need a microphone suited to the source, a stand or mount, the right cable and a way to monitor what you record. For speech on camera, use a shotgun or lavalier mic. For podcasts and vocals, a dynamic or condenser mic with a boom arm and headphones is a sensible start.',
          'Before you buy a microphone, check whether it connects by USB, XLR or 3.5 mm, because that decides which other audio accessories you need. Browse [Shotgun, Camera & Lavalier Mics](/shop/music-audio/shotgun-camera-lavalier-mics/), [Podcast Microphones](/shop/streaming-podcasting/podcast-microphones/) and [Audio Interfaces](/shop/music-audio/audio-interfaces/).',
        ],
      },
      {
        heading: 'Can you buy electric guitar, drum and DJ gear here too?',
        paragraphs: [
          'Yes. Alongside the camera and accessories ranges we stock guitars and basses, amps and effects, drums, keyboards, brass and woodwind, and DJ equipment. Each has its own category, and the filters on this page narrow thousands of products to one brand, type or price range in a few clicks.',
          'To buy an electric guitar, start with [Electric Guitars](/shop/guitars-basses/electric-guitars/) and pair it with a [practice amp](/shop/amps-effects/practice-portable-amps/). Drum kits in Australia come in [acoustic](/shop/drums-percussion/acoustic-drum-kits-shells/) and [electronic](/shop/drums-percussion/electronic-drum-kits/) versions, and the electronic ones suit homes with close neighbours. For DJ equipment, see [DJ Controllers & Mixers](/shop/dj-live-sound/dj-controllers-mixers/).',
        ],
      },
      {
        heading: 'How do ordering, payment and delivery work?',
        paragraphs: [
          'Add items to your cart, enter your delivery details and choose a payment method. We then email payment details with your order reference. You can pay by bank transfer, PayID or cryptocurrency, or by card on orders from $1,999. Pay in full, or use Pay in 4 on products from $400. Crypto orders paid in full get 10% off the subtotal. Orders over $500 ship free within Australia.',
          'Orders placed before 2:00 PM AEST on business days are normally dispatched the same day from Melbourne. See [Delivery & Shipping](/shipping/) for times by region and [Returns & Warranty](/returns/) for the 30-day policy on eligible unopened items.',
        ],
      },
    ],
    faq: [
      { q: 'Can I buy a camera and accessories in one order?', a: 'Yes. Add the camera, lenses, cards, batteries and bags to one cart. If the order is over $500 AUD, delivery within Australia is free by StarTrack Express.' },
      { q: 'Will these accessories fit my camera?', a: 'Check the mount, battery type and connector listed on the product page against your camera model. If you are not sure, [contact our Melbourne team](/contact/) with the model you own and we will check compatibility before you buy.' },
      { q: 'Are cameras and accessories sold with an Australian warranty?', a: 'Yes. Products are genuine Australian stock with the official local manufacturer warranty, as well as your rights under the Australian Consumer Law.' },
      { q: 'Do you stock Fender guitars in Australia?', a: 'Yes. See the [Fender page](/brands/fender/) for the guitars, amps and accessories we list, or browse every maker on [Shop by Brand](/brands/).' },
      { q: 'Do camera and accessories prices include GST?', a: 'Yes. All prices are in Australian dollars and include 10% GST.' },
    ],
  },

  clearance: {
    title: 'Camera Deals — Save on Cinema & Audio Gear',
    description: 'Shop camera deals on Sony, Canon, Blackmagic and RED, plus reduced lenses, lights and microphones. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Camera Deals & Clearance Pro Gear',
    intro: 'These camera deals cover cinema cameras, lenses, lighting, monitors and microphones now listed below their earlier price. We also sell ex-demo gear, so ask us what is available. Every item is genuine Australian stock with the local manufacturer warranty.',
    sections: [
      {
        heading: 'Which camera deals are available now?',
        paragraphs: [
          'The current camera deals include cinema bodies from Sony, Canon, Blackmagic Design and RED, along with a Sony zoom lens and a Cooke cine prime set. Each card above shows the current price next to the earlier one, so you can see the saving in dollars before you open the page.',
          'The [Sony FX3](/shop/video/sony-fx3-cinema-line-camera/) suits solo shooters who need a small full-frame body. The [Blackmagic PYXIS 6K](/shop/video/blackmagic-pyxis-6k-cinema-box/) is a box design made to be rigged. If you are looking for a Canon camera in Australia with a cinema layout, the [EOS C70](/shop/video/canon-eos-c70-cinema-camera/) takes RF mount lenses.',
        ],
      },
      {
        heading: 'How do you judge a good camera sale price?',
        paragraphs: [
          'Compare the full cost, not just the body. A good camera sale price should include GST, come with a local warranty and leave room for the lens, media and power you need. Check that the lens mount and recording formats suit your work, because a cheap body in the wrong system costs more later.',
          'Many camera sales look better than they are because the warranty is overseas or accessories are missing. When you see a camera on sale here, the price is in AUD including GST and the stock is Australian. Our [returns and warranty page](/returns/) sets out what is covered.',
        ],
      },
      {
        heading: 'Are there cheap video cameras in the sale?',
        paragraphs: [
          'The cameras on sale here are professional models, so most cost several thousand dollars. If you want cheap video cameras for travel, vlogging or a first project, a small action or pocket camera is usually a better fit than a reduced cinema body that still needs a lens, media and a power kit.',
          'Compare [Action & 360 Cameras](/shop/video/action-360-cameras/) for compact options, or [Cinema Cameras](/shop/video/cinema-cameras/) to see the full-price range beside the reduced models.',
        ],
      },
      {
        heading: 'Is there a microphone sale as well?',
        paragraphs: [
          'Yes. The microphone sale items are the Sennheiser MKH 416 shotgun and the RØDE Wireless PRO dual-channel system, and the Sound Devices MixPre-10 II recorder is reduced too. Together they cover boom work, interviews and multi-track location recording, which are the audio jobs most camera kits are missing.',
          'See the [Sennheiser MKH 416](/shop/music-audio/sennheiser-mkh-416-shotgun-mic/), or browse all [Wireless Systems](/shop/music-audio/wireless-systems/) if you need more channels.',
        ],
      },
      {
        heading: 'Should you wait for Black Friday camera deals?',
        paragraphs: [
          'Wait only if the purchase is not urgent. Black Friday camera deals come once a year in late November, and nobody can promise which models will be included. If you have paid work booked before then, a camera that is already reduced and in stock is the safer choice.',
          'If you do plan around a camera Black Friday sale, decide on the model and lens mount early. That way you can compare the price against what you saw during the year.',
        ],
      },
    ],
    faq: [
      { q: 'Do you sell ex-demo cameras and gear?', a: 'Yes. Ex-demo stock changes often, so [contact our Melbourne team](/contact/) with the model you want. We will tell you whether an ex-demo unit is available, its condition and its price before you order.' },
      { q: 'Do camera deals come with a full warranty?', a: 'Yes. Reduced items are genuine Australian stock and carry the same local manufacturer warranty as our full-price gear. Your rights under the Australian Consumer Law also apply.' },
      { q: 'Can I return something I bought at a reduced price?', a: 'Eligible products can be returned within 30 days if they are unopened and in their original sealed packaging. Any product that is not eligible will be noted. See [Returns & Warranty](/returns/).' },
      { q: 'Is delivery free on these camera deals?', a: 'Delivery within Australia is free by StarTrack Express on orders over $500 AUD. Orders are sent from our Melbourne warehouse.' },
      { q: 'Can I save more on a digital camera sale price?', a: 'Paying with cryptocurrency takes 10% off your order subtotal at checkout. Choose Crypto as the payment method and we send the wallet details.' },
      { q: 'How long will these prices last?', a: 'We do not publish end dates, and stock can change. If you need a model for a set date, [contact us](/contact/) to confirm it is available before you order.' },
    ],
  },

  brands: {
    title: 'Guitar Brands, Camera & Audio — Shop All',
    description: 'Shop guitar brands, drum kit makers, camera and microphone brands in one A to Z list. Genuine Australian stock, local warranty, AUD prices inc. GST.',
    h1: 'Shop by Brand: Guitar Brands, Camera & Audio',
    intro: 'Find guitar brands, drum makers, camera names and microphone specialists in one A to Z list. Pick a brand to see everything we stock from it.',
    sections: [
      {
        heading: 'Which guitar brands do we stock?',
        paragraphs: [
          'Our guitar brands include Yamaha, Ibanez, Taylor, Martin, Gibson, Epiphone, Sigma, Katoh, Cort, Maton, Cole Clark and Fender. Yamaha and Ibanez have the widest spread of types and prices. Taylor, Martin and Gibson lean towards premium acoustics, while Maton and Cole Clark are Australian makers.',
          'Go straight to [Yamaha](/brands/yamaha/), [Ibanez](/brands/ibanez/), [Taylor](/brands/taylor/), [Martin](/brands/martin/), [Maton](/brands/maton/) or [Fender](/brands/fender/). Gibson brands are listed on two pages: [Gibson](/brands/gibson/) and [Gibson Epiphone](/brands/gibson-epiphone/).',
        ],
      },
      {
        heading: 'What are the best acoustic guitar brands for your budget?',
        paragraphs: [
          'There is no single winner. The best acoustic guitar brands for you depend on price, body size and whether you need a pickup. Yamaha, Cort and Sigma are good places to start for value. Taylor, Martin, Gibson and Maton suit players ready to pay more for an instrument to keep.',
          'Among acoustic guitar brands, compare the top wood, neck width and electronics rather than the logo alone. Browse [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/) and [Acoustic-Electric Guitars](/shop/guitars-basses/acoustic-electric-guitars/), or use the filters on the [shop page](/shop/) to compare one brand at a time.',
        ],
      },
      {
        heading: 'How do electric guitar brands differ?',
        paragraphs: [
          'Electric guitar brands differ mostly in body shape, neck feel and pickups. Slim necks and fast fretboards suit technical playing, while thicker bodies with humbuckers suit rock and blues. The best electric guitar brands for a beginner are those with solid models at entry prices, such as Yamaha.',
          'See what is in stock under [Electric Guitars](/shop/guitars-basses/electric-guitars/), then match it to an amp from [Practice & Portable Amps](/shop/amps-effects/practice-portable-amps/).',
        ],
      },
      {
        heading: 'What are the best drum kit brands?',
        paragraphs: [
          'Tama, Pearl, Sonor, DW and Yamaha are well-known brands of drum kits, and Roland is a leading name in electronic kits. The best drum kit brands for you depend on shell size, hardware and how much noise you can make. Cymbals usually come from specialists such as Zildjian, Sabian, Paiste and Meinl.',
          'Compare drum sets by brand in [Acoustic Drum Kits & Shells](/shop/drums-percussion/acoustic-drum-kits-shells/) or [Electronic Drum Kits](/shop/drums-percussion/electronic-drum-kits/). Many shell packs leave out cymbals and stands, so check what is included.',
        ],
      },
      {
        heading: 'Which camera accessories brands and microphone brands are here?',
        paragraphs: [
          'The camera accessories brands with the most products here are SmallRig, Kondor Blue, Tilta and Manfrotto, covering cages, cables, plates and tripods. For camera lens filter brands, see NiSi and Tiffen. For sound, Sennheiser, RØDE, Shure and Neumann lead the microphone range.',
          'Among condenser microphone brands, [Neumann](/brands/neumann/) and [Warm Audio](/brands/warm-audio/) focus on studio work. [RØDE](/brands/rode/) and [Shure](/brands/shure/) are popular podcast microphone brands, and lavalier microphone brands such as [Sennheiser](/brands/sennheiser/) cover interviews and stage use. The [Mackie](/brands/mackie/) brand is best known here for powered speakers and mixers.',
        ],
      },
    ],
    faq: [
      { q: 'Are all the guitar brands genuine Australian stock?', a: 'Yes. Every brand we list is supplied as genuine Australian stock with the official local manufacturer warranty.' },
      { q: 'Which guitar brands are good for beginners?', a: 'Yamaha, Cort and Ibanez all make instruments at beginner prices. Choose a comfortable size first, then compare models within your budget. The team can also suggest options from other guitar brands if one is out of your range.' },
      { q: 'Can you get a model that is not listed?', a: 'Ask us. [Send an enquiry](/contact/) with the brand and model, and our Melbourne team will tell you whether we can supply it and at what price.' },
      { q: 'Can I shop camera and guitar brands across several categories?', a: 'Yes. Each brand page gathers everything we stock from that maker. The Yamaha page, for example, covers guitars, drums, keyboards, brass and live sound.' },
      { q: 'What does the number beside each brand mean?', a: 'It is the number of products we currently list from that brand.' },
    ],
  },
  about: {
    title: 'Camera & Music Shop Melbourne: About Us',
    description: 'Meet Theatricalz, a camera and music shop Melbourne creators have used since 2016. Genuine Australian stock, local warranty and AUD prices inc. GST.',
    h1: 'About Theatricalz: Camera & Music Shop Melbourne',
    intro: 'Theatricalz is an online camera and music shop Melbourne filmmakers, photographers, musicians and streamers have ordered from since 2016. Everything is genuine Australian stock, priced in AUD including GST and backed by official local warranties.',
    sections: [
      {
        heading: 'What can you buy from a music shop Melbourne musicians can order from online?',
        paragraphs: [
          'You can order guitars, amps, pedals, drums, keyboards, brass, woodwind, DJ equipment and studio gear, all sent from our Melbourne warehouse. Because this music shop Melbourne buyers use is also a camera supplier, you can put a microphone, a lens and a guitar in the same order and track one delivery.',
          'If you want to buy an acoustic guitar, start with [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/). For a drum store range, see [Drums & Percussion](/shop/drums-percussion/), from shell packs to sticks. For DJ equipment, compare [DJ Controllers & Mixers](/shop/dj-live-sound/dj-controllers-mixers/).',
        ],
      },
      {
        heading: 'Searching for camera dealers near me or a DJ store near me?',
        paragraphs: [
          'You do not need to live close by. If you searched for camera dealers near me or a DJ store near me, we deliver to every Australian state and territory from Melbourne. Metro orders usually arrive in one to three business days, and Australian orders of $500 or more ship free.',
          'Local buyers comparing drum shops, Melbourne camera suppliers and audio stores can find all three ranges in our one catalogue. [Contact us](/contact/) before planning a visit so the team can confirm stock and arrangements.',
        ],
      },
      {
        heading: 'What makes an online guitar store worth trusting?',
        paragraphs: [
          'Look for a registered business, a street address, clear prices and a written returns policy. An online guitar store should also tell you who handles the warranty. Our ABN, ACN and address are at the bottom of this page, and our [returns and warranty policy](/returns/) sets out what happens if something goes wrong.',
          'As a guitar store, Australia is our main market, so prices are in AUD with GST included. The [Fender](/brands/fender/) page is the place to start for Fender Music Australia buyers, and the [Yamaha](/brands/yamaha/) page works as a small Yamaha shop of its own, covering guitars, drums, keyboards and brass. We are an independent retailer, not the manufacturer.',
        ],
      },
      {
        heading: 'Is Theatricalz an audio visual company as well?',
        paragraphs: [
          'We supply the equipment an audio visual company, school, venue or production crew needs. That includes switchers, converters, projectors, PA speakers, cables and racks. You choose the products, and our team can help you check that connectors, formats and power requirements match before you order.',
          'Browse [Audio Visual](/shop/audio-visual/) for audio visual equipment, or [Microphones & Audio](/shop/music-audio/) if you want to buy a microphone for a studio, stage or meeting room.',
        ],
      },
    ],
    faq: [
      { q: 'Is Theatricalz a music shop Melbourne customers can call?', a: 'Yes. Call 0489 980 653, message the same number on WhatsApp or use the [contact page](/contact/). The team answers questions about instruments, cameras, audio and lighting.' },
      { q: 'How long has the business been operating?', a: 'Theatricalz was founded in Melbourne in 2016 and trades as THEATRICALZ PTY LTD, ABN 28 614 589 481.' },
      { q: 'Do you sell genuine Australian stock?', a: 'Yes. Every product is genuine Australian stock with the official local manufacturer warranty, and your rights under the Australian Consumer Law apply.' },
      { q: 'Can I pay in instalments?', a: 'Yes. Pay in 4 splits products priced from $400 into four fortnightly payments with no interest, for Australian residents aged 18 or over, subject to our eligibility checks. See [how financing works](/financing/).' },
    ],
  },
  contact: {
    title: 'Audio Visual Melbourne: Contact & Get a Quote',
    description: 'Contact Theatricalz for audio visual Melbourne supply, camera and music gear quotes, stock checks and order help by phone, WhatsApp or email.',
    h1: 'Contact Our Audio Visual Melbourne Team',
    intro: 'Need audio visual Melbourne supply, a camera quote, a stock check or help with an order? Call, message us on WhatsApp or send an enquiry below, and our Melbourne team will get back to you.',
    sections: [
      {
        heading: 'What audio visual Melbourne enquiries can we help with?',
        paragraphs: [
          'We help with quotes, stock checks, compatibility questions and orders for audio and visual equipment. Tell us what the room or production has to do, and we will suggest products from our range. We supply equipment; if you also need an installer, ask us early so you can plan both together.',
          'Typical audio visual Melbourne requests cover [Projectors & Digital Signage](/shop/audio-visual/projectors-digital-signage/), [Video Conferencing & Cameras](/shop/audio-visual/video-conferencing-cameras/) and [PA Speakers & Amplifiers](/shop/audio-visual/pa-speakers-amplifiers/). We also supply cameras, lighting, instruments and professional audio equipment.',
        ],
      },
      {
        heading: 'What should you include when you ask for a quote?',
        paragraphs: [
          'Send the product names or model numbers, quantities, your delivery postcode and the date you need everything. If you have not chosen products yet, describe the space, the number of people and what you already own. With those details our team can check stock and reply with a price in AUD including GST.',
          'For conference room audio visual equipment, add the room size, the screen type and the video calling software you use. For visual audio equipment on a shoot or stage, list your camera, mixer and connector types so we can check that everything fits together.',
        ],
      },
      {
        heading: 'Looking for an audio visual equipment supplier near me?',
        paragraphs: [
          'We are at 3 Kirks Lane in the Melbourne CBD, and we deliver across Australia. If you searched for an audio visual equipment supplier near me or camera dealers near me from another city, you can order online and have it sent by StarTrack Express. Please contact us before planning a visit.',
          'Most metro deliveries take one to three business days. See the [delivery and shipping policy](/shipping/) for times by region, freight costs and overseas orders.',
        ],
      },
      {
        heading: 'Can we help with a brand, a warranty or an existing order?',
        paragraphs: [
          'Yes. Have your order reference ready, in the form TH-XXXXXX, and tell us the product and the problem. For delivery updates, use the [order tracking page](/tracking/) first. For a fault or a return, read the [returns and warranty policy](/returns/), then send photos and the serial number so we can act sooner.',
          'We are an independent retailer. For Roland Australia or RODE Australia products, start with our [Roland](/brands/roland/) and [RØDE](/brands/rode/) pages, then ask us about any model. An audio visual company, school or venue placing repeat orders can also message us to buy a microphone set, cables and stands in one quote.',
        ],
      },
    ],
    faq: [
      { q: 'What is the fastest way to reach the audio visual Melbourne team?', a: 'Call or WhatsApp 0489 980 653 during opening hours: Monday to Friday 8:30 AM to 6:00 PM, and Saturday 9:00 AM to 2:00 PM. Outside those hours, use the enquiry form.' },
      { q: 'Can I get a price for a product marked Price on request?', a: 'Yes. Use the Get a Quote button on the product, or send the model here. We reply with a price in AUD including GST.' },
      { q: 'Do you supply audio visual equipment outside Melbourne?', a: 'Yes. We deliver to every Australian state and territory, and we ship to New Zealand and many other countries.' },
      { q: 'Can you check whether products work together?', a: 'Yes. Send the models you own and the ones you want, and we will check mounts, connectors and formats before you buy.' },
    ],
  },
  shipping: {
    title: 'Camera Online Shopping: Delivery & Shipping',
    description: 'Camera online shopping with insured delivery from Melbourne. Free StarTrack Express in Australia from $500, flat $15 under that, plus overseas shipping.',
    h1: 'Camera Online Shopping: Delivery & Shipping Policy',
    intro: 'Camera online shopping only works if the gear arrives safely and on time. Here is how we pack, insure and ship cameras, lenses, audio gear and instruments from our Melbourne warehouse to Australia, New Zealand and the rest of the world.',
    sections: [
      {
        heading: 'How much does delivery cost for camera online shopping?',
        paragraphs: [
          'Delivery within Australia is free on orders of $500 AUD or more and a flat $15 on smaller orders. The $15 appears in your cart and is included in the total before you place the order. For overseas addresses, we confirm the shipping cost with you before you pay.',
          'So if you buy a Canon camera priced above $500, Australian freight costs nothing extra. If you buy a music stand or a cable on its own, add $15, or combine items to reach the free delivery level.',
        ],
      },
      {
        heading: 'Is it safe to buy a guitar, drum kit or synthesizer online?',
        paragraphs: [
          'Yes, when the seller insures the consignment and packs it properly. Every order we send is insured against loss or damage until it is signed for. An adult must sign at delivery, so an electric guitar bought online is not left at the door. Check the carton before the courier leaves and photograph any damage.',
          'To buy an acoustic guitar, Australia-wide delivery works the same way as it does for cameras. Large boxes, such as when you buy an electronic drum kit, a synthesizer online or brass instruments online, may need a second person to carry them inside.',
        ],
      },
      {
        heading: 'Can you ship a drone or batteries?',
        paragraphs: [
          'Usually, yes, but some products have carrier or export limits. If you buy a drone, it comes with lithium batteries, which couriers handle under dangerous goods rules. Radios can also be restricted in some countries. We confirm any restriction before you pay, so ask us first if the order is going overseas.',
          'See [Drones & Accessories](/shop/video/drones-accessories/) for DJI Australia favourites such as the Mini range, or [Batteries & Power](/shop/video/batteries-power/) for camera batteries.',
        ],
      },
      {
        heading: 'What should you check before ordering a camera online?',
        paragraphs: [
          'Check the exact model, lens mount, what is in the box, the warranty and the delivery address. Good camera online shopping habits also include comparing the full price with freight, not only the ticket price. Use a daytime address, because an adult needs to sign for the parcel.',
          'Compare [Mirrorless Cameras](/shop/photography/mirrorless-cameras/), [Cinema Cameras](/shop/video/cinema-cameras/) or our [Canon](/brands/canon/) and [Sony](/brands/sony/) pages. Buyers who search for Canon AU or Sony AU will find Australian stock there, sold by us as an independent retailer.',
        ],
      },
    ],
    faq: [
      { q: 'How long does delivery take?', a: 'Melbourne metro orders usually take 1 business day after dispatch. Sydney, Canberra, Brisbane, Adelaide and Hobart metro take 1 to 2, Perth and Darwin metro 2 to 3, and regional areas 2 to 4.' },
      { q: 'When will my order be dispatched?', a: 'Orders placed before 2:00 PM AEST on business days are normally dispatched the same day.' },
      { q: 'Is freight insured when camera online shopping with Theatricalz?', a: 'Yes. Every consignment is insured against loss or damage until it is signed for.' },
      { q: 'Do you ship to New Zealand?', a: 'Yes. Delivery to New Zealand usually takes 3 to 7 business days from dispatch. We confirm the freight cost before you pay.' },
      { q: 'What if my parcel arrives damaged?', a: 'Contact us straight away with photos. The [returns and warranty policy](/returns/) explains how we arrange a pickup and replacement.' },
    ],
  },
  returns: {
    title: 'Returns, Refunds & Sennheiser Warranty Help',
    description: '30-day returns on eligible unopened gear, plus help with Sennheiser warranty and other brand claims. Australian Consumer Law rights apply to every order.',
    h1: 'Returns & Warranty Policy, Including Sennheiser Warranty',
    intro: 'Read how our 30-day returns work, what the Australian Consumer Law gives you, and how to make a Sennheiser warranty claim or get help with any other brand you bought from us.',
    sections: [
      {
        heading: 'How do you claim a Sennheiser warranty in Australia?',
        paragraphs: [
          'Contact us with your order reference, the model, the serial number and a short description of the fault. We check that the product was bought from us and help you with the Sennheiser warranty process. Keep your tax invoice, because it shows the purchase date that any Sennheiser warranty period is counted from.',
          'Warranty length and terms are set by the manufacturer and can differ between a microphone, a wireless system and headphones, so read the terms supplied with your product. You can see the range on our [Sennheiser](/brands/sennheiser/) page.',
        ],
      },
      {
        heading: 'Which other brand warranties can we help with?',
        paragraphs: [
          'We can help with every brand we sold you, because each product is genuine Australian stock with an official local manufacturer warranty. The steps are the same: send the order reference, serial number and photos or a short video. We then tell you whether the claim goes through us or the local service agent.',
          'For audio, that includes an AKG warranty, Audix warranty, Saramonic warranty or Warm Audio warranty. For camera and field gear, it includes a Benro warranty, SmallHD warranty, Tenba warranty or Uniden warranty. A Logitech warranty or a Western Digital warranty check normally starts with the serial number, so have it ready.',
        ],
      },
      {
        heading: 'What does a manufacturer warranty not cover?',
        paragraphs: [
          'Manufacturer warranties usually exclude accidental damage, liquid damage, normal wear and changes made by an unauthorised repairer. Consumable parts, such as windshields, ear pads and batteries, often have shorter cover. The exact exclusions are in the terms that come with each product, so check them before you send anything in.',
          'A manufacturer warranty sits beside your rights under the Australian Consumer Law and does not replace them. If a product has a major failure, you can still ask us for a refund or replacement.',
        ],
      },
      {
        heading: 'How can you avoid needing a return?',
        paragraphs: [
          'Check compatibility before you open the box. Change-of-mind returns apply only to unopened products, so confirm the lens mount, connector, frequency band or case size first. [Contact our team](/contact/) with the models you own, and we will tell you whether the new item fits.',
          'If you are about to buy a microphone, check whether it needs XLR, USB or a wireless receiver. Shoppers looking for RODE microphones, Australia-wide, can compare options on the [RØDE](/brands/rode/) page, and Fender AU shoppers can see guitars and amps on the [Fender](/brands/fender/) page.',
        ],
      },
    ],
    faq: [
      { q: 'How long do I have to return a product?', a: 'You have 30 days for eligible products that are unopened, brand new and in their original factory-sealed packaging. Products that cannot be returned are noted.' },
      { q: 'Does a Sennheiser warranty apply to products bought here?', a: 'Yes. Sennheiser products we sell are genuine Australian stock with the official local manufacturer warranty. Keep your invoice and serial number.' },
      { q: 'What if my item is faulty when it arrives?', a: 'Tell us within 7 days of delivery. We arrange the courier pickup at our expense and send a replacement. Your Australian Consumer Law rights continue after those 7 days.' },
      { q: 'How quickly are refunds processed?', a: 'Refunds and replacements are processed within 2 business days of our inspection in Melbourne.' },
    ],
  },
  faq: {
    title: 'Where Can You Buy a Guitar or Camera? FAQ',
    description: 'Where can you buy a guitar, camera or microphone with a local warranty? Answers on stock, delivery, Pay in 4, crypto payment, returns and prop money.',
    h1: 'Where Can You Buy a Guitar, Camera or Mic? FAQ',
    intro: 'Where can you buy a guitar, a camera or a microphone and still get a local warranty? Right here. These are quick answers about genuine Australian stock, delivery, payment and returns, with help choosing your first gear.',
    sections: [
      {
        heading: 'Where can you buy a guitar with an Australian warranty?',
        paragraphs: [
          'You can buy one from any retailer that sells genuine Australian stock, including Theatricalz. Our guitars come with the official local manufacturer warranty and are sent from Melbourne. When you ask where can you buy a guitar, also ask who handles a fault, what freight costs and whether the price includes GST.',
          'To buy an acoustic guitar, start with [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/). The best acoustic guitar for beginners is one that is comfortable to hold and stays in tune, so choose body size before looks. Fender Music Australia shoppers can go to our [Fender](/brands/fender/) page, and the [Yamaha](/brands/yamaha/) page works like a Yamaha shop.',
        ],
      },
      {
        heading: 'What is the best camera for beginners?',
        paragraphs: [
          'The best camera for beginners is one you will carry, with reliable autofocus and a lens range you can grow into. Decide first whether you shoot mostly photos or mostly video. Set aside part of the budget for a spare battery and memory card, because you will need both on your first long day.',
          'If you are asking what is a mirrorless camera, it is an interchangeable-lens camera without the mirror found in a DSLR, and it suits most new buyers. Compare [Mirrorless Cameras](/shop/photography/mirrorless-cameras/), or see the [Canon](/brands/canon/) page if you want to buy a Canon camera.',
        ],
      },
      {
        heading: 'What gear do you need to start podcasting, drumming or DJing?',
        paragraphs: [
          'Start with the one item that makes the sound, then add what connects it. A podcaster needs a microphone, a stand and headphones. A drummer needs a kit, a throne and sticks. A DJ needs a controller, headphones and speakers. Buy those first and upgrade once you know what holds you back.',
          'The best budget microphones for speech are often dynamic models, which pick up less room noise; see [Podcast Microphones](/shop/streaming-podcasting/podcast-microphones/). If neighbours are close, buy an electronic drum kit from [Electronic Drum Kits](/shop/drums-percussion/electronic-drum-kits/). For DJ equipment for beginners, look at [DJ Controllers & Mixers](/shop/dj-live-sound/dj-controllers-mixers/).',
        ],
      },
      {
        heading: 'Can you finance camera equipment or buy now and pay later?',
        paragraphs: [
          'Yes. Pay in 4 lets you finance camera equipment and other products priced from $400 AUD over four fortnightly payments with no interest. It works like a buy now, pay later camera purchase, but you make each payment yourself by bank transfer, PayID or crypto, or by card on orders from $1,999. It is for Australian residents aged 18 or over, subject to our eligibility checks.',
          'Select it in your cart or at checkout, where all four amounts are shown before you order. Read [how financing works](/financing/) for the steps.',
        ],
      },
    ],
    faq: [
      { q: 'Where can you buy a guitar if there is no store nearby?', a: 'Order it online. We deliver guitars across Australia by insured courier with a signature on delivery. Freight is free on Australian orders of $500 or more, and a flat $15 below that.' },
      { q: 'Do you sell prop money in Australia?', a: 'Yes. We stock clearly marked prop money, Australia-wide, for film, TV, stage and photography. It is not legal tender and must never be spent.' },
    ],
  },
  compare: {
    title: 'Camera Comparison: Compare & Buy Cinema Gear',
    description: 'Use our camera comparison tool to put three cinema cameras side by side on price and key specs, then buy genuine Australian stock in AUD inc. GST.',
    h1: 'Camera Comparison: Cinema Cameras Side by Side',
    intro: 'This camera comparison tool puts three products side by side on price, sensor, mount, frame rates and audio. Change any model with the menus, then add your choice to the cart.',
    sections: [
      {
        heading: 'How do you use a camera comparison to choose?',
        paragraphs: [
          'Start with the job, not the spec sheet. Write down what you shoot, where it will be shown and which lenses you own, then use the camera comparison to rule out models that miss one of those needs. Price and mount usually narrow the list faster than resolution does.',
          'A dash in the table means we do not hold that figure yet, not that the camera lacks the feature. Open the product page or [ask our team](/contact/) if a missing detail matters to you.',
        ],
      },
      {
        heading: 'Which cinema cameras should you compare first?',
        paragraphs: [
          'To compare video cameras at a similar level, begin with the Sony FX3, Canon EOS C70 and Blackmagic PYXIS 6K shown above. The FX3 records 4K up to 120 frames per second, the C70 has built-in ND filters and an RF mount, and the PYXIS is a box camera made for rigging.',
          'For Sony FX3 vs FX30, the main difference is the sensor: the [FX3](/shop/video/sony-fx3-cinema-line-camera/) is full frame, while the [FX30](/shop/video/sony-fx30-super-35-cinema-camera/) uses a smaller Super 35 sensor and costs less. Sony AU and Canon AU shoppers can see each full range on the [Sony](/brands/sony/) and [Canon](/brands/canon/) pages. Go to the Canon page if you are ready to buy a Canon camera.',
        ],
      },
      {
        heading: 'Digital DSLR vs mirrorless camera: what is the difference?',
        paragraphs: [
          'The difference between DSLR and mirrorless cameras is the mirror. A DSLR reflects light up to an optical viewfinder, while a mirrorless body sends the image from the sensor to a screen or electronic viewfinder. In a mirror vs mirrorless choice for video, mirrorless is usually easier, because autofocus and the viewfinder keep working as you record.',
          'So what is a mirrorless camera good for? Travel, photos and most video work. See [Mirrorless Cameras](/shop/photography/mirrorless-cameras/) for bodies and [Lenses](/shop/photography/lenses/) to match.',
        ],
      },
      {
        heading: 'Condenser microphone vs dynamic microphone: which should you buy?',
        paragraphs: [
          'Choose a condenser for detail in a quiet, treated room, and a dynamic for loud sources or an untreated room. In a condenser mic vs dynamic mic test at home, the dynamic often sounds cleaner because it picks up less of the room. Most condensers also need phantom power from an interface or mixer.',
          'Compare [Studio Condenser & Ribbon Mics](/shop/music-audio/studio-condenser-ribbon-mics/) with [Dynamic & Vocal Mics](/shop/music-audio/dynamic-vocal-mics/).',
        ],
      },
      {
        heading: 'Can you compare guitars as well?',
        paragraphs: [
          'The tool above is for cameras and selected pro gear, but the same method works for instruments. For classical vs acoustic guitar, the strings decide: classical guitars use nylon strings and a wider neck, while steel-string acoustics are louder and brighter. For bass guitar vs electric guitar, a standard bass has four thicker strings tuned an octave lower.',
          'Browse [Classical & Nylon Guitars](/shop/guitars-basses/classical-nylon-guitars/), [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/) and [Bass Guitars](/shop/guitars-basses/bass-guitars/) by brand and price.',
        ],
      },
    ],
    faq: [
      { q: 'How many products can I put in one camera comparison?', a: 'Three at a time. Use the menu at the top of each column to change a model.' },
      { q: 'Are the prices in the comparison current?', a: 'Yes. They are the same AUD prices, including GST, that we show on each product page.' },
      { q: 'Can your team compare two models for me?', a: 'Yes. Call or WhatsApp 0489 980 653 with the two models and the work you do, and we will explain the differences that matter.' },
      { q: 'Do compared cameras come with an Australian warranty?', a: 'Yes. Every camera is genuine Australian stock with the official local manufacturer warranty.' },
    ],
  },
  blog: {
    title: 'Best Camera for Videography & Gear Guides',
    description: 'Find the best camera for videography, plus audio and lighting guides from our Melbourne team. Plain advice, then shop genuine Australian stock.',
    h1: 'Best Camera for Videography, Audio & Lighting Guides',
    intro: 'Looking for the best camera for videography, cleaner sound or better light? These guides from the Theatricalz team in Melbourne explain the choices in plain words, so you can buy the right gear once.',
    sections: [
      {
        heading: 'What is the best camera for videography?',
        paragraphs: [
          'The best camera for videography is the one that suits your subject, lenses and delivery format. For solo work, look for dependable autofocus, long recording times and good sound inputs. For crewed shoots, built-in ND filters, professional video outputs and an easy-to-rig body matter more than small size.',
          'Our [Sony FX3 vs Canon C70 guide](/blog/sony-fx3-vs-canon-c70-australian-production-guide/) compares two of the best videography cameras we stock. Other good cameras for videography are in [Cinema Cameras](/shop/video/cinema-cameras/), and you can line up three in the [camera comparison tool](/compare/).',
        ],
      },
      {
        heading: 'What do you need besides the camera?',
        paragraphs: [
          'You need steady support, clear sound and enough light, usually in that order. A tripod for videography should have a fluid head so pans stay smooth. A lavalier or shotgun microphone improves a video more than a sharper lens does. Then add a light, spare batteries and more memory cards than you expect to use.',
          'Start with [Gimbals & Tripods](/shop/video/gimbals-tripods/), then buy a microphone from [Shotgun, Camera & Lavalier Mics](/shop/music-audio/shotgun-camera-lavalier-mics/). RODE Australia shoppers can go straight to our [RØDE](/brands/rode/) page.',
        ],
      },
      {
        heading: 'Which videography lights work best on set?',
        paragraphs: [
          'LED fixtures suit most sets because they run cool, use less power than tungsten and dim smoothly. Small LED panel light filmmaking kits are quick for interviews, while a monolight with a softbox gives a larger, softer source. For windows and big rooms, you need much higher output.',
          'Read our guide to [high-output LED monolights](/blog/lighting-large-sets-with-high-output-led-monolights/), then compare [LED Monolights](/shop/lighting-studio/led-monolights/) with [Panel & Tube Lights](/shop/lighting-studio/panel-tube-lights/).',
        ],
      },
      {
        heading: 'How to learn photography and HD videography faster?',
        paragraphs: [
          'Practise one skill at a time with the gear you have. If you are working out how to learn photography, spend a week on shutter speed, then aperture, then light. HD videography adds movement and sound, so record short clips, watch them back and fix one fault each time before you buy anything new.',
          'When sound becomes the weak point, our [32-bit float audio guide](/blog/demystifying-32-bit-float-audio-for-location-sound/) explains how to avoid clipped recordings.',
        ],
      },
      {
        heading: 'What about drones, sport and camcorders?',
        paragraphs: [
          'Drone videography needs planning as well as skill, so read the [drone rules](/disclaimer/#drone) before you fly and check the weather. Cameras for sports videography need fast autofocus and high frame rates. The best camcorders for filmmaking are those with long zooms, solid sound inputs and long recording times, which suits events and stage shows.',
          'See [Drones & Accessories](/shop/video/drones-accessories/) and [Action & 360 Cameras](/shop/video/action-360-cameras/), or the [Canon](/brands/canon/) page if you are a Canon AU shopper.',
        ],
      },
    ],
    faq: [
      { q: 'Is an expensive cinema camera always the best camera for videography?', a: 'No. If you work alone or publish online, a mirrorless camera with good autofocus and a separate microphone may serve you better than a larger cinema camera.' },
      { q: 'Who writes these guides?', a: 'The Theatricalz team in Melbourne, a supplier of camera, audio, lighting and music gear since 2016.' },
      { q: 'Can I ask for advice about my own setup?', a: 'Yes. [Send us an enquiry](/contact/) with your camera, lenses and the work you do.' },
      { q: 'Can I buy the gear mentioned in a guide?', a: 'Yes, where it is in our range. We link to products and categories we sell, priced in AUD including GST.' },
    ],
  },
  financing: {
    title: 'Finance Camera Equipment with Pay in 4',
    description: 'Finance camera equipment, audio, lighting and music gear with Pay in 4: four fortnightly payments, no interest, on products from $400 AUD inc. GST.',
    h1: 'Finance Camera Equipment: Pay in 4 Interest-Free',
    sections: [
      {
        heading: 'How can you finance camera equipment with Pay in 4?',
        paragraphs: [
          'Add a product priced from $400 AUD to your cart, choose Pay in 4 and a payment method, and place the order. The price is split into four equal payments: one now and one every two weeks. We email the payment details, and you pay by bank transfer, PayID or crypto, or by card on orders from $1,999. We prepare the order once the first payment arrives.',
          'For example, a $2,000 camera becomes four payments of $500, and the total stays $2,000. Use the calculator above to finance camera equipment at any other price.',
        ],
      },
      {
        heading: 'What gear can you split into four payments?',
        paragraphs: [
          'Any product priced from $400 AUD can be split, not only cameras. That includes lenses, lights, microphones, instruments, DJ equipment and audio visual equipment. Products under $400 in the same order are paid in full with the first payment, along with any freight, so check the four amounts shown before you order.',
          'Popular starting points are [Cinema Cameras](/shop/video/cinema-cameras/) and [Mirrorless Cameras](/shop/photography/mirrorless-cameras/) if you want a digital camera, Australia-wide. You can also buy an electric guitar from [Electric Guitars](/shop/guitars-basses/electric-guitars/), or buy an electronic drum kit from [Electronic Drum Kits](/shop/drums-percussion/electronic-drum-kits/).',
        ],
      },
      {
        heading: 'Who can use Pay in 4?',
        paragraphs: [
          'Pay in 4 is for Australian residents aged 18 or over, with delivery inside Australia, and approval is subject to our eligibility checks. You can pay the instalments in crypto, but the 10% crypto discount is only for orders paid in full. Overseas customers can still pay in full by bank transfer or cryptocurrency, or by card on orders from $1,999.',
          'It works the same whether you buy a Canon camera, buy a drone or shop our [Yamaha](/brands/yamaha/) range as you would at a Yamaha shop. Sony AU shoppers can see eligible models on the [Sony](/brands/sony/) page.',
        ],
      },
      {
        heading: 'What should you think about before paying in instalments?',
        paragraphs: [
          'Make sure all four payments fit your budget before you order. Note the dates, because the payments fall every two weeks for six weeks and you send each one yourself. If your circumstances change, contact us before a payment is due, so we can talk through the options with you.',
          'Buy only what the job needs. If you are still asking what is a mirrorless camera, or which is the best camera for beginners, read our [help and FAQ page](/faq/) first. When you use an online guitar store or camera shop, compare the full price as well as the instalment.',
        ],
      },
    ],
    faq: [
      { q: 'Does it cost more to finance camera equipment this way?', a: 'No. The four payments add up to the order total, with no interest added.' },
      { q: 'Are the payments taken from my card automatically?', a: 'No. You make each payment yourself by the method you chose. If you pay by card, which is available on orders from $1,999, we send a secure payment link for each payment, and we never store your card number.' },
      { q: 'Is freight included?', a: 'Australian orders of $500 or more ship free. Below that, a flat $15 is added to the first payment.' },
      { q: 'Can I use Pay in 4 on a product under $400?', a: 'No. Products under $400 AUD are a one-time purchase, but they can go in the same order as an eligible product.' },
    ],
  },
  salesPolicy: {
    title: 'Commercial Audio Visual Orders & Sales Policy',
    description: 'How we handle commercial audio visual, school and business orders: AUD prices inc. GST, tax invoices, purchase orders, quotes and payment terms.',
    h1: 'Commercial Audio Visual Sales & Tax Invoice Policy',
    intro: 'How Theatricalz prices, invoices and supplies every order, from one microphone to commercial audio visual equipment for a school, venue or office. All prices are in AUD including 10% GST.',
    sections: [
      {
        heading: 'How do you place a commercial audio visual order?',
        paragraphs: [
          'Send us your product list, quantities, delivery address and ABN, and we will reply with a written quote in AUD including GST. If you have not chosen products, describe the room and its use instead. Commercial audio visual orders often mix displays, sound and cables, so one quote helps you check that everything is covered.',
          'Use the [contact page](/contact/) for quotes. Verified schools, universities, broadcasters and production agencies can ask about purchase orders and trading terms.',
        ],
      },
      {
        heading: 'What audio visual equipment do businesses and schools buy?',
        paragraphs: [
          'Most projects need something to see, something to hear and something to connect them. Audio visual equipment for schools often means a touchscreen or projector, speakers and a wireless microphone. Conference room audio visual equipment adds a camera and a speakerphone. Larger venues need switchers, converters and rack power as well.',
          'For commercial display screens and commercial display monitors, see [Projectors & Digital Signage](/shop/audio-visual/projectors-digital-signage/) and [Computer Monitors](/shop/computers/computer-monitors/). For professional audio equipment, see [PA Speakers & Amplifiers](/shop/audio-visual/pa-speakers-amplifiers/).',
        ],
      },
      {
        heading: 'Can you supply commercial CCTV camera systems?',
        paragraphs: [
          'We sell security cameras that suit small sites, and we can quote on what is in our range. Business security cameras should match the site: check power, internet or 4G coverage, night vision and how long footage is kept. Larger commercial CCTV camera systems usually need a licensed installer to design them, so speak to one first.',
          'Browse [Security Cameras](/shop/radio-security/security-cameras/), and read our [product notices](/disclaimer/#surveillance) about recording people lawfully.',
        ],
      },
      {
        heading: 'Why buy from an audio visual equipment supplier instead of a reseller overseas?',
        paragraphs: [
          'You get a local warranty, a compliant tax invoice and someone to call. If you searched for an audio visual equipment supplier near me, we deliver from Melbourne to every state and territory. An audio visual company fitting out a client site also needs clear delivery dates, so ask us to confirm stock before you book installers.',
          'Brand shoppers can start with [Roland](/brands/roland/) or [RØDE](/brands/rode/); we supply Roland AU and RODE Australia customers as an independent retailer.',
        ],
      },
    ],
    faq: [
      { q: 'Do your prices include GST?', a: 'Yes. All prices are in AUD and include 10% GST, and the GST amount is shown on your tax invoice.' },
      { q: 'Can a school or business pay on account?', a: 'Verified Australian universities, state schools, broadcasters and registered production agencies can apply for 30-day trading terms. Contact us with your documents.' },
      { q: 'Can I get a quote for commercial audio visual equipment?', a: 'Yes. [Send your list](/contact/) with quantities and a delivery postcode, and we will reply with a price including GST.' },
      { q: 'Is freight free on business orders?', a: 'Orders of $500 AUD or more delivered within Australia ship free. Smaller Australian orders pay a flat $15.' },
    ],
  },
  disclaimer: {
    title: 'Drone Rules Australia & Product Disclaimer',
    description: 'Drone rules Australia buyers should know before they fly, plus notices on prop money, radios, security cameras, bladed tools and lithium batteries.',
    h1: 'Drone Rules Australia & Product Disclaimer',
    intro: 'Read the drone rules Australia pilots follow, and the notices for other regulated products we sell. Products with a notice on their product page are listed below. Nothing here limits your rights under the Australian Consumer Law.',
    sections: [
      {
        heading: 'What are the drone rules in Australia for flying for fun?',
        paragraphs: [
          'The Civil Aviation Safety Authority (CASA) sets the drone rules Australia uses. Fly no higher than 120 metres above ground, stay at least 30 metres from other people, and keep the drone where you can see it with your own eyes. Never fly over people, including at beaches, parks and events.',
          'Strict limits also apply near airports and helicopter landing sites. Councils and national parks can have their own drone laws; Australia has no single map of them all, so check the site you plan to use. The CASA rules drones must follow can change, so read the current CASA drone page before each trip.',
        ],
      },
      {
        heading: 'Do you need a drone licence in Australia?',
        paragraphs: [
          'You do not need a drone licence to fly for fun in Australia, according to CASA. Flying for work is different: paid jobs, and flying as part of your business, have extra requirements. Check what applies to your drone and your job with CASA before you accept any work, because the rules depend on both.',
          'That applies to commercial drones and to small models used for real estate, inspections or video. This page is general information, not legal advice.',
        ],
      },
      {
        heading: 'What is the best drone for beginners who want to follow the rules?',
        paragraphs: [
          'The best drone for beginners is a small model with stable hovering, a clear camera view and return-to-home. Those features help you keep it in sight and bring it back safely. Practise in a wide open area away from people, and learn the controls before you try to film anything important.',
          'When you are ready to buy a drone, DJI Australia shoppers can compare models in [Drones & Accessories](/shop/video/drones-accessories/) or on our [DJI](/brands/dji/) page. We are an independent retailer. See the [shipping policy](/shipping/) for battery limits.',
        ],
      },
      {
        heading: 'Is prop money legal to buy and use?',
        paragraphs: [
          'Prop money sold here is clearly marked and is made for film, TV, stage and photography. It becomes a serious legal problem if anyone tries to spend it or pass it off as real. Prop money laws differ between countries, so check the rules where you will film, and keep the notes under control on set.',
          'You can see the range of [prop money](/shop/prop-money/) we supply. For prop money, Australia-wide productions often add a note to the call sheet telling cast and crew how it is counted and returned.',
        ],
      },
    ],
    faq: [
      { q: 'Where can I read the official drone rules Australia applies?', a: 'On the website of the Civil Aviation Safety Authority, CASA. It is the official source and is updated when the rules change.' },
      { q: 'Can I fly a drone over a crowd or an event?', a: 'No. CASA says drones must not be flown over people at any time or height.' },
      { q: 'Do wireless microphones and radios need a licence?', a: 'Some do. It depends on the frequency and power. Check with the Australian Communications and Media Authority before you use them.' },
      { q: 'Can I return a product if I cannot use it lawfully?', a: 'Our [returns policy](/returns/) covers eligible unopened products for 30 days. Check the rules before you open the box.' },
    ],
  },
};
