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
          'Add items to your cart, enter your delivery details and choose a payment method. We then email payment details with your order reference. You can pay by bank transfer, PayID, Pay in 4 on products from $400, or cryptocurrency, and crypto orders get 10% off the subtotal. Orders over $500 ship free within Australia.',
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
          'Yes. Pay in 4 lets you finance camera equipment and other products priced from $400 AUD over four fortnightly payments with no interest. It works like a buy now, pay later camera purchase, but you make each payment by bank transfer or PayID. It is for Australian residents aged 18 or over, subject to our eligibility checks.',
          'Select it in your cart or at checkout, where all four amounts are shown before you order. Read [how financing works](/financing/) for the steps.',
        ],
      },
    ],
    faq: [
      { q: 'Where can you buy a guitar if there is no store nearby?', a: 'Order it online. We deliver guitars across Australia by insured courier with a signature on delivery. Freight is free on Australian orders of $500 or more, and a flat $15 below that.' },
      { q: 'Do you sell prop money in Australia?', a: 'Yes. We stock clearly marked prop money, Australia-wide, for film, TV, stage and photography. It is not legal tender and must never be spent.' },
    ],
  },
};
