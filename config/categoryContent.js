// config/categoryContent.js - SEO copy for category pages, keyed by category slug (see docs/keyword-map.md for keywords).
// Kept out of config/site.js because client components import that file and do not need this text.
// `title` is the visible part of <title> (max 46 characters; the layout adds " | Theatricalz"). `description` is 120-158 characters.
// Paragraphs and answers may contain internal links written as [text](/path/).
export const CATEGORY_CONTENT = {
  video: {
    title: 'Buy a Video Camera — Cinema, 4K & Drones',
    description: 'Shop video camera gear in Australia: cinema camera bodies, 4K camcorders, gimbals, lenses, monitors and rigs. AUD inc. GST, free shipping over $500.',
    h1: 'Video Camera & Production Gear',
    intro: 'Find the right video camera for your next film, event or channel, then add the lens, support, power and monitoring to go with it. The range runs from pocket models to full production systems by Sony, Canon, Blackmagic Design, Panasonic and DJI.',
    sections: [
      {
        heading: 'Which video camera should you buy?',
        paragraphs: [
          'Choose a camcorder for long events and one-person crews, a cinema camera for graded, controlled productions, and a small video camera for travel or vlogging. Start with the work you do most often, then check recording format, audio inputs and battery type before you compare prices.',
          'Video cameras and camcorders with a built-in zoom, such as the Panasonic HC-X2 and Sony PXW-Z200, are quick to run on your own. A digital cinema camera such as the [Sony FX3](/shop/video/sony-fx3-cinema-line-camera/) or [Canon EOS C70](/shop/video/canon-eos-c70-cinema-camera/) takes interchangeable lenses and gives you more room in the grade. See every body in [Cinema Cameras](/shop/video/cinema-cameras/).',
        ],
      },
      {
        heading: 'Do you need a compact cinema camera or a gimbal camera?',
        paragraphs: [
          'Pick a compact cinema camera if you want to change lenses, record high-quality files and build a rig around the body. Pick a gimbal camera, such as the DJI Osmo Pocket range, if you want steady walking shots straight away with nothing to balance or assemble.',
          'Already own a camera you like? A stabiliser from [Gimbals & Tripods](/shop/video/gimbals-tripods/) can smooth out your moving shots, and a cage from [Camera Cages & Plates](/shop/video/camera-cages-plates/) adds mounting points for a microphone, light or monitor.',
        ],
      },
      {
        heading: 'What else does a video camera kit need?',
        paragraphs: [
          'Plan for a lens, spare batteries, fast media, a tripod and a monitor. Videography cameras are often limited by their screen and battery life, so an on-camera display from [Monitors & Recorders](/shop/video/monitors-recorders/) and power from [Batteries & Power](/shop/video/batteries-power/) are sensible first additions.',
          'For narrative work, compare [Cinema Lenses](/shop/video/cinema-lenses/) by mount and coverage. For aerial shots, see [Drones & Accessories](/shop/video/drones-accessories/).',
        ],
      },
    ],
    faq: [
      { q: 'Which video camera is best for beginners?', a: 'A 4K resolution video camera with autofocus and a built-in zoom is the easiest place to start. Camcorders and pocket gimbal models need no extra lenses, so you can film straight away and add a microphone or tripod later.' },
      { q: 'Is a cinema camera better than a mirrorless camera for video?', a: 'Not always. A cinema model is built around video, with features such as extra mounting points, active cooling or professional audio inputs on many models. A mirrorless camera also takes stills and usually costs less. Choose by the job, not the label.' },
      { q: 'Does my video camera come with an Australian warranty?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty. Australian Consumer Law rights also apply to your purchase.' },
      { q: 'How quickly will my order arrive?', a: 'Orders placed before 2:00 PM AEST on business days are normally dispatched the same day from Melbourne. Metro delivery takes about 1 to 3 business days after dispatch, and shipping is free on orders over $500.' },
    ],
  },

  photography: {
    title: 'Camera Accessories, Lenses & Bodies — Buy Now',
    description: 'Shop camera accessories, full frame mirrorless cameras, Sony camera lenses, camera tripods and filters. Genuine Australian stock, prices in AUD inc. GST.',
    h1: 'Camera Accessories, Lenses & Mirrorless Cameras',
    intro: 'Shop camera accessories alongside the cameras and lenses they belong to. The range covers mirrorless bodies, lenses, filters, tripods, flash and cleaning gear from Sony, Fujifilm, Canon, Panasonic, Sigma, NiSi and Godox.',
    sections: [
      {
        heading: 'Which camera accessories should you buy first?',
        paragraphs: [
          'Start with a spare battery, a cleaning kit and a tripod. These three camera accessories solve the most common problems: a flat battery, dust on the sensor or lens, and soft images at slow shutter speeds. Add filters and flash once you know what you like to shoot.',
          'Browse [Camera Accessories](/shop/photography/camera-accessories/) for batteries, chargers and cleaning kits. Camera tripods from Manfrotto, Benro and Peak Design sit with speedlights and studio flash in [Tripods & Flash](/shop/photography/tripods-flash/).',
        ],
      },
      {
        heading: 'Should you choose full frame or APS-C?',
        paragraphs: [
          'Choose full frame mirrorless cameras for low light, shallow depth of field and large prints. Choose APS-C mirrorless cameras for smaller lenses, extra reach and a lower total cost. Both make excellent images, so the size and price of the lenses you want should decide it.',
          'If you travel light, a compact mirrorless camera with one small prime is easy to carry all day. Compare every body in [Mirrorless Cameras](/shop/photography/mirrorless-cameras/).',
        ],
      },
      {
        heading: 'How do you match a lens or filter to your camera?',
        paragraphs: [
          'Match the lens mount to the body first, then the sensor coverage. A mirrorless interchangeable lens made for Sony E will not fit Fujifilm X or Canon RF. For filters, read the thread size printed on the lens, such as 77mm or 82mm, and buy that size.',
          'Sony camera lenses, along with Sigma, Tamron and Laowa options, are in [Lenses](/shop/photography/lenses/). For ND, mist and protection glass, find your camera filter in [Filters](/shop/photography/filters/).',
        ],
      },
    ],
    faq: [
      { q: 'What camera accessories does a beginner need?', a: 'A spare battery, a memory card, a cleaning kit and a tripod cover most situations. Buy other camera accessories, such as filters or flash, when a type of photo you want to take calls for them.' },
      { q: 'Will a full frame lens work on an APS-C mirrorless camera?', a: 'Yes, if the mount matches. A Sony FE lens fits a Sony APS-C body, for example. The image looks more zoomed in because the smaller sensor uses only the centre of the lens.' },
      { q: 'Which camera filter should I buy first?', a: 'A protection filter guards the front element, a polariser cuts reflections, and a variable ND lets you use wider apertures or slower shutter speeds in bright light. Check your lens thread size before ordering.' },
      { q: 'Can I return camera accessories if they are not right?', a: 'Eligible unopened products can be returned within 30 days. Any product that is not eligible for a change-of-mind return is noted. Your Australian Consumer Law rights apply in every case.' },
    ],
  },

  'lighting-studio': {
    title: 'Studio Lighting — Shop LED Lights & Softboxes',
    description: 'Shop studio lighting for photo and video: LED panel lights, monolights, softboxes and lighting stands from Aputure, Nanlite and Godox. AUD prices inc. GST.',
    h1: 'Studio Lighting & Grip Equipment',
    intro: 'Build a studio lighting setup that suits your room, your subject and your budget. Choose LED monolights, panels, tubes, modifiers and stands from Aputure, Amaran, Nanlite, Godox, Westcott, Manfrotto and Kupo.',
    sections: [
      {
        heading: 'What studio lighting do you need to get started?',
        paragraphs: [
          'Start with one bright key light, a softbox to soften it and a sturdy stand. That simple studio lighting setup handles portraits, product shots and talking-head video. Add a second light for fill or background separation when you want more control over contrast.',
          'A studio lighting kit bundles two or more matching lights, which keeps colour consistent from the first shoot. Multi-light kits are listed in both [LED Monolights](/shop/lighting-studio/led-monolights/) and [Panel & Tube Lights](/shop/lighting-studio/panel-tube-lights/).',
        ],
      },
      {
        heading: 'Should you buy LED panel lights or a monolight?',
        paragraphs: [
          'Buy LED panel lights for soft, even light in small rooms and interviews. Buy a monolight, also called a COB light, when you need more punch or want to shape the beam with a softbox, fresnel or lantern. Many studios use one of each.',
          'Both work as photography lights and as a video light because the output is continuous: you see the result before you press record. A bi-colour LED video light adjusts from warm to cool white, while RGB models add full colour.',
        ],
      },
      {
        heading: 'Which modifiers and stands work with your lights?',
        paragraphs: [
          'Check the mount before you buy a modifier. Many monolights use the Bowens mount, so a Bowens softbox light setup can be shared between brands. Then choose a stand rated for the combined weight of the light and modifier, with a sandbag for safety.',
          'Shape your camera lighting with [Modifiers & Softboxes](/shop/lighting-studio/modifiers-softboxes/), then add lighting stands, booms and clamps from [Stands & Grip](/shop/lighting-studio/stands-grip/).',
        ],
      },
    ],
    faq: [
      { q: 'What is the best studio lighting for video?', a: 'Continuous LED studio lighting suits video best because the light stays on and you can judge exposure by eye. A bi-colour monolight with a softbox is a flexible first choice for interviews, product videos and streaming.' },
      { q: 'How many lights do I need for a small studio?', a: 'One soft key light is enough to begin. Two lights let you control shadows, and a third can separate your subject from the background. Buy good stands early, because they last through many lighting upgrades.' },
      { q: 'Can I use the same lighting equipment for photos and video?', a: 'Yes. LED lights work for both. For photos of fast movement, a studio flash freezes action better, and you will find flash units in our [Photography](/shop/photography/) range.' },
      { q: 'Is studio lighting covered by a local warranty?', a: 'Yes. We sell genuine Australian stock with the local manufacturer warranty, and prices include 10% GST. Contact our Melbourne team if you need help choosing.' },
    ],
  },

  'audio-visual': {
    title: 'Audio Visual Equipment — Shop Pro AV Gear',
    description: 'Shop audio visual equipment for venues, studios and offices: video switchers, SDI to HDMI converters, conferencing and PA. Prices in AUD including GST.',
    h1: 'Audio Visual Equipment',
    intro: 'Shop audio visual equipment for broadcast, live events, meeting rooms, schools and houses of worship. The range includes signal converters, switchers, fibre links, conferencing cameras, PA and signage from AJA, Blackmagic Design, Logitech, Kiloview, Mackie and more.',
    sections: [
      {
        heading: 'What audio visual equipment does your venue need?',
        paragraphs: [
          'Work from the inputs to the audience. List every source, such as cameras, laptops and microphones, then every screen and speaker. The audio visual equipment in between has one job: to switch, convert and carry those signals at the resolution and distance you need.',
          'For a live event, that usually means a video switcher from [Switchers, Routers & Matrix](/shop/audio-visual/switchers-routers-matrix/). For fixed rooms with several screens, an HDMI matrix switch sends any source to any display.',
        ],
      },
      {
        heading: 'When do you need an SDI to HDMI converter?',
        paragraphs: [
          'You need an SDI to HDMI converter when a professional camera or switcher outputs SDI but the monitor, projector or recorder accepts only HDMI. SDI runs further over locking BNC cable, so many crews use it for long runs and convert at the screen.',
          'Match the converter to your signal, such as 3G-SDI for Full HD or 12G-SDI for Ultra HD at higher frame rates. Compare models in [Converters & Mini Converters](/shop/audio-visual/converters-mini-converters/). For longer distances, see [Fibre, IP & NDI](/shop/audio-visual/fibre-ip-ndi/).',
        ],
      },
      {
        heading: 'How do you choose audio visual equipment for meetings and events?',
        paragraphs: [
          'Match your AV equipment to the room size. A small meeting room can run on one camera with built-in audio. A larger boardroom needs a camera with zoom and extra microphones. An event space needs active PA speakers and a mixer sized for the audience.',
          'If you need a video conferencing camera for Teams, look for a USB model that a computer can use like a webcam, and see [Video Conferencing & Cameras](/shop/audio-visual/video-conferencing-cameras/). Speakers and amplifiers are in [PA Speakers & Amplifiers](/shop/audio-visual/pa-speakers-amplifiers/).',
          'For commercial digital signage, media players and laser projectors are listed in [Projectors & Digital Signage](/shop/audio-visual/projectors-digital-signage/).',
        ],
      },
    ],
    faq: [
      { q: 'What is included in audio visual equipment?', a: 'Audio visual equipment covers anything that captures, moves, switches or presents sound and pictures. That includes cameras, converters, switchers, amplifiers, speakers, projectors, signage players and the cables between them.' },
      { q: 'Do I need a separate PA system power amplifier?', a: 'Only if your speakers are passive. Active speakers have amplification built in, so they connect straight to a mixer. Passive speakers need an external amplifier matched to their impedance and power rating.' },
      { q: 'Can Theatricalz help me plan an audio visual equipment order?', a: 'Yes. Send our Melbourne team your room size, sources and screens through the [contact page](/contact/), and we can help you choose compatible products before you order.' },
      { q: 'Is the price shown in Australian dollars with GST?', a: 'Yes. All prices are in AUD and include 10% GST. Orders over $500 ship free within Australia, and you can pay by PayID, bank transfer or cryptocurrency, or by card on orders from $1,999.' },
    ],
  },

  'cables-connectors': {
    title: 'AV Cable Shop — Buy HDMI, SDI, XLR & USB-C',
    description: 'Buy the right AV cable for camera, studio or stage: HDMI, SDI, XLR audio cable, USB-C, HDMI adapter and connector options. Prices in AUD including GST.',
    h1: 'AV Cable, Adapter & Connector Range',
    intro: 'Find the right AV cable for your camera, studio, stage or edit suite. Choose HDMI, SDI, XLR, speaker, USB-C and power leads, plus adapters and connectors, from Hosa, Canare, Kondor Blue, SmallRig, RODE and Neutrik.',
    sections: [
      {
        heading: 'Which AV cable do you need?',
        paragraphs: [
          'Check three things before you buy an AV cable: the connector at each end, the distance between them and the signal it must carry. A cable with the right plugs can still fail if it is too long or not rated for your resolution and frame rate.',
          'As a guide, use HDMI for monitors and cameras at close range, SDI for long camera runs, XLR for microphones and speaker cable for passive speakers. Start with [Video Cables](/shop/cables-connectors/video-cables/) or [Audio Cables](/shop/cables-connectors/audio-cables/).',
        ],
      },
      {
        heading: 'How do you choose a video cable for a camera or monitor?',
        paragraphs: [
          'Look at the camera port first, because it may be full, mini or micro HDMI. A short HDMI cable of about 30cm to 60cm keeps an on-camera monitor tidy, and a coiled version stretches when you move the screen. Use a locking SDI cable when the run is longer.',
          'If the plugs do not match, an HDMI adapter can turn a micro or mini port into full-size HDMI. A USB to HDMI adapter lets a compatible computer drive an extra screen.',
        ],
      },
      {
        heading: 'What is the difference between XLR, stereo and speaker cable?',
        paragraphs: [
          'An XLR audio cable carries a balanced signal, which rejects noise over long microphone runs. A stereo audio cable carries left and right channels between players, computers and mixers. A loudspeaker cable carries amplified power, so it needs thicker conductors and should never be swapped for an instrument lead.',
          'For charging and data, a USB-C to USB-C cable is listed with other leads in [Power & Data Cables](/shop/cables-connectors/power-data-cables/). To build or repair your own leads, see [Adapters & Connectors](/shop/cables-connectors/adapters-connectors/).',
        ],
      },
    ],
    faq: [
      { q: 'What does AV cable mean?', a: 'AV cable means audio visual cable: any lead that carries sound, pictures or both. HDMI, SDI, RCA, XLR and optical cables are all common examples.' },
      { q: 'How long can an HDMI cable be?', a: 'Shorter is safer. Higher resolutions and frame rates reduce the distance a passive HDMI cable can cover reliably. For long runs, consider SDI, or browse the converters in our [Audio Visual](/shop/audio-visual/) range.' },
      { q: 'Are all USB-C cables the same?', a: 'No. Two USB-C cables can look identical but support different charging power, data speeds and video output. Check the product details for the watts and data rate your device needs.' },
      { q: 'How fast is AV cable delivery in Australia?', a: 'Orders placed before 2:00 PM AEST on business days are normally dispatched the same day from Melbourne. Metro areas usually receive orders in 1 to 3 business days, and regional areas in 2 to 4.' },
    ],
  },

  'cases-bags': {
    title: 'Camera Case & Bag Shop — Buy Pelican & More',
    description: 'Shop the right camera case or bag: camera hard case options, camera backpacks and slings by Pelican, Nanuk, Lowepro and Peak Design. AUD inc. GST.',
    h1: 'Camera Case, Backpack & Bag Range',
    intro: 'Choose a camera case that matches how you travel and how much gear you carry. The range covers hard cases, rolling cases, backpacks, slings and shoulder bags from Pelican, Nanuk, HPRC, Think Tank, Tenba, Peak Design, Lowepro, Shimoda and PGYTECH.',
    sections: [
      {
        heading: 'Which camera case is right for you?',
        paragraphs: [
          'Choose a hard camera case for flights, freight and rough locations, and a soft bag for days when you need fast access and less weight. List the gear you carry on a normal job, measure the largest item, then allow a little room for chargers, media and cables.',
          'A camera hard case from [Hard Cases](/shop/cases-bags/hard-cases/) resists crushing and knocks. For heavy kits, the rolling models in [Wheeled Cases](/shop/cases-bags/wheeled-cases/) save your back at airports and on long load-ins.',
        ],
      },
      {
        heading: 'Do you need foam or padded dividers?',
        paragraphs: [
          'Choose foam if the same kit lives in the case and you want each item held firmly. Choose padded dividers if your gear changes from job to job, because you can move them in minutes. A protective case sold without foam suits people who plan to fit their own interior.',
          'Check the product title before you order, as many Pelican models come in foam, divider and empty versions. For wet work, look for a waterproof hard case and confirm its rating in the product details.',
        ],
      },
      {
        heading: 'Should you buy a camera backpack, sling or shoulder bag?',
        paragraphs: [
          'Camera backpacks suit long walks and heavier kits because the weight sits on both shoulders. A camera bag sling suits one body and a couple of lenses, and it swings to the front for quick lens changes. Shoulder bags are the easiest to work from while standing.',
          'If you need a travel camera bag, check the outside size against your airline limit and look for a laptop sleeve. Compare [Camera Backpacks](/shop/cases-bags/camera-backpacks/) with [Shoulder & Sling Bags](/shop/cases-bags/shoulder-sling-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'What size camera case do I need?', a: 'Measure your camera with the lens you leave attached, then compare it with the interior dimensions of the camera case, not the outside. Leave space for padding on every side.' },
      { q: 'Can I take a hard camera case on a plane?', a: 'Often, yes. Some hard cases are designed as carry-on size, but limits for size and weight differ between airlines. Check your airline before you fly, and carry spare lithium batteries in the cabin.' },
      { q: 'Is there such a thing as a waterproof camera bag?', a: 'Most soft bags resist rain rather than keep water out completely. If you are searching for a waterproof camera bag for boats, beaches or heavy rain, a sealed hard case is the safer choice.' },
      { q: 'Will my order ship free?', a: 'Orders over $500 ship free within Australia. Orders placed before 2:00 PM AEST on business days are normally dispatched the same day from Melbourne.' },
    ],
  },

  computers: {
    title: 'Computer Monitor, Laptop & Storage Shop',
    description: 'Shop for a computer monitor, laptop or fast storage: 4K monitors, curved monitors, SSDs, memory cards and readers for creative work. AUD prices inc. GST.',
    h1: 'Computer Monitor, Laptop & Storage Range',
    intro: 'Set up an edit suite, office or gaming desk with the right computer monitor, laptop and storage. Compare screens from AOC, MSI, BenQ, Dell, EIZO, LG and Philips, Apple laptops, and drives and cards from SanDisk, Lexar, Angelbird and Western Digital.',
    sections: [
      {
        heading: 'How do you choose a computer monitor?',
        paragraphs: [
          'Choose a monitor by task first, then size and resolution. For editing, put colour accuracy and resolution ahead of speed. For gaming, put refresh rate ahead of everything else. For office work, comfort matters most, so look for a height-adjustable stand and enough screen space.',
          'A 27 inch computer monitor fits most desks and works well at 1440p or 4K. Choose 4K monitors when you review high-resolution footage or want sharper text. Browse the full range in [Computer Monitors](/shop/computers/computer-monitors/).',
        ],
      },
      {
        heading: 'Are curved monitors good for editing and work?',
        paragraphs: [
          'Curved monitors work well for long timelines, wide spreadsheets and gaming, because the edges of an ultrawide screen sit closer to your eye line. A flat screen is still the safer choice for retouching, layout and judging straight lines.',
          'If colour matters, look at models from EIZO, BenQ and ASUS ProArt in [Monitors & Calibration](/shop/computers/monitors-calibration/), and add a calibrator to keep the screen accurate. Some Philips and LG monitors include a built-in USB-C docking station, so one cable can connect a compatible laptop.',
        ],
      },
      {
        heading: 'What storage and cards do creators need?',
        paragraphs: [
          'Plan for three copies: the card you shoot on, a fast drive you edit from and a backup kept elsewhere. The SanDisk Extreme Portable SSD is small enough for travel, while a desktop RAID or NAS suits larger libraries and shared projects.',
          'Match an SD card for camera use to the speed class your recording mode asks for, such as V60 or V90. Card readers for SD cards and CFexpress are in [Card Readers & Media](/shop/computers/card-readers-media/), and drives are in [Storage & RAID](/shop/computers/storage-raid/). For the computer itself, see [Laptops & Notebooks](/shop/computers/laptops-notebooks/).',
        ],
      },
    ],
    faq: [
      { q: 'What size computer monitor should I buy?', a: 'For most desks, a computer monitor of 24 to 27 inches is comfortable. Choose 32 inches or an ultrawide computer monitor if you sit further back or keep several windows open side by side.' },
      { q: 'Do I need a 4K monitor to edit 4K video?', a: 'No, but it helps. You can edit 4K on a lower-resolution screen by viewing it scaled down. A 4K screen lets you check focus and fine detail without zooming in.' },
      { q: 'Which memory card does my camera need?', a: 'Check the card type and minimum speed in your camera manual, because SD, CFexpress Type A and CFexpress Type B are not interchangeable. Faster cards also shorten your copy times with a matching reader.' },
      { q: 'Can I pay for a laptop or computer monitor in instalments?', a: 'Pay in 4 interest-free instalments is available on products priced from $400 AUD. See the [financing page](/financing/) for how it works.' },
    ],
  },

  mobile: {
    title: 'Phone Camera Accessories — Shop Rigs & Mics',
    description: 'Shop phone camera accessories for better video: iPhone gimbal, phone microphone, phone tripods, cages and lenses from DJI, Moment, RODE and SmallRig.',
    h1: 'Phone Camera Accessories',
    intro: 'Turn the phone in your pocket into a capable filming kit with the right phone camera accessories. Shop gimbals, microphones, cages, mounts, tripods, lenses and filters from DJI, Moment, SmallRig, RODE, Peak Design, PolarPro and Hollyland.',
    sections: [
      {
        heading: 'Which phone camera accessories make the biggest difference?',
        paragraphs: [
          'Buy a microphone first, then something to hold the phone steady. Viewers forgive an average picture sooner than poor sound, so these two phone camera accessories usually improve a video more than a new phone would. Lenses, filters and lights can follow as your ideas grow.',
          'A wireless phone microphone keeps your voice clear when you step away from the camera. Compare lavalier, handheld and wireless options in [Mobile Microphones](/shop/mobile/mobile-microphones/), and check whether your phone uses USB-C or Lightning.',
        ],
      },
      {
        heading: 'Do you need a smartphone gimbal or a tripod?',
        paragraphs: [
          'Choose a smartphone gimbal if you or your subject will be moving, and a tripod if the shot stays still. A gimbal smooths out walking and panning. A tripod is cheaper, needs no charging and is better for interviews, cooking videos and time-lapse.',
          'The DJI Osmo Mobile range is a natural starting point if you want an iPhone gimbal or an Android one, and it sits in [Smartphone Gimbals](/shop/mobile/smartphone-gimbals/). Phone tripods, grips and mounts are in [Phone Rigs & Mounts](/shop/mobile/phone-rigs-mounts/).',
        ],
      },
      {
        heading: 'Are iPhone lenses and filters worth buying?',
        paragraphs: [
          'Yes, if you want a look your phone cannot make on its own. Add-on iPhone lenses give you closer macro detail, a wider view or an anamorphic frame. ND filters cut bright light so video keeps natural motion blur on sunny days.',
          'Most add-on lenses need a matching case or mount, so confirm your exact phone model before ordering. See the full choice of glass and filters in [Mobile Lenses](/shop/mobile/mobile-lenses/).',
        ],
      },
    ],
    faq: [
      { q: 'What phone camera accessories do beginners need?', a: 'A small microphone, a phone stand for filming and a compact light cover most videos at home. Add a gimbal when you start filming on the move.' },
      { q: 'Will these phone camera accessories fit my phone?', a: 'Many clamps and gimbals fit a wide range of phones, but cages, cases and lens mounts are often made for one model. Check the model name and phone width in the product details.' },
      { q: 'Can I use a phone camera tripod outdoors?', a: 'Yes. Pick a phone camera tripod with a firm clamp and spread the legs wide on uneven ground. On windy days, keep it low or hang some weight from it.' },
      { q: 'Are these iPhone camera accessories sold with a local warranty?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty, and all prices include 10% GST.' },
    ],
  },

  'music-audio': {
    title: 'Professional Audio Equipment — Shop Pro Gear',
    description: 'Shop professional audio equipment: audio interface, studio microphones, wireless mic systems, headphones and recorders from RODE, Sennheiser and Shure.',
    h1: 'Professional Audio Equipment',
    intro: 'Shop professional audio equipment for recording, film sound, broadcast and home studios. Choose microphones, interfaces, wireless systems, recorders, headphones and monitors from RODE, Sennheiser, Shure, Neumann, Focusrite, Yamaha, Zoom and Warm Audio.',
    sections: [
      {
        heading: 'What professional audio equipment do you need to start recording?',
        paragraphs: [
          'Start with four things: a microphone, an audio interface, closed headphones and a stand. That core set of professional audio equipment records voice, guitar and podcasts to a computer. Add studio monitors and extra inputs when you begin mixing or recording more than one person.',
          'A USB audio interface powers condenser microphones and turns their signal into something your computer can record. Count the sources you will record at once, then compare inputs in [Audio Interfaces](/shop/music-audio/audio-interfaces/).',
        ],
      },
      {
        heading: 'Which recording microphone should you choose?',
        paragraphs: [
          'Choose a condenser for detail in a quiet, treated room, and a dynamic microphone for loud sources or untreated spaces. Condenser mics pick up more air and more background noise. A dynamic model hears less of the room, which makes it a forgiving recording microphone at home.',
          'Compare studio microphones in [Studio Condenser & Ribbon Mics](/shop/music-audio/studio-condenser-ribbon-mics/) and stage favourites in [Dynamic & Vocal Mics](/shop/music-audio/dynamic-vocal-mics/). Remember that a studio mic also needs an XLR cable, a pop filter and one of our microphone stands.',
        ],
      },
      {
        heading: 'What is the best way to record sound on location?',
        paragraphs: [
          'Get the microphone close to the speaker and record a backup. A wireless mic keeps dialogue clear at a distance, a shotgun on a boom stays out of frame, and a 32-bit float recorder gives you more room to fix sudden peaks later.',
          'Compact kits and broadcast systems are in [Wireless Systems](/shop/music-audio/wireless-systems/). Portable recorders are in [Recorders & Mixers](/shop/music-audio/recorders-mixers/).',
        ],
      },
    ],
    faq: [
      { q: 'What counts as professional audio equipment?', a: 'Professional audio equipment is gear built for reliable, repeatable recording or sound reinforcement. It usually has balanced connections, sturdy construction and published specifications.' },
      { q: 'Do I need an interface for a USB microphone?', a: 'No. A USB microphone has its own converter and plugs straight into a computer. You need an interface for XLR microphones, instruments or several microphones at once.' },
      { q: 'Should I buy open or closed studio monitor headphones?', a: 'Buy closed-back studio monitor headphones for recording, because they stop sound leaking into the microphone. Open-back models often feel more natural for mixing in a quiet room.' },
      { q: 'Is your professional audio equipment genuine Australian stock?', a: 'Yes. Every product is genuine Australian stock with the local manufacturer warranty. Prices are in AUD and include 10% GST, with free shipping on orders over $500.' },
    ],
  },

  'streaming-podcasting': {
    title: 'Podcast Equipment — Shop Mics, Arms & Webcams',
    description: 'Shop podcast equipment and streaming gear: podcast microphone, mic boom arm, video capture card and 4K webcam options from RODE, Shure and Elgato.',
    h1: 'Podcast Equipment & Streaming Gear',
    intro: 'Shop podcast equipment for solo shows, interviews and live video. Choose microphones, boom arms, capture devices, switchers and webcams from RODE, Shure, Audio-Technica, Elgato, Blackmagic Design, Roland, Logitech and OBSBOT.',
    sections: [
      {
        heading: 'What podcast equipment do you need to start?',
        paragraphs: [
          'You need one good microphone per person, headphones, a stable arm or stand and a way to record. For a solo show, a USB microphone and a computer are enough. Spend on podcast equipment in that order, because clear speech matters more to listeners than any effect.',
          'Moving to two or more hosts? Plan for XLR microphones and a mixer or interface with enough inputs. Our [Music & Audio](/shop/music-audio/) range covers both.',
        ],
      },
      {
        heading: 'Which podcast microphone is best for your room?',
        paragraphs: [
          'In an untreated room, choose a dynamic podcast microphone and speak close to it, so it hears more voice and less echo. In a quiet, soft-furnished room, a condenser adds detail. Models with both USB and XLR let you start simply and upgrade later.',
          'The RODE PodMic USB and Shure MV7+ are two examples with both connections. Compare every streaming microphone in [Podcast Microphones](/shop/streaming-podcasting/podcast-microphones/), then add a mic boom arm from [Boom Arms & Mounts](/shop/streaming-podcasting/boom-arms-mounts/) to keep it close and off the desk.',
        ],
      },
      {
        heading: 'How do you add video to a podcast or live stream?',
        paragraphs: [
          'Use a webcam for the simplest setup, or connect a camera through a video capture card for a sharper, more flexible picture. If you have several cameras, a switcher lets you cut between them live and send one finished feed to your computer.',
          'A 4K webcam gives you room to crop and reframe. Browse [Webcams & Streaming Kits](/shop/streaming-podcasting/webcams-streaming-kits/) when comparing live streaming camera kits, and find capture devices and switchers in [Capture & Encoding](/shop/streaming-podcasting/capture-encoding/).',
        ],
      },
    ],
    faq: [
      { q: 'What podcast equipment do beginners need?', a: 'One USB microphone, closed headphones and a desk stand or boom arm. That podcast equipment is enough to record a clear solo episode on a laptop.' },
      { q: 'Is a USB microphone good enough for a podcast?', a: 'Yes, for one person at a computer. Choose XLR when you want to record several people at once, swap microphones freely or connect to a mixer.' },
      { q: 'Do I need a capture card for live streaming?', a: 'Only if you want to use a camera or console with an HDMI output. Webcams connect by USB, and some cameras can also work as a webcam without extra hardware.' },
      { q: 'Can I get help choosing podcast equipment?', a: 'Yes. Tell our Melbourne team how many people you record and whether you film video through the [contact page](/contact/), and we can suggest a setup that works together.' },
    ],
  },

  'guitars-basses': {
    title: 'Electric Guitar, Acoustic & Bass — Shop Now',
    description: 'Shop your next electric guitar, acoustic or bass guitar from Yamaha, Ibanez, Taylor, Martin, Gibson and Fender. Genuine Australian stock, AUD inc. GST.',
    h1: 'Electric Guitar, Acoustic & Bass Range',
    intro: 'Find an electric guitar, acoustic or bass that suits your hands, your music and your budget. The range runs from first instruments to premium models by Yamaha, Ibanez, Taylor, Martin, Gibson, Epiphone, Fender, Maton, Cort and Cordoba.',
    sections: [
      {
        heading: 'How do you choose an electric guitar?',
        paragraphs: [
          'Choose an electric guitar by feel and pickups. Single-coil pickups sound bright and clear, which suits funk, country and clean tones. Humbuckers sound thicker and quieter, which suits rock and metal. After that, compare neck shape, weight and scale length, because comfort decides how often you play.',
          'Electric guitars need an amplifier or interface to be heard properly, so leave room in the budget. Browse [Electric Guitars](/shop/guitars-basses/electric-guitars/), then pair yours with something from [Amps & Effects](/shop/amps-effects/).',
        ],
      },
      {
        heading: 'Should you buy an acoustic or acoustic-electric model?',
        paragraphs: [
          'Buy a plain acoustic for playing at home, and an acoustic-electric if you plan to perform or record through a cable. Acoustic electric guitars have a built-in pickup and often a tuner, yet they still play unplugged. Body size matters too: smaller bodies are easier to hold.',
          'A beginner acoustic guitar should be comfortable first and impressive second. Compare [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/) and [Acoustic-Electric Guitars](/shop/guitars-basses/acoustic-electric-guitars/). For younger or travelling players, see [Travel & Mini Guitars](/shop/guitars-basses/travel-mini-guitars/).',
        ],
      },
      {
        heading: 'What should you know before buying a bass?',
        paragraphs: [
          'Start with four strings unless your music needs lower notes, and try a short scale if you have small hands. Long-scale bass guitars feel tighter and suit low tunings, while short-scale models are easier to stretch across. Active electronics add tone control but need a battery.',
          'Looking for a bass guitar for sale in Australia? See every electric bass guitar in [Bass Guitars](/shop/guitars-basses/bass-guitars/).',
          'Fresh strings are the cheapest upgrade you can make. Find acoustic guitar strings, picks and straps in [Strings & Guitar Accessories](/shop/guitars-basses/strings-guitar-accessories/).',
        ],
      },
    ],
    faq: [
      { q: 'Is an electric guitar or acoustic guitar easier for beginners?', a: 'An electric guitar is often easier on the fingers because the strings are lighter and sit closer to the neck. An acoustic is simpler to pick up and play, with nothing to plug in. Choose the sound you love, because that keeps you practising.' },
      { q: 'What else do I need with my first electric guitar?', a: 'A small amp or headphone amp, a cable, a tuner, picks and a strap. A gig bag protects the guitar between lessons.' },
      { q: 'Do you stock left-handed guitars?', a: 'Yes. Left-handed models are available across several ranges. Look for "Left Handed" or "LH" in the product name, or ask our Melbourne team for a stock check.' },
      { q: 'Can I pay for a guitar over time?', a: 'Pay in 4 interest-free instalments is available on products priced from $400 AUD. The [financing page](/financing/) explains how it works.' },
    ],
  },

  'amps-effects': {
    title: 'Guitar Amplifier, Bass Amp & Pedals — Shop',
    description: 'Shop a guitar amplifier, bass amp or multi effects pedal from Boss, Blackstar, Marshall, Vox, Orange and MXR. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Guitar Amplifier, Bass Amp & Effects Range',
    intro: 'Shape your sound with a guitar amplifier, bass rig or pedalboard that fits where you play. Choose combos, heads, cabinets and pedals from Boss, Blackstar, Marshall, Vox, Orange, Mesa Boogie, Ampeg, Electro-Harmonix, MXR and Strymon.',
    sections: [
      {
        heading: 'What size guitar amplifier do you need?',
        paragraphs: [
          'Match the guitar amplifier to the room. A small practice model or headphone amp is enough for a bedroom. A mid-sized combo suits rehearsals and small gigs. A head and cabinet gives you more volume and flexibility on stage, but it is heavier to move and harder to use quietly.',
          'Guitar amps with a built-in speaker are listed in [Guitar Amp Combos](/shop/amps-effects/guitar-amp-combos/). For quiet practice, look at [Practice & Portable Amps](/shop/amps-effects/practice-portable-amps/).',
        ],
      },
      {
        heading: 'Is a valve, solid-state or modelling amp best?',
        paragraphs: [
          'Choose valve for touch response and natural breakup, solid-state for low upkeep, and modelling for many sounds in one box. A valve electric guitar amp usually needs more volume to sound its best. Modelling amps keep their tone at low levels and often include effects and USB recording.',
          'Bass and acoustic players need different designs. A bass amp handles low notes without strain, and an acoustic guitar amplifier keeps the sound clean and natural. See [Bass Amplifiers](/shop/amps-effects/bass-amplifiers/) and [Acoustic & Keyboard Amps](/shop/amps-effects/acoustic-keyboard-amps/).',
        ],
      },
      {
        heading: 'Which guitar pedals and effects should you buy first?',
        paragraphs: [
          'Begin with a tuner, one drive pedal and one delay or reverb. An overdrive effect pedal adds warm grit and reacts to your picking, while a distortion effect pedal is thicker and more even. If you want to try everything at once, one multi-effects unit costs less than several pedals.',
          'Compare each multi effects pedal in [Multi-Effects & Amp Modellers](/shop/amps-effects/multi-effects-amp-modellers/). A looper guitar pedal from [Loopers](/shop/amps-effects/loopers/) is a great practice partner, and [Overdrive Pedals](/shop/amps-effects/overdrive-pedals/) covers the classics.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a guitar amplifier for bass?', a: 'Only at low volume. Bass notes push a guitar speaker much harder, and loud playing can damage it. Use a bass amp for rehearsals and gigs.' },
      { q: 'How many watts should a beginner guitar amplifier have?', a: 'For home practice, 5 to 20 watts is usually plenty. Watts alone do not tell you how loud an amp is, because speaker size, design and valve circuits also matter.' },
      { q: 'Do pedals come with a power supply?', a: 'Many do not. Check the voltage, polarity and current each pedal needs, then choose a supply from [Pedal Power, Boards & Cables](/shop/amps-effects/pedal-power-boards-cables/).' },
      { q: 'Is my amp covered by an Australian warranty?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty. Your Australian Consumer Law rights also apply.' },
    ],
  },

  'drums-percussion': {
    title: 'Drum Kit Shop — Buy Acoustic & Electronic',
    description: 'Shop a drum kit that suits your space: electric drum kit and acoustic options, cymbals, snares and hardware from Yamaha, Roland, Pearl, Tama and Zildjian.',
    h1: 'Drum Kit, Cymbal & Percussion Range',
    intro: 'Choose a drum kit for home, lessons, studio or stage, then complete it with the right heads and hardware. The range includes Yamaha, Pearl, Tama, Roland, Sonor, DW, PDP, Sabian, Zildjian, Paiste, Meinl, Remo and Vic Firth.',
    sections: [
      {
        heading: 'Should you buy an acoustic or electronic drum kit?',
        paragraphs: [
          'Buy an electronic model if noise is a concern, and an acoustic one if you want natural feel and have space to play. An electric drum kit lets you practise on headphones and record over USB on many models. Acoustic drums respond to touch in a way pads cannot fully copy.',
          'Neighbours may still hear pedal thumps through the floor, so a mat helps. Compare [Electronic Drum Kits](/shop/drums-percussion/electronic-drum-kits/) with [Acoustic Drum Kits & Shells](/shop/drums-percussion/acoustic-drum-kits-shells/).',
        ],
      },
      {
        heading: 'What is included with a drum kit?',
        paragraphs: [
          'It depends on the listing, so read it closely. A shell pack contains drums only. A complete acoustic drum kit may add stands, a pedal and a throne. Many drum kits for sale look similar in photos but differ in what arrives in the box.',
          'If yours is a shell pack, plan for [Stands & Hardware](/shop/drums-percussion/stands-hardware/), a pedal and a throne. A matched set from [Cymbal Packs](/shop/drums-percussion/cymbal-packs/) is a simple way to begin.',
        ],
      },
      {
        heading: 'Which upgrades make drums sound better?',
        paragraphs: [
          'Change the heads first, then look at your metalwork. New heads bring tired shells back to life for a modest cost. Cymbals shape the overall sound more than any other part, and good ones move with you to your next set of drums.',
          'Start with [Drum Heads](/shop/drums-percussion/drum-heads/), then compare [Crash Cymbals](/shop/drums-percussion/crash-cymbals/), rides and hi-hats. An electronic drum pad from [Electronic Percussion & Pads](/shop/drums-percussion/electronic-percussion-pads/) adds samples and extra sounds to an acoustic setup.',
        ],
      },
    ],
    faq: [
      { q: 'What is the best drum kit for a beginner?', a: 'The best first drum kit is one you can play often. Choose electronic if you need to keep the volume down, or a complete acoustic set with hardware if you have the space.' },
      { q: 'What size drums does a child need?', a: 'Junior kits have smaller, lower drums that suit most younger children. Teenagers can usually play full-size drums with the throne and stands adjusted to their height.' },
      { q: 'How much space does a drum kit need?', a: 'Allow roughly 1.5 to 2 metres each way for a standard five-piece setup, plus room to sit down and get up. Compact and electronic models need less.' },
      { q: 'Do you deliver drums for sale across Australia?', a: 'Yes. We ship Australia-wide from Melbourne, and orders over $500 ship free. Large drums may arrive in more than one box.' },
    ],
  },

  'keys-synths': {
    title: 'Synthesizer, MIDI Keyboard & Piano Shop',
    description: 'Shop a synthesizer, MIDI keyboard, stage piano or digital piano from Korg, Roland, Yamaha, Behringer, Casio and Arturia. Australian stock, AUD inc. GST.',
    h1: 'Synthesizer, Piano & Keyboard Range',
    intro: 'Choose a synthesizer, piano or controller that matches how you write, practise and perform. The range covers Behringer, Roland, Korg, Yamaha, Casio, Kawai, Arturia, AKAI, Novation, Nord and Moog.',
    sections: [
      {
        heading: 'How do you choose your first synthesizer?',
        paragraphs: [
          'Pick a synthesizer with clear hands-on controls and enough voices for the music you make. A mono synth plays one note at a time and is great for bass and leads. A polyphonic model plays chords. Built-in sequencers and speakers are handy if you want to write without a computer.',
          'Analogue models create sound with circuits, and digital ones calculate it. Neither is better: analogue is often simple and warm, digital offers more variety. Compare both types of synths in [Synthesizers](/shop/keys-synths/synthesizers/).',
        ],
      },
      {
        heading: 'Do you need a MIDI keyboard or a synthesizer keyboard?',
        paragraphs: [
          'Buy a MIDI keyboard if you make music on a computer, because it controls software and has no sounds of its own on most models. Buy a synthesizer keyboard if you want an instrument that makes sound by itself, on stage or away from a screen.',
          'A USB MIDI controller can have as few as 25 keys for travel or a full 88 for piano parts. See them all in [MIDI Controllers](/shop/keys-synths/midi-controllers/). For beats, see [Drum Machines, Samplers & Grooveboxes](/shop/keys-synths/drum-machines-samplers-grooveboxes/).',
        ],
      },
      {
        heading: 'Which digital piano is right for home or stage?',
        paragraphs: [
          'Choose 88 weighted keys if you are learning piano, because they build the finger strength you need for an acoustic instrument. Digital pianos with a cabinet suit a living room. A stage piano is slimmer, easier to carry and built to connect to a sound system.',
          'Electric pianos for the home are in [Pianos & Digital Pianos](/shop/keys-synths/pianos-digital-pianos/), and gigging models are in [Stage Pianos & Organs](/shop/keys-synths/stage-pianos-organs/). For casual playing, a portable keyboard piano from [Portable & Arranger Keyboards](/shop/keys-synths/portable-arranger-keyboards/) is light and simple.',
        ],
      },
    ],
    faq: [
      { q: 'Does a synthesizer come with speakers?', a: 'Some small models do, but most do not. Plan on headphones, studio monitors or a keyboard amp, plus the correct cable.' },
      { q: 'Can a beginner learn on a synthesizer?', a: 'Yes. A synthesizer with one knob per function is a good teacher because every change is easy to hear. For piano lessons, choose a digital piano with weighted keys instead.' },
      { q: 'How many keys do I need?', a: 'Use 88 keys for piano, 61 for general playing and 25 to 49 for production in small spaces.' },
      { q: 'Are power supplies Australian compatible?', a: 'We sell genuine Australian stock with the local manufacturer warranty. If a product needs a separate power supply, contact our Melbourne team and we will confirm the right one.' },
    ],
  },

  'brass-woodwind': {
    title: 'Brass Instruments & Woodwind — Shop Now',
    description: 'Shop brass instruments and woodwind: trumpet, trombone, tenor saxophone, clarinets and flutes from Yamaha, Yanagisawa, Jupiter and Bach. AUD inc. GST.',
    h1: 'Brass Instruments & Woodwind',
    intro: 'Shop brass instruments and woodwind for school bands, community groups and professional players. Choose trumpets, trombones, horns, saxophones, clarinets and flutes from Yamaha, Jupiter, Bach, Schagerl, Yanagisawa, Buffet, Pearl and Azumi.',
    sections: [
      {
        heading: 'Which brass instruments suit beginners?',
        paragraphs: [
          'Trumpet, cornet and trombone are the usual starting points. Student brass instruments are built to be durable, free-blowing and easy to hold in tune. Younger players may prefer a cornet, because it sits closer to the body, or a lightweight plastic trombone that copes well with bumps.',
          'Looking for a trumpet for sale? Compare student, intermediate and professional models in [Trumpets & Cornets](/shop/brass-woodwind/trumpets-cornets/). Slides and low brass are in [Trombones & Tubas](/shop/brass-woodwind/trombones-tubas/).',
        ],
      },
      {
        heading: 'Which saxophone should you choose?',
        paragraphs: [
          'Most students start on alto because it is lighter and the keys sit closer together. A tenor saxophone has a deeper voice and needs a little more air. The soprano saxophone is less forgiving to play in tune, and the baritone saxophone is large, so both suit players with some experience.',
          'Saxophones are made of brass but belong to the woodwind family, since a reed makes the sound. See every saxophone for sale in [Saxophones](/shop/brass-woodwind/saxophones/).',
        ],
      },
      {
        heading: 'How do you choose clarinets and flutes?',
        paragraphs: [
          'Check the material, key system and level before you compare prices. Student clarinets are often made of resin, which handles weather and school use well, while advanced models use timber. Student flutes usually have closed holes, and many step-up models have open holes.',
          'If you want a clarinet for sale for a school program, begin with [Clarinets, Oboes & Bassoons](/shop/brass-woodwind/clarinets-oboes-bassoons/). Browse flutes for sale in [Flutes & Piccolos](/shop/brass-woodwind/flutes-piccolos/), and keep everything playing well with [Reeds, Care & Accessories](/shop/brass-woodwind/reeds-care-accessories/).',
        ],
      },
    ],
    faq: [
      { q: 'Are saxophones brass instruments?', a: 'No. Saxophones are classed as woodwind because the sound comes from a vibrating reed. Brass instruments, such as the trumpet and trombone, make sound from the player\'s lips buzzing in a mouthpiece.' },
      { q: 'What is the difference between student and professional models?', a: 'Student models favour strength, easy response and value. Professional models use finer materials and more hand work, which gives experienced players more control over tone.' },
      { q: 'Do brass instruments come with a mouthpiece and case?', a: 'Many do, but not all. Check the product details before ordering. You can add either one from [Mouthpieces](/shop/brass-woodwind/mouthpieces/) or [Instrument Cases & Gig Bags](/shop/brass-woodwind/instrument-cases-gig-bags/).' },
      { q: 'Can schools order from Theatricalz?', a: 'Yes. Send your instrument list to our Melbourne team through the [contact page](/contact/) and we can help you check stock and plan the order.' },
    ],
  },

  'dj-live-sound': {
    title: 'DJ Controller, Mixer & PA Shop — Buy Now',
    description: 'Shop a DJ controller, live mixer, DJ headphones or portable PA system from Pioneer DJ, Numark, Yamaha, Behringer and Bose. Australian stock, AUD inc. GST.',
    h1: 'DJ Controller, Mixer & PA Range',
    intro: 'Start mixing at home or fill a venue with a DJ controller, mixer and speakers that work together. The range covers Pioneer DJ, AlphaTheta, Numark, Denon DJ, Yamaha, Behringer, Allen & Heath, Midas, Electro-Voice, Bose, Sennheiser and Shure.',
    sections: [
      {
        heading: 'Which DJ controller should a beginner buy?',
        paragraphs: [
          'Buy a two-channel DJ controller that works with the software you plan to use. Two channels are enough to learn beatmatching, looping and effects. Check which software is supported, whether a full licence is included, and that the outputs suit your speakers before comparing extra features.',
          'Move to four channels when you want to layer more tracks. Controllers, standalone systems and club-style mixers are together in [DJ Controllers & Mixers](/shop/dj-live-sound/dj-controllers-mixers/), and vinyl players are in [Turntables & Media Players](/shop/dj-live-sound/turntables-media-players/).',
        ],
      },
      {
        heading: 'What DJ equipment do you need for a first gig?',
        paragraphs: [
          'You need a DJ controller or decks, a laptop if your setup relies on one, closed-back headphones, speakers and spare cables. Good DJ headphones block outside noise so you can cue the next track. Ask the venue which inputs it has, because that decides the cables you bring.',
          'A standalone DJ board has its own screen and plays from USB, so the laptop can stay at home. Shop for DJ mixing equipment here, then add monitoring and cases from [DJ Headphones & Accessories](/shop/dj-live-sound/dj-headphones-accessories/).',
        ],
      },
      {
        heading: 'How do you choose a PA for live sound?',
        paragraphs: [
          'Match the speakers to the crowd and the room, then check how many microphones and instruments you need to connect. A portable PA system suits speeches, buskers and small functions. Bigger rooms, bands and outdoor events need larger speakers, and often a subwoofer for low end.',
          'A battery-powered portable PA sound system is handy where there is no mains power. Compare [Column & Portable PA](/shop/dj-live-sound/column-portable-pa/) with [PA Speakers & Subwoofers](/shop/dj-live-sound/pa-speakers-subwoofers/).',
          'Digital mixers for live sound let you save settings for each show, and many can be controlled from a tablet. Find them beside analogue desks in [Live Mixers](/shop/dj-live-sound/live-mixers/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a DJ controller need a laptop?', a: 'Most do, because the software runs on the computer. Some also work with a phone or tablet. Standalone systems play directly from a USB drive or built-in library.' },
      { q: 'Can I plug a DJ controller into any speaker?', a: 'Usually, as long as the outputs and inputs match. Check for RCA, jack or XLR connections and buy the right cable. Powered speakers are the simplest choice.' },
      { q: 'Are DJ headphones different from studio headphones?', a: 'Yes. DJ models are closed-back, play loudly and often have swivelling cups for one-ear listening. Studio models focus on accurate sound and long-session comfort.' },
      { q: 'Do you deliver speakers and mixers across Australia?', a: 'Yes. We ship Australia-wide from Melbourne, and orders over $500 ship free.' },
    ],
  },

  'outdoor-optics': {
    title: 'Outdoor Optics, Torches & Multitool Shop',
    description: 'Shop outdoor optics, LED torches and multi-tools from Celestron, Vortex, Bushnell, Zeiss, Nitecore and Leatherman. Genuine Australian stock, AUD inc. GST.',
    h1: 'Outdoor Optics, Torches & Multi-Tools',
    intro: 'Get closer to wildlife, sport and the night sky with outdoor optics chosen for Australian conditions, then pack the light, power and tools to go with them. Shop Celestron, Vortex, Bushnell, Zeiss, Fujinon, Nitecore, Leatherman and EcoFlow.',
    sections: [
      {
        heading: 'How do you choose outdoor optics?',
        paragraphs: [
          'Read the two numbers first. In 8x42, the 8 is magnification and the 42 is the front lens size in millimetres. More magnification brings things closer but shows more hand shake. A larger front lens gathers more light, which helps at dawn and dusk, but adds weight.',
          'An 8x42 pair is a popular size for steady, wide views, so it makes sense for binoculars for bird watching. The best binoculars are the ones you will happily carry all day. Compare all binoculars for sale in [Binoculars](/shop/outdoor-optics/binoculars/).',
          'Searching for night vision binoculars? Our current night vision models are single-eye monoculars, listed in the same range.',
        ],
      },
      {
        heading: 'When is a spotting scope better than binoculars?',
        paragraphs: [
          'Among outdoor optics, choose a spotting scope when the subject is far away and you can use a tripod. Scopes offer much higher magnification than handheld outdoor optics, so they suit shorebirds, target viewing and distant landscapes. They are slower to set up and too powerful to hold steady by hand.',
          'See straight and angled models in [Spotting Scopes](/shop/outdoor-optics/spotting-scopes/). Angled eyepieces are comfortable for shared viewing, and straight ones are quicker to aim.',
        ],
      },
      {
        heading: 'What torch, multitool and power should you pack?',
        paragraphs: [
          'Pack one handheld light, one hands-free light, a compact tool and enough power to recharge them. For a camping torch, runtime and a low mode matter more than the highest lumen figure. Rechargeable LED torches cut battery waste, but carry a spare way to charge them.',
          'Nitecore torches, headlamps and lanterns are in [Torches & Lighting](/shop/outdoor-optics/torches-lighting/). A Leatherman multitool from [Multi-Tools](/shop/outdoor-optics/multi-tools/) handles small repairs, and [Outdoor Power](/shop/outdoor-optics/outdoor-power/) covers power stations and batteries.',
        ],
      },
    ],
    faq: [
      { q: 'What magnification is best for outdoor optics?', a: 'For handheld use, 8x to 10x suits most people. Above that, hand shake becomes obvious and a tripod helps. Spotting scopes go much higher and need support.' },
      { q: 'Are outdoor optics waterproof?', a: 'Many are, but not all. Check the product details for a waterproof or fog-proof rating before using them in rain or near water.' },
      { q: 'Can I carry a multi-tool in public?', a: 'Knife laws differ between Australian states and territories. Check your local rules, carry a bladed tool only for a lawful reason, and never pack one in cabin baggage.' },
      { q: 'Are these products covered by an Australian warranty?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty. Your Australian Consumer Law rights also apply.' },
    ],
  },

  'radio-security': {
    title: 'UHF Radio, Intercom & Security Camera Shop',
    description: 'Shop a UHF radio, walkie talkies, crew intercom or security camera from Uniden, Hollyland, Saramonic and Sennheiser. Genuine Australian stock, AUD inc. GST.',
    h1: 'UHF Radio, Intercom & Security Range',
    intro: 'Stay in touch on the road, on site or on set with a UHF radio, wireless intercom or headset that suits the job. Shop two-way radios and cameras by Uniden, crew systems by Hollyland, Saramonic and Synco, and headsets by Sennheiser and Audio-Technica.',
    sections: [
      {
        heading: 'Should you buy a handheld or vehicle UHF radio?',
        paragraphs: [
          'Buy a handheld for walking, camping and worksites, and a fixed UHF radio for regular driving or touring. A vehicle model draws power from the car and uses an external antenna, which usually gives better range. A handheld UHF goes wherever you do but relies on its battery.',
          'Many drivers use both, with a UHF radio handheld for spotting outside the vehicle. Compare each two way radio, including twin packs and 4x4 kits, in [Two-Way Radios](/shop/radio-security/two-way-radios/).',
        ],
      },
      {
        heading: 'Do film crews need walkie talkies or an intercom?',
        paragraphs: [
          'Choose walkie talkies when people are spread out and only need short messages. Choose a wireless intercom when the crew must talk and listen at the same time, hands free. Directors, camera operators and vision mixers usually work faster on an intercom because nobody has to press a button.',
          'Full-duplex headset systems are in [Crew Intercom](/shop/radio-security/crew-intercom/). Spare headsets, earpieces and radio parts are in [Headsets & Accessories](/shop/radio-security/headsets-accessories/).',
        ],
      },
      {
        heading: 'What should you look for in a security camera system?',
        paragraphs: [
          'Decide how each camera gets power and internet before you compare resolution. Wire-free models are quick to install, solar models reduce charging, and 4G models work where there is no Wi-Fi. Check where footage is stored too, and whether any cloud plan costs extra.',
          'Security cameras outdoor need a weather rating and a clear view of the entry point. See every CCTV camera, plus time-lapse and trail models, in [Security Cameras](/shop/radio-security/security-cameras/).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a licence for a UHF radio in Australia?', a: 'Not for a UHF CB radio. It is covered by a class licence, so you do not apply or pay for one. You must still follow the channel rules, and keep channels 5 and 35 for emergencies only.' },
      { q: 'How far does a UHF radio reach?', a: 'It depends on terrain, antenna and power. Open, flat ground gives the longest range, while hills, trees and buildings shorten it. Treat quoted distances as best-case figures.' },
      { q: 'Will different brands of UHF radio talk to each other?', a: 'Yes, if both are Australian UHF CB models set to the same channel and tone settings.' },
      { q: 'Is it legal to record with security cameras?', a: 'Surveillance and privacy laws vary by state and territory, and audio recording often has stricter rules. Point cameras at your own property and check local requirements.' },
    ],
  },

  'prop-money': {
    title: 'Prop Money Australia — Shop Film & TV Notes',
    description: 'Shop prop money Australia productions can use on screen and stage: AUD, USD, EUR, GBP and more. Clearly marked as props, not legal tender. AUD inc. GST.',
    h1: 'Prop Money Australia: Film & Stage Notes',
    intro: 'Shop prop money Australia film, TV, theatre and photography teams can use in a scene without putting real cash on set. Every note is clearly marked as a prop, is not legal tender and must never be spent or passed off as real money.',
    sections: [
      {
        heading: 'What is prop money and who is it for?',
        paragraphs: [
          'Prop money is printed paper made to represent cash in a performance. It is for film, television, theatre, music videos and photography. Notes carry prop markings, have no value and cannot be exchanged. If a scene needs cash in shot, props also remove the risk of losing real money.',
          'It is different from play money made for board games or classrooms, which is usually simplified and brightly coloured. Theatricalz sells the screen and stage kind only, so contact our Melbourne team if you are unsure what your scene needs.',
        ],
      },
      {
        heading: 'Which currency should your production use?',
        paragraphs: [
          'Match the currency to where the story is set. Use Australian prop money for a local scene, US dollars for an American one, and euros or pounds for Europe and Britain. Check the denominations as well, because a wallet, a till and a briefcase each call for different notes.',
          'Browse AU prop money in [Australian Dollar (AUD)](/shop/prop-money/australian-dollar-aud/), or see [US Dollar (USD)](/shop/prop-money/us-dollar-usd/), [Euro (EUR)](/shop/prop-money/euro-eur/) and [British Pound (GBP)](/shop/prop-money/british-pound-gbp/).',
        ],
      },
      {
        heading: 'How should prop money Australia crews use be handled?',
        paragraphs: [
          'Give one person responsibility for the notes, count them out and in, and store them securely after each scene. Never hand them to the public, leave them at a location or use them in a prank. Trying to spend a prop as real currency is a serious offence.',
          'Rules about reproducing currency apply in Australia and overseas, so confirm what your production needs before filming or travelling. Read our [product disclaimer](/disclaimer/) before you order.',
        ],
      },
    ],
    faq: [
      { q: 'Is it legal to use prop money Australia wide?', a: 'Rules on reproducing banknotes apply everywhere in the country, and using any prop note as real money is a crime. Our notes are marked as props and sold only for film, TV, stage and photography. Seek legal advice if you are unsure about your project.' },
      { q: 'Can prop notes be spent or exchanged?', a: 'No. They are not legal tender and have no cash value. They must never be offered as payment, deposited or passed off as real.' },
      { q: 'Where can I buy prop money in Australia?', a: 'Order online from Theatricalz in Melbourne. We ship Australia-wide, and orders over $500 ship free.' },
      { q: 'Do you sell Aus prop money for school plays?', a: 'Yes, for supervised stage use. For younger children, simple Australian play money from a toy or education supplier is the better choice. Searches for play money Australia often mean that kind of product.' },
    ],
  },
};
