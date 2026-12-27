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
};
