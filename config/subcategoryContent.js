// config/subcategoryContent.js - SEO copy for subcategory ("range") pages, keyed by "<category slug>/<range slug>".
// Same shape and limits as config/categoryContent.js. Ranges without an entry keep the default title, description and heading.
export const SUBCATEGORY_CONTENT = {
  'video/cinema-cameras': {
    title: 'Cinema Camera Shop — Sony, Canon & Blackmagic',
    description: 'Shop a cinema camera from Sony, Canon, Blackmagic Design, Panasonic or DJI. Full-frame and Super 35 bodies, camcorders and PTZ. AUD prices inc. GST.',
    h1: 'Cinema Camera Bodies & Camcorders',
    intro: 'Compare every cinema camera we stock, from compact full-frame bodies to large production systems, alongside camcorders, PTZ and pocket cameras for faster jobs.',
    sections: [
      {
        heading: 'Which cinema camera is right for you?',
        paragraphs: [
          'Choose by sensor size, lens mount and recording format, in that order. Full frame gives a shallower depth of field, while Super 35 suits many cinema lenses. The mount decides which lenses you can use, and the format decides how much storage and editing power you need.',
          'A Sony cinema camera such as the [Sony FX3](/shop/video/sony-fx3-cinema-line-camera/) is small enough for a gimbal. A Canon cinema camera such as the [EOS C70](/shop/video/canon-eos-c70-cinema-camera/) adds built-in ND and XLR audio. The Blackmagic Cinema Camera 6K records Blackmagic RAW for flexible grading.',
        ],
      },
      {
        heading: 'Should you buy a cinema body or a camcorder?',
        paragraphs: [
          'Buy a digital cinema camera when you control the shoot and want to choose lenses. Buy a camcorder when you need long recording, a wide zoom and quick setup by yourself. Video cameras and camcorders with built-in lenses are often the safer pick for events and conferences.',
          'Compact cinema cameras sit between the two and suit a filmmaker camera kit for travel or small crews. Affordable cinema cameras still need cards, power and audio, so price the whole kit first. Add glass from [Cinema Lenses](/shop/video/cinema-lenses/) and support from [Camera Cages & Plates](/shop/video/camera-cages-plates/).',
        ],
      },
    ],
    faq: [
      { q: 'What makes a cinema camera different from a mirrorless camera?', a: 'A cinema camera is built for filming first. It usually offers more recording formats, better cooling, professional audio inputs and more mounting points. Mirrorless bodies are lighter and take better stills.' },
      { q: 'Does a cinema camera come with a lens?', a: 'Most are sold body only. Check the product name for "Body" or "Kit" and confirm the lens mount before ordering.' },
      { q: 'Can I pay for a camera in instalments?', a: 'Pay in 4 interest-free instalments is available on products priced from $400 AUD. See the [financing page](/financing/).' },
      { q: 'Is the warranty Australian?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'video/monitors-recorders': {
    title: 'Camera Monitor & Recorder Shop — Buy Online',
    description: 'Shop a camera monitor or recorder from Atomos, SmallHD, Lilliput, Portkeys and Blackmagic Design. On-camera to studio sizes. AUD prices inc. GST.',
    h1: 'Camera Monitor & Recorder Range',
    intro: 'See focus, framing and exposure clearly with a camera monitor sized for your rig, or record higher-quality files with a monitor-recorder.',
    sections: [
      {
        heading: 'What size camera monitor should you buy?',
        paragraphs: [
          'A 5-inch model suits gimbals and small bodies, and a 7-inch model is easier to read on a tripod or shoulder rig. Larger screens work best for directors and clients. Bigger is clearer, but it adds weight, uses more power and needs a stronger mount.',
          'An external camera monitor also needs enough brightness for daylight. Field monitors for filming outdoors should be very bright or used with a sun hood from [Monitor Mounts & Accessories](/shop/video/monitor-mounts-accessories/).',
        ],
      },
      {
        heading: 'Do you need a monitor or a monitor-recorder?',
        paragraphs: [
          'Choose a plain monitor if your camera already records the format you want. Choose a monitor video recorder if you need better codecs, longer takes or a backup copy. Recorders cost more and need suitable media, so check which cards or drives each one accepts.',
          'The Atomos Shinobi 2, listed as Shinobi II, is a compact monitor for camera setups that record internally. The Atomos Shogun Ultra records as well. A Lilliput monitor is a practical choice when you need HDMI or SDI inputs on a tighter budget.',
        ],
      },
      {
        heading: 'Can a camera monitor work without cables?',
        paragraphs: [
          'Yes. A wireless monitor for camera use has a receiver built in, or connects to a separate transmitter kit. This keeps a director or focus puller free to move, but both units need power and a clear path between them. See [Rigs & Wireless Video](/shop/video/rigs-wireless-video/) for transmission systems.',
        ],
      },
    ],
    faq: [
      { q: 'How do I connect a camera monitor?', a: 'Use HDMI or SDI, depending on the outputs on your camera. Check whether the camera has a full-size, mini or micro HDMI port so you buy the right cable.' },
      { q: 'Is a camera monitor screen better than the built-in display?', a: 'Usually. It is larger, can be placed where you need it, and often adds focus peaking, false colour and waveforms.' },
      { q: 'What battery does a field monitor use?', a: 'Many use Sony NP-F style batteries, and larger ones may use V-mount. Check the plate included, as batteries are often sold separately.' },
      { q: 'Do you ship monitors Australia-wide?', a: 'Yes. We ship from Melbourne, and orders over $500 ship free.' },
    ],
  },

  'video/gimbals-tripods': {
    title: 'Gimbal for Camera, Tripod & Head Shop',
    description: 'Shop a gimbal for camera work, video tripods and fluid heads from DJI, Manfrotto, Benro, SmallRig and Sachtler. Genuine Australian stock, AUD inc. GST.',
    h1: 'Gimbal for Camera, Tripods & Heads',
    intro: 'Choose a gimbal for camera movement or a tripod for locked-off shots, with support from DJI, Manfrotto, Benro, SmallRig, Sachtler, Easyrig and OConnor.',
    sections: [
      {
        heading: 'How do you choose a gimbal for camera work?',
        paragraphs: [
          'Weigh your camera with its lens, battery and monitor, then choose a gimbal rated comfortably above that figure. Running near the limit strains the motors and shortens battery life. After payload, compare folded size, balancing locks and how easily you can switch to vertical shooting.',
          'A DJI gimbal from the RS series suits mirrorless and compact cinema bodies. The Mini models are lighter for travel, and the Pro models carry heavier rigs. A camera stabiliser will not smooth out every step, so practise walking softly.',
        ],
      },
      {
        heading: 'What makes a good video tripod?',
        paragraphs: [
          'Look for a fluid head, a levelling bowl or base, and legs that do not twist. A fluid tripod head gives smooth pans and tilts, which a photo ball head cannot do. Make sure its counterbalance range covers the weight of your camera and accessories.',
          'A tripod for videography should be heavier than one for hiking. A Benro tripod kit is often sold with a matched fluid head, and a SmallRig tripod is a sensible starting point for solo creators. If you want a Manfrotto tripod photography and video can share, look at its hybrid models.',
          'For stills-only support, see [Tripods & Flash](/shop/photography/tripods-flash/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a gimbal for camera use better than a tripod?', a: 'They do different jobs. A gimbal gives smooth movement, while a tripod gives steady, repeatable framing for interviews and long takes. Many crews carry both.' },
      { q: 'Can I use a phone on a camera gimbal?', a: 'It is better to use a phone model. See [Smartphone Gimbals](/shop/mobile/smartphone-gimbals/).' },
      { q: 'Will any fluid head fit my tripod legs?', a: 'No. Check whether the legs use a flat base or a bowl, and match the bowl size, such as 75mm or 100mm.' },
      { q: 'Can I get advice on payload?', a: 'Yes. Send your camera and lens list to our Melbourne team through the [contact page](/contact/).' },
    ],
  },

  'video/rigs-wireless-video': {
    title: 'Wireless HDMI Transmitter and Receiver Shop',
    description: 'Shop a wireless HDMI transmitter and receiver kit from Hollyland, Teradek or Accsoon, plus Tilta and SmallRig camera rigs. AUD prices inc. GST.',
    h1: 'Wireless HDMI Transmitter and Receiver Kits & Rigs',
    intro: 'Send a live picture across set with a wireless HDMI transmitter and receiver, then build the rig that carries it. Shop Hollyland, Teradek, Accsoon, Tilta, SmallRig and Manfrotto.',
    sections: [
      {
        heading: 'How do you choose a wireless video system?',
        paragraphs: [
          'Check four things: connections, range, delay and how many screens you need to feed. HDMI suits mirrorless cameras, and SDI suits cinema bodies. Low delay matters most for focus pullers. Quoted range is measured in open space, so expect less through walls and crowds.',
          'Every HDMI transmitter and receiver kit lists its inputs, outputs and resolution. Some let you add a second receiver, and some also send the picture to a phone or tablet app. An HDMI wireless transmitter receiver set is the simplest way to start, as both ends arrive matched.',
        ],
      },
      {
        heading: 'Is a wireless video transmitter the same as an HDMI extender?',
        paragraphs: [
          'No. An HDMI wireless extender is made for fixed rooms, such as sending a picture to a projector. A camera transmitter is smaller, battery powered and built for movement. Both remove a long cable, but only the camera version is meant to live on a rig.',
          'A wireless video signal transmitter adds weight and uses power, so plan mounting and batteries early. See [Batteries & Power](/shop/video/batteries-power/) and [Camera Cages & Plates](/shop/video/camera-cages-plates/).',
          'This range also includes shoulder rigs and tools. For building sites, an outdoor time lapse camera is in [Security Cameras](/shop/radio-security/security-cameras/). If you need a time lapse camera Australia wide, we ship from Melbourne. Shopping for SmallRig Australia stock? Its rigs, clamps and tool kits are here too.',
        ],
      },
    ],
    faq: [
      { q: 'Does a wireless HDMI transmitter and receiver need Wi-Fi?', a: 'Dedicated kits do not need an internet connection or router. The two units talk directly to each other.' },
      { q: 'Is there any delay with wireless video?', a: 'Yes, but professional kits keep it very low. App viewing on a phone normally has more delay than a dedicated receiver.' },
      { q: 'Can I connect one transmitter to several monitors?', a: 'Often, if the system supports multiple receivers. Check the product details for the maximum number.' },
      { q: 'Are these systems genuine Australian stock?', a: 'Yes. Theatricalz supplies genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'video/camera-cages-plates': {
    title: 'Camera Cage, Plate & Handle Shop — SmallRig',
    description: 'Shop a camera cage, quick release plate, top handle or magic arm from SmallRig, Tilta and Manfrotto. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Camera Cage, Plate & Mount Range',
    intro: 'Protect your body and add mounting points with a camera cage made for your model, then fit the plates, handles and arms that complete the rig.',
    sections: [
      {
        heading: 'How do you choose a camera cage?',
        paragraphs: [
          'Match the camera cage to your exact camera model first. A cage made for one version may block ports or buttons on the next. Then check that you can still reach the battery door, card slot and screen, and decide between a full cage and a lighter half cage.',
          'Buyers looking for SmallRig Australia stock will find cages for Sony, Canon and Panasonic bodies here. Tilta options suit larger builds with matching power and follow focus parts.',
        ],
      },
      {
        heading: 'Which accessories should you add first?',
        paragraphs: [
          'Start with a handle, a quick release plate and one arm for a monitor or light. These three make a small camera easier to hold, faster to move and simpler to monitor. Add rods and a matte box only when your lenses or filters call for them.',
          'A SmallRig top handle is useful for low angles, and a SmallRig magic arm positions a monitor or microphone. A Manfrotto quick release plate helps when your tripod already uses that system. Finish the build with a screen from [Monitors & Recorders](/shop/video/monitors-recorders/).',
        ],
      },
      {
        heading: 'What else can you mount outdoors?',
        paragraphs: [
          'Suction and clamp kits work as action camera mounts for cars, boats and windows. Clean the surface first, test the grip before you move, and always add a safety tether. You will also find brackets and solar power for an outdoor time lapse camera.',
        ],
      },
    ],
    faq: [
      { q: 'Is a camera cage worth it?', a: 'Yes, if you attach a monitor, microphone or light. A camera cage spreads the load across the body and gives you secure threads. For plain handheld stills, you may not need one.' },
      { q: 'Will a cage fit my camera with a battery grip?', a: 'Usually not, unless the listing says so. Most cages are shaped for the body alone.' },
      { q: 'What is a NATO rail or cold shoe?', a: 'Both are quick mounting points. A NATO rail holds handles that slide on and lock, while a cold shoe holds small lights and microphones.' },
      { q: 'Can I return a cage that does not fit?', a: 'Read our [returns page](/returns/) for the conditions, and ask us to confirm the fit before you order.' },
    ],
  },

  'video/filters-matte-boxes': {
    title: 'Digital Camera Filter & Matte Box Shop',
    description: 'Shop a digital camera filter, variable ND, polariser or matte box from NiSi, Haida, SmallRig, PolarPro and Tilta. Australian stock, AUD prices inc. GST.',
    h1: 'Digital Camera Filter & Matte Box Range',
    intro: 'Control light before it reaches the sensor. Choose a digital camera filter that screws onto the lens, a magnetic kit for speed, or a matte box for larger rigs.',
    sections: [
      {
        heading: 'Which filters do you need for video?',
        paragraphs: [
          'Start with a variable ND. It darkens the image so you can keep a wide aperture and a natural shutter speed in daylight. Most recommended ND filters for run-and-gun work cover 1 to 5 stops. Add a stronger fixed ND for bright beaches or snow.',
          'Polarising lens filters cut reflections from glass and water and deepen a blue sky. A mist filter softens highlights. For an ND filter, Polar Pro and NiSi are both stocked in this range.',
        ],
      },
      {
        heading: 'Are magnetic filters better than screw-in ones?',
        paragraphs: [
          'Magnetic filters are faster, and screw-in filters are simpler and slimmer. Magnetic ND kits let you add or remove strength in seconds, which helps when clouds move. Screw-in filters cost less to start with and suit one lens, but changing them mid-shoot is slow.',
          'The NiSi JetMag Pro system is a complete magnetic kit in a case. Measure your largest lens thread first, then use step-up rings so one set of filters for camera lenses covers them all.',
        ],
      },
      {
        heading: 'When should you use a matte box?',
        paragraphs: [
          'Use a matte box to block stray light and hold square filters on a rig. A SmallRig mattebox is a light option for small bodies. Larger kits attach to rods, take stacked filters and suit heavier cinema lenses, so allow for the extra weight at the front. Find rods and plates in [Camera Cages & Plates](/shop/video/camera-cages-plates/).',
        ],
      },
    ],
    faq: [
      { q: 'What size digital camera filter do I need?', a: 'Look for the ø symbol on the front of your lens. The number beside it, such as 67mm or 82mm, is the thread size.' },
      { q: 'Will a digital camera filter reduce image quality?', a: 'Good glass has very little effect. Very cheap filters can add a colour cast or soften the picture.' },
      { q: 'Can I stack two filters?', a: 'Yes, but stacking may darken the corners on wide lenses. Use the fewest filters you can.' },
      { q: 'Where are filters for still photography?', a: 'See [Photography Filters](/shop/photography/filters/) for landscape kits and round filters.' },
    ],
  },

  'video/monitor-mounts-accessories': {
    title: 'Monitor Bracket, Mount & Sun Hood Shop',
    description: 'Shop a monitor bracket, tilt mount or sun hood for on-camera screens from SmallRig, SmallHD, Atomos and Manfrotto. Genuine Australian stock, AUD inc. GST.',
    h1: 'Monitor Bracket, Mount & Hood Range',
    intro: 'Hold your screen at the right angle and keep glare off it. Choose a monitor bracket, tilt mount or sun hood for camera rigs, carts and tethered desks.',
    sections: [
      {
        heading: 'Which monitor bracket fits your setup?',
        paragraphs: [
          'Match the monitor bracket to the thread or plate on the back of your screen, then to the point where it attaches. Small on-camera screens use a quarter-inch thread, often with locating pins. Larger screens use a VESA plate. Check the weight rating before you tighten anything.',
          'Swivel and tilt mounts suit an external camera monitor on a cold shoe or cage. A SmallRig magic arm from [Camera Cages & Plates](/shop/video/camera-cages-plates/) reaches further, but a short mount holds steadier when you move.',
        ],
      },
      {
        heading: 'Do you need a sun hood?',
        paragraphs: [
          'Yes, if you film outside and struggle to judge exposure. A hood shades the glass, so you can see contrast without turning brightness to maximum. That also saves battery. Hoods are shaped for particular models, so check the listing against your screen before you order.',
          'Field monitors for filming in full sun benefit most. If yours is still hard to read, compare brighter camera monitors in [Monitors & Recorders](/shop/video/monitors-recorders/).',
        ],
      },
      {
        heading: 'How do you mount a screen safely?',
        paragraphs: [
          'Tighten the locking pins, keep the cable slack and test the joint before you walk. A mount that slowly drops can damage the HDMI port as well as the screen. On carts, use a clamp or plate made for the pole or rail size.',
          'Choosing the right monitor for camera rigs also means planning power. A battery bracket keeps weight behind the screen and frees up your cage.',
        ],
      },
    ],
    faq: [
      { q: 'Will a monitor bracket fit any screen?', a: 'No. Check the thread size, locating pins or VESA pattern, and compare the weight with the bracket rating.' },
      { q: 'Can I use a cold shoe mount for a 7-inch monitor?', a: 'Often, if the mount is rated for it. A heavier screen is safer on a cage thread or rail than on the camera hot shoe.' },
      { q: 'Do you sell a monitor bracket for desktop screens?', a: 'This range is for production screens. For desk and wall options, contact our Melbourne team and tell us your screen size.' },
      { q: 'How quickly are orders delivered?', a: 'Orders ship from Melbourne. See the [shipping page](/shipping/) for current delivery times.' },
    ],
  },

  'video/batteries-power': {
    title: 'Camera Battery Charger & V-Mount Shop',
    description: 'Shop a camera battery charger, V-mount battery or Canon and Sony packs from SmallRig, IDX, V-Gear and Jupio. Genuine Australian stock, AUD inc. GST.',
    h1: 'Camera Battery Charger & Power Range',
    intro: 'Keep filming all day with the right battery, plate and camera battery charger. Shop SmallRig, IDX, V-Gear, Sony, Canon, Tilta, Jupio and Powerex.',
    sections: [
      {
        heading: 'Which camera battery charger do you need?',
        paragraphs: [
          'Match the camera battery charger to the exact battery code printed on your pack. Codes such as NP-FZ100, LP-E6 and NP-F970 are not interchangeable. Then decide how many bays you need. Two bays suit a day out, and four bays suit a busy crew.',
          'There is no truly universal camera battery charger, so always check the supported list. If you need a Sony battery charger, look at the NP-FZ100 kits. A Sony NP-FZ100 charger kit with spare packs is often the simplest upgrade for an Alpha or FX body.',
          'For a Canon battery charger, see the SmallRig LP-E6NH dual kit. The Canon LP-E6P battery is sold as a single pack, so confirm your charger supports it.',
        ],
      },
      {
        heading: 'When should you move to V-mount power?',
        paragraphs: [
          'Move to V-mount when you need to run a camera, monitor and wireless transmitter from one source. V mount batteries hold far more energy than a small camera battery and often have USB-C and D-Tap outputs. You will need a plate that suits your rig.',
          'A SmallRig V mount battery in the mini size keeps weight down on handheld builds. IDX and V-Gear packs suit studio and broadcast kits. Fit the plate to a cage from [Camera Cages & Plates](/shop/video/camera-cages-plates/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I take camera batteries on a plane?', a: 'Spare lithium batteries must travel in cabin baggage with the terminals protected. Packs over 100Wh normally need airline approval, and packs over 160Wh are not allowed. Check with your airline first.' },
      { q: 'Can I leave a camera battery charger plugged in overnight?', a: 'It is safer not to. Charge on a hard surface, stay nearby, and unplug when the battery is full.' },
      { q: 'How should I store lithium batteries?', a: 'Store them partly charged in a cool, dry place. Stop using any pack that is swollen, damaged or unusually hot.' },
      { q: 'Are the batteries genuine?', a: 'Yes. We sell genuine Australian stock from each listed brand, with the local manufacturer warranty.' },
    ],
  },

  'video/drones-accessories': {
    title: 'Drones for Sale — Shop DJI Drones & Kits',
    description: 'Browse drones for sale from DJI, including Mini, Air, Mavic, Avata and Neo, plus batteries and cases. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Drones for Sale & Drone Accessories',
    intro: 'Compare drones for sale for travel, first flights, FPV and professional aerial work, with the batteries, controllers and cases to keep you flying.',
    sections: [
      {
        heading: 'Which drone should you buy?',
        paragraphs: [
          'Choose by size and purpose. Mini and Flip models are easy to carry, Air and Mavic models handle wind better and offer more lenses, and Avata models are made for FPV flying. Decide what you want to film, then compare flight time, camera and controller.',
          'All drones with camera gear in this range are ready for photos and video. The DJI Mini 5 Pro drone is a strong travel choice, and the Mavic 4 Pro suits paid aerial work. See DJI drones for sale as a base kit or a Fly More Combo with extra batteries.',
        ],
      },
      {
        heading: 'What is the best drone for beginners?',
        paragraphs: [
          'The best drone for beginners is small, has propeller guards or obstacle sensing, and can hover by itself. The DJI Neo and Flip are friendly first models. Start in an open space on a calm day, stay low and learn the return-to-home feature before flying further.',
          'If you spot a drone sale elsewhere, compare the controller, battery count and warranty, not only the price.',
        ],
      },
      {
        heading: 'What drone accessories are worth buying?',
        paragraphs: [
          'Buy a spare battery, spare propellers and a hard case first. Together they cover the most common reasons a day of flying ends early. ND filters help with smooth video in bright light. For bags and cases, see [Cases & Bags](/shop/cases-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'What are the rules for flying a drone in Australia?', a: 'CASA sets the drone Australia safety rules. Fly below 120 metres, keep the drone in sight, stay at least 30 metres from other people and avoid restricted airspace. Check the CASA website before every flight.' },
      { q: 'Do I need a licence to use a drone for work?', a: 'You may need to register the drone and hold an operator accreditation or licence, depending on its weight and the job. Confirm the current rules with CASA.' },
      { q: 'Do the drones for sale include a controller?', a: 'Some do and some are listed as drone only. Check the product name for the controller, such as DJI RC 2 or RC-N3.' },
      { q: 'Are these DJI drones Australian stock?', a: 'Yes. All drones for sale at Theatricalz are genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'video/action-360-cameras': {
    title: 'Action Camera Shop — Buy 360 & Insta360',
    description: 'Shop an action camera or 360 camera, including the Insta360 X5 and X4. Capture every angle and reframe later. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Action Camera & 360 Camera Range',
    intro: 'Film rides, dives and travel hands free. Choose an action camera that records in every direction, then pick your angle when you edit.',
    sections: [
      {
        heading: 'Should you buy a 360 or standard action camera?',
        paragraphs: [
          'Buy a 360 model if you want freedom to choose the shot later. Buy a standard action camera if you want simple files that are ready to share. A 360 action camera records all around you, so you never miss the moment, but editing takes an extra step.',
          'Both types are small, tough and easy to mount. GoPro and DJI Osmo action cameras sit beside the 360 cameras here, and pocket gimbal cameras are in [Cinema Cameras](/shop/video/cinema-cameras/).',
        ],
      },
      {
        heading: 'Which Insta360 camera is best for you?',
        paragraphs: [
          'Pick the newest model for low light and lens protection, or an earlier one to spend less. Each Insta360 camera here records a full sphere and hides the selfie stick when it is lined up correctly. Compare battery life, waterproof depth and what comes in the box.',
          'An Insta360 X5 bundle adds useful extras for a first trip. The Insta360 X4 8K 360 action camera still captures very detailed footage, and the X3 is a simpler way to begin.',
        ],
      },
      {
        heading: 'What accessories do you need?',
        paragraphs: [
          'Start with a fast memory card, a spare battery, a lens cap and the right mount. A 360 degree action camera has exposed lenses on both sides, so protection matters more than usual. Never set it down on its glass, and rinse it in fresh water after the beach.',
          'Clamps, suction cups and arms are in [Camera Cages & Plates](/shop/video/camera-cages-plates/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use an action camera underwater?', a: 'Many are waterproof to a stated depth. Check the rating for your model, close every door firmly, and use a dive case if you plan to go deeper.' },
      { q: 'Can a 360 camera make normal videos?', a: 'Yes. You choose the angle in the app or on a computer and export a standard wide or vertical video.' },
      { q: 'What memory card does an action camera need?', a: 'Use a fast microSD card from the maker\'s recommended list. Slow cards can stop a high-resolution recording.' },
      { q: 'Do you deliver Australia-wide?', a: 'Yes. Orders ship from Melbourne, and delivery is free on orders over $500.' },
    ],
  },

  'photography/mirrorless-cameras': {
    title: 'Mirrorless Cameras — Shop Sony, Canon & Fuji',
    description: 'Shop mirrorless cameras from Sony, Canon, Fujifilm, Panasonic and Sigma. Full frame, APS-C and Micro Four Thirds bodies. Australian stock, AUD inc. GST.',
    h1: 'Mirrorless Cameras & Digital Bodies',
    intro: 'Compare mirrorless cameras by sensor, size and budget, from first bodies to professional models, plus premium compacts from Sony, Fujifilm and Ricoh.',
    sections: [
      {
        heading: 'Which mirrorless cameras suit beginners?',
        paragraphs: [
          'Start with an APS-C body that feels comfortable and has simple menus. APS-C mirrorless cameras cost less than full frame, use smaller lenses and still give excellent results. Look for reliable autofocus, a flip screen if you film yourself, and a lens range you can grow into.',
          'A compact mirrorless camera such as the Fujifilm X-M5 or Sony ZV-E10 II is easy to carry every day. In the Canon mirrorless range, the EOS R50 twin lens kit covers most family and travel subjects.',
        ],
      },
      {
        heading: 'Is full frame worth the extra cost?',
        paragraphs: [
          'Yes, if you often shoot in low light, want softer backgrounds or sell your work. Full frame mirrorless cameras gather more light, but the lenses are usually larger and dearer. If you mostly share online or travel light, a smaller sensor may serve you better.',
          'The Sony A7 IV is a balanced choice for photo and video, and the Canon EOS R8 is one of the lighter full frame cameras here. The best mirrorless camera is the one whose lenses you can also afford.',
        ],
      },
      {
        heading: 'How do the main systems differ?',
        paragraphs: [
          'Sony and Canon have broad full-frame systems, Fujifilm focuses on APS-C and medium format, and Panasonic offers both L-Mount and Micro Four Thirds. Pick the system before the body, because lenses usually stay with you longer than any single camera you attach them to.',
          'A Fujifilm mirrorless camera suits people who enjoy physical dials, and the Fujifilm X-T5 is designed with stills in mind. Micro four thirds mirrorless cameras such as the Lumix G9 II keep long lenses small. Next, choose [Lenses](/shop/photography/lenses/).',
        ],
      },
    ],
    faq: [
      { q: 'Are mirrorless cameras better than DSLRs?', a: 'For most new buyers, yes. Mirrorless cameras are smaller, show the exposure in the viewfinder and receive most new lenses. DSLRs still offer long battery life and good used lenses.' },
      { q: 'Does "body only" include a lens?', a: 'No. Body only means the camera without a lens. Choose a kit if you need one to start shooting straight away.' },
      { q: 'Can I use my old lenses?', a: 'Often, with the right adapter. Autofocus and stabilisation may change, so check your exact lens and body first.' },
      { q: 'Is Pay in 4 available?', a: 'Yes, on products priced from $400 AUD. See the [financing page](/financing/).' },
    ],
  },

  'photography/lenses': {
    title: 'Camera Lens Shop — Sony, Canon, Fuji & Sigma',
    description: 'Shop your next camera lens from Sony, Canon, Fujifilm, Sigma, Tamron, Laowa and Panasonic. Primes, zooms, macro and wide angle. AUD prices inc. GST.',
    h1: 'Camera Lens Range',
    intro: 'Find a camera lens that matches your mount and the way you shoot, from fast portrait primes to travel zooms, macro and ultra-wide glass.',
    sections: [
      {
        heading: 'How do you choose a camera lens?',
        paragraphs: [
          'Check the mount first, then focal length, then aperture. The mount must match your body. Focal length sets how much fits in the frame. A lower f-number lets in more light and blurs the background more. Choose the camera lens that solves your most common problem first.',
          'Sony E lenses fit Alpha, ZV and FX bodies, and other brands make them too, so Sony camera lenses are only part of your choice. The Tamron 28-75mm f/2.8 G2 is an alternative to a Sony-branded standard zoom.',
        ],
      },
      {
        heading: 'Which lenses fit Canon, Fujifilm and L-Mount cameras?',
        paragraphs: [
          'Canon EOS R bodies use RF, Fujifilm X bodies use XF or XC, and Panasonic, Leica and Sigma share L-Mount. Never assume a lens fits because the brand matches, since many makers have more than one mount. The product name normally states the version you are buying.',
          'RF lenses include compact and professional options, and a Canon RF zoom lens such as the 24-105mm f/4 is a flexible first choice. Fujifilm lenses are split between X and GFX systems. L mount lenses suit Lumix S and Sigma bodies.',
        ],
      },
      {
        heading: 'What are the best wide angle lenses for?',
        paragraphs: [
          'Use a wide lens for landscapes, buildings, small rooms and night skies. The best wide angle lenses stay sharp in the corners and keep straight lines straight. For stars, look for f/2.8 or faster. For travel, a small wide zoom is more useful than one extreme focal length.',
          'Filming instead? See [Cinema Lenses](/shop/video/cinema-lenses/). Protect the front glass with something from [Filters](/shop/photography/filters/).',
        ],
      },
    ],
    faq: [
      { q: 'Which camera lens should I buy after the kit lens?', a: 'A fast 35mm or 50mm prime is a good second camera lens. It works in low light, blurs backgrounds and is usually small.' },
      { q: 'Is a prime or zoom better?', a: 'A prime is often smaller and brighter. A zoom is more flexible when you cannot move or change lenses.' },
      { q: 'Can I use a full-frame lens on an APS-C body?', a: 'Yes, if the mount matches. The view will look tighter, by about 1.5 times on most brands or 1.6 times on Canon.' },
      { q: 'Are the lenses Australian stock?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'photography/filters': {
    title: 'ND Filter, CPL & UV Filter Shop — Buy NiSi',
    description: 'Shop an ND filter, polariser, UV or mist filter from NiSi, Tiffen, Hoya and PolarPro. Screw-in and magnetic kits. Genuine Australian stock, AUD inc. GST.',
    h1: 'ND Filter, Polariser & UV Range',
    intro: 'Control light, reflections and highlights at the lens. Choose an ND filter for long exposures, a polariser for richer skies or a mist filter for a softer look.',
    sections: [
      {
        heading: 'What does an ND filter do?',
        paragraphs: [
          'An ND filter cuts the light entering your lens without changing colour. That lets you use a slow shutter to smooth water and clouds, or a wide aperture in bright sun. Strength is measured in stops, and each stop halves the light reaching the sensor.',
          'A 3-stop filter suits moving water, 6 stops suits seascapes, and 10 stops can blur clouds in daylight. A variable ND filter covers several strengths but can show uneven darkening on very wide lenses.',
        ],
      },
      {
        heading: 'Which filter type should you buy?',
        paragraphs: [
          'Buy a polariser first if you shoot landscapes, because its effect cannot be fully copied in editing. Add ND for motion blur. A camera lens UV filter is mainly protection for the front glass. Mist filters add glow around lights and soften skin a little.',
          'Polarising lens filters turn in their ring so you can adjust the effect. For portraits and night scenes, the Tiffen Black Pro Mist 1/8 style of diffusion is subtle, and this range has mist filters in several strengths.',
        ],
      },
      {
        heading: 'How do you find the right filter size?',
        paragraphs: [
          'Read the number beside the ø symbol on your lens. If it says 67, you need a 67mm ND or a larger one with a step-up ring. Buying for your widest lens and stepping up is usually cheaper than owning a set for every lens.',
          'Magnetic ND kits save time in the field, and the NiSi JetMag Pro range comes in several sizes. Hoya camera filters are a simple screw-in option. For matte boxes, see [Filters & Matte Boxes](/shop/video/filters-matte-boxes/).',
        ],
      },
    ],
    faq: [
      { q: 'Is an ND filter the same as a polariser?', a: 'No. An ND filter darkens everything evenly. A polariser reduces reflections and deepens skies, and also cuts a little light.' },
      { q: 'Do photography lens filters lower quality?', a: 'Good glass has almost no visible effect. Keep each camera filter clean, and avoid stacking several at once.' },
      { q: 'Can I photograph the sun with an ND filter?', a: 'Only with a purpose-made solar filter on the lens. Never look at the sun through an optical viewfinder, even with a filter fitted.' },
      { q: 'How should I clean a filter?', a: 'Blow off grit first, then wipe gently with a clean microfibre cloth. Cleaning kits are in [Camera Accessories](/shop/photography/camera-accessories/).' },
    ],
  },

  'photography/tripods-flash': {
    title: 'Camera Tripod & Flash Shop — Godox, Benro',
    description: 'Shop a camera tripod, monopod, flash or trigger from Manfrotto, Benro, Peak Design, Godox and Westcott. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Camera Tripod, Flash & Trigger Range',
    intro: 'Hold the frame steady and light it well. Choose a camera tripod for travel or studio, then add on-camera flash, portable strobes and wireless triggers.',
    sections: [
      {
        heading: 'Which camera tripod should you buy?',
        paragraphs: [
          'Choose a camera tripod by height, weight and load rating. It should reach eye level without fully raising the centre column, and hold more than your heaviest camera and lens. Fewer leg sections are quicker and stiffer, while more sections fold shorter for a backpack or suitcase.',
          'A carbon fiber tripod is lighter and absorbs vibration well, but costs more than aluminium. A lightweight tripod suits hiking, and heavier camera tripods suit studios and wind. A Benro tripod or Manfrotto 055 model is a solid all-rounder.',
        ],
      },
      {
        heading: 'What tripod head do you need?',
        paragraphs: [
          'Pick a ball head for speed, a geared or three-way head for precise framing, and a fluid head for video. The tripod head matters as much as the legs, because a weak one will droop with a heavy lens. Check the plate type matches your other gear.',
          'For moving shots and fluid heads, visit [Gimbals & Tripods](/shop/video/gimbals-tripods/).',
        ],
      },
      {
        heading: 'How do you choose a flash for camera use?',
        paragraphs: [
          'Match the flash to your camera brand, because automatic exposure depends on it. Compact models suit events and travel, round-head models give softer edges, and battery strobes suit location portraits. If you plan to use lights off the camera, choose a trigger from the same system.',
          'Shopping for a Sony camera flash? Westcott and Godox both make dedicated versions. A Godox flash for Sony, Canon or Fujifilm is named by brand, and a Godox flash trigger controls several lights at once.',
        ],
      },
    ],
    faq: [
      { q: 'Is a travel camera tripod stable enough?', a: 'Yes, for light bodies and normal lenses. Hang a bag from the centre hook in wind, and avoid extending the thinnest legs unless you need the height.' },
      { q: 'Can I take a camera tripod on a plane?', a: 'Usually in checked baggage. Cabin rules vary by airline, so confirm size and weight before you fly.' },
      { q: 'Will a Canon flash work on a Sony camera?', a: 'It may fire manually, but automatic exposure and high-speed sync normally will not work. Buy the version made for your brand.' },
      { q: 'Do you ship across Australia?', a: 'Yes. Orders ship from Melbourne, and delivery is free over $500.' },
    ],
  },

  'photography/camera-accessories': {
    title: 'Photography Accessories & Cleaning Kits Shop',
    description: 'Shop photography accessories including sensor cleaning kits, air blowers, chargers and camera backpacks. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Photography Accessories & Cleaning Kits',
    intro: 'Look after your gear with photography accessories that earn their place in the bag: cleaning kits, blowers, chargers, power and carrying gear.',
    sections: [
      {
        heading: 'Which photography accessories should you buy first?',
        paragraphs: [
          'Begin with a spare battery, a second memory card, a blower and a microfibre cloth. These low-cost items prevent the problems that most often end a shoot. Add a bag, a tripod and a flash as your work grows, and skip gadgets that solve problems you do not have.',
          'Useful camera accessories should work with the body you own now and the next one you plan to buy. For a camera battery charger, match the exact battery code, then compare more options in [Batteries & Power](/shop/video/batteries-power/).',
        ],
      },
      {
        heading: 'How do you clean a camera sensor safely?',
        paragraphs: [
          'Use a blower first, and only move to a wet swab if dust remains. Charge the battery fully, open the sensor cleaning mode and work somewhere still and clean. Swab once in each direction with light pressure, and never reuse a swab, because trapped grit can scratch.',
          'A camera sensor cleaning kit must match your sensor size: 24mm swabs for full frame, 16mm for APS-C and 12mm for Micro Four Thirds. Each image sensor cleaning kit from VSGO is labelled by format.',
          'If you feel unsure, ask a repair centre to do it. A sensor cleaning kit is simple to use, but mistakes can be expensive.',
        ],
      },
      {
        heading: 'What keeps lenses and bodies in good condition?',
        paragraphs: [
          'Keep them dry, dust free and padded. Blow away grit before wiping glass, change lenses with the body facing down, and let cold gear warm up inside a closed bag. A larger kit deserves a proper case, especially for flights and rough roads.',
          'See [Cases & Bags](/shop/cases-bags/) for backpacks and hard cases, and [Filters](/shop/photography/filters/) for front element protection.',
        ],
      },
    ],
    faq: [
      { q: 'How often should I clean my sensor?', a: 'Only when you see spots. Photograph a plain bright sky at f/16 and look for dark marks in the same place on each frame.' },
      { q: 'Can I use compressed air on a camera?', a: 'No. Canned air can spray cold liquid onto the sensor. Use a hand blower instead.' },
      { q: 'What photography accessories make good gifts?', a: 'Cleaning kits, air blowers and lens pens suit almost any camera, so they are safe choices when you do not know the exact model.' },
      { q: 'Can I return an accessory?', a: 'See our [returns page](/returns/) for conditions. Opened cleaning products may be treated differently, so ask first.' },
    ],
  },

  'lighting-studio/led-monolights': {
    title: 'LED Video Light Shop — Aputure, Godox & More',
    description: 'Shop an LED video light or monolight from Aputure, Nanlite, Godox and Amaran. Daylight, bi-colour and RGB. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'LED Video Light & Monolight Range',
    intro: 'Choose an LED video light with the power, colour and mount your set needs, from compact 60W heads to large fixtures by Aputure, Nanlite and Godox.',
    sections: [
      {
        heading: 'How powerful should an LED video light be?',
        paragraphs: [
          'For a seated interview, 60W to 150W is usually enough with the light close to the subject. Use 300W or more through a large softbox or to light a wider room. To compete with daylight, look at 600W and above, and check power supply and stand strength.',
          'The Aputure Storm 80c is a small colour head, and the Aputure Storm 400x runs from V-mount batteries on location. For bigger sets, compare the Aputure 700x with the Aputure 1200x.',
        ],
      },
      {
        heading: 'Do you need daylight, bi-colour or RGB?',
        paragraphs: [
          'Choose daylight for the most output per dollar, bi-colour for matching mixed rooms, and RGB for creative colour. Bi-colour is the most useful single video light for interviews and events, because you can match lamps or windows without gels. RGB costs more but replaces several colour tools.',
          'LED photography lights stay on, so what you see is what you capture. They are less powerful than flash for freezing fast movement.',
        ],
      },
      {
        heading: 'What do you need for a studio lighting kit?',
        paragraphs: [
          'Start with one key light, one softbox and one solid stand. Add a second, weaker source for fill or a hair light when you know what is missing. Good video lighting depends more on size and position than on owning many heads.',
          'Many video lights accept Bowens-style modifiers, but check each one. Continue with [Modifiers & Softboxes](/shop/lighting-studio/modifiers-softboxes/) and [Stands & Grip](/shop/lighting-studio/stands-grip/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use an LED video light for photography?', a: 'Yes. A steady source suits portraits, products and food. Use a tripod or raise ISO if the shutter speed becomes too slow.' },
      { q: 'Can an LED video light run on batteries?', a: 'Many can, often from V-mount packs. Large heads may need two batteries or mains power for full output.' },
      { q: 'What does CRI mean?', a: 'It is a score for how naturally a light shows colour. Look for 95 or higher for skin and products.' },
      { q: 'Are stands and softboxes included?', a: 'Usually not. Check the product details, as kits differ.' },
    ],
  },

  'lighting-studio/panel-tube-lights': {
    title: 'Photography Lights — Shop LED Panels & Tubes',
    description: 'Shop photography lights: soft LED panels, tube lights and pocket RGB fixtures from Nanlite, Aputure, Amaran and Godox. Australian stock, AUD inc. GST.',
    h1: 'Photography Lights: Panels & Tubes',
    intro: 'Slim, fast and easy to hide, these photography lights suit interviews, products, streaming and creative colour. Shop panels, tubes and pocket fixtures from Nanlite, Aputure and Godox.',
    sections: [
      {
        heading: 'Are panels or tubes better photography lights?',
        paragraphs: [
          'Panels are better for even, soft light on people and products. Tubes are better for accents, reflections and light that appears in the shot. LED panel lights usually need less setup than a monolight with a softbox, while LED tube lights fit into corners, cars and shelves.',
          'Many LED light panels are bi-colour or full RGB. Light tubes often run from an internal battery, so you can place them without a cable.',
        ],
      },
      {
        heading: 'What should you compare before buying?',
        paragraphs: [
          'Compare size, output, colour range and power options. A larger face gives softer light, so size often matters more than brightness for portraits. Check app or DMX control if you will use several fixtures together, and make sure the light can mount to the stand you already own.',
          'Flexible mats roll up for travel, and pocket lights are handy for background colour. Look for a high CRI score so skin tones look natural.',
        ],
      },
      {
        heading: 'How do you build a photography lighting kit?',
        paragraphs: [
          'Use one large panel as the main light, a reflector or smaller panel for fill, and a tube behind the subject for separation. That simple photography lighting kit covers interviews, portraits and most product work. Add colour last, once the main light on the face looks right.',
          'Multi-light sets are available if you want matching video lights in one case. For stronger output, see [LED Monolights](/shop/lighting-studio/led-monolights/). For supports, see [Stands & Grip](/shop/lighting-studio/stands-grip/).',
        ],
      },
    ],
    faq: [
      { q: 'How many photography lights do I need?', a: 'One is enough to learn with. Two photography lights give you control over shadows, and three let you light the background separately.' },
      { q: 'Will LED lights flicker on camera?', a: 'Quality film and photo fixtures are designed to avoid it. Test at your shutter speed, especially for slow motion.' },
      { q: 'Can I use these lights for live streaming?', a: 'Yes. A small bi-colour panel beside your screen works well. Keep it slightly above eye level.' },
      { q: 'Do tubes come with holders?', a: 'Some do. Check what is in the box, because clips and stands may be sold separately.' },
    ],
  },

  'lighting-studio/modifiers-softboxes': {
    title: 'Soft Box, Umbrella & Light Modifier Shop',
    description: 'Shop a soft box, lantern, umbrella, Fresnel or grid from Aputure, Nanlite, Westcott, Godox and Elinchrom. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Soft Box, Umbrella & Modifier Range',
    intro: 'Shape hard light into something flattering. Choose a soft box for portraits, a lantern for wide rooms or a Fresnel for a focused beam.',
    sections: [
      {
        heading: 'What size soft box should you buy?',
        paragraphs: [
          'Buy a 90cm soft box for head-and-shoulder shots and 120cm or larger for half-length portraits and interviews. A bigger source gives softer shadows when it is close. It also catches more wind and needs more floor space, so measure your room before choosing the largest one.',
          'Round and octagonal shapes make natural catchlights in the eyes. Rectangular boxes suit products and full-length poses.',
        ],
      },
      {
        heading: 'Will the modifier fit your light?',
        paragraphs: [
          'Check the mount before anything else. Bowens is common on LED heads and studio flash, but Elinchrom and some compact lights use their own fitting. Panel softboxes are made for one exact model. Also check the weight, because a heavy modifier can make a small light tilt.',
          'A Godox softbox with a Bowens mount fits many brands, not only Godox. If you need a softbox for Godox heads with a different fitting, buy the matching adapter ring.',
        ],
      },
      {
        heading: 'Which modifier gives which look?',
        paragraphs: [
          'A softbox light is soft and directional, a lantern spreads light around a room, and a grid narrows the spill. A light umbrella is quick and affordable but harder to control. A Fresnel makes a tighter, brighter beam that helps when the light has to sit further away.',
          'To build a softbox lighting kit, pair one box with a head from [LED Monolights](/shop/lighting-studio/led-monolights/) and a strong stand from [Stands & Grip](/shop/lighting-studio/stands-grip/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a soft box better than an umbrella?', a: 'A soft box gives more control, because light only leaves the front. An umbrella is faster to open and lights a wider area.' },
      { q: 'Do I need a grid for my soft box?', a: 'Use one when light spills onto the background. A grid keeps the softness on your subject and the wall darker.' },
      { q: 'How long does a softbox take to set up?', a: 'Quick-open designs take less than a minute with practice. Traditional rod models take longer but often pack smaller.' },
      { q: 'Can you help me check a mount?', a: 'Yes. Send your light model to our Melbourne team through the [contact page](/contact/).' },
    ],
  },

  'lighting-studio/stands-grip': {
    title: 'Lighting Stand, C-Stand & Grip Shop — Kupo',
    description: 'Shop a lighting stand, C-stand, boom arm or clamp from Kupo, Manfrotto, Avenger, Matthews and Westcott. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Lighting Stand, C-Stand & Grip Range',
    intro: 'Keep lights, flags and backgrounds exactly where you put them. Choose a lighting stand rated for your heaviest fixture, then add booms, clamps and wheels.',
    sections: [
      {
        heading: 'Which lighting stand should you buy?',
        paragraphs: [
          'Choose a lighting stand by load, height and footprint. The load rating must cover the light, the modifier and any battery hanging from it. Light stands with air cushioning lower gently if a lock slips, which protects your fixtures and fingers during a busy pack-down.',
          'A compact LED light stand is fine for small panels. Move to a heavy duty light stand or combo stand for big monolights and large softboxes. A tripod light stand folds smallest, so it suits travel.',
        ],
      },
      {
        heading: 'When do you need a C-stand?',
        paragraphs: [
          'Use a C-stand when you need strength in a tight space or want to hold a flag, reflector or small boom. Its staggered legs nest beside others and slide under furniture. It is heavier than a folding stand, so it suits studios, trucks and planned locations.',
          'A Kupo C stand with a sliding leg can sit level on stairs or uneven ground. Matthews and Avenger versions are available with a grip head and arm.',
        ],
      },
      {
        heading: 'How do you make a stand safe?',
        paragraphs: [
          'Put one leg under the load, add a sandbag and keep cables flat on the floor. Raise the thickest section first, and never hang a boom without a counterweight. Outdoors, treat a softbox like a sail and lower it whenever the wind picks up.',
          'Add a head from [LED Monolights](/shop/lighting-studio/led-monolights/) or a box from [Modifiers & Softboxes](/shop/lighting-studio/modifiers-softboxes/).',
        ],
      },
    ],
    faq: [
      { q: 'How tall should a lighting stand be?', a: 'About 2.5 to 3 metres suits most rooms. A taller lighting stand helps when the light must clear a standing person.' },
      { q: 'What is a 5/8-inch or baby pin?', a: 'It is the common mounting stud for lights and grip gear. Larger fixtures use a 28mm junior pin.' },
      { q: 'Can a light stand hold a camera?', a: 'It is not ideal. Most have no fine levelling and can twist, so use a tripod for cameras.' },
      { q: 'Do you deliver heavy stands?', a: 'Yes, Australia-wide from Melbourne. See the [shipping page](/shipping/) for details.' },
    ],
  },

  'audio-visual/switchers-routers-matrix': {
    title: 'HDMI Switch 4K, Video Switcher & Router Shop',
    description: 'Shop an HDMI switch 4K model, live video switcher, matrix or SDI router from Blackmagic Design, AVMATRIX, Roland and AJA. AUD prices inc. GST.',
    h1: 'HDMI Switch 4K, Video Switchers & Routers',
    intro: 'Change sources cleanly, whether you need an HDMI switch 4K screens can use or a production desk for live events. Shop Blackmagic Design, AVMATRIX, AJA, Roland, Atlona and HDFury.',
    sections: [
      {
        heading: 'Do you need a switch, a matrix or a router?',
        paragraphs: [
          'Use a switch to send one of several sources to one screen. Use a matrix to send any source to any of several screens. Use a router when you need many SDI inputs and outputs in a broadcast system. Count your sources and screens before comparing models.',
          'An HDMI switch box 4K rated at 60Hz suits meeting rooms and media rooms. An HDMI matrix switch such as an 8x8 model suits venues where each display shows something different.',
        ],
      },
      {
        heading: 'Which video switcher is best for live production?',
        paragraphs: [
          'Choose a video switcher with more inputs than you have cameras, so there is room for slides and playback. Then check whether you need HDMI, SDI or both. Built-in streaming, recording and multiview save extra boxes and make a small crew much faster on the day.',
          'A camera switcher from the Blackmagic ATEM SDI range is compact, while Constellation models suit larger shows. A video mixer switcher from Roland or AVMATRIX combines pictures and sound, and can act as a stream mixer for simple webcasts.',
          'An AV switcher for a classroom needs less: reliable auto-switching and a clear remote. For signal conversion, see [Converters & Mini Converters](/shop/audio-visual/converters-mini-converters/).',
        ],
      },
    ],
    faq: [
      { q: 'Will an HDMI switch 4K model reduce picture quality?', a: 'No, if it supports your full resolution, frame rate and HDR format. An HDMI switch 4K rating alone is not enough, so check for 60Hz if you need it.' },
      { q: 'Can I mix HDMI and SDI cameras?', a: 'Yes, with a switcher that has both inputs or with a converter for each HDMI camera.' },
      { q: 'What does ISO mean on an ATEM switcher?', a: 'It records each input as a separate file, as well as the finished program, so you can re-edit later.' },
      { q: 'Can you help plan a system?', a: 'Yes. Send your source and screen list to our Melbourne team through the [contact page](/contact/).' },
    ],
  },

  'audio-visual/capture-recording-streaming': {
    title: 'Video Capture Card, Recorder & Encoder Shop',
    description: 'Shop a video capture card, USB capture device, recorder or streaming encoder from AJA, AVMATRIX, Kiloview and Blackmagic. AUD prices inc. GST.',
    h1: 'Video Capture Card, Recorder & Encoder Range',
    intro: 'Bring cameras into a computer or straight to a stream. Choose a video capture card for editing and live software, or a standalone encoder that needs no computer.',
    sections: [
      {
        heading: 'Which video capture card do you need?',
        paragraphs: [
          'Choose by computer first, then by signal. A laptop needs USB or Thunderbolt, and a desktop can use an internal card. Next, match the input to your source, either HDMI or SDI, and check the highest resolution and frame rate. Buy for the signal you will use every week.',
          'A USB video capture card such as the AJA U-TAP HDMI is easy to move between machines. As an HDMI input capture card, it suits lectures, meetings and single-camera streams.',
        ],
      },
      {
        heading: 'When is an internal card better?',
        paragraphs: [
          'Choose an internal card when you need several channels, very low delay or long daily use. A PCIe capture card uses a slot inside a workstation, so check the slot size, bracket height and cooling. Confirm that your software supports the exact card before you order.',
          'The AJA Corvid family is a professional PCI Express capture card line for developers and broadcast systems. For a capture card PC gamers and small streamers can set up quickly, USB is simpler. For a 4K capture card, check whether the rating covers 30 or 60 frames per second.',
        ],
      },
      {
        heading: 'Do you need an encoder instead?',
        paragraphs: [
          'Use an encoder if you want to stream without a computer. It takes a camera or switcher feed and sends it straight to your platform over the network. That makes it more dependable for long events, while a capture card for streaming gives you more creative control in software.',
          'HDMI video capture and recording can also happen in the switcher. See [Switchers, Routers & Matrix](/shop/audio-visual/switchers-routers-matrix/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a video capture card work with any camera?', a: 'It works with cameras that send a clean HDMI or SDI picture. Check that menus and icons can be turned off on the output.' },
      { q: 'Why is there a delay on screen?', a: 'Every video capture device takes a moment to process the picture. Monitor from the camera or switcher when timing matters.' },
      { q: 'Can I record protected content?', a: 'No. Copy-protected sources normally will not capture. Only record material you have the right to use.' },
      { q: 'Is Pay in 4 available?', a: 'Yes, on products priced from $400 AUD. See the [financing page](/financing/).' },
    ],
  },

  'audio-visual/video-conferencing-cameras': {
    title: 'Video Conferencing Camera and Microphone Shop',
    description: 'Shop a video conferencing camera and microphone for any meeting room: Logitech Rally, MeetUp, HuddleCamHD, Sennheiser and AKG. AUD prices inc. GST.',
    h1: 'Video Conferencing Camera and Microphone Range',
    intro: 'Make remote guests feel like they are in the room. Pair a video conferencing camera and microphone to your room size, with systems from Logitech, HuddleCamHD, Lumens, Sennheiser and AKG.',
    sections: [
      {
        heading: 'Which system suits your meeting room?',
        paragraphs: [
          'Choose an all-in-one bar for small and medium rooms, and a modular system for large ones. A bar puts the camera, speaker and microphones in one unit below the screen. A modular kit places microphones along the table, so people at the far end are heard clearly.',
          'The Logitech Rally Bar Mini suits smaller spaces. The Logitech Rally Plus is built for larger rooms, with separate speakers and microphones. For desks and shared spaces, a portable conference cam connects over USB.',
        ],
      },
      {
        heading: 'How do you get clear sound?',
        paragraphs: [
          'Put microphones close to the people speaking and away from fans, projectors and paper. Sound matters more than picture in most meetings. One conference mic in the centre may cover a small table, but a long table usually needs two or more spread along its length.',
          'A Logitech Rally Mic Pod extends compatible Rally systems. Boundary microphones from Sennheiser and AKG sit flat and suit installed rooms.',
        ],
      },
      {
        heading: 'Will it work with your meeting software?',
        paragraphs: [
          'Most USB devices work as a standard camera and microphone in common meeting apps. If your workplace needs a certified device, check the maker\'s current list for your platform. When choosing a video conferencing camera for Teams rooms, confirm both the hardware model and the room controller.',
          'For studio-style cameras and webcams, see [Streaming & Podcasting](/shop/streaming-podcasting/). For screens and trolleys, see [Carts, Stands & Mounts](/shop/audio-visual/carts-stands-mounts/).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a separate video conferencing camera and microphone?', a: 'Not in a small room, where an all-in-one bar is easier. Larger rooms sound better with separate table or ceiling microphones.' },
      { q: 'What is a PTZ camera?', a: 'PTZ means pan, tilt and zoom. The camera moves by remote or automatic tracking, which helps when a presenter walks around.' },
      { q: 'How high should the camera be?', a: 'As close to eye level as possible, usually just above or below the main screen.' },
      { q: 'Can you quote for several rooms?', a: 'Yes. Contact our Melbourne team with room sizes, seat numbers and the meeting software you use.' },
    ],
  },

  'audio-visual/pa-speakers-amplifiers': {
    title: 'Powered Speakers & PA Amp Shop — JBL, Mackie',
    description: 'Shop powered speakers and PA amps for venues, schools and events: JBL, Mackie, LD Systems, Yamaha and dB Technologies. Australian stock, AUD inc. GST.',
    h1: 'Powered Speakers & PA Amplifiers',
    intro: 'Choose powered speakers for quick setup, or match an amplifier to passive cabinets in a fixed venue. Shop JBL, Mackie, LD Systems, Yamaha, dB Technologies and Parallel Audio.',
    sections: [
      {
        heading: 'Should you buy powered or passive speakers?',
        paragraphs: [
          'Buy powered speakers for portable use and passive ones for fixed installs. Powered models have the amplifier inside, so setup is one power lead and one signal cable each. Passive models need a separate amplifier, but keep power and controls in one rack, which suits ceilings and walls.',
          'JBL PA speakers in the EON700 series and Mackie speakers in the Thump range are powered. Yamaha PA speakers in the CHR series are passive and pair with a PX power amplifier.',
        ],
      },
      {
        heading: 'How do you match an amplifier to speakers?',
        paragraphs: [
          'Match impedance first, then power. The PA amp must be rated for the total load in ohms, and its output should suit the continuous rating of the speakers. A PA system amplifier that is too small can distort and cause damage, just as one that is far too large can.',
          'If you are unsure, active PA speakers remove the guesswork because the maker has already matched the parts.',
        ],
      },
      {
        heading: 'What size system do you need?',
        paragraphs: [
          'Plan for the audience, the room and the type of sound. Speech needs clarity, and music needs more low end. A single portable PA speaker can cover a small function, while a pair on stands suits a hall. Add a powered sub when you play recorded music or have drums.',
          'LD Systems also makes slim column models that look tidy at weddings and conferences. More portable options are in [Column & Portable PA](/shop/dj-live-sound/column-portable-pa/), and mixers are in [Live Mixers](/shop/dj-live-sound/live-mixers/).',
        ],
      },
    ],
    faq: [
      { q: 'Are powered speakers good for speeches?', a: 'Yes. In a small room, one speaker with a microphone input may be enough. Larger or noisy rooms need two powered speakers.' },
      { q: 'Can I run a PA from a battery?', a: 'Yes. Several portable models here have built-in batteries. Check the run time at the volume you expect to use.' },
      { q: 'How do I avoid feedback?', a: 'Keep powered speakers in front of the microphones, stand close to the microphone and turn down any channel you are not using.' },
      { q: 'Do you ship heavy speakers?', a: 'Yes, Australia-wide from Melbourne. See the [shipping page](/shipping/).' },
    ],
  },

  'audio-visual/projectors-digital-signage': {
    title: 'Laser Projector & Signage Player Shop',
    description: 'Shop a laser projector from Optoma or a 4K digital signage media player from BrightSign for venues, retail and events. Australian stock, AUD inc. GST.',
    h1: 'Laser Projector & Signage Player Range',
    intro: 'Fill a wall with an Optoma laser projector, or run commercial screens all day with a dedicated BrightSign player.',
    sections: [
      {
        heading: 'What do you need for digital signage?',
        paragraphs: [
          'You need a screen or projector, a media player, your content and a way to update it. A dedicated player is more reliable than a laptop because it starts by itself and is built to run all day. Plan power and network points before you mount anything.',
          'This range covers players and projection, not screens, so tell us your screen model if you want a compatibility check. For most commercial digital signage, one player drives one display.',
        ],
      },
      {
        heading: 'Which digital signage media player should you choose?',
        paragraphs: [
          'Choose by content type and connections. Simple looping video needs less power than interactive pages, live data or several video zones. If you want a digital signage player for BrightSign content you already use, stay with the same family so your files, settings and publishing steps carry over.',
          'The HD series suits everyday signs, the XD series handles richer content, and the XT series is made for demanding installs.',
        ],
      },
      {
        heading: 'How do you choose a laser projector?',
        paragraphs: [
          'Measure the distance to the wall and the light in the room. A laser projector needs no lamp changes and keeps its brightness well, so it suits long hours. Bright rooms need more lumens. The throw ratio tells you how wide the picture will be from a set distance.',
          'An ultra short throw projector such as the Optoma ZU500USTe sits very close to the wall, which reduces shadows. A standard short throw projector sits a little further back. Compare Optoma projectors here, then add a stand from [Carts, Stands & Mounts](/shop/audio-visual/carts-stands-mounts/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a normal TV for digital signage?', a: 'You can for light use, but a commercial screen is made for longer hours. Check the TV warranty, as business use may not be covered.' },
      { q: 'Does a signage player need the internet?', a: 'Not always. Many can play from local storage. A network connection makes remote updates easier.' },
      { q: 'How bright should a laser projector be?', a: 'About 4,000 to 5,000 lumens suits many meeting rooms with some light. Large or sunny spaces need more.' },
      { q: 'Are these products covered in Australia?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'audio-visual/carts-stands-mounts': {
    title: 'AV Cart, Monitor Mount & Projector Stand Shop',
    description: 'Shop an AV cart, camera cart, VESA monitor mount or projector stand from SmallRig, Tilta, SHAPE and Gravity. Genuine Australian stock, AUD inc. GST.',
    h1: 'AV Cart, Stand & Monitor Mount Range',
    intro: 'Move screens, cameras and gear safely. Choose an AV cart for the studio, school or set, then add the mounts that hold everything in place.',
    sections: [
      {
        heading: 'Which AV cart should you buy?',
        paragraphs: [
          'Choose an AV cart by load, wheel size and how it packs. Large air-filled wheels roll better over cables and rough ground, while small castors suit smooth floors. Check the shelf size against your biggest monitor or case, and make sure the folded cart fits your vehicle.',
          'A SmallRig cart is a lighter choice for small crews. The Tilta Boulder range suits heavier camera builds, and an equipment trolley from Gravity is handy for venues and load-ins.',
        ],
      },
      {
        heading: 'How do you choose a monitor mount?',
        paragraphs: [
          'Read the VESA pattern on the back of the screen, such as 75 x 75mm or 100 x 100mm, then check its weight. Next, decide what it will attach to. A VESA monitor mount can fit a tripod, C-stand, baby pin or cart post, and each one needs a different base.',
          'If your search is for a monitor mount, VESA size is the first detail to confirm. A monitor mount arm lets you tilt and swing the screen, but needs a stable, weighted stand. Smaller on-camera options are in [Monitor Mounts & Accessories](/shop/video/monitor-mounts-accessories/).',
        ],
      },
      {
        heading: 'What makes a good projector stand?',
        paragraphs: [
          'A good projector stand has a flat, locking plate and legs that do not wobble when someone walks past. Set it as low as the picture allows, tape down the power lead and keep the vents clear. Check the weight limit, because light stands only suit compact projectors.',
          'Match it to a projector from [Projectors & Digital Signage](/shop/audio-visual/projectors-digital-signage/).',
        ],
      },
    ],
    faq: [
      { q: 'Can an AV cart hold a television?', a: 'Only if it has a VESA post and a load rating for that screen. A tall display on a narrow cart can tip, so check both.' },
      { q: 'Do camera carts fold?', a: 'Many do. Compare the folded size and the weight without accessories.' },
      { q: 'How do I stop a cart from rolling?', a: 'Lock every wheel, park across a slope rather than facing down it, and use wedges on uneven ground.' },
      { q: 'Are accessories included?', a: 'Kits vary. Check the product details for shelves, posts and mounts before you order.' },
    ],
  },

  'cables-connectors/video-cables': {
    title: 'Video Cables Shop — HDMI, SDI & BNC Leads',
    description: 'Shop video cables for cameras, monitors and installs: HDMI, micro HDMI, 12G-SDI and BNC from Kondor Blue, Canare, SmallRig and RODE. AUD inc. GST.',
    h1: 'Video Cables: HDMI, SDI & BNC',
    intro: 'Get a clean picture from camera to screen. Shop video cables in short, coiled, standard and long lengths from Kondor Blue, Canare, RODE, SmallRig, Hosa and Blackmagic Design.',
    sections: [
      {
        heading: 'Which video cables do you need?',
        paragraphs: [
          'Match the connector at each end, then the speed, then the length. Cameras may use full, mini or micro HDMI, and broadcast gear uses SDI on BNC. For 4K at 60 frames, choose HDMI rated for 18Gbps or more, or SDI rated for 12G. Keep runs as short as practical.',
          'A thin video cable is easier on a gimbal, but a thicker one lasts longer on set.',
        ],
      },
      {
        heading: 'What length should you buy?',
        paragraphs: [
          'Buy just enough length to avoid strain, plus a little slack. A short HDMI cable of 20 to 50cm keeps a camera rig tidy. For a desk, 1.5 to 2 metres is common. Over about 10 metres, use fibre optic HDMI or SDI, because standard HDMI can drop out.',
          'An HDMI cable for computer monitor use should support the full resolution and refresh rate of the screen. If the picture flickers, try another monitor HDMI cable before you blame the display.',
        ],
      },
      {
        heading: 'Can you use USB-C for video?',
        paragraphs: [
          'Yes, when both devices support video over that port. Many charging leads carry power and slow data only. Look for a USB C cable video devices can use, such as one marked Thunderbolt or listed for display output, and check the port on your computer or camera too.',
          'Thunderbolt and USB leads are in [Power & Data Cables](/shop/cables-connectors/power-data-cables/). Couplers and plugs are in [Adapters & Connectors](/shop/cables-connectors/adapters-connectors/).',
        ],
      },
    ],
    faq: [
      { q: 'Are expensive video cables better?', a: 'Not for picture quality if both are rated for the signal. Better video cables usually offer stronger plugs, shielding and flexibility.' },
      { q: 'Is SDI better than HDMI?', a: 'SDI locks in place and runs further, so it suits sets and venues. HDMI is common on smaller cameras and screens.' },
      { q: 'What is the difference between micro and mini HDMI?', a: 'Micro is the smaller plug and is found on many mirrorless cameras. Mini is slightly larger. They are not interchangeable.' },
      { q: 'Do you deliver Australia-wide?', a: 'Yes. Orders ship from Melbourne, and delivery is free over $500.' },
    ],
  },

  'cables-connectors/audio-cables': {
    title: 'Audio Cables Shop — XLR, RCA, Jack & Speakon',
    description: 'Shop audio cables for studio, stage and camera: XLR, 3.5mm, 6.35mm jack, RCA and speakON from Hosa, Titan, Canare and RODE. AUD prices inc. GST.',
    h1: 'Audio Cables: XLR, RCA & Jack',
    intro: 'Connect microphones, instruments, mixers and speakers without hum or guesswork. Shop audio cables by Hosa, Titan, Kondor Blue, RODE, Mammoth and Canare.',
    sections: [
      {
        heading: 'Which audio cables do you need?',
        paragraphs: [
          'Check the socket on each device, then whether the signal is balanced. An XLR audio cable suits microphones and long runs because it rejects noise. A jack lead suits instruments. RCA suits turntables and home equipment. Use a speaker cable, never an instrument lead, between an amplifier and a passive speaker.',
          'Looking for an audio cable Australia wide delivery covers? We ship every type here from Melbourne.',
        ],
      },
      {
        heading: 'How do you connect a phone or laptop?',
        paragraphs: [
          'Use a 3.5 mm audio to RCA cable for a home amplifier or DJ mixer, and a 3.5mm to dual jack lead for a studio mixer. Turn the volume down before plugging in. If your phone has no headphone socket, add the correct USB-C or Lightning audio adapter first.',
          'A 3.5 mm audio jack cable with two insulating bands on the plug carries stereo, and one with three bands also carries a microphone. A stereo audio cable will not turn a mono source into stereo.',
        ],
      },
      {
        heading: 'What cable should you use for PA speakers?',
        paragraphs: [
          'Use XLR for powered speakers and a locking speaker lead for passive ones. A speakON connector cable twists into place, handles high power and is hard to pull out by accident. Choose thicker wire for long runs, because thin wire wastes power as heat.',
          'An RCA cable for audio should stay short, as it is unbalanced and can pick up hum. Speakers and amps are in [PA Speakers & Amplifiers](/shop/audio-visual/pa-speakers-amplifiers/).',
        ],
      },
    ],
    faq: [
      { q: 'Do audio cables affect sound quality?', a: 'Working audio cables of the right type sound very similar. Good shielding, strong plugs and the correct wiring prevent noise and failures.' },
      { q: 'What is the difference between TS and TRS?', a: 'A TS plug has one insulating band and carries a mono, unbalanced signal. A TRS plug has two bands and carries balanced mono or unbalanced stereo.' },
      { q: 'How long can an XLR cable be?', a: 'Balanced microphone runs of 50 metres or more are common on stage with good cable.' },
      { q: 'How should I store cables?', a: 'Coil them loosely, tie them with a soft strap and avoid wrapping them tightly around your elbow.' },
    ],
  },

  'cables-connectors/power-data-cables': {
    title: 'Power and Data Cables — Shop USB-C & D-Tap',
    description: 'Shop power and data cables: USB-C, Thunderbolt 4, USB-A, Lightning, D-Tap and powerCON from Kondor Blue, SmallRig and Tether Tools. AUD inc. GST.',
    h1: 'Power and Data Cables: USB-C, D-Tap & More',
    intro: 'Charge, tether and transfer without dropouts. Shop power and data cables for cameras, drives, phones and lights by Kondor Blue, SmallRig, Tether Tools, RODE and ZGCINE.',
    sections: [
      {
        heading: 'Which USB cable do you need?',
        paragraphs: [
          'Match both plugs, then check the speed and power rating. Two leads can look the same and perform very differently. A USB-C to USB C cable may support charging only, fast data or full Thunderbolt. For external drives and tethering, look for a stated data speed, not only a wattage.',
          'A USB-A to USB Type-C cable connects newer devices to older computers and chargers. It will not carry the fastest charging or video, so use C-to-C where both ports allow it.',
        ],
      },
      {
        heading: 'How long can a USB cable be?',
        paragraphs: [
          'Shorter is safer for fast data. High-speed passive leads are often two metres or less, while longer runs need active electronics. A 2 meter USB C cable suits most desks and tethering setups. For longer tethering runs, use an active extension made for the job.',
          'If you need a 10m USB C cable for a meeting room camera, we list a Logitech USB-C to USB-A model in [Video Conferencing & Cameras](/shop/audio-visual/video-conferencing-cameras/).',
        ],
      },
      {
        heading: 'What should you know about D-Tap and Lightning?',
        paragraphs: [
          'D-Tap takes power from a V-mount battery to run monitors, cameras and transmitters. Check the voltage and plug for your exact device, because the wrong lead can damage it. Check the maker\'s instructions before you connect or disconnect a lead while the gear is powered.',
          'We do not list the Apple USB C to Lightning cable 1m version, but RODE offers 30cm and 1.5m lengths. Batteries are in [Batteries & Power](/shop/video/batteries-power/).',
        ],
      },
    ],
    faq: [
      { q: 'Can all power and data cables fast charge?', a: 'No. The charger, device and lead must all support the same power level. Check the wattage before you buy.' },
      { q: 'What is a dummy battery cable?', a: 'It fits the battery slot and feeds the camera from a larger battery or USB power bank, which is useful for long recordings.' },
      { q: 'Is Thunderbolt 4 the same as USB-C?', a: 'They share the same plug shape. Thunderbolt 4 guarantees higher speed and display support.' },
      { q: 'Can I make or repair a mains lead myself?', a: 'No. In Australia, mains wiring work should be done by a licensed electrician. Buy a ready-made, compliant lead.' },
    ],
  },

  'cables-connectors/adapters-connectors': {
    title: 'HDMI Adapter, XLR & BNC Connector Shop',
    description: 'Shop an HDMI adapter, XLR plug, BNC connector or audio coupler from Neutrik, Canare, Hosa and more. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'HDMI Adapter, XLR & BNC Connector Range',
    intro: 'Solve the last connection with the right HDMI adapter, audio coupler or solder-on plug. Shop Neutrik, Canare, Hosa, SmallRig, Manfrotto and RODE.',
    sections: [
      {
        heading: 'Which HDMI adapter do you need?',
        paragraphs: [
          'First check whether you are changing the plug shape or the signal type. A mini-to-full HDMI adapter only changes the shape, so it is simple and needs no power. Changing HDMI to SDI, VGA or USB needs a powered converter, because the signal itself is different.',
          'Couplers join two leads but add a weak point, so one longer lead is better for permanent setups. Signal converters are in [Converters & Mini Converters](/shop/audio-visual/converters-mini-converters/).',
        ],
      },
      {
        heading: 'Which audio connectors are the most useful?',
        paragraphs: [
          'Keep an XLR plug, a jack adapter and an RCA adapter in your kit. An audio adapter such as XLR to jack can save a show, though it will not fix a level mismatch. The 3 pin connector used on microphones is XLR, and it is sold as male and female.',
          'An RCA cable connector is common on turntables, mixers and home systems. For PA speakers, a Neutrik plug lets you build or repair a speakON connector cable to the length you need.',
        ],
      },
      {
        heading: 'What are BNC connectors used for?',
        paragraphs: [
          'BNC is the locking plug used for SDI video, timecode and word clock. Crimp plugs are made for one exact cable type, so match the plug to the cable number and use the correct crimp tool. Use 75 ohm parts for video and check the rating for 12G signals.',
          'Coaxial connectors and adapters are listed with boots in several colours, which makes large racks easier to label. For finished leads, see [Video Cables](/shop/cables-connectors/video-cables/).',
        ],
      },
    ],
    faq: [
      { q: 'Does an HDMI adapter reduce quality?', a: 'A simple HDMI adapter should not change the picture if it is rated for your resolution. Extra joins can cause dropouts on long runs.' },
      { q: 'Can I solder XLR plugs myself?', a: 'Yes. Low-voltage audio plugs are a common first soldering job. Note the pin numbers before you begin.' },
      { q: 'Do AV connectors and adapters come in packs?', a: 'Some do. Check the product name for a pair or pack quantity.' },
      { q: 'Can I return opened connectors?', a: 'Read our [returns page](/returns/) for the conditions, and ask us to confirm the part before you order.' },
    ],
  },

  'cases-bags/hard-cases': {
    title: 'Hard Case Shop — Buy Pelican, Nanuk & HPRC',
    description: 'Shop a hard case for cameras, drones and audio gear from Pelican, Nanuk, HPRC and Tenba. Foam and divider options. Australian stock, AUD inc. GST.',
    h1: 'Hard Case Range for Cameras & Gear',
    intro: 'Protect expensive gear on flights, boats and work sites with a hard case that seals tight and holds everything still. Shop Pelican, Nanuk, HPRC and Tenba.',
    sections: [
      {
        heading: 'How do you choose a hard case?',
        paragraphs: [
          'Measure your gear first, then compare inside dimensions, not outside ones. Leave two to three centimetres of padding on every side. Next, decide between foam and dividers. A hard case with foam holds one fixed kit very securely, while padded dividers are better if your kit changes often.',
          'A camera hard case should also suit how you travel. The Pelican 1510 is a well-known cabin-size option, but every airline sets its own limits, so check them before you fly.',
        ],
      },
      {
        heading: 'Which case brand is right for you?',
        paragraphs: [
          'Choose by weight, lid layout and accessories. A classic Pelican hard case is very tough, and the Pelican Air case range is lighter for the same space. Searching for Nanuk Australia stock? The models here include photo kits with dividers. HPRC offers several shapes made for specific drones.',
          'Some buyers still say Peli case, which is the name the brand uses in Europe.',
        ],
      },
      {
        heading: 'How waterproof is a hard case?',
        paragraphs: [
          'A sealed waterproof hard case can keep out rain, dust and short dunkings when the latches are closed and the seal is clean. Check the rating on the exact model. Open the pressure valve after a flight if the lid feels stuck, and wipe sand from the seal.',
          'For rolling models, see [Wheeled Cases](/shop/cases-bags/wheeled-cases/). For daily carry, see [Camera Backpacks](/shop/cases-bags/camera-backpacks/).',
        ],
      },
    ],
    faq: [
      { q: 'Is foam or dividers better in a hard case?', a: 'Foam gives the firmest hold for a kit that never changes. Dividers are easier to rearrange and hold more small items.' },
      { q: 'Can I take a hard case as cabin baggage?', a: 'Some sizes fit many airlines, but weight limits can be strict. Check both the outside size and the packed weight.' },
      { q: 'Will a protective case stop theft?', a: 'A protective case with padlock points slows a thief down, but never leave it unattended. Keep a list of serial numbers.' },
      { q: 'Do you ship cases across Australia?', a: 'Yes. Orders ship from Melbourne, and delivery is free over $500.' },
    ],
  },

  'cases-bags/wheeled-cases': {
    title: 'Hard Case With Wheels & Roller Bag Shop',
    description: 'Shop a hard case with wheels or camera roller bag from Pelican, Think Tank, Tenba and HPRC. Carry-on and check-in sizes. AUD prices inc. GST.',
    h1: 'Hard Case With Wheels & Roller Bags',
    intro: 'Save your back and move faster. Choose a hard case with wheels for rough handling, or a lighter roller bag for airports, weddings and studio days.',
    sections: [
      {
        heading: 'Should you buy a hard case with wheels or a roller bag?',
        paragraphs: [
          'Buy a hard case with wheels when gear will be checked in, stacked or left in the weather. Buy a soft roller when it stays with you and weight matters. Hard shells protect better, while soft rollers open faster, look less obvious and hold laptops and papers neatly.',
          'Think Tank and Tenba focus on soft rollers. Pelican and HPRC focus on sealed shells.',
        ],
      },
      {
        heading: 'What size suits air travel?',
        paragraphs: [
          'Match the case to the way you fly. Cabin sizes keep fragile gear with you, and larger cases go in the hold. Always weigh the packed case, because camera gear reaches airline limits quickly. A few kilograms saved on the case can mean another lens in the bag.',
          'For hard case carry on luggage, compare outside dimensions, including the wheels and handle. The Pelican 1615 is a check-in size with dividers, and the Pelican 1595 is a long, shallow shape for bigger rigs.',
        ],
      },
      {
        heading: 'What should you check before buying?',
        paragraphs: [
          'Look at the wheels, the handle and the interior. A travel case on wheels needs replaceable wheels if you work on gravel, a handle that locks without wobbling, and dividers that stop heavy items sliding. Pack the heaviest gear near the wheels so the case stays upright.',
          'A wheeled hard case is heavier than one without wheels. If you mostly drive, compare [Hard Cases](/shop/cases-bags/hard-cases/) as well.',
        ],
      },
    ],
    faq: [
      { q: 'Can a hard case with wheels be used on stairs?', a: 'Yes, but lift it where you can. Dragging a loaded case up steps wears the wheels and shakes the contents.' },
      { q: 'Can I check in lithium batteries?', a: 'Spare lithium batteries must go in the cabin, not the hold. Protect the terminals and check your airline rules.' },
      { q: 'Are TSA locks needed in Australia?', a: 'Not for domestic flights. They help on trips to the United States, where officers may open bags.' },
      { q: 'Can I pay in instalments?', a: 'Pay in 4 is available on products priced from $400 AUD. See the [financing page](/financing/).' },
    ],
  },

  'cases-bags/camera-backpacks': {
    title: 'Camera Backpack Shop — Peak Design, Lowepro',
    description: 'Shop a camera backpack from Peak Design, Think Tank, PGYTECH, Tenba, Lowepro and Shimoda. Travel, hiking and daily sizes. AUD prices inc. GST.',
    h1: 'Camera Backpack Range',
    intro: 'Carry more with less strain. Find a camera backpack for commuting, hiking or full travel days, with safe access to the gear you use most.',
    sections: [
      {
        heading: 'What size camera backpack do you need?',
        paragraphs: [
          'Choose by the gear you carry on a normal day, not your full collection. About 15 to 20 litres suits one body and two lenses. Around 30 litres adds a laptop and jacket. For trips, 40 litres or more leaves room for clothes, but can feel bulky in town.',
          'The Peak Design Everyday Backpack 30L is a daily all-rounder. The Peak Design Travel Backpack 45L uses separate camera cubes, so check whether you need to add one.',
        ],
      },
      {
        heading: 'What makes the best camera backpack for travel?',
        paragraphs: [
          'The best camera backpack fits your back, opens quickly and does not advertise what is inside. For camera backpack travel days, look for a waist strap, side access and a luggage pass-through. Rear-opening designs are safer in crowds and keep the harness clean on wet ground.',
          'A PGYTECH camera bag offers quick side access, and a camera backpack Lowepro makes for wildlife can hold longer lenses. Shimoda focuses on adventure harnesses.',
        ],
      },
      {
        heading: 'Which bag suits a mirrorless kit?',
        paragraphs: [
          'Pick a slimmer bag with shallow dividers so small lenses do not rattle. A mirrorless camera backpack can be lighter and narrower than one made for DSLRs. Check that the laptop sleeve fits your computer, because compact bags often stop at 13 or 14 inches.',
          'A Vanguard camera backpack is another option for daily work and birding. If you carry very little, try [Shoulder & Sling Bags](/shop/cases-bags/shoulder-sling-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'Are camera backpacks waterproof?', a: 'Most camera backpacks resist light rain, and many include or accept a rain cover. For heavy water, use a sealed [hard case](/shop/cases-bags/hard-cases/).' },
      { q: 'Will a camera backpack fit under a plane seat?', a: 'Smaller ones often do. Check the dimensions against your airline, and keep the bag slightly under-filled.' },
      { q: 'Can I carry a tripod on it?', a: 'Usually on the side or front with straps. Balance the weight with a water bottle or lens on the other side.' },
      { q: 'Can I return a bag?', a: 'Read our [returns page](/returns/) for the conditions, and keep the tags on while you test the fit indoors.' },
    ],
  },

  'cases-bags/shoulder-sling-bags': {
    title: 'Camera Shoulder Bag & Sling Shop — Buy Now',
    description: 'Shop a camera shoulder bag, sling, messenger or pouch from Peak Design, Think Tank, Shimoda, Tenba and Manfrotto. AUD prices inc. GST.',
    h1: 'Camera Shoulder Bag & Sling Range',
    intro: 'Keep your camera close and ready. Choose a camera shoulder bag for client work, a sling for walking or a pouch for the essentials.',
    sections: [
      {
        heading: 'Is a sling or camera shoulder bag better?',
        paragraphs: [
          'Choose a sling for walking and cycling, because it sits close to the body. Choose a camera shoulder bag for studio, press and event work, because it opens wide and stands up beside you. Both load one shoulder, so keep the weight sensible for long days.',
          'A camera bag sling swings to the front for quick access. A crossbody camera bag is also harder to snatch than one hanging from a single shoulder.',
        ],
      },
      {
        heading: 'What size small camera bag should you buy?',
        paragraphs: [
          'Lay out what you really carry, then choose the smallest bag that fits it without force. Three litres suits a compact camera, and six litres suits a mirrorless body with two small lenses. Larger bags invite extra gear, and one-shoulder weight becomes tiring quickly.',
          'The Peak Design 3L sling is made for minimal kits, while the Peak Design Everyday Sling 6L adds space for a second lens. Any sling bag photography students carry daily should also fit a battery and cards.',
        ],
      },
      {
        heading: 'When should you choose a messenger or pouch?',
        paragraphs: [
          'Choose a photography messenger bag when you need a laptop and a camera in one tidy shape for the office. Choose a camera pouch when you already have a bag and only want to protect one lens or body. Pouches also organise batteries, filters and cables.',
          'A Shimoda camera bag insert turns ordinary luggage into a travel camera bag. For heavier loads, move to [Camera Backpacks](/shop/cases-bags/camera-backpacks/).',
        ],
      },
    ],
    faq: [
      { q: 'How much weight should a camera shoulder bag hold?', a: 'Aim for under five kilograms for all-day use. Beyond that, a backpack spreads the load better.' },
      { q: 'Can a sling hold a drone?', a: 'Compact folding drones fit many medium slings. Compare the folded size with the inside dimensions.' },
      { q: 'How do I clean a camera bag?', a: 'Empty it, brush off dirt and wipe it with a damp cloth. Do not machine wash padded dividers.' },
      { q: 'Are these bags Australian stock?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'computers/storage-raid': {
    title: 'HDD Enclosure Alternatives, NAS & SSD Shop',
    description: 'Comparing an HDD enclosure with a NAS or portable SSD? Shop QNAP, Samsung T7, SanDisk, WD and Lexar storage. Australian stock, AUD prices inc. GST.',
    h1: 'HDD Enclosure Alternatives: NAS & Portable SSD',
    intro: 'Need more space than an HDD enclosure can offer? Compare portable SSDs, desktop drives and QNAP NAS units for editing, backup and sharing.',
    sections: [
      {
        heading: 'Do you need an HDD enclosure or a NAS?',
        paragraphs: [
          'An HDD enclosure turns one bare drive into external storage for one computer. A NAS holds several drives and shares them over your network, with protection if one fails. We stock NAS units and finished drives, not empty enclosures, so this range suits people who want a ready system.',
          'A QNAP NAS with two bays suits a home office. Four or six bays suit a studio with shared projects and larger backups.',
        ],
      },
      {
        heading: 'Which portable SSD should you buy?',
        paragraphs: [
          'Choose by speed, toughness and capacity, in that order for editing. A portable SSD has no moving parts, so it handles travel better than a hard drive. Check that your computer port supports the rated speed, because a fast drive on an old port will run slowly.',
          'The Samsung T7 is slim and simple, with a Shield version for rough use. The SanDisk Extreme Portable SSD has a carry loop, and each SanDisk portable SSD here lists its own speed. A Lexar SSD drive is another compact choice.',
        ],
      },
      {
        heading: 'When is a hard drive still the better buy?',
        paragraphs: [
          'Buy a hard drive when you need large, low-cost space for backups and finished work. It is slower and more fragile than an SSD, so avoid editing from it on the move. Keep a second copy elsewhere, because any single drive can fail without warning.',
          'A Western Digital external hard drive comes in desktop and pocket sizes. WD Elements is a simple option, and the WD My Passport portable range adds password protection.',
        ],
      },
    ],
    faq: [
      { q: 'Is RAID a backup?', a: 'No. RAID helps you keep working if a drive fails, but it does not protect against deletion, theft or fire. Keep a separate copy.' },
      { q: 'Can I put any drive in an HDD enclosure or NAS?', a: 'No. Check the drive size, connection and the maker\'s compatibility list. NAS-rated drives are designed for constant use.' },
      { q: 'How much storage do I need for 4K video?', a: 'It depends on the codec. Many cameras use roughly 50 to 200GB per hour, and raw formats can use much more.' },
      { q: 'Is the warranty local?', a: 'Yes. We sell genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'computers/card-readers-media': {
    title: 'SD Card Reader & Memory Card Shop — Buy Now',
    description: 'Shop an SD card reader, SDXC, CFexpress or microSD card from SanDisk, ProGrade, Angelbird, Lexar and Sony. Australian stock, AUD prices inc. GST.',
    h1: 'SD Card Reader & Memory Card Range',
    intro: 'Record safely and copy quickly. Match the right SD card reader and memory cards to your camera, from SDXC and microSD to CFexpress and CFast.',
    sections: [
      {
        heading: 'Which SD card reader should you buy?',
        paragraphs: [
          'Buy an SD card reader that matches both your card speed and your computer port. A UHS-II reader copies UHS-II cards much faster than a basic one. If you use two card types, a dual-slot model saves time, because you can copy both without swapping readers.',
          'A USB C SD reader plugs straight into recent laptops. For a microSD card reader, use the SD adapter supplied with many microSD cards. CFexpress card readers are specific to Type A or Type B.',
        ],
      },
      {
        heading: 'How do you choose an SD card for camera use?',
        paragraphs: [
          'Read the video speed class before the big number on the label. V30 suits most 4K recording, V60 suits higher bit rates, and V90 suits the most demanding modes. Your camera manual lists what each mode needs. A faster card will not improve picture quality by itself.',
          'An SDXC memory card for camera work starts at 64GB. A 512GB SD card suits long events, while several smaller cards reduce the risk of losing everything at once.',
        ],
      },
      {
        heading: 'Which memory card brand should you choose?',
        paragraphs: [
          'Choose a known brand from a seller you trust, because fake cards are common online. SanDisk Extreme Pro covers SD, microSD, CFast and CFexpress. ProGrade Digital and Angelbird focus on professional video, and Sony makes tough cards for its own cameras and many others.',
          'A Lexar SD card in the Professional series is a strong UHS-II option, and a SanDisk memory card is easy to match to most cameras. For drives, see [Storage & RAID](/shop/computers/storage-raid/).',
        ],
      },
    ],
    faq: [
      { q: 'Why is my SD card reader slow?', a: 'The port, cable, card or drive you copy to may be the limit. Plug the SD card reader directly into a fast USB port and test again.' },
      { q: 'How often should I format a card?', a: 'Format it in the camera after you have two verified copies. Avoid deleting files one by one.' },
      { q: 'Are CFexpress Type A and Type B the same?', a: 'No. They are different sizes and need different slots and readers.' },
      { q: 'Can lost photos be recovered?', a: 'Sometimes. Stop using the card at once, because new files can overwrite the old ones.' },
    ],
  },

  'computers/editing-panels': {
    title: 'Keyboards and Mice, Pen Tablet & Panel Shop',
    description: 'Shop keyboards and mice from Logitech, Wacom pen tablets and DaVinci Resolve panels. Work and edit faster. Australian stock, AUD prices inc. GST.',
    h1: 'Keyboards and Mice, Tablets & Editing Panels',
    intro: 'Work faster with controls that suit your hands. Shop keyboards and mice by Logitech, pen tablets by Wacom and grading panels by Blackmagic Design.',
    sections: [
      {
        heading: 'Which keyboards and mice suit office and editing work?',
        paragraphs: [
          'Choose quiet, low-profile keys for long typing and a shaped mouse for long editing sessions. Wireless keyboards keep a desk tidy and many switch between two or three devices. If you use shortcuts all day, a full-size layout with a number pad is worth the space.',
          'The Logitech MX Keys S keyboard has a slim, laptop-like feel, and the Logitech MX Keys S combo adds a matching mouse. Our listings are the Mac versions. Any Logitech wireless keyboard and mouse set is an easy way to start.',
        ],
      },
      {
        heading: 'Is a pen tablet worth it for photo editing?',
        paragraphs: [
          'Yes, if you retouch, mask or draw often. A pen gives finer control than a mouse and can be kinder to your wrist. Tablets without a screen cost less and sit where a mouse would. Pen displays let you draw on the picture, but need more desk space.',
          'The Wacom Intuos Pro is the screen-free choice, and Cintiq models have a display. Allow a week or two to adjust, as Wacom tablets feel unusual at first.',
        ],
      },
      {
        heading: 'Do you need a grading panel?',
        paragraphs: [
          'You need one when colour work is a regular part of your week. A panel lets you adjust several controls at once without looking down. Beginners can learn with a mouse, then add a small panel when speed becomes the limit rather than knowledge.',
          'The DaVinci Resolve Micro Panel is the compact option. Pair it with an accurate screen from [Monitors & Calibration](/shop/computers/monitors-calibration/).',
        ],
      },
    ],
    faq: [
      { q: 'Do wireless keyboards and mice have lag?', a: 'Not enough to notice in normal work. For competitive gaming, choose a wired or low-latency gaming model.' },
      { q: 'Will these work with Mac and Windows?', a: 'Many do, but key labels and software can differ. Check the product name and details for the version.' },
      { q: 'Does a Resolve panel work with other software?', a: 'Blackmagic panels are designed for DaVinci Resolve. Do not expect full control in other editors.' },
      { q: 'Do you supply offices?', a: 'Yes. Contact our Melbourne team through the [contact page](/contact/) for a quote on several units.' },
    ],
  },

  'computers/monitors-calibration': {
    title: 'Monitor Calibration Tools & Colour Displays',
    description: 'Shop monitor calibration tools and colour-accurate displays from Calibrite, EIZO, BenQ, ASUS ProArt and Dell. Australian stock, AUD prices inc. GST.',
    h1: 'Monitor Calibration & Colour-Accurate Displays',
    intro: 'Trust what you see. Pair a monitor calibration device with a display built for photo, video, print and design work.',
    sections: [
      {
        heading: 'Why does monitor calibration matter?',
        paragraphs: [
          'Monitor calibration sets your screen to a known brightness and colour, so edits look right elsewhere. Without it, prints often come out too dark and skin tones can shift. Screens also drift with age, so a display that was accurate when new needs regular checking.',
          'A monitor calibration tool measures the screen and builds a profile for your computer. Most people finish in about ten minutes.',
        ],
      },
      {
        heading: 'Which monitor calibrator should you buy?',
        paragraphs: [
          'Choose by screen brightness and the control you want. A basic model suits hobby use, and a higher model reads brighter HDR panels and offers more settings. A colorimeter for monitor calibration sits flat on the glass, so check it supports your operating system and panel type.',
          'Calibrite and Datacolor make each monitor calibrator in this range. Good monitor colour calibration also needs steady room light, so close the blinds and avoid strong lamps.',
        ],
      },
      {
        heading: 'Which display is best for colour work?',
        paragraphs: [
          'Look for wide colour coverage, even brightness and hardware calibration. A color calibrated monitor from the factory is a good start, but still needs checking over time. EIZO computer monitors in the ColorEdge line are made for print and grading, and some have a sensor built in.',
          'The BenQ PD3225U and BenQ PD2725U suit designers, and the ASUS ProArt Display PA27JCV offers 5K detail. A Dell UltraSharp monitor is a flexible office and creative choice. For gaming and general use, see [Computer Monitors](/shop/computers/computer-monitors/).',
        ],
      },
    ],
    faq: [
      { q: 'How often should I do monitor calibration?', a: 'Once a month suits most creative work. Do it before important print jobs, and after changing your graphics card or system.' },
      { q: 'What brightness should I use for printing?', a: 'About 80 to 120 candelas per square metre in a dim room is a common target.' },
      { q: 'Can I calibrate a laptop?', a: 'Yes. Plug in the power, turn off automatic brightness and let the screen warm up for 20 to 30 minutes.' },
      { q: 'Is a colour chart the same as a calibrator?', a: 'No. A chart helps you correct camera footage. A calibrator measures your screen.' },
    ],
  },

  'computers/computer-monitors': {
    title: 'Desktop Monitor Shop — LG, MSI, AOC & Dell',
    description: 'Shop a desktop monitor for work or gaming from LG, MSI, AOC, BenQ, Philips and Dell. 4K, ultrawide, curved and OLED. Australian stock, AUD inc. GST.',
    h1: 'Desktop Monitor Range for Work & Gaming',
    intro: 'Find a desktop monitor that fits your desk, eyes and budget, from simple office screens to fast curved, ultrawide and OLED gaming displays.',
    sections: [
      {
        heading: 'What size desktop monitor should you buy?',
        paragraphs: [
          'A 27-inch desktop monitor suits most desks and works well with QHD or 4K. A 24-inch screen is fine for tight spaces and Full HD. A 32-inch screen gives more room, but sit a little further back so you are not turning your head all day.',
          'A 27 inch computer monitor is the easiest size to pair. A 32 inch monitor is better for spreadsheets, timelines and 4K monitors where text would otherwise be small.',
        ],
      },
      {
        heading: 'Is an ultrawide or curved screen worth it?',
        paragraphs: [
          'Yes, if you keep several windows open or enjoy immersive games. An ultrawide monitor replaces two smaller screens with no gap in the middle. A curve keeps the edges at an even distance from your eyes, which helps most at 32 inches and above.',
          'A curved gaming monitor also needs a graphics card that can drive its resolution. Check your ports and stand space first.',
        ],
      },
      {
        heading: 'Which panel and refresh rate do you need?',
        paragraphs: [
          'For office work, an IPS panel at 60 to 100Hz is comfortable. For fast games, look for 144Hz or more with a low response time. OLED monitors have deep blacks and very quick response, but still images can leave marks, so use the built-in care settings.',
          'An MSI gaming monitor or AOC gaming monitor covers many speeds and sizes, and LG monitors include office and creator models. For accurate colour, see [Monitors & Calibration](/shop/computers/monitors-calibration/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I connect a desktop monitor with one USB-C cable?', a: 'Yes, if the desktop monitor and laptop both support video over USB-C. Many models also charge the laptop.' },
      { q: 'Do I need 4K?', a: 'It helps with sharp text, photo work and video. For fast gaming on a mid-range computer, QHD is often a better balance.' },
      { q: 'What should I check in a computer monitor sale?', a: 'In any computer monitor sale, compare the exact model number, panel type, refresh rate, stand and warranty, not just the size and price.' },
      { q: 'Is delivery free?', a: 'Delivery is free on orders over $500 Australia-wide. See the [shipping page](/shipping/).' },
    ],
  },

  'computers/laptops-notebooks': {
    title: 'MacBook Pro & Laptop Shop — Apple, Dell',
    description: 'Shop a MacBook Pro, MacBook Air, Surface, Dell or Toughbook laptop for editing, study and field work. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'MacBook Pro, Windows & Rugged Laptops',
    intro: 'Choose a laptop that keeps up with your work, from a MacBook Pro for editing to light notebooks for study and Panasonic Toughbooks for the field.',
    sections: [
      {
        heading: 'Is a MacBook Pro or MacBook Air better for you?',
        paragraphs: [
          'Choose a MacBook Pro for long exports, 3D work or many external screens, because its cooling holds speed for longer. Choose an Air for travel, study, office work and lighter editing. Both have excellent battery life, so weight and workload should decide more than the name.',
          'The Apple MacBook Air listings here use the M5 chip. If you want a MacBook M4 model, look at the 14-inch and 16-inch Pro listings with M4 or M4 Pro.',
        ],
      },
      {
        heading: 'How much memory and storage do you need?',
        paragraphs: [
          'Buy 16GB of memory for everyday creative work, and 24GB or more for heavy video, large photo files or virtual machines. Memory in many thin laptops cannot be upgraded later. Storage is easier to extend with an external drive, so put memory first if the budget is tight.',
          'A 16GB RAM laptop with 512GB of storage is a sensible starting point. Add space from [Storage & RAID](/shop/computers/storage-raid/).',
        ],
      },
      {
        heading: 'Which Windows laptop should you choose?',
        paragraphs: [
          'Choose by where it will be used. Surface laptops are slim and suit office work. A Dell laptop PC is a practical all-rounder for home, study and business. A Toughbook laptop computer is heavier, but it is built for dust, rain, vibration and outdoor work.',
          'The Dell Inspiron laptop computer range here comes in 14-inch and 16-inch sizes. If you want a touchscreen laptop, compare the Surface listings and confirm the screen type before ordering.',
        ],
      },
    ],
    faq: [
      { q: 'Is a MacBook Pro good for video editing?', a: 'Yes. Apple chips have dedicated video engines that handle common formats smoothly. More memory helps with effects and long timelines.' },
      { q: 'Can I use Windows software on a Mac?', a: 'Some of it, through a Windows virtual machine or a Mac version. Check each program before you switch.' },
      { q: 'Is Pay in 4 available on laptops?', a: 'Yes, on products priced from $400 AUD. See the [financing page](/financing/).' },
      { q: 'Do these laptops have an Australian warranty?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'mobile/smartphone-gimbals': {
    title: 'Smartphone Gimbal Shop — DJI Osmo Mobile',
    description: 'Shop a smartphone gimbal for smooth video, tracking and vlogging, including DJI Osmo Mobile 8, 7P, 7 and SE. Australian stock, AUD prices inc. GST.',
    h1: 'Smartphone Gimbal & Selfie Stick Range',
    intro: 'Turn shaky clips into smooth footage. A smartphone gimbal steadies your phone with small motors, follows your subject and folds into a bag.',
    sections: [
      {
        heading: 'How does a smartphone gimbal improve video?',
        paragraphs: [
          'It uses motors to correct small hand movements on three axes, so walking shots look calmer and pans look smoother. Modern phones have built-in stabilisation, but it crops the picture and struggles with longer lenses. A smartphone gimbal also gives you a handle, a zoom control and hands-free framing.',
          'It cannot remove every bounce, so bend your knees and take short, soft steps. A phone stabilizer works best with practice.',
        ],
      },
      {
        heading: 'Which DJI model should you buy?',
        paragraphs: [
          'Choose by tracking, reach and size. The basic models suit family video and travel, while the P models add more ways to track a subject. The Osmo Mobile range folds small, and several versions include an extension rod and tripod legs, so check what each kit contains.',
          'The DJI Osmo Mobile 7P gimbal suits solo creators who film themselves. Every DJI phone gimbal here uses a magnetic clamp, and larger cameras need a different DJI gimbal from [Gimbals & Tripods](/shop/video/gimbals-tripods/).',
        ],
      },
      {
        heading: 'Will it fit your phone?',
        paragraphs: [
          'Check the weight and thickness limits, and remove a bulky case if the clamp will not close. A heavy add-on lens can upset the balance. When choosing an iPhone gimbal, also check whether the tracking you want works in the phone camera app or only in the DJI app.',
          'A gimbal for phone filming pairs well with a compact microphone from [Mobile Microphones](/shop/mobile/mobile-microphones/). Any mobile gimbal works better when wind noise is under control.',
        ],
      },
    ],
    faq: [
      { q: 'Is a smartphone gimbal worth it?', a: 'Yes, if you film moving shots, walk and talk, or work alone. For still shots, a small tripod costs less.' },
      { q: 'Can a gimbal charge my phone?', a: 'Some can, using a cable from the handle. This shortens the gimbal running time.' },
      { q: 'Can I film vertical video?', a: 'Yes. Most models switch between horizontal and vertical with a button.' },
      { q: 'Do you deliver Australia-wide?', a: 'Yes. Orders ship from Melbourne, and delivery is free over $500.' },
    ],
  },

  'mobile/mobile-microphones': {
    title: 'Phone Microphone Shop — RODE, DJI, Hollyland',
    description: 'Shop a phone microphone for clearer video, interviews and voice-overs. Wireless, lavalier and USB-C options by RODE, DJI and Hollyland. AUD inc. GST.',
    h1: 'Phone Microphone Range',
    intro: 'Better sound makes phone video feel professional. Choose a phone microphone that clips on, plugs in or works wirelessly, by RODE, DJI, Hollyland, Shure, Zoom and BOYA.',
    sections: [
      {
        heading: 'Which phone microphone should you buy?',
        paragraphs: [
          'Buy a wireless clip-on set for walking and interviews, a plug-in model for quick clips, and a wired lavalier for the lowest cost. Being close matters most. A simple phone microphone near your mouth will usually sound better than an expensive one several metres away.',
          'If you want a microphone for phone calls and meetings only, a wired model is enough. For two-person interviews, choose a kit with two transmitters.',
        ],
      },
      {
        heading: 'How do you connect a microphone to an iPhone or Android?',
        paragraphs: [
          'Check the port first. Recent iPhones and most Android phones use USB-C, and older iPhones use Lightning. A USB C microphone or receiver plugs straight in. A wireless microphone for iPhone 14 and earlier needs a Lightning receiver or adapter, so confirm which one is in the box.',
          'The DJI Mic Mini transmitter is sold separately as a spare or second channel. Match it with a compatible receiver.',
        ],
      },
      {
        heading: 'Is a lavalier better wired or wireless?',
        paragraphs: [
          'Wireless is easier for movement, and wired is simpler and never needs charging. A lavalier microphone wireless kit gives the speaker freedom, but watch the battery and range. With a cable, you avoid interference, though the speaker has to stay close to the phone.',
          'A clip on microphone sits about a hand-width below the chin. A RODE lav mic such as the smartLav+ plugs into phones with the right adapter. For a full wireless lavalier microphone system, see [Wireless Systems](/shop/music-audio/wireless-systems/).',
        ],
      },
    ],
    faq: [
      { q: 'Why does my phone microphone not work?', a: 'Check the plug type, then the app permissions. Some camera apps need you to select the external phone microphone first.' },
      { q: 'How do I reduce wind noise?', a: 'Fit the furry windshield, turn your back to the wind and move the microphone closer.' },
      { q: 'Can I use a phone mic on a camera?', a: 'Often, with the correct cable. Check whether the camera needs a TRS plug instead of TRRS.' },
      { q: 'Are these microphones Australian stock?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'mobile/phone-rigs-mounts': {
    title: 'Phone Cage, Tripod & Mount Shop — SmallRig',
    description: 'Shop a phone cage, tripod or bike mount from SmallRig, Peak Design, Moment, Tilta and PGYTECH. Film steadier with your phone. AUD prices inc. GST.',
    h1: 'Phone Cage, Tripod & Mount Range',
    intro: 'Build a phone setup that is easy to hold and quick to change. Start with a phone cage for filming, or a mount for the desk, bike or car.',
    sections: [
      {
        heading: 'What does a phone cage do?',
        paragraphs: [
          'A phone cage wraps your phone in a frame with handles and mounting points. You can add a light, microphone, lens or battery, and hold everything with two hands for steadier shots. It also protects the phone from knocks while you work around a busy set.',
          'Some cages fit one exact phone, and universal ones adjust. SmallRig Australia buyers will find both types here, along with options from Moment, RODE and Tilta.',
        ],
      },
      {
        heading: 'Which tripod or stand is best for filming?',
        paragraphs: [
          'Choose a tabletop model for calls and product shots, and a full-height one for standing video. A phone stand for filming should hold the phone in both directions and stay put when you tap the screen. Metal joints last longer than thin plastic ones.',
          'Folding phone tripods fit a pocket. An iPhone stand tripod with a magnetic mount is quick to use, and any phone camera tripod with a cold shoe can also hold a microphone.',
        ],
      },
      {
        heading: 'How do you mount a phone on a bike?',
        paragraphs: [
          'Use a locking mount made for the job, and check the handlebar size. A bicycle phone mount should hold the phone with a mechanical lock, not friction alone. On motorcycles, add a vibration damper, because strong engine vibration can harm some phone cameras.',
          'The Peak Design phone mount system links cases, bike mounts and a small tripod. Peak Design Australia stock here includes the out-front bike mount. For bags, see [Shoulder & Sling Bags](/shop/cases-bags/shoulder-sling-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'Will a phone cage fit with my case on?', a: 'Usually not in a model-specific phone cage. Universal versions have more room, but check the width range.' },
      { q: 'Does a metal cage block signal or charging?', a: 'It can affect wireless charging. Most leave the antennas and charging port clear for a cable.' },
      { q: 'Do magnetic mounts work with every phone?', a: 'They need a phone or case with matching magnets. Without them, use a clamp.' },
      { q: 'Can I return a mount that does not fit?', a: 'See our [returns page](/returns/) for the conditions, and ask us about fit before you order.' },
    ],
  },

  'mobile/mobile-lenses': {
    title: 'Mobile Photography Lenses & Filters Shop',
    description: 'Shop mobile photography lenses and ND filters by Moment, PolarPro, Freewell and SmallRig. Macro, telephoto and anamorphic. AUD prices inc. GST.',
    h1: 'Mobile Photography Lenses & Filters',
    intro: 'Give your phone a look it cannot make alone. Shop mobile photography lenses for macro, wide, telephoto and anamorphic shots, plus filters for bright light.',
    sections: [
      {
        heading: 'Are mobile photography lenses worth buying?',
        paragraphs: [
          'Yes, if you want an optical effect that your phone lacks, such as true macro or an anamorphic look. If you only want to zoom a little, the built-in cameras may be enough. Quality glass matters, because a cheap clip-on lens can blur the edges and reduce contrast.',
          'A Moment iPhone lens attaches to a compatible case or mount, which keeps it lined up better than a clip. Check the mount before you buy.',
        ],
      },
      {
        heading: 'Which lens should you choose first?',
        paragraphs: [
          'Choose macro for food, jewellery and nature, wide for rooms and landscapes, telephoto for portraits, and anamorphic for a cinema look. Most iPhone lenses sit over the main camera, so lock the phone to that camera before you shoot, or it may switch by itself.',
          'Longer lenses are heavier and show more shake. Use a stand or grip from [Phone Rigs & Mounts](/shop/mobile/phone-rigs-mounts/).',
        ],
      },
      {
        heading: 'Do you need an ND filter for a phone?',
        paragraphs: [
          'You need one for natural motion in bright sun. Phones have a fixed aperture on most cameras, so they use a very fast shutter outdoors, which can look jerky. An iPhone ND filter lets you slow the shutter in a manual camera app and keep movement smooth.',
          'Variable models are the usual recommended ND filters for changing light. If you want an ND filter, Polar Pro kits fit specific phones, while an ND filter 77mm in size suits camera lenses and adapters. See [Filters](/shop/photography/filters/) too.',
        ],
      },
    ],
    faq: [
      { q: 'Do mobile photography lenses work with any phone?', a: 'No. Mobile photography lenses need a matching case, plate or adapter. Check your exact phone model and camera layout.' },
      { q: 'Can I use a lens on a gimbal?', a: 'Sometimes, if the total weight is within the limit. Rebalance the phone after fitting the lens.' },
      { q: 'Why do my corners look dark?', a: 'The lens may be off-centre or the phone may be using its ultra-wide camera. Select the main camera and refit the lens.' },
      { q: 'How do I clean a phone lens?', a: 'Blow off grit, then wipe gently with a microfibre cloth. Clean the phone camera glass as well.' },
    ],
  },

  'streaming-podcasting/podcast-microphones': {
    title: 'Podcast Microphone Shop — RODE, Shure & AT',
    description: 'Shop a podcast microphone in USB or XLR from RODE, Shure, Audio-Technica, Sennheiser and Razer. Clear voice for any room. AUD prices inc. GST.',
    h1: 'Podcast Microphone Range: USB & XLR',
    intro: 'Sound clear from the first episode. Compare each podcast microphone by connection, room and budget, with trusted names such as RODE, Shure, Audio-Technica and Sennheiser.',
    sections: [
      {
        heading: 'Should you choose a USB or XLR podcast microphone?',
        paragraphs: [
          'Choose USB if you record alone at a computer, and XLR if you plan to add guests or upgrade over time. A USB microphone plugs in and works without extra gear. An XLR podcast microphone needs an interface or mixer, but gives you more control and an easy path to several voices.',
          'Models with both connections, such as the RODE PodMic USB and Shure MV7+, let you start simply and move up later.',
        ],
      },
      {
        heading: 'What is the best podcast microphone for a noisy room?',
        paragraphs: [
          'Use a dynamic model close to your mouth. It picks up less room echo, traffic and keyboard noise than a sensitive condenser. The best podcast microphone for you is the one that suits your room, not the most expensive one. Soft furnishings help more than most people expect.',
          'In a quiet, treated space, a USB condenser microphone captures more detail. The RODE NT-USB Mini is a compact example, and it takes little desk space.',
        ],
      },
      {
        heading: 'What else do you need to start?',
        paragraphs: [
          'You need headphones, a stable mount and a pop filter. Many podcast mics have a filter built in, but distance still matters: aim for a hand-width from your mouth. Record a one-minute test, listen back, then adjust the position before you change any settings.',
          'A microphone for podcast use works best on an arm from [Boom Arms & Mounts](/shop/streaming-podcasting/boom-arms-mounts/). A streaming microphone can double as a USB podcast mic, and most podcast microphones suit video calls too.',
        ],
      },
    ],
    faq: [
      { q: 'How many microphones do I need for two people?', a: 'Two. Sharing one makes levels uneven. Use one podcast microphone each with a two-input interface or recorder.' },
      { q: 'Do I need an audio interface?', a: 'Only for XLR models. See [Audio Interfaces](/shop/music-audio/audio-interfaces/) for options.' },
      { q: 'Can I record a podcast on my phone?', a: 'Yes. Use a phone-compatible microphone and record in a quiet room with soft furniture.' },
      { q: 'Is the Shure SM7B a USB model?', a: 'No. The SM7B uses XLR and needs a preamp with plenty of clean gain.' },
    ],
  },

  'streaming-podcasting/boom-arms-mounts': {
    title: 'Mic Arm, Boom Stand & Shock Mount Shop',
    description: 'Shop a mic arm, boom stand or shock mount from RODE, K&M, Elgato, Audio-Technica and Rycote. Tidy desk, better sound. AUD prices inc. GST.',
    h1: 'Mic Arm, Boom Stand & Mount Range',
    intro: 'Put your microphone where it sounds best and your keyboard where you need it. Choose a mic arm for the desk or a boom stand for the floor.',
    sections: [
      {
        heading: 'Which mic arm should you buy?',
        paragraphs: [
          'Choose a mic arm that is rated for your microphone and long enough to reach your mouth without blocking the screen. High-rise arms swing over the desk, and low-profile arms stay below the camera view. Check the clamp opening against your desk thickness before you order.',
          'The Elgato Wave Mic Arm LP is a low-profile choice, and the RODE PSA1+ is a studio arm with springs. A mic boom arm that is too weak will slowly sink.',
        ],
      },
      {
        heading: 'When is a floor stand better?',
        paragraphs: [
          'Use a floor stand when you cannot clamp to the desk, when you sing or play, or when several people share the space. A microphone boom stand reaches over keyboards and drums, and a heavy round base takes up less room than tripod legs in a small studio.',
          'A K&M mic stand is available in straight, low and boom versions. A mic boom with a counterweight handles heavier studio microphones. For a small mic stand for desk use, look for a cast-iron base.',
        ],
      },
      {
        heading: 'Do you need a shock mount?',
        paragraphs: [
          'Use one if you hear thumps when you type or touch the desk. A shock mount holds the microphone in elastic so vibration does not reach it. It must match the body shape and diameter, and some microphones already have protection inside, so check first.',
          'For a complete microphone and boom arm setup, start with [Podcast Microphones](/shop/streaming-podcasting/podcast-microphones/). A boom arm with mic already fitted should hold its position when you let go. If your microphone arm stand drifts, tighten the joints or adjust the springs.',
        ],
      },
    ],
    faq: [
      { q: 'Will a mic arm damage my desk?', a: 'Not usually on solid wood or thick board. Use a protective pad under the mic arm clamp on glass or soft surfaces.' },
      { q: 'What thread do microphones use?', a: 'Most stands use 5/8-inch, and many microphones use 3/8-inch or 5/8-inch. A small adapter converts one to the other.' },
      { q: 'Can an arm hold a camera or light?', a: 'Only if the load rating and thread suit. Otherwise use a dedicated camera mount.' },
      { q: 'Are cables included?', a: 'Some arms have a built-in or supplied cable and others do not. Check the product details.' },
    ],
  },

  'streaming-podcasting/capture-encoding': {
    title: 'Capture Card, Encoder & Stream Switcher Shop',
    description: 'Shop a capture card, encoder or live switcher from Elgato, Magewell, Blackmagic Design, Roland and YoloLiv. Stream in high quality. AUD inc. GST.',
    h1: 'Capture Card, Encoder & Switcher Range',
    intro: 'Send a camera or console to your stream with a capture card, or run a multi-camera show with a compact switcher and encoder.',
    sections: [
      {
        heading: 'Which capture card is best for streaming?',
        paragraphs: [
          'Choose USB for laptops and internal cards for desktops, then match the resolution to your stream. Most platforms receive 1080p, so a reliable 1080p60 capture card is often enough. Buy 4K when you also record locally, play at 4K or want to crop later.',
          'The Elgato Cam Link 4K turns an HDMI camera into a webcam. A capture card for streaming games should also pass the signal to your main screen without delay.',
        ],
      },
      {
        heading: 'What should you check before you buy?',
        paragraphs: [
          'Check your camera output, your computer port and your software. The camera must send a clean picture without menus. The port should be a fast USB type, because a slow one can drop frames. Last, confirm that your streaming program can see the device as a camera.',
          'Magewell makes a USB video capture card that needs no driver on many systems. For HDMI video capture from several cameras, a video capture device with multiple inputs is tidier than several single units. A 4K capture card needs more computer power.',
        ],
      },
      {
        heading: 'When do you need a switcher?',
        paragraphs: [
          'You need one when you use two or more cameras and want to cut between them live. A video switcher also handles titles, picture-in-picture and sound in one box. It takes work away from the computer, which makes long shows more stable and easier to operate.',
          'The Blackmagic ATEM Mini Pro is a compact video mixer switcher, and Roland VR models add a stream mixer for sound. Broadcast cards and encoders are in [Capture, Recording & Streaming](/shop/audio-visual/capture-recording-streaming/).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a capture card to stream?', a: 'Not with a USB webcam. You need a capture card to bring in an HDMI camera, a console or a second computer.' },
      { q: 'Why is my picture black?', a: 'Check the cable, the camera output setting and copy protection. Turn off HDCP on a games console where the menu allows it.' },
      { q: 'Can one card take two cameras?', a: 'Only if it has two inputs. Otherwise use a switcher or two capture devices.' },
      { q: 'Can you help me choose?', a: 'Yes. Send your camera and computer model to our Melbourne team through the [contact page](/contact/).' },
    ],
  },

  'streaming-podcasting/webcams-streaming-kits': {
    title: 'Live Streaming Camera Kits & 4K Webcam Shop',
    description: 'Shop live streaming camera kits, 4K webcams and PTZ cameras from Logitech, Elgato, OBSBOT and BirdDog. Genuine Australian stock, AUD inc. GST.',
    h1: 'Live Streaming Camera Kits & Webcams',
    intro: 'Look sharp on calls, classes and streams. Compare live streaming camera kits, webcams and tracking PTZ cameras from Logitech, Elgato, OBSBOT, BirdDog and Razer.',
    sections: [
      {
        heading: 'Which webcam should you buy?',
        paragraphs: [
          'Choose 1080p for meetings and most streams, and a 4K webcam if you want to crop or record in higher quality. Light matters more than resolution. A modest webcam facing a window or soft lamp will look better than a premium one with a bright window behind you.',
          'The Logitech Webcam HD Pro C920 family, shown here as the C920e, is a long-running standard. The Logitech HD Pro Webcam C922 is aimed at streamers, and the Webcam C270 Logitech offers is a simple starter.',
        ],
      },
      {
        heading: 'How do the Logitech Brio models compare?',
        paragraphs: [
          'The numbers show the level. The Brio 100 and 300 are for basic calls, the 500 series adds better framing and light handling, and the 4K models give the most detail. Check the plug as well, because some use USB-C and others use USB-A.',
          'A Brio 500 webcam suits hybrid work, and the Logitech Brio webcam in 4K suits recording. The Logitech StreamCam webcam can turn sideways for vertical video.',
        ],
      },
      {
        heading: 'When do you need a tracking or PTZ camera?',
        paragraphs: [
          'Choose one when the presenter moves or nobody is free to operate the camera. Small AI models follow a person around a desk, and larger PTZ cameras suit churches, classrooms and events. Check whether you need USB, HDMI, SDI or a network connection before comparing zoom.',
          'If you want a camera webcam replacement with real lenses, use a mirrorless body and a card from [Capture & Encoding](/shop/streaming-podcasting/capture-encoding/). A stream webcam is still quicker to set up.',
        ],
      },
    ],
    faq: [
      { q: 'What do live streaming camera kits include?', a: 'It varies. Live streaming camera kits may combine a camera with a microphone, controller or stand. Check the box contents on each product.' },
      { q: 'Do I need a microphone as well?', a: 'Yes, for anything beyond casual calls. A separate microphone improves a stream more than a better camera.' },
      { q: 'Will a webcam work with my computer?', a: 'Most standard USB webcams work on Windows and Mac without extra drivers. Special features may need the maker\'s app.' },
      { q: 'Can I stream for hours?', a: 'Yes. Webcams and PTZ cameras are made for long use. Keep them ventilated and use a wired network if you can.' },
    ],
  },

  'music-audio/studio-condenser-ribbon-mics': {
    title: 'Condenser Microphone Shop — Neumann, RODE',
    description: 'Shop a condenser microphone for vocals, acoustic guitar and studio work from Neumann, RODE, Warm Audio, Audix and Lewitt. AUD prices inc. GST.',
    h1: 'Condenser Microphone & Studio Mic Range',
    intro: 'Capture the detail in a voice or instrument with a condenser microphone made for recording. Shop Neumann, RODE, Warm Audio, Audix, Sennheiser, Lewitt and Audio-Technica.',
    sections: [
      {
        heading: 'What is a condenser microphone best for?',
        paragraphs: [
          'A condenser microphone is best for detailed sources in a quiet room, such as studio vocals, acoustic guitar, piano and voice-over. It is more sensitive than a dynamic model, so it hears fine detail but also hears room echo, traffic and computer fans. It needs power to work.',
          'That power is usually 48V phantom power from an interface or mixer. A studio mic with a valve has its own power supply.',
        ],
      },
      {
        heading: 'Should you choose a large or small diaphragm?',
        paragraphs: [
          'Choose a large diaphragm condenser mic for voices, because it tends to sound fuller up close. Choose a small diaphragm for acoustic instruments, choirs and drum overheads, because it captures fast detail evenly. Neither is better overall, so start with the source you record most often.',
          'If you want a condenser mic for vocals on a first budget, the RODE NT1 is a sensible place to look. Neumann models are a long-term choice for professional rooms.',
        ],
      },
      {
        heading: 'How do you get a good recording at home?',
        paragraphs: [
          'Treat the room before you upgrade the microphone. Hang thick curtains or stand near a full wardrobe, use a pop filter and sing a hand-width or two away. Set the level so loud notes stay well below the red. Good placement makes any recording microphone sound better.',
          'Most studio microphones need an interface from [Audio Interfaces](/shop/music-audio/audio-interfaces/). For noisy rooms, compare condenser mics with [Dynamic & Vocal Mics](/shop/music-audio/dynamic-vocal-mics/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a condenser microphone need phantom power?', a: 'Most XLR models do. A USB condenser microphone takes its power from the computer instead.' },
      { q: 'Can I use a condenser on stage?', a: 'Yes, with a model made for live vocals. Studio models are more fragile and more likely to feed back.' },
      { q: 'What does cardioid mean?', a: 'It picks up sound mainly from the front and rejects much of the sound behind it.' },
      { q: 'How should I store a studio microphone?', a: 'Keep it in its case with a drying packet, away from dust, heat and damp.' },
    ],
  },

  'music-audio/dynamic-vocal-mics': {
    title: 'Dynamic Microphone & Vocal Mic Shop',
    description: 'Shop a dynamic microphone for singing, speech and interviews from Sennheiser, Shure and RODE. Handheld and wireless options. AUD prices inc. GST.',
    h1: 'Dynamic Microphone & Vocal Mic Range',
    intro: 'Choose a dynamic microphone that can handle loud stages, busy rooms and years of use. Shop Sennheiser, Shure and RODE for singing, speech and interviews.',
    sections: [
      {
        heading: 'Why choose a dynamic microphone?',
        paragraphs: [
          'Choose a dynamic microphone when you need toughness and control. It handles loud sound, rejects more background noise and normally needs no phantom power. That makes it a safe choice for live singing, rehearsals, speeches and untreated rooms, where a sensitive studio model would pick up too much.',
          'Most dynamic mics need more gain than condensers, so check that your mixer or interface has enough.',
        ],
      },
      {
        heading: 'What is the best microphone for singing live?',
        paragraphs: [
          'The best microphone for singing is one that suits your voice and stays clear on a loud stage. A cardioid dynamic mic is the simplest to use. A supercardioid rejects more sound from the sides, but you must stay on the centre and place the monitor speakers with care.',
          'The Sennheiser e935 is a cardioid dynamic vocal microphone, and the e945 is supercardioid. The best vocal mic for a quiet singer may be a handheld condenser such as the Shure KSM9.',
        ],
      },
      {
        heading: 'Should a vocal microphone be wired or wireless?',
        paragraphs: [
          'Choose wired for reliability and value, and wireless if you move around or share the microphone with an audience. A wireless singing microphone needs charged batteries and a legal frequency. In Australia, check that the band is approved before you use it, especially with second-hand or imported systems.',
          'Handheld transmitters and full kits are in [Wireless Systems](/shop/music-audio/wireless-systems/). They are listed by frequency, so match them to your receiver.',
        ],
      },
    ],
    faq: [
      { q: 'Can I record with a dynamic microphone?', a: 'Yes. A dynamic microphone suits rock vocals, podcasts, guitar amps and any room with echo.' },
      { q: 'How close should I hold a microphone for singing?', a: 'About two to five centimetres on stage. Pull back slightly for loud notes and keep your hand off the grille.' },
      { q: 'How do I clean a vocal mic?', a: 'Unscrew the grille, wash it in mild soapy water and dry it fully before refitting. Never wet the capsule.' },
      { q: 'Do these microphones include a cable?', a: 'Often not. Check the box contents and add an XLR lead from [Audio Cables](/shop/cables-connectors/audio-cables/).' },
    ],
  },

  'music-audio/instrument-drum-mics': {
    title: 'Drum Microphone & Instrument Mic Shop',
    description: 'Shop a drum microphone or full kit pack from Audix, Shure, Sennheiser, Lewitt and Samson. For stage and studio. Australian stock, AUD prices inc. GST.',
    h1: 'Drum Microphone & Instrument Mic Range',
    intro: 'Capture every hit clearly. Buy one drum microphone for a problem drum, or a matched pack that covers the whole kit for stage and studio.',
    sections: [
      {
        heading: 'How many microphones do you need for a drum kit?',
        paragraphs: [
          'You can record a kit with as few as two, but four is a flexible start: one for kick, one for snare and two above for cymbals. Seven gives each tom its own channel. More microphones mean more control, but also more setup time and more inputs on your mixer.',
          'A drum microphone kit costs less than buying each piece alone and usually includes clips. A four-piece drum mic set suits home recording, while larger drum kit microphone packs suit live work.',
        ],
      },
      {
        heading: 'What makes a good kick drum mic?',
        paragraphs: [
          'It should handle very loud sound and capture both the low thump and the click of the beater. Place it just inside the port for a balanced sound, closer to the beater for attack, or further out for more body. Move it a few centimetres at a time and listen.',
          'The Audix D6 is a bass drum microphone with a shaped, modern sound. It can also work on bass guitar cabinets.',
        ],
      },
      {
        heading: 'Which brands should you compare?',
        paragraphs: [
          'Compare Audix, Shure, Lewitt, Samson and Sennheiser by what is in the box, not only the number of pieces. Look for a hard case, rim clips and cables. If you already own a good snare mic, buying single drum microphones can be better value than a full pack.',
          'A Shure microphone drum kit such as the PGA seven-piece pack includes a case and cables. For mixers with enough inputs, see [Live Mixers](/shop/dj-live-sound/live-mixers/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use one drum microphone for the whole kit?', a: 'Yes, for practice or a vintage sound. Place it above or in front of the kit and balance the drums by how hard you play.' },
      { q: 'Do overhead mics need phantom power?', a: 'Usually, because most are condensers. Kick, snare and tom microphones are often dynamic and do not need it.' },
      { q: 'Can these mics record guitar amps and brass?', a: 'Many can. A snare or tom mic that handles loud sound often suits amps and horns too.' },
      { q: 'Are stands included with a pack?', a: 'Usually not. Check the contents, and allow for a short stand for the kick and two tall ones for overheads.' },
    ],
  },

  'music-audio/usb-broadcast-mics': {
    title: 'USB Microphone & Broadcast Mic Shop — RODE',
    description: 'Shop a USB microphone for podcasts, streaming, voice-over and calls from RODE, Audio-Technica, Shure and Behringer. AUD prices inc. 10% GST.',
    h1: 'USB Microphone & Broadcast Mic Range',
    intro: 'Plug in and sound better in minutes. A USB microphone connects straight to your computer, so you can record, stream or join calls without extra equipment.',
    sections: [
      {
        heading: 'Which USB microphone should you buy?',
        paragraphs: [
          'Choose by your room first. In a quiet room, a condenser captures more detail. In a noisy or echoing room, a dynamic model close to your mouth is safer. Then check for a headphone socket, a mute button and a stand, because these make daily use much easier.',
          'The compact RODE NT USB microphone range includes the Mini and the NT-USB+. Any USB mic should sit about a hand-width from your mouth.',
        ],
      },
      {
        heading: 'Is a USB condenser microphone good for streaming?',
        paragraphs: [
          'Yes, if your room is fairly quiet and your keyboard is not right beside it. A condenser hears more of everything, including fans and clicks. Speak across the front, keep the gain low and move closer. If noise is still a problem, change to a dynamic model.',
          'Audio-Technica makes a cardioid condenser microphone USB version of its AT2020. As a gaming microphone, look for easy mute and zero-delay headphone monitoring.',
        ],
      },
      {
        heading: 'When is a broadcast XLR model better?',
        paragraphs: [
          'Choose XLR when you record several people, want outboard gear, or need parts you can upgrade separately. A broadcast microphone feeds an interface or mixer, which gives finer control of level and tone. It costs more overall, so it makes sense when audio is a regular part of your work.',
          'For a single PC microphone, USB is simpler. For XLR, start with [Audio Interfaces](/shop/music-audio/audio-interfaces/) and [Podcast Microphones](/shop/streaming-podcasting/podcast-microphones/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use two USB microphones at once?', a: 'Sometimes, but many programs only accept one device. For two people, an interface with two XLR inputs is more reliable.' },
      { q: 'Does a USB microphone work with a phone?', a: 'Many do through USB-C. Older iPhones need an adapter, and some microphones need more power than a phone supplies.' },
      { q: 'Do I need a pop filter?', a: 'It helps with P and B sounds. If you do not have one, speak slightly to the side of the microphone.' },
      { q: 'Is the warranty Australian?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'music-audio/shotgun-camera-lavalier-mics': {
    title: 'Lavalier Microphone & Shotgun Mic Shop',
    description: 'Shop a lavalier microphone, shotgun or on-camera mic from RODE, Sennheiser, Sony and Shure. Clear sound for video. AUD prices inc. GST.',
    h1: 'Lavalier Microphone & Shotgun Mic Range',
    intro: 'Get clean speech in every shot. Choose a lavalier microphone for hands-free talking, or a shotgun when the microphone must stay out of frame.',
    sections: [
      {
        heading: 'Should you use a lavalier microphone or a shotgun?',
        paragraphs: [
          'Use a lavalier microphone when the speaker moves, turns or works with their hands. Use a shotgun when you do not want a visible microphone, or when several people take turns. In echoing rooms, the lavalier is usually safer because it stays close to the mouth.',
          'Lav mics can pick up clothing noise, so test them before filming. Many crews record both and choose the better one later.',
        ],
      },
      {
        heading: 'Which camera microphone is best for video?',
        paragraphs: [
          'Choose a compact on-camera model for vlogs and run-and-gun work, and a longer shotgun on a boom for interviews. An on-camera model improves on built-in sound, but distance still limits it. If the subject is more than about a metre away, move the microphone, not just the gain.',
          'A camera microphone such as the RODE VideoMic NTG works with cameras and computers. Sennheiser and Sony cover longer professional shotguns.',
        ],
      },
      {
        heading: 'Do you need wired or wireless?',
        paragraphs: [
          'Choose wired for seated interviews and tight budgets, because there is no battery or signal to manage. Choose wireless when the presenter walks. A lavalier mic wired to a small recorder is another reliable option. Check the plug before you order, since transmitters and cameras use different connectors.',
          'A wireless lapel mic system or wireless lavalier microphone system includes a transmitter and receiver. For a wireless microphone for iPhone, check for USB-C or Lightning. More kits are in [Wireless Systems](/shop/music-audio/wireless-systems/).',
        ],
      },
    ],
    faq: [
      { q: 'Where should I place a lavalier microphone?', a: 'Centre it on the chest, about a hand-width below the chin. Keep it away from necklaces, zips and loose fabric.' },
      { q: 'Is a lapel mic the same as a lavalier?', a: 'Yes. A lapel mic, lavalier and clip on microphones usually mean the same small, wearable type.' },
      { q: 'Do shotgun mics zoom in on sound?', a: 'No. They reject sound from the sides, but they still need to be close to the speaker.' },
      { q: 'How do I stop wind noise?', a: 'Use a furry windshield outdoors. The foam cover is mainly for indoor use and breath.' },
    ],
  },

  'music-audio/wireless-systems': {
    title: 'Wireless Mic System Shop — Sennheiser, RODE',
    description: 'Shop a wireless mic system for video, stage and presentations from Sennheiser, Sony, RODE, Shure, DJI and Hollyland. AUD prices inc. GST.',
    h1: 'Wireless Mic Systems & In-Ear Monitors',
    intro: 'Move freely without losing sound. Find a wireless mic for filming, speaking or performing, plus in-ear systems for hearing yourself on stage.',
    sections: [
      {
        heading: 'How do you choose a wireless mic system?',
        paragraphs: [
          'Choose by the job. Clip-on 2.4GHz kits are quick for video. Stage systems on approved UHF bands suit larger venues and longer use. Then check the number of speakers, battery life and range. Real range is shorter than the figure on the box when people and walls block the signal.',
          'A complete system wireless microphone kit includes a transmitter and receiver. Parts sold alone must match by series and band.',
        ],
      },
      {
        heading: 'Which system suits two presenters?',
        paragraphs: [
          'Buy a kit with two transmitters and one receiver that records each voice on its own track. This lets you fix one person without changing the other. A dual channel wireless microphone system is also lighter on a camera than two separate receivers and uses fewer cables.',
          'RODE, DJI and Hollyland make compact wireless mics for two people. A wireless lapel microphone system from Sennheiser or Sony is a step up for broadcast work.',
        ],
      },
      {
        heading: 'What do musicians need for the stage?',
        paragraphs: [
          'Singers need a handheld transmitter, guitarists need a bodypack with a jack lead, and anyone using in-ears needs a separate monitor system. These are not interchangeable, so read the kit name with care. Always check that the frequency band is legal in Australia before you switch on.',
          'The Shure BLX14 is a wireless guitar system. A Sennheiser wireless in ear monitor system sends a mix to your earphones, and this type is also called a wireless IEM system. If you want a Shure wireless mic for singing, compare [Dynamic & Vocal Mics](/shop/music-audio/dynamic-vocal-mics/).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a licence for a wireless mic in Australia?', a: 'Many low-power systems can be used without an individual licence on approved bands. Check the current ACMA rules for your model.' },
      { q: 'Why does my wireless mic drop out?', a: 'Common causes are low batteries, blocked line of sight and busy frequencies. Move the receiver closer and scan for a clear channel.' },
      { q: 'What is 32-bit float recording?', a: 'It stores a very wide range of levels, so loud peaks are easier to recover. It cannot fix a badly placed microphone.' },
      { q: 'Can I use several systems together?', a: 'Yes, if each uses a different clear frequency. Plan the channels before the event.' },
    ],
  },

  'music-audio/audio-interfaces': {
    title: 'Audio Interface Shop — Focusrite, Audient',
    description: 'Shop an audio interface for home recording, streaming and studios from Focusrite, Behringer, Audient, SSL and Arturia. AUD prices inc. GST.',
    h1: 'Audio Interface Range',
    intro: 'Connect microphones, guitars and speakers to your computer. The right audio interface gives you clean sound, easy level control and room to grow.',
    sections: [
      {
        heading: 'What does an audio interface do?',
        paragraphs: [
          'An audio interface turns the signal from a microphone or instrument into digital sound for your computer, and sends playback to your speakers or headphones. It replaces the basic sound input in a laptop. The main benefits are cleaner recordings, proper connections and less delay while you play.',
          'A USB audio interface suits most homes. Thunderbolt models serve larger studios with many channels.',
        ],
      },
      {
        heading: 'How many inputs do you need?',
        paragraphs: [
          'Count what you will record at the same time, then add one or two spare. One person singing with a guitar needs two inputs. A podcast with three guests needs four. A drum kit can use eight or more. Extra inputs only help if they have microphone preamps.',
          'The Focusrite Scarlett 2i2 USB audio interface has two inputs and is a common first step. An audio interface for guitar needs an instrument input, often marked Inst or Hi-Z.',
        ],
      },
      {
        heading: 'Which brand and connection should you choose?',
        paragraphs: [
          'Choose the connection your computer already has, then compare preamps, software and controls. An audio interface with USB C may still work on a USB-A port with the right cable. For an audio interface for PC use, check that the maker offers a stable Windows driver.',
          'A Behringer audio interface is a low-cost start. The Apollo audio interface line from Universal Audio adds built-in processing. If you want a PreSonus audio interface, look for the Quantum models, listed here under Fender. Add speakers from [Studio Monitors](/shop/music-audio/studio-monitors-subwoofers/).',
        ],
      },
    ],
    faq: [
      { q: 'Will an audio interface improve sound quality?', a: 'Yes, compared with a laptop input. The microphone, room and placement still matter more.' },
      { q: 'What is latency?', a: 'It is the delay between playing and hearing a note. Use direct monitoring or a smaller buffer setting to reduce it.' },
      { q: 'What does phantom power do?', a: 'It sends 48V through the XLR cable to power most condenser microphones. Dynamic microphones do not need it.' },
      { q: 'Can I use one with an iPad?', a: 'Often, if the interface is class compliant. Larger models may need their own power supply.' },
    ],
  },

  'music-audio/studio-headphones': {
    title: 'Studio Headphones Shop — Beyerdynamic, AT',
    description: 'Shop studio headphones for recording, mixing and editing from Beyerdynamic, Audio-Technica, Sennheiser and Yamaha. AUD prices inc. GST.',
    h1: 'Studio Headphones Range',
    intro: 'Hear what is really in your recording. Studio headphones are made for detail and long sessions, not extra bass, so your mix sounds right elsewhere.',
    sections: [
      {
        heading: 'Should you buy open or closed studio headphones?',
        paragraphs: [
          'Buy closed-back for recording, because they stop sound leaking into the microphone. Buy open-back for mixing in a quiet room, because they sound wider and are less tiring. If you can only own one pair, closed-back is more flexible, as it works for tracking, editing and travel.',
          'The Beyerdynamic DT 770 is a well-known closed model, and the DT 990 is its open partner. Closed back studio headphones also suit shared offices.',
        ],
      },
      {
        heading: 'What do ohms mean when choosing headphones?',
        paragraphs: [
          'Ohms measure how hard a pair is to drive. Lower figures, around 30 to 80 ohms, work well with laptops, phones and small interfaces. Higher figures, such as 250 ohms, need a stronger headphone amplifier to reach a good level. A higher number does not mean better sound.',
          'If you use professional studio headphones with a high rating, add a headphone amp. Several are listed on this page.',
        ],
      },
      {
        heading: 'What are good mixing headphones?',
        paragraphs: [
          'Good mixing headphones have an even tone, so nothing sounds louder than it should. Comfort matters too, because tired ears make poor choices. Play songs you know well first, then compare your mix with them. Check the result on speakers before you call it finished.',
          'Studio monitor headphones by Audio-Technica include the M20x, M40x and M50x. Monitor headphones differ from everyday music headphones, which often lift the bass. For speakers, see [Studio Monitors](/shop/music-audio/studio-monitors-subwoofers/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use studio headphones for everyday listening?', a: 'Yes. They may sound less exciting at first because the bass is not boosted.' },
      { q: 'Are Bluetooth headphones suitable for recording?', a: 'No. Bluetooth adds delay. Use a cable for tracking and mixing, even if the headphones offer both.' },
      { q: 'Can I replace the ear pads?', a: 'Often, but it depends on the model. Worn pads change the sound, so replace them when they flatten or crack.' },
      { q: 'Are studio monitoring headphones different?', a: 'No. It is another name for the same type of product, made for detail rather than extra bass.' },
    ],
  },

  'music-audio/studio-monitors-subwoofers': {
    title: 'Studio Monitor and Subwoofer Setup Shop',
    description: 'Plan your studio monitor and subwoofer setup with ADAM Audio, KRK, Genelec, Yamaha, Dynaudio and Neumann. Australian stock, AUD prices inc. GST.',
    h1: 'Studio Monitor and Subwoofer Setup Range',
    intro: 'Mix with confidence at home or in a professional room. Build a studio monitor and subwoofer setup that suits your space, your music and your budget.',
    sections: [
      {
        heading: 'What size studio monitors do you need?',
        paragraphs: [
          'Match the speaker to the room. Four and five-inch models suit desks and small bedrooms. Seven and eight-inch models go lower, but need more space to sound balanced. In a small untreated room, a larger speaker often makes the bass less accurate, not more.',
          'Yamaha studio monitors in the HS line run from five to eight inches. Many models are sold singly, so check whether you need to order two.',
        ],
      },
      {
        heading: 'How do you add a subwoofer correctly?',
        paragraphs: [
          'Start with the main speakers, then add the subwoofer at a low level. Set the crossover so the two overlap smoothly, often around 80Hz. Place the sub near the front wall, play a steady bass line and move it until notes sound even at your seat.',
          'A KRK subwoofer comes in several sizes, and the Yamaha HS8S powered subwoofer pairs with the HS range. Turn the sub off now and then to check that your mix still works.',
        ],
      },
      {
        heading: 'Which brand should you compare?',
        paragraphs: [
          'Compare by listening, room controls and size rather than name alone. Genelec studio monitors are compact and precise, and the Genelec 8030C is a five-inch example. Neumann studio monitors use built-in processing on many models. ADAM and Dynaudio are also strong in professional rooms.',
          'KRK Rokit 8 speakers suit louder electronic music, and PreSonus studio monitor speakers are a budget-friendly start. Connect them through [Audio Interfaces](/shop/music-audio/audio-interfaces/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a studio monitor and subwoofer setup needed at home?', a: 'Not always. Good speakers alone suit many small rooms. Add a sub if you mix bass-heavy music or film sound.' },
      { q: 'How far apart should monitors be?', a: 'Form an equal triangle with your head, with the tweeters near ear height. One to one and a half metres suits most desks.' },
      { q: 'Do studio monitors need an amplifier?', a: 'Active models have one built in. Passive models need a separate power amplifier.' },
      { q: 'Are these sold in pairs?', a: 'Some are single and some are pairs. The product name or details will say which.' },
    ],
  },

  'music-audio/recorders-mixers': {
    title: 'Audio Mixer and Recorder Shop — Zoom, RODE',
    description: 'Shop an audio mixer and recorder for podcasts, bands and film sound from Zoom, RODE, Tascam and Yamaha. Genuine Australian stock, AUD inc. GST.',
    h1: 'Audio Mixer and Recorder Range',
    intro: 'Record interviews, bands and podcasts without a computer. Choose a pocket recorder, a field unit or an audio mixer and recorder that does both jobs.',
    sections: [
      {
        heading: 'Do you need an audio mixer and recorder in one?',
        paragraphs: [
          'Choose a combined unit when you run several microphones live and want a recording as well. It saves space, cables and setup time. Choose a separate recorder when you work alone or on location, because it is smaller, lighter and runs on batteries for longer.',
          'The Zoom LiveTrak line and RODECaster consoles are combined units. RODECaster models focus on podcasts, with sound pads and phone connections.',
        ],
      },
      {
        heading: 'Which Zoom recorder should you choose?',
        paragraphs: [
          'Choose by the number of microphones you need to connect. The smallest models use their own built-in pair. Larger handheld models add XLR sockets for external microphones, and the F series is made for film sound. Many newer versions record in 32-bit float, which makes levels easier to manage.',
          'The Zoom H1 range is pocket-sized for notes, music practice and simple video. The Zoom H5 recorder adds XLR inputs. A Zoom recorder also makes a useful backup on a paid shoot.',
        ],
      },
      {
        heading: 'What is a multi track recorder used for?',
        paragraphs: [
          'It records each microphone separately, so you can change the balance later. That helps when one guest is quiet or the drums are too loud. A multitrack recorder needs a fast memory card and more editing time, so use a stereo recording for quick jobs.',
          'Tascam and Zoom offer handheld and desktop versions. A Behringer audio mixer such as the FLOW 8 is a compact choice for small events. For bigger desks, see [Live Mixers](/shop/dj-live-sound/live-mixers/).',
        ],
      },
    ],
    faq: [
      { q: 'Can an audio mixer and recorder work as a USB interface?', a: 'Many can. Check how many separate channels each one sends to the computer.' },
      { q: 'What memory card should I use?', a: 'Use a card type and size listed by the maker, format it in the recorder and test it before an important job.' },
      { q: 'WAV or MP3?', a: 'Use WAV for anything you will edit. MP3 files are smaller and suit notes or sharing.' },
      { q: 'Can I plug a recorder into a camera?', a: 'Yes, if it has a line output. Set the camera level low to avoid distortion.' },
    ],
  },

  'music-audio/preamps-outboard': {
    title: 'Microphone Preamp & Outboard Gear Shop',
    description: 'Shop a microphone preamp, compressor or channel strip from Warm Audio, Universal Audio, SSL, Behringer and Audient. AUD prices inc. 10% GST.',
    h1: 'Microphone Preamp & Outboard Range',
    intro: 'Shape your sound before it reaches the computer. Add a microphone preamp, compressor or equaliser to a home studio or professional rack.',
    sections: [
      {
        heading: 'What does a microphone preamp do?',
        paragraphs: [
          'It raises the very quiet signal from a microphone to a level your recorder can use. Your interface already has one, so an external model is about character, extra clean gain or more inputs. The difference is often subtle, so fix the room and microphone position first.',
          'Quiet voices on dynamic microphones benefit most from more gain. A mic preamp with low noise helps there.',
        ],
      },
      {
        heading: 'Is a tube or solid-state preamp better?',
        paragraphs: [
          'Neither is better for every job. Tube pre amps can add gentle warmth when pushed, which can flatter vocals and bass. Solid-state designs range from very clean to thick and punchy. Choose clean if you record many styles, and coloured if you already know the sound you want.',
          'Warm Audio builds microphone preamps inspired by classic British and American designs. The WA-MPX is a tube model, and the WA73 is solid-state.',
        ],
      },
      {
        heading: 'When should you buy a channel strip?',
        paragraphs: [
          'Buy one when you want a preamp, equaliser and compressor in a single unit. It is a quick way to record a finished vocal and takes less rack space than three boxes. Separate units cost more, but let you mix brands and replace one part at a time.',
          'Connect a microphone preamplifier to a line input, not a mic input, to avoid adding a second preamp. You will need an [audio interface](/shop/music-audio/audio-interfaces/) with line inputs.',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a mic pre amp if I have an interface?', a: 'Not to get started. Add one when you need more gain, more inputs or a certain tone.' },
      { q: 'Can a microphone preamp damage a ribbon mic?', a: 'Phantom power can harm some ribbon microphones. Check the manual and turn 48V off before you connect one.' },
      { q: 'What is a 500-series module?', a: 'It is a small unit that slides into a powered rack. You must buy the rack separately.' },
      { q: 'Should I compress while recording?', a: 'Use light compression if you are sure of the setting. You cannot fully undo it later.' },
    ],
  },

  'guitars-basses/acoustic-guitars': {
    title: 'Acoustic Guitar Shop — Yamaha, Gibson, Martin',
    description: 'Shop an acoustic guitar from Yamaha, Gibson, Epiphone, Martin, Ibanez, Cort and Fender. Beginner packs to solid-wood models. AUD prices inc. GST.',
    h1: 'Acoustic Guitar Range',
    intro: 'Find an acoustic guitar you will want to pick up every day, from first instruments and value packs to solid-wood models for stage and studio.',
    sections: [
      {
        heading: 'How do you choose an acoustic guitar?',
        paragraphs: [
          'Choose a comfortable body size first, then sound, then looks. A dreadnought is loud and full, which suits strumming. A concert or orchestra shape is smaller and clearer, which suits fingerpicking. If your arm feels lifted or your shoulder gets tight, try a smaller body.',
          'A steel string acoustic guitar has a bright tone for folk, pop and country. For softer strings, see [Classical & Nylon Guitars](/shop/guitars-basses/classical-nylon-guitars/).',
        ],
      },
      {
        heading: 'What is a good beginner acoustic guitar?',
        paragraphs: [
          'A good beginner acoustic guitar stays in tune and has strings that sit low enough to press without pain. Packs with a bag and tuner save a second purchase. Ask for a basic setup if the strings feel high, because a stiff guitar puts many new players off.',
          'Yamaha FG800 Gigmaker and Cort Trailblazer packs are made for first players. The Fender CD-60S is another starting point.',
        ],
      },
      {
        heading: 'When is a solid-wood guitar worth the money?',
        paragraphs: [
          'It is worth it when you play often and can hear the difference. A solid top moves more freely than laminate and usually opens up with age. All-solid models cost more and need steady humidity, so keep them in a case with a humidifier during dry weather.',
          'Compare a Martin acoustic guitar for balance, a Gibson acoustic guitar for warmth and a Yamaha acoustic guitar for value across many levels. A Fender acoustic guitar often has a slim neck. The best acoustic guitar is the one that suits your hands.',
        ],
      },
    ],
    faq: [
      { q: 'What should I check on an acoustic guitar for sale?', a: 'Look for a straight neck, clean frets, low string height and no cracks. Also confirm what case or bag is included.' },
      { q: 'How often should I change strings?', a: 'Every one to three months suits regular players. Change them sooner if they look dull or will not stay in tune.' },
      { q: 'Do all acoustic guitars plug in?', a: 'No. Choose a model with a pickup if you perform. See [Acoustic-Electric Guitars](/shop/guitars-basses/acoustic-electric-guitars/).' },
      { q: 'Do you stock left-handed models?', a: 'Yes, a small number, including Yamaha and Fender options. Contact us if you need a specific one.' },
    ],
  },

  'guitars-basses/acoustic-electric-guitars': {
    title: 'Acoustic Electric Guitar Shop — Taylor, Maton',
    description: 'Shop an acoustic electric guitar from Taylor, Maton, Cole Clark, Yamaha, Martin and Sigma. Ready for stage or home. AUD prices inc. 10% GST.',
    h1: 'Acoustic Electric Guitar Range',
    intro: 'Play unplugged at home, then plug in on stage. An acoustic electric guitar has a built-in pickup, so there is no microphone to set up.',
    sections: [
      {
        heading: 'What is an acoustic electric guitar?',
        paragraphs: [
          'It is a hollow acoustic guitar with a pickup and usually a small preamp. It sounds like a normal acoustic in the room, and connects to an amplifier or mixer with a jack lead. Most have volume and tone controls on the side, and many include a tuner.',
          'It is not the same as a solid-body electric. An electric acoustic guitar needs no amplifier for practice.',
        ],
      },
      {
        heading: 'Which brands are made in Australia?',
        paragraphs: [
          'Maton and Cole Clark both build guitars in Melbourne and use Australian timbers on many models. That makes them a natural choice if you want an acoustic electric guitar Australia is known for. Blackwood sounds warm and focused, and bunya gives a lively, clear top end.',
          'Taylor is known for easy-playing necks. A Martin acoustic guitar with a pickup keeps a traditional voice.',
        ],
      },
      {
        heading: 'What should you check before playing live?',
        paragraphs: [
          'Check how the pickup sounds through a real speaker, not only how the guitar sounds in your hands. Look for easy controls, a battery you can change quickly and a cutaway if you play high notes. Bring a spare battery and lead to every show.',
          'Yamaha acoustic guitar models cover many budgets, and Fender acoustic guitars such as the CD-60SCE are simple starters. Add an amp from [Acoustic & Keyboard Amps](/shop/amps-effects/acoustic-keyboard-amps/). If you never plug in, standard [acoustic guitars](/shop/guitars-basses/acoustic-guitars/) cost less.',
        ],
      },
    ],
    faq: [
      { q: 'Can I plug an acoustic electric guitar into a normal guitar amp?', a: 'Yes, but it may sound thin or boxy. An acoustic amp or PA speaker gives a more natural result.' },
      { q: 'How do I stop feedback?', a: 'Turn down, stand to the side of the speaker and use a soundhole cover. A notch or phase switch also helps.' },
      { q: 'Do acoustic electric guitars need a battery?', a: 'Most do, for the preamp. Unplug the lead after playing, because leaving it in can drain the battery.' },
      { q: 'Can I pay in instalments?', a: 'Pay in 4 is available on products priced from $400 AUD. See the [financing page](/financing/).' },
    ],
  },

  'guitars-basses/classical-nylon-guitars': {
    title: 'Classical Guitar Shop — Katoh, Cordoba',
    description: 'Shop a classical guitar from Katoh, Cordoba, Yamaha, Altamira and Valencia. Quarter, half, three-quarter and full sizes. AUD prices inc. GST.',
    h1: 'Classical Guitar Range',
    intro: 'Enjoy a warm sound and gentle strings. Choose a classical guitar for lessons, exams or concert playing, in sizes for children and adults.',
    sections: [
      {
        heading: 'What size classical guitar do you need?',
        paragraphs: [
          'Most teenagers and adults use full size. As a rough guide, quarter size suits ages four to six, half size suits six to eight and three-quarter size suits eight to eleven. Height and arm length matter more than age, so check with the teacher before buying.',
          'A Valencia classical guitar comes in several child sizes. Altamira and Admira also make smaller models.',
        ],
      },
      {
        heading: 'Are classical guitars for beginners easier to play?',
        paragraphs: [
          'They are easier on the fingertips, because nylon strings are softer than steel. The neck is wider, though, which can feel large for small hands. A nylon guitar suits fingerpicking, classical, bossa nova and flamenco, but is less suited to loud strumming with a pick.',
          'A Yamaha classical guitar or student Katoh is a sensible classical guitar for beginners. Never fit steel strings, as they can damage the instrument.',
        ],
      },
      {
        heading: 'Is a cedar or spruce top better?',
        paragraphs: [
          'Cedar sounds warm and responds easily to a light touch. Spruce sounds clearer, projects well and often develops more with playing. Neither is better, so listen for the one that suits your music. A solid top is a bigger step up in sound than the timber choice itself.',
          'A Cordoba classical guitar range includes both, and some have pickups. A nylon string classical guitar with a cutaway is handy for modern styles. For steel strings, see [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/).',
        ],
      },
    ],
    faq: [
      { q: 'What should I check on classical guitars for sale?', a: 'Check the size, top timber, string height and whether a case is included. Confirm the scale length for children.' },
      { q: 'Why does a new classical guitar go out of tune?', a: 'New nylon strings stretch for several days. Tune the classical guitar often and it will settle.' },
      { q: 'Do I need a footstool?', a: 'Traditional technique uses a footstool or guitar support to raise the neck. Your teacher can advise.' },
      { q: 'Do you deliver outside Melbourne?', a: 'Yes. We ship Australia-wide, and delivery is free on orders over $500.' },
    ],
  },

  'guitars-basses/travel-mini-guitars': {
    title: 'Travel Guitar & Mini Guitar Shop — Taylor',
    description: 'Shop a travel guitar or mini acoustic from Taylor, Martin, Yamaha, Cort, Crafter and Maton. Small bodies, real sound. AUD prices inc. 10% GST.',
    h1: 'Travel Guitar & Mini Guitar Range',
    intro: 'Take your music with you. A travel guitar is shorter and lighter than a full-size model, so it suits flights, campsites, couches and smaller players.',
    sections: [
      {
        heading: 'What is the best size for a travel guitar?',
        paragraphs: [
          'Choose the smallest guitar that still feels comfortable for your hands. Very short scales pack well but can feel cramped and loose. Models with a slightly longer scale play more like a normal guitar and hold their tuning better. Measure the bag as well as the guitar before you fly.',
          'The Baby Taylor and Taylor GS Mini show the difference between very compact and slightly larger designs.',
        ],
      },
      {
        heading: 'Is a mini acoustic guitar good for beginners?',
        paragraphs: [
          'Yes, for children, smaller adults and anyone who finds a big body awkward. A small acoustic guitar needs less reach and often feels easier to hold on the couch. It will have less bass and volume, so test a larger model too if you plan to perform.',
          'The Yamaha APXT2 is a 3/4 acoustic guitar with a pickup. When comparing any 3 4 acoustic guitar, check whether it uses steel or nylon strings.',
        ],
      },
      {
        heading: 'Can you plug in a compact guitar?',
        paragraphs: [
          'Many have a pickup, so they can go straight into an amplifier or mixer. This also hides the smaller body sound, which makes them useful on stage. Look for an E or a small e in the model name, then confirm it in the product details.',
          'Martin Junior and Crafter Mino models include electronics. If you want a travel electric guitar, look for the Blackstar Carry-On in [Electric Guitars](/shop/guitars-basses/electric-guitars/). A compact acoustic guitar is still the simplest travel acoustic guitar, as it needs no amp.',
        ],
      },
    ],
    faq: [
      { q: 'Can I take a travel guitar on a plane?', a: 'Often, but airlines set their own rules. Check the bag size with your airline and loosen the strings slightly if it goes in the hold.' },
      { q: 'Do travel guitars stay in tune?', a: 'Good ones do. Use slightly heavier strings on short scales if they feel loose, after checking the maker\'s advice.' },
      { q: 'Does a bag come with it?', a: 'Many include a padded bag. Check the product name for gigbag or hard bag.' },
      { q: 'Can an adult use a 3/4 guitar?', a: 'Yes. Many adults like the shorter reach, though wide fingers may find the frets tight.' },
    ],
  },

  'guitars-basses/electric-guitars': {
    title: 'Electric Guitars for Sale — Yamaha, Fender',
    description: 'Browse electric guitars for sale from Yamaha, Fender, Squier, Ibanez, Epiphone and Jackson. First guitars to stage models. AUD prices inc. GST.',
    h1: 'Electric Guitars for Sale in Australia',
    intro: 'Find the sound and feel you want. Compare electric guitars for sale by brand, body and pickup type, with choices for first lessons and regular gigs.',
    sections: [
      {
        heading: 'What is a good beginner electric guitar?',
        paragraphs: [
          'A good beginner electric guitar is comfortable, stays in tune and works for several styles. A model with a mix of single-coil and humbucker pickups gives clean, bluesy and heavy sounds in one instrument. Leave money for a small amp, lead, strap and tuner as well.',
          'The Yamaha electric guitar range starts with the Pacifica 012 and 112, which suit first-time players. Squier and Jackson also make starter models.',
        ],
      },
      {
        heading: 'Which body and pickup style suits your music?',
        paragraphs: [
          'Single-coil pickups sound bright and clear, which suits funk, blues and indie. Humbuckers sound thicker and quieter, which suits rock and metal. Body shape affects balance more than tone, so choose one that sits well when you stand. A semi-hollow body adds warmth, but may feed back at high volume.',
          'A Fender Stratocaster electric guitar is a classic single-coil design. An Ibanez electric guitar often has a thin, fast neck.',
        ],
      },
      {
        heading: 'What should you check when you buy electric guitar models online?',
        paragraphs: [
          'Check the exact model, finish, fingerboard timber and whether a case is included. Look at the bridge too, because fixed bridges are easier for beginners to tune. When comparing electric guitar Australia prices, make sure GST and the local warranty are part of the figure.',
          'We list one left handed electric guitar and one baritone electric guitar here, so ask us if you need other options. The best electric guitar still needs a good amp, so see [Practice & Portable Amps](/shop/amps-effects/practice-portable-amps/).',
        ],
      },
    ],
    faq: [
      { q: 'Are the electric guitars for sale here Australian stock?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
      { q: 'Can I learn on electric first?', a: 'Yes. Electric guitars have lighter strings and thinner necks, which many beginners find easier than acoustic.' },
      { q: 'Do I need an amp?', a: 'You can practise quietly without one, but an amp or headphone amp is part of the sound.' },
      { q: 'What strings should I use?', a: 'Sets starting at 9 or 10 suit most standard-tuned guitars. Lighter strings bend easily, and heavier ones suit low tunings.' },
    ],
  },

  'guitars-basses/bass-guitars': {
    title: 'Bass Guitar Shop — Yamaha, Ibanez, Fender',
    description: 'Shop a bass guitar from Yamaha, Ibanez, Fender, Squier and Epiphone. Short-scale, beginner and stage models. Australian stock, AUD inc. GST.',
    h1: 'Bass Guitar Range',
    intro: 'Hold the band together. Choose a bass guitar that feels right on your shoulder and in your hands, from first short-scale models to stage instruments.',
    sections: [
      {
        heading: 'Which bass guitar is best for beginners?',
        paragraphs: [
          'Choose a four-string model with a comfortable neck and simple controls. Four strings cover most music and are easier to mute cleanly. If the frets feel far apart, try a short-scale model, which has less reach and softer string tension. Weight matters too, so check it before you order.',
          'A Yamaha bass guitar such as the TRBX174 is a clear starting point. The Ibanez Mikro is a short-scale choice.',
        ],
      },
      {
        heading: 'What is the difference between Precision and Jazz styles?',
        paragraphs: [
          'A Precision style has one split pickup and a strong, simple sound. A Jazz style has two pickups and a slimmer neck, so it can sound brighter and more varied. Precision suits players who want one solid tone. Jazz suits players who change between fingerstyle, slap and softer parts.',
          'We stock a Fender bass guitar in Precision form. If you want the Fender Jazz bass guitar sound, there is a Squier Classic Vibe version by Fender\'s own budget brand.',
        ],
      },
      {
        heading: 'Should you choose active or passive electronics?',
        paragraphs: [
          'Passive basses are simple, warm and need no battery. Active basses have a preamp, so you can boost or cut bass and treble from the instrument. They are flexible on stage, but stop working when the battery is flat. Carry a spare and unplug the lead after playing.',
          'Many an Ibanez electric bass guitar has active controls. Complete your rig with [Bass Amplifiers](/shop/amps-effects/bass-amplifiers/), as electric bass guitars can damage small guitar amps at high volume.',
        ],
      },
    ],
    faq: [
      { q: 'What should I look for in a bass guitar for sale?', a: 'Check the scale length, number of strings, weight and electronics. Confirm whether a bag is included.' },
      { q: 'Can I play a bass guitar through a guitar amp?', a: 'Only quietly. Low notes can damage a guitar speaker, so use a bass amp or headphones for practice.' },
      { q: 'Do I need five strings?', a: 'Not at first. A fifth string adds lower notes for metal, gospel and modern pop, but takes more muting.' },
      { q: 'Are bass guitars hard on the fingers?', a: 'They can be at first. Short sessions and a good setup help, and most players adjust within a few weeks.' },
    ],
  },

  'guitars-basses/ukuleles-mandolins-banjos': {
    title: 'Ukulele, Banjo & Resonator Guitar Shop',
    description: 'Shop a Kala ukulele, a six-string banjo or a resonator guitar from Bourbon Street and Gretsch. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'Ukulele, Banjo & Resonator Range',
    intro: 'Add a new voice to your music. This small range covers the ukulele and banjo, plus a wider choice of resonator guitars for blues and slide.',
    sections: [
      {
        heading: 'Which ukulele size should you buy?',
        paragraphs: [
          'Choose by hand size and sound. Soprano is the smallest and brightest. Concert is a little larger. Tenor has more room between the frets and a fuller tone, so many adults like it. Baritone is the largest and is usually tuned like the top four strings of a guitar.',
          'We currently list tenor and baritone models. Each Kala brand ukulele here is a step above a basic school instrument.',
        ],
      },
      {
        heading: 'Is a banjo easy for guitar players?',
        paragraphs: [
          'A six string banjo guitar is, because it uses normal guitar tuning and chord shapes. You get the bright banjo sound without learning a new layout. Traditional bluegrass uses a five-string banjo with a different tuning, so choose that type if you want to play in that style.',
          'The one banjo for sale here is the Tanglewood Union six-string.',
        ],
      },
      {
        heading: 'What is a resonator guitar?',
        paragraphs: [
          'It is a guitar with metal cones inside that make it louder and more metallic. Players use it for blues, slide and country. A single-cone model sounds direct and punchy, while a tricone sounds smoother and rings for longer. Metal bodies are heavier than wooden ones, so check the weight.',
          'Bourbon Street models make up most of this page, and Gretsch and Bryden offer other choices. For standard guitars, see [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/) or [Travel & Mini Guitars](/shop/guitars-basses/travel-mini-guitars/).',
        ],
      },
    ],
    faq: [
      { q: 'Is the ukulele easy to learn?', a: 'Yes, compared with many instruments. A ukulele has four soft strings, and many songs use only three or four chords.' },
      { q: 'What should I check in a ukulele for sale?', a: 'Check the size, timber, tuners and whether it has a pickup. Ask if a bag is included.' },
      { q: 'Can I buy ukulele models with a pickup?', a: 'Yes. The Kala baritone listed here has a pickup and a cutaway.' },
      { q: 'Do you stock mandolins?', a: 'Not at the moment. Contact us through the [contact page](/contact/) if you are looking for one.' },
    ],
  },

  'guitars-basses/guitar-cases-gig-bags': {
    title: 'Guitar Case Hardshell & Gig Bag Shop',
    description: 'Shop a guitar case hardshell, moulded or padded gig bag from Mammoth, Gator, Mono and V-Case. Fits for acoustic and classical. AUD inc. GST.',
    h1: 'Guitar Case Hardshell & Gig Bag Range',
    intro: 'Keep your guitar safe between songs. Choose a guitar case hardshell for travel and storage, or a padded bag for lessons and rehearsals.',
    sections: [
      {
        heading: 'Should you buy a hardshell case or gig bag?',
        paragraphs: [
          'Buy a hard case if the guitar will be stacked in a van, stored for long periods or worth a lot to you. Buy a padded bag if you walk, cycle or use public transport. A guitar bag is lighter and easier to carry, but gives less protection from crushing.',
          'A guitar hard case also slows changes in temperature and humidity. A good gig bag has thick padding and a firm base.',
        ],
      },
      {
        heading: 'How do you find the right fit?',
        paragraphs: [
          'Measure the body length, the width at the widest point, the depth and the total length. Compare them with the inside dimensions, not the outside. The guitar should sit snugly, with the neck supported and no pressure on the strings. A loose fit lets the instrument move and can cause damage.',
          'Guitar cases are sold by shape: dreadnought, OM, jumbo, classical and parlour. Gator guitar cases include a model shaped for the Yamaha APX.',
        ],
      },
      {
        heading: 'Which types are in this range?',
        paragraphs: [
          'Most suit acoustic and classical guitars, so check the shape before you order. For classical players there are ABS, wooden and carbon fibre choices. An acoustic guitar case from Mammoth comes in several body shapes, and Mono makes dual bags that carry two instruments at once.',
          'We list few options for solid-body players. If you need an electric guitar case, bass guitar case or bass gig bag, [contact us](/contact/) with your model and we will check. Band players can also see [Instrument Cases](/shop/brass-woodwind/instrument-cases-gig-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a guitar case hardshell safe for flights?', a: 'It is much safer than a soft bag, but no case removes all risk. Loosen the strings and pad the headstock.' },
      { q: 'Will a dreadnought case fit a jumbo?', a: 'No. A jumbo body is wider. Use a jumbo case and confirm the measurements.' },
      { q: 'Should I store my guitar in its case?', a: 'Yes, especially in dry or humid weather. Add a humidity pack and keep it away from heaters.' },
      { q: 'Can I return a case that does not fit?', a: 'See the [returns page](/returns/) for the conditions, and test the fit indoors with the tags on.' },
    ],
  },

  'amps-effects/guitar-amp-combos': {
    title: 'Guitar Combo Amp Shop — Marshall, Vox, Boss',
    description: 'Shop a guitar combo amp from Marshall, Blackstar, Vox, Boss, Orange and Fender. Digital and tube models for home or stage. AUD prices inc. GST.',
    h1: 'Guitar Combo Amp Range',
    intro: 'Get your whole sound in one box. A guitar combo amp puts the amplifier and speaker together, so you can plug in, play and carry it home.',
    sections: [
      {
        heading: 'How many watts does a guitar combo amp need?',
        paragraphs: [
          'For home, 5 to 20 watts is plenty. For rehearsals with a drummer, look at 30 to 50 watts for digital models or 15 to 30 watts for tube models. Tube watts often sound louder, because they break up smoothly. A power-reduction switch makes a bigger amp usable at home.',
          'Speaker size matters too. A 12-inch speaker gives a fuller sound than an 8-inch one.',
        ],
      },
      {
        heading: 'Is a tube, solid-state or digital amp better?',
        paragraphs: [
          'Choose tube for touch response and classic breakup, and digital for many sounds at low volume. Solid-state is simple, reliable and light. A combo tube guitar amp needs new tubes from time to time and sounds best when turned up, so think about your neighbours before you buy.',
          'The best guitar amps for you depend on where you play. Boss Katana models are flexible designs with built-in effects, and the Vox AC15 and AC30 are classic tube combos.',
        ],
      },
      {
        heading: 'Which brands should you compare?',
        paragraphs: [
          'Compare by the sound you want. Fender-style amps are clean and sparkling, Vox chimes, Marshall is known for rock crunch and Orange is thick in the mids. Blackstar and Boss cover many styles. Listen at the volume you will really use, as electric guitar amps change a lot with level.',
          'These electric guitar amplifiers all have a built-in speaker. For a separate head, see [Guitar Amp Heads](/shop/amps-effects/guitar-amp-heads/). For quiet rooms, see [Practice & Portable Amps](/shop/amps-effects/practice-portable-amps/).',
        ],
      },
    ],
    faq: [
      { q: 'What should I check in guitar amps for sale?', a: 'Check the power, speaker size, weight, headphone socket and effects loop. Confirm that a footswitch is included if you need one.' },
      { q: 'Can I add a speaker to a guitar combo amplifier?', a: 'Only if it has an extension output. Match the impedance shown in the manual.' },
      { q: 'Can I use pedals with any electric guitar amp?', a: 'Yes, through the input. An effects loop is better for delay and reverb if you use the amp\'s own distortion.' },
      { q: 'Is a guitar combo amp suitable for bass?', a: 'Not at volume. Low notes can damage the speaker, so choose a bass amp.' },
    ],
  },

  'amps-effects/guitar-amp-heads': {
    title: 'Guitar Amp Head Shop — ENGL, Marshall',
    description: 'Shop a guitar amp head from Marshall, ENGL, Friedman, Blackstar, Orange and Bad Cat. Lunchbox to 100-watt models. AUD prices inc. 10% GST.',
    h1: 'Guitar Amp Head Range',
    intro: 'Choose your sound and your speakers separately. A guitar amp head pairs with the cabinet you like, from small lunchbox designs to full 100-watt stage models.',
    sections: [
      {
        heading: 'Why choose a guitar amp head over a combo?',
        paragraphs: [
          'Choose a head when you want to change speakers, share cabinets at gigs or split the weight into two loads. You can use a small cabinet at home and a larger one on stage. A combo is simpler and often cheaper, because everything is already matched and connected.',
          'You must buy a cabinet or a suitable load box as well, so include it in your budget.',
        ],
      },
      {
        heading: 'How do you match a head to a cabinet?',
        paragraphs: [
          'Match the impedance first, shown in ohms on both units. Then choose a cabinet rated for more watts than the head produces. Always use a speaker cable, not a guitar lead. Tube guitar amplifiers can be damaged if you switch them on without a speaker or load connected.',
          'If you are unsure, read the back panel and the manual before connecting anything.',
        ],
      },
      {
        heading: 'What power and style should you buy?',
        paragraphs: [
          'A 20-watt head suits recording, small gigs and most rehearsals. A 50 or 100-watt model stays cleaner at high volume and feels stronger in the low notes. If you mostly play at home, look for low-power modes, a headphone output or built-in speaker simulation.',
          'A Marshall guitar amp such as the DSL or Origin gives classic rock tones. ENGL and Friedman focus on higher gain. The best guitar amps are the ones you can turn up enough to enjoy. For all-in-one electric guitar amps, see [Guitar Amp Combos](/shop/amps-effects/guitar-amp-combos/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a guitar amp head with headphones?', a: 'Only if it has a headphone or emulated output. Check whether it is safe to use without a cabinet connected.' },
      { q: 'How often do tubes need replacing?', a: 'It depends on use. Power tubes may last one to three years with regular playing, and preamp tubes often last longer.' },
      { q: 'What should I check in guitar amps for sale online?', a: 'Confirm the voltage is 230 to 240V for Australia, plus the warranty, channels and included footswitch.' },
      { q: 'Do electric guitar amplifiers need servicing?', a: 'Yes, now and then. Use a qualified technician, as tube amps hold dangerous voltages even when unplugged.' },
    ],
  },

  'amps-effects/practice-portable-amps': {
    title: 'Portable Guitar Amp & Practice Amp Shop',
    description: 'Shop a portable guitar amp or practice amp from Vox, Blackstar, Boss, Yamaha, Roland and Orange. Battery and headphone options. AUD inc. GST.',
    h1: 'Portable Guitar Amp & Practice Amp Range',
    intro: 'Play anywhere without upsetting the neighbours. A portable guitar amp gives you a good sound at low volume, on a desk, in a park or through headphones.',
    sections: [
      {
        heading: 'Which portable guitar amp should you buy?',
        paragraphs: [
          'Choose a pocket model for travel, a desktop model for home and a battery combo for busking. Check how it is powered first, because some use standard batteries, some recharge and some need the wall. Then look for Bluetooth, a headphone socket and built-in effects.',
          'The Yamaha THR line suits desks, and Boss and Roland Cube Street models suit street performance. A portable guitar amplifier for busking also needs a microphone input.',
        ],
      },
      {
        heading: 'What size practice amp do you need?',
        paragraphs: [
          'One to ten watts is enough for a bedroom. A larger speaker sounds fuller at the same volume, so a ten-watt combo can feel more satisfying than a tiny speaker. If you will play with a drummer, choose a bigger combo, because a small amp will not keep up.',
          'A guitar practice amplifier with a digital display is not essential. Simple controls often mean more playing time.',
        ],
      },
      {
        heading: 'Is a mini guitar amp or headphone amp better?',
        paragraphs: [
          'A mini amp is better when you want to hear yourself in the room or play with a friend. A guitar headphone amp is better late at night, because nobody else hears it. It plugs straight into the guitar and fits in a pocket, so it suits travel too.',
          'The Blackstar FLY 3 is a small amp for desks, and Vox amPlug models are headphone amps. A portable practice amp with both options covers most days. For bands, see [Guitar Amp Combos](/shop/amps-effects/guitar-amp-combos/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a portable guitar amp for bass?', a: 'Only if the maker says so. Some models have a bass mode, and there are bass headphone amps in this range.' },
      { q: 'How long do the batteries last?', a: 'It varies with volume and model. Check the product details, and carry spares if you busk.' },
      { q: 'Can I play along with songs?', a: 'Yes, on models with Bluetooth or an audio input. Some makers also have a free practice app.' },
      { q: 'Is delivery free?', a: 'Delivery is free on orders over $500 Australia-wide. See the [shipping page](/shipping/).' },
    ],
  },

  'guitars-basses/strings-guitar-accessories': {
    title: 'Acoustic Guitar Strings Shop — Elixir, Martin',
    description: 'Shop acoustic guitar strings from Elixir, D\'Addario, Ernie Ball, Martin and DR. Light to medium, 12-string and classical nylon. AUD inc. GST.',
    h1: 'Acoustic Guitar Strings & Classical Sets',
    intro: 'Bring your guitar back to life. Fresh acoustic guitar strings improve tone, tuning and feel, and they are the cheapest upgrade you can make.',
    sections: [
      {
        heading: 'Which acoustic guitar strings should you buy?',
        paragraphs: [
          'Start with a light set, usually marked 12-53, which suits most full-size guitars. Choose extra light, around 10-47, if your fingers hurt or you bend notes often. Heavier sets are louder and suit hard strumming, but they put more tension on the neck. Check what your guitar maker recommends.',
          'Elixir guitar strings have a thin coating that helps them last. Ernie Ball strings and D\'Addario guitar strings come in many weights.',
        ],
      },
      {
        heading: 'What is the difference between 80/20 and phosphor bronze?',
        paragraphs: [
          'An 80/20 bronze set sounds bright and crisp when new. Phosphor bronze sounds warmer and tends to hold its tone for longer. Neither is better, so match the set to the guitar. A dark-sounding guitar can benefit from 80/20, and a bright one often suits phosphor bronze.',
          'Change one thing at a time. Keep the same gauge when you try a new metal, so you can hear the real difference.',
        ],
      },
      {
        heading: 'What do classical and 12-string guitars need?',
        paragraphs: [
          'Classical guitars need nylon sets, never steel, because steel tension can damage them. Classical guitar strings nylon players use are sold by tension: normal is easier to press, and hard is louder and firmer. For a twelve-string guitar, buy a dedicated set, as the paired strings have special gauges.',
          'D\'Addario Pro-Arte and Savarez cover classical players. Ernie Ball and Elixir make 12 string acoustic guitar strings. Need an instrument? See [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/) and [Classical & Nylon Guitars](/shop/guitars-basses/classical-nylon-guitars/).',
        ],
      },
    ],
    faq: [
      { q: 'How often should I change acoustic guitar strings?', a: 'Every one to three months if you play often. Change them sooner if they feel rough, look dark or sound dull.' },
      { q: 'Should I remove all the strings at once?', a: 'You can, but changing one or two at a time keeps tension on the neck. Remove them all only when cleaning the fingerboard.' },
      { q: 'Are coated strings worth it?', a: 'Often, if your hands sweat or you dislike changing strings. They cost more, but usually keep their tone for longer.' },
      { q: 'Can I put acoustic strings on an electric guitar?', a: 'They will fit, but magnetic pickups do not respond well to bronze. Use nickel or steel electric sets instead.' },
    ],
  },

  'amps-effects/bass-amplifiers': {
    title: 'Bass Amp Shop — Ampeg, Ashdown, Fender',
    description: 'Shop a bass amp for home, rehearsal or stage from Ashdown, Ampeg, Fender, Orange, Aguilar and Blackstar. Combos and heads. AUD prices inc. GST.',
    h1: 'Bass Amp Range: Combos & Heads',
    intro: 'Feel every low note. Choose a bass amp that suits the rooms you play in, from quiet bedroom combos to powerful heads for the stage.',
    sections: [
      {
        heading: 'How many watts should a bass amp have?',
        paragraphs: [
          'For home practice, 15 to 40 watts is enough. For rehearsal with a drummer, look for 100 to 300 watts. For gigs without help from the PA, 300 watts or more gives you clean headroom. Low notes need far more power than guitar, so do not compare the numbers directly.',
          'Many bass amps have a DI output, which sends your sound to the mixer. That means a smaller amp can still work on a large stage.',
        ],
      },
      {
        heading: 'Is a combo or a separate head better?',
        paragraphs: [
          'Buy a combo for simplicity, because the speaker and amplifier are already matched. Buy a head when you want to change cabinets or keep each load light. Modern heads are small enough for a gig bag, so the cabinet is often the only heavy part to carry.',
          'A bass combo amp from Fender\'s Rumble line suits beginners through to gigging players. If you choose a bass amp head, match its ohm rating to the cabinet.',
        ],
      },
      {
        heading: 'Which brand has the sound you want?',
        paragraphs: [
          'Try the amp with your own bass if you can. An Ampeg bass amp is known for round, classic rock tone. Ashdown is warm and British, and Aguilar is known for a detailed modern sound. A Fender bass amp is simple to use and light for its power.',
          'Every bass guitar amplifier here lists its speaker size. Fifteen-inch speakers sound deep, while ten-inch speakers sound quicker. Match your bass guitar amp to an instrument from [Bass Guitars](/shop/guitars-basses/bass-guitars/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I play guitar through a bass amp?', a: 'Yes, it is safe for the amp. A bass amp sounds clean and dark with a guitar, because most have no bright speaker or guitar distortion.' },
      { q: 'What should I check in bass amps for sale?', a: 'Check power, speaker size, weight, headphone output and DI output. Confirm whether the full power needs an extra cabinet.' },
      { q: 'Can I practise silently?', a: 'Yes, with a headphone socket or a small headphone amplifier. Several bass amplifiers include both headphone and audio inputs.' },
      { q: 'Do tube bass amps need special care?', a: 'Yes. Always connect a speaker cabinet before you switch on, let it warm up and have the tubes checked regularly.' },
    ],
  },

  'amps-effects/acoustic-keyboard-amps': {
    title: 'Keyboard Amp & Acoustic Guitar Amp Shop',
    description: 'Shop a keyboard amp or acoustic guitar amp from Roland, AER, Fishman, Boss, Behringer and Fender. Clear, natural sound. AUD prices inc. GST.',
    h1: 'Keyboard Amp & Acoustic Guitar Amp Range',
    intro: 'Sound like yourself, only louder. A keyboard amp or acoustic amp keeps your tone clean and full, without the colour of an electric guitar amp.',
    sections: [
      {
        heading: 'What makes a keyboard amp different?',
        paragraphs: [
          'A keyboard amp covers a very wide range, from deep bass to bright bells, without adding distortion. It often has several inputs, so you can connect two keyboards, a drum machine and a microphone. A guitar amp cuts the highs and lows, which makes pianos and synths sound dull.',
          'The Roland KC line runs from compact models to large stereo ones, and the KC-220 can run on batteries.',
        ],
      },
      {
        heading: 'Which acoustic guitar amp should you buy?',
        paragraphs: [
          'Choose by room size and the number of inputs. Around 40 to 60 watts suits cafes and small venues, and 100 watts or more suits larger rooms. If you sing, choose a two-channel model with a microphone input, so you can balance your voice and guitar in one place.',
          'An AER amp is compact and very natural. A Boss acoustic amp such as the Acoustic Singer adds vocal effects, and a Fender acoustic amplifier is a simple, low-cost option.',
        ],
      },
      {
        heading: 'How do you prevent feedback on stage?',
        paragraphs: [
          'Place the amp in front of you or to the side, not directly behind the guitar. Turn the bass down first, then use the notch or phase control if feedback starts. A soundhole cover helps with louder bands. Small changes in position often work better than large tone changes.',
          'Fishman acoustic guitar amps include feedback controls. For busking and small events, a battery acoustic amplifier can replace a small PA. For bigger crowds, see [Column & Portable PA](/shop/dj-live-sound/column-portable-pa/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a keyboard amp for vocals?', a: 'Yes, if it has a microphone input. The result is clear, though a PA speaker spreads the sound better.' },
      { q: 'Can I plug an acoustic guitar into a keyboard amp?', a: 'Yes. A keyboard amp gives a clean sound, but may lack the feedback controls of an acoustic guitar amplifier.' },
      { q: 'Do I need stereo for piano sounds?', a: 'It is nice for home and studio use, but mono is fine in most venues. Use the left or mono output of your keyboard.' },
      { q: 'Does an acoustic amp work with a violin?', a: 'Yes, with a pickup. Match the input level, and use a preamp if the pickup sounds thin.' },
    ],
  },

  'amps-effects/overdrive-pedals': {
    title: 'Overdrive Pedal Shop — Boss, Wampler, MXR',
    description: 'Shop an overdrive pedal from Boss, Electro-Harmonix, Wampler, MXR, NUX and TC Electronic. Warm grit for blues, rock and country. AUD inc. GST.',
    h1: 'Overdrive Pedal Range',
    intro: 'Add warmth, grit and sustain without losing your touch. An overdrive pedal copies the sound of an amp working hard, at any volume you like.',
    sections: [
      {
        heading: 'What does an overdrive pedal do?',
        paragraphs: [
          'It softly clips your signal, so notes gain body and sustain while your picking still controls the amount. Play lightly and it cleans up. Dig in and it growls. This makes it a good first pedal for blues, country, indie and rock players who want expression more than heavy gain.',
          'It can also push the front of a tube amp, which adds focus to a sound that is already breaking up.',
        ],
      },
      {
        heading: 'Which overdrive guitar pedal should you choose first?',
        paragraphs: [
          'Choose a simple three-knob design with level, tone and drive. The Boss Super Overdrive pedal, or SD-1, pushes the mids, which helps solos stand out. The Boss Blues Driver is more open and responds strongly to your playing. Start with low drive and more level, then adjust slowly.',
          'An overdrive guitar effects pedal sounds different with every amp, so judge it with your own.',
        ],
      },
      {
        heading: 'When is a dual or bass model worth it?',
        paragraphs: [
          'A dual overdrive pedal gives you two sounds in one box, such as a light rhythm tone and a louder lead. It saves board space and cables. A bass overdrive pedal keeps the low end that a guitar model would remove, often by blending in your clean signal.',
          'The Friedman BE-OD Deluxe is a dual example. For low-end options, see [Bass Effects](/shop/amps-effects/bass-effects/). If you want more gain than any overdrive effect pedal offers, move on to [Distortion Pedals](/shop/amps-effects/distortion-pedals/).',
        ],
      },
    ],
    faq: [
      { q: 'Where does an overdrive pedal go in the chain?', a: 'Usually after the tuner, wah and compressor, and before delay and reverb. Try other orders, as there is no fixed rule.' },
      { q: 'Can I stack one overdrive effects pedal with another?', a: 'Yes. Set the first for tone and the second for volume, and keep the gain low on both to avoid mud.' },
      { q: 'What power supply do I need?', a: 'Many use 9V centre-negative power, but not all. Check the label and never guess the voltage or polarity.' },
      { q: 'What is the difference between overdrive and distortion?', a: 'Overdrive is softer and reacts to touch. Distortion is heavier and stays more even whether you play softly or hard.' },
    ],
  },

  'amps-effects/distortion-pedals': {
    title: 'Distortion Pedal Shop — Boss, MXR, Wampler',
    description: 'Shop a distortion pedal for rock and metal from Boss, Wampler, MXR, Fulltone and TC Electronic. Classic to high gain. AUD prices inc. 10% GST.',
    h1: 'Distortion Pedal Range',
    intro: 'Turn a clean amp into a rock machine. A distortion pedal adds thick, steady gain for riffs and solos, from classic crunch to modern metal.',
    sections: [
      {
        heading: 'What is the best distortion pedal for you?',
        paragraphs: [
          'The best distortion pedal is the one that matches your amp and music. For classic rock and punk, choose a simple model with a clear mid sound. For metal, look for tight bass and separate controls for low and high. Bright amps suit warmer pedals, and dark amps suit sharper ones.',
          'Boss, MXR and Wampler cover most styles, so compare the number of tone controls first.',
        ],
      },
      {
        heading: 'Which Boss model should you compare?',
        paragraphs: [
          'The DS-1 is the simple classic. The DS-2 adds a second mode for louder leads. The Metal Zone has a detailed mid control for heavy sounds, and the HM-2W is known for a very thick metal tone. The W versions are Waza Craft models with an extra sound mode.',
          'Any Boss distortion guitar pedal runs on 9V and is easy to replace or resell.',
        ],
      },
      {
        heading: 'How do you use a high gain distortion pedal cleanly?',
        paragraphs: [
          'Use less gain than you think you need. Too much gain hides the attack and adds noise, especially in a band. Turn down the bass on the pedal, raise the mids slightly and use a noise gate if hum becomes a problem. Record a short clip to check clarity.',
          'Many players set a distortion effect pedal into a clean channel. Distortion pedals also work well after an [Overdrive Pedal](/shop/amps-effects/overdrive-pedals/), which tightens the sound. For looser, woollier tones, see [Fuzz & Boost](/shop/amps-effects/fuzz-boost/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a distortion pedal with a small practice amp?', a: 'Yes. A guitar distortion pedal can improve a basic clean channel. Keep the bass low so the small speaker stays clear.' },
      { q: 'Why does my distortion pedal hum?', a: 'High gain raises every noise. Try an isolated power supply, move away from screens and check your leads.' },
      { q: 'Does distortion go before or after delay?', a: 'Usually before. Putting delay first makes the repeats distort and blur together.' },
      { q: 'Can bass players use one?', a: 'Yes, but many guitar models thin out the low end. Look for a blend control or a bass version.' },
    ],
  },

  'amps-effects/fuzz-boost': {
    title: 'Fuzz Pedal & Boost Shop — Big Muff, Dunlop',
    description: 'Shop a fuzz pedal or clean boost from Electro-Harmonix, Dunlop, Fulltone, MXR and EarthQuaker Devices. Vintage to wild. AUD prices inc. GST.',
    h1: 'Fuzz Pedal & Boost Range',
    intro: 'Go thick, woolly and wild, or simply louder. A fuzz pedal gives you classic sixties and seventies tones, while a boost lifts your solo over the band.',
    sections: [
      {
        heading: 'What does a fuzz pedal sound like?',
        paragraphs: [
          'A fuzz pedal clips the signal very hard, so notes turn thick, buzzy and long. It can sound smooth and singing, or broken and rough. It is less even than distortion and reacts strongly to your guitar volume, so rolling the knob back can clean up the sound.',
          'Use it for psychedelic rock, stoner riffs, lead lines and textured indie parts.',
        ],
      },
      {
        heading: 'Should you choose a Big Muff or Fuzz Face style?',
        paragraphs: [
          'Choose a Big Muff style for long sustain and a wide, heavy sound. Choose a Fuzz Face style for a rawer tone that follows your touch. A Muff is easier to place on a board. A Fuzz Face usually works best first in the chain, straight after the guitar.',
          'Electro-Harmonix makes many Muff versions. Each Dunlop fuzz face pedal uses germanium or silicon parts: germanium is warmer, and silicon is brighter and steadier.',
        ],
      },
      {
        heading: 'What is a boost pedal for?',
        paragraphs: [
          'A boost makes the signal louder with little or no extra dirt. Place it after your gain pedals to lift a solo, or before a tube amp to push it harder. A boost effect pedal is also useful for matching two guitars with different output levels.',
          'Boss, Friedman and Laney all make boosts in this range. If you want a fuzz distortion pedal with tighter bass, compare [Distortion Pedals](/shop/amps-effects/distortion-pedals/) as well. Power your fuzz pedals from [Pedal Power](/shop/amps-effects/pedal-power-boards-cables/).',
        ],
      },
    ],
    faq: [
      { q: 'Where should a fuzz pedal go?', a: 'Try it first in the chain. Some vintage-style circuits sound thin after a buffered pedal or wireless receiver.' },
      { q: 'Is a fuzz guitar pedal good for beginners?', a: 'It is fun, but less flexible than overdrive. Many players choose overdrive first and add fuzz later.' },
      { q: 'Can I use a fuzz effect pedal on bass?', a: 'Yes. Look for a blend control or a bass version so you keep the low notes.' },
      { q: 'Why does my fuzz sound weak in a band?', a: 'Many fuzz sounds have low mids. Raise the mids on your amp or add a mid-focused overdrive after the fuzz.' },
    ],
  },

  'amps-effects/delay-reverb': {
    title: 'Delay and Reverb Pedal Shop — Strymon, Boss',
    description: 'Shop delay and reverb pedals from Strymon, Boss, Electro-Harmonix, TC Electronic and Eventide. Echo, space and ambience. AUD prices inc. GST.',
    h1: 'Delay and Reverb Pedal Range',
    intro: 'Give your sound depth and movement. Delay and reverb turn a dry signal into anything from a small room to a huge, drifting soundscape.',
    sections: [
      {
        heading: 'What is the difference between delay and reverb?',
        paragraphs: [
          'Delay repeats your notes, like an echo across a valley. Reverb blends thousands of reflections, like playing in a hall. Delay adds rhythm and thickness. Reverb adds space and softness. Many players use both, with a short delay for body and a light reverb to make it feel natural.',
          'If you can only buy one, choose delay for solos and rhythm patterns, and reverb if your amp sounds dry.',
        ],
      },
      {
        heading: 'Which delay pedal should you buy?',
        paragraphs: [
          'Buy a compact digital model for clean, accurate repeats and simple controls. Choose an analogue or tape-style model for warm repeats that fade into the background. Larger units store presets and offer tap tempo, which helps if you change settings between songs or play with a click track.',
          'The Boss digital delay pedal line includes the DD-3T, DD-8 and DD-200. Another Boss delay, the DM-2W, is a warm analogue design. A delay pedal Strymon makes, such as the El Capistan, models tape echo in detail.',
        ],
      },
      {
        heading: 'Do you need a combined pedal?',
        paragraphs: [
          'A combined delay and reverb pedal saves space, power and cables. It suits small boards and travel. Separate pedals give you more control and let you change the order. If you play ambient music, check that a combined unit can run both effects at once.',
          'The NUX Atlantic and Source Audio Collider are examples. Each reverb and delay pedal handles stereo differently, so check the outputs. A Strymon reverb pedal such as the blueSky is a dedicated choice. To record layers, see [Loopers](/shop/amps-effects/loopers/).',
        ],
      },
    ],
    faq: [
      { q: 'Should delay and reverb go in the effects loop?', a: 'Use the loop if your distortion comes from the amp. Use the front input if it comes from pedals.' },
      { q: 'Which goes first, delay or reverb?', a: 'Delay usually goes first, which keeps the repeats clear. Reversing them gives a softer, blurred effect.' },
      { q: 'What does tap tempo do?', a: 'It sets the repeat speed when you press the switch in time with the song.' },
      { q: 'Can I use these with synths or vocals?', a: 'Many work with synths if you match the level. Vocals need a microphone preamp or a dedicated vocal effect.' },
    ],
  },

  'amps-effects/wah-filter-pitch': {
    title: 'Wah Pedal, Whammy & Octave Shop — Cry Baby',
    description: 'Shop a wah pedal, pitch shifter or octave effect from Dunlop, Vox, DigiTech, Boss and Electro-Harmonix. Funk to rock solos. AUD prices inc. GST.',
    h1: 'Wah Pedal, Filter & Pitch Range',
    intro: 'Make your guitar talk. A wah pedal sweeps your tone with your foot, while pitch and octave pedals add notes you cannot play alone.',
    sections: [
      {
        heading: 'Which wah pedal should you buy?',
        paragraphs: [
          'Buy a standard model if you want the classic sound and have board space. Buy a mini if space is tight, but try the shorter travel first. Players who want control should look for adjustable range and volume. A simple wah guitar pedal has one voice and very little to set.',
          'Dunlop\'s Cry Baby family is the largest choice here. The Dunlop Mini Wah pedal range includes the 535Q Mini, which switches off when you lift your foot. A Vox Wah is the other classic.',
        ],
      },
      {
        heading: 'What does a pitch shifter do?',
        paragraphs: [
          'A pitch shifter moves your note up or down, or adds a second note beside it. You can bend a whole chord, tune down without changing strings or play harmony alone. Newer digital models track chords well, while older-style octave pedals work best with single notes.',
          'The DigiTech Whammy DT pedal adds drop tuning. A Boss pitch shifter, the PS-6 Harmonist, is in this range too.',
        ],
      },
      {
        heading: 'Where do these pedals go in your chain?',
        paragraphs: [
          'Put pitch, octave and wah near the start, before distortion. They follow your notes more accurately when the signal is clean. Some players place the wah after fuzz for a stronger sweep, so try both. Keep delay and reverb last, so the changes ring out naturally.',
          'An auto-wah gives a wah effect pedal sound without a treadle, which leaves your foot free. If you want a Morley wah pedal, we list a DOD and Morley joint model with fuzz and octave. Bass versions are in [Bass Effects](/shop/amps-effects/bass-effects/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a wah pedal with bass?', a: 'Yes, but a bass model keeps more low end. Dunlop makes bass Cry Baby versions.' },
      { q: 'Why does my wah crackle?', a: 'Dust in the control is the usual cause. Contact cleaner may help, and a worn part can be replaced.' },
      { q: 'Is a wah effects pedal hard to play?', a: 'No. Start by rocking your foot in time with the beat, then slow it down for solos.' },
      { q: 'Does a wah need a power supply?', a: 'Most run on a 9V battery or adapter. Check the manual before using a shared supply.' },
    ],
  },

  'amps-effects/bass-effects': {
    title: 'Bass Effects Pedal Shop — Ampeg, Boss, MXR',
    description: 'Shop bass effects from Ampeg, Boss, Electro-Harmonix, Laney, Aguilar and MXR. Preamps, compression, drive and octave. AUD prices inc. GST.',
    h1: 'Bass Effects Range',
    intro: 'Shape your low end without losing it. Bass effects are voiced to keep the deep notes that many guitar pedals remove, so you stay solid in the mix.',
    sections: [
      {
        heading: 'Which bass effects should you buy first?',
        paragraphs: [
          'Start with a compressor or preamp, because you can leave either on for every song. A compressor evens out loud and quiet notes. A preamp shapes your tone and can send it straight to the mixer. Add drive, octave or filter later, when you know what the music needs.',
          'A bass compressor pedal such as the Ampeg Opto Comp has simple controls. Laney and Seymour Duncan offer others.',
        ],
      },
      {
        heading: 'What does a bass guitar preamp pedal do?',
        paragraphs: [
          'It gives you tone controls and gain before the amp, and often has a balanced output. That means you can play a venue without carrying an amplifier, or keep the same sound with any amp you borrow. It is also useful for recording straight into an interface.',
          'The Ampeg SGT-DI and Mesa Boogie Subway are preamp and DI examples. For speakers, see [Bass Amplifiers](/shop/amps-effects/bass-amplifiers/).',
        ],
      },
      {
        heading: 'Is a bass multi effects unit a better choice?',
        paragraphs: [
          'It is a good choice if you want to try many sounds, travel light or play covers. One unit replaces several pedals and saves presets for each song. Single pedals are easier to adjust while playing, and many people prefer their feel. Beginners often learn faster with one or two controls.',
          'The Boss GX-1B is a compact bass multi effects pedal. A larger bass guitar multi effects option, the Boss ME-90B, is listed in [Multi-Effects](/shop/amps-effects/multi-effects-amp-modellers/). A bass distortion pedal with a blend knob is still worth having.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use guitar pedals as bass effects?', a: 'Yes, and nothing will break. Many remove low notes, so choose one with a blend control or use a bass version.' },
      { q: 'What order should bass effects pedals go in?', a: 'A common order is tuner, compressor, octave or filter, drive, modulation, then preamp. Change it if another order sounds better.' },
      { q: 'What does a blend control do?', a: 'It mixes your clean sound with the effect, so you keep the low end.' },
      { q: 'Do I need an effects loop?', a: 'Not usually. Most bass pedals work well between the bass and the amp input.' },
    ],
  },

  'amps-effects/loopers': {
    title: 'Looper Pedal Shop — Boss, Ditto, Sheeran',
    description: 'Shop a looper pedal from Boss, TC Electronic, Electro-Harmonix, Sheeran Loopers and Zoom. Practise, write and perform solo. AUD inc. GST.',
    h1: 'Looper Pedal Range',
    intro: 'Be your own band. A looper pedal records a phrase and repeats it, so you can add parts, practise solos or fill a stage alone.',
    sections: [
      {
        heading: 'Which looper pedal is best for beginners?',
        paragraphs: [
          'The best looper pedal for a beginner has one switch and one volume knob. You learn timing first, without menus. Press once to record, again to play and hold to clear. Move to a bigger unit when you want separate tracks, saved loops or built-in drums.',
          'The Ditto Looper pedal by TC Electronic and the Boss RC-1 are simple choices. Each is a small guitar effects looper that fits on a crowded board.',
        ],
      },
      {
        heading: 'What do larger loop stations add?',
        paragraphs: [
          'They add more tracks, more switches and extra inputs. Separate tracks let you stop the drums while the chords keep playing, which makes songs easier to arrange. Many also store loops, add rhythm patterns and take a microphone. They need more practice and more floor space.',
          'A Boss looper such as the RC-600 or RC-505 MKII suits vocal and solo performers. The Sheeran Looper models from Headrush are aimed at songwriters who build songs live.',
        ],
      },
      {
        heading: 'Where should a guitar looper pedal go?',
        paragraphs: [
          'Put it last in most setups, after your other effects. That way each layer keeps its own sound, and you can change pedals for the next part. If you use amp distortion, place the looper in the effects loop, or a clean layer and a heavy layer may blend badly.',
          'A looper effects pedal with a line-level or stereo input also works with keyboards. Delay units with a loop function are in [Delay & Reverb](/shop/amps-effects/delay-reverb/). For solo gigs, add an amp from [Acoustic & Keyboard Amps](/shop/amps-effects/acoustic-keyboard-amps/).',
        ],
      },
    ],
    faq: [
      { q: 'How do I get a looper pedal to stay in time?', a: 'Tap the switch exactly on beat one, both to start and to stop. Practise with a metronome or a model with drums.' },
      { q: 'Can looper pedals record vocals?', a: 'Only if they have a microphone input. Otherwise you need a mixer or preamp first.' },
      { q: 'How long can I record?', a: 'It varies from a few minutes to several hours. Check the recording time on the exact model.' },
      { q: 'Is a looper guitar pedal the same as a delay?', a: 'No. A delay repeats and fades by itself, while a looper keeps playing until you stop it.' },
    ],
  },

  'amps-effects/pedal-power-boards-cables': {
    title: 'Pedalboard & Pedal Power Supply Shop',
    description: 'Shop a pedalboard, isolated power supply or pedal case from Mono, Gator, Friedman, Cioks, Boss and Palmer. Tidy and quiet. AUD prices inc. GST.',
    h1: 'Pedalboard, Power Supply & Cable Range',
    intro: 'Set up faster and play with less noise. A pedalboard keeps your effects in place, while the right power supply stops hum before it starts.',
    sections: [
      {
        heading: 'What size pedalboard do you need?',
        paragraphs: [
          'Lay out your pedals on the floor with the leads connected, then measure the space. Leave room for one or two more. A small board suits three to five pedals. A medium one suits six to nine. Large boards need a strong case, because the total weight adds up quickly.',
          'Guitar pedal boards come flat or raised. A raised frame makes the back row easier to reach and hides the power supply underneath.',
        ],
      },
      {
        heading: 'Do you need an isolated power supply?',
        paragraphs: [
          'Yes, if you use several pedals, high gain or digital effects. Each isolated output is separate, so noise from one pedal does not reach another. A daisy chain is cheaper and works for a few simple analogue pedals, but it is more likely to hum when you add digital ones.',
          'A pedalboard isolated power supply such as the MXR Iso-Brick or a Cioks unit also offers several voltages.',
        ],
      },
      {
        heading: 'How do you choose an effects pedal power supply?',
        paragraphs: [
          'List the voltage, polarity and current for every pedal. The voltage must match. The supply must offer at least the current each pedal needs, and more is fine. Add up the total and leave about 20 per cent spare. Digital pedals often need far more current than analogue ones.',
          'A pedal board with power supply already fitted, such as the Friedman Tour Pro Platinum, saves planning. The Boss pedal board range includes a case design that also protects your pedals. Choose the effects from [Overdrive Pedals](/shop/amps-effects/overdrive-pedals/) and [Delay & Reverb](/shop/amps-effects/delay-reverb/).',
        ],
      },
    ],
    faq: [
      { q: 'How do I attach pedals to a guitar pedalboard?', a: 'Most people use hook-and-loop tape. Put the soft side on the pedal and clean the base first so it sticks.' },
      { q: 'Can the wrong pedalboard power supply damage a pedal?', a: 'Yes. The wrong voltage or polarity can destroy it. Check the label before you plug in.' },
      { q: 'Do I need a pedalboard case?', a: 'A soft bag is fine for car trips. Choose a hard pedalboard case if it will be stacked or shipped.' },
      { q: 'Are patch cables included?', a: 'Not usually. Measure the gaps between pedals and buy short leads that suit.' },
    ],
  },

  'amps-effects/multi-effects-amp-modellers': {
    title: 'Boss Multi Effects Pedal & Line 6 Helix Shop',
    description: 'Shop a Boss multi effects pedal, Line 6 Helix, HeadRush, Zoom or NUX unit. Amps, pedals and speakers in one box. AUD prices inc. 10% GST.',
    h1: 'Boss Multi Effects Pedal & Amp Modeller Range',
    intro: 'Carry a whole rig in one hand. Choose a Boss multi effects pedal or a modeller from Line 6, HeadRush, Zoom and NUX for home, studio and stage.',
    sections: [
      {
        heading: 'What does a multi effects unit do?',
        paragraphs: [
          'A multi effects unit combines many pedals in one box, and most also copy amplifiers and speaker cabinets. You can save a full sound for each song and change it with one press. It costs less than buying every pedal alone and connects directly to headphones, a computer or a PA.',
          'A guitar effects processor, sometimes sold as a multi FX processor, can replace your amp for quiet practice.',
        ],
      },
      {
        heading: 'Which Boss multi effects pedal should you compare?',
        paragraphs: [
          'Choose the ME-90 if you like knobs and instant changes, because it works much like a row of pedals. Choose the GX-100 if you prefer a touchscreen and deeper editing. The GT-1000 is the more advanced option, with a smaller CORE version for players who already own a board.',
          'The ME-90B is the bass version. For simple bass multi units and single pedals, see [Bass Effects](/shop/amps-effects/bass-effects/).',
        ],
      },
      {
        heading: 'How do Line 6, HeadRush and Zoom differ?',
        paragraphs: [
          'Line 6 Helix units have detailed routing and suit players who like to build sounds. HeadRush focuses on a large touchscreen. Zoom makes smaller, lower-cost units that suit beginners and travel. NUX sits in between. Download the manual and see how many steps a simple change takes.',
          'The best multi FX pedal is one you will really use. A guitar multi effects pedal can be tiny, while a multi effects pedalboard has room for more switches. To play one through a speaker, see [Guitar Amp Combos](/shop/amps-effects/guitar-amp-combos/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a Boss multi effects pedal without an amp?', a: 'Yes. Use headphones, an interface or a PA, and turn on the speaker simulation for a natural sound.' },
      { q: 'Is a guitar multi effects processor good for beginners?', a: 'Yes, if you want to explore. Learn multi guitar effects by starting with a factory sound and changing one setting at a time.' },
      { q: 'Can I add my own pedals to a multi effects pedal?', a: 'Yes, if it has a send and return loop. Otherwise place them before the input.' },
      { q: 'What is an FRFR speaker?', a: 'It is a full-range, flat-response speaker that plays your modelled amp sound without adding its own colour.' },
    ],
  },

  'dj-live-sound/dj-controllers-mixers': {
    title: 'DJ Mixer & DJ Controller Shop — Pioneer DJ',
    description: 'Shop a DJ mixer, controller or all-in-one system from Pioneer DJ, AlphaTheta, Numark, Denon DJ and Roland. Bedroom to club. AUD inc. GST.',
    h1: 'DJ Mixer & Controller Range',
    intro: 'Start mixing today or upgrade your booth. Compare a DJ mixer, laptop controller or standalone system by how you play and where you perform.',
    sections: [
      {
        heading: 'Do you need a DJ mixer or a controller?',
        paragraphs: [
          'Choose a controller if you play from a laptop and want everything in one unit. Choose a DJ mixer if you already own turntables or media players and need to blend them. A standalone system does both without a computer, but costs more. Most beginners start with a controller.',
          'A professional DJ mixer from the DJM line has more inputs and effects, and matches the layout found in many clubs.',
        ],
      },
      {
        heading: 'What is a good DJ controller for beginners?',
        paragraphs: [
          'Look for two channels, clear labels, a headphone socket and software you can use straight away. You do not need four decks to learn beat matching and phrasing. Check which program is supported, because rekordbox, Serato and Traktor work differently and paid features vary by controller.',
          'The Pioneer DDJFLX4 2-channel DJ controller for rekordbox is a common first unit. A Numark DJ controller such as the Party Mix III adds built-in lights.',
        ],
      },
      {
        heading: 'When should you move to four channels?',
        paragraphs: [
          'Move up when you layer vocals, loops or drums over two playing tracks. A 4 channel DJ controller gives you more faders and larger controls, but takes more space. If you mostly play one song into the next, a 2 channel DJ controller is lighter and quicker to use.',
          'The Pioneer DJ controller range covers both, including the DDJ-FLX10. For playing without a laptop, look at the Pioneer DJ XDJ all-in-one systems. Add sound from [PA Speakers](/shop/dj-live-sound/pa-speakers-subwoofers/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I connect a phone to a DJ mixer?', a: 'Yes, with a suitable cable or Bluetooth on some models. Use the line input, not the phono input.' },
      { q: 'Does a Pioneer DJ mixer work with any turntable?', a: 'Yes, if it has phono inputs. A turntable with a built-in preamp should use the line input instead.' },
      { q: 'Do controllers include software?', a: 'Many include a basic or full licence. Check what is unlocked for your exact model before you buy.' },
      { q: 'Can I use a controller with an iPad?', a: 'Some support mobile apps. Confirm the app, cable and power needs in the product details.' },
    ],
  },

  'dj-live-sound/turntables-media-players': {
    title: 'Turntable & Record Player Shop — Buy Now',
    description: 'Shop a turntable, record player or CDJ from Audio-Technica, Pioneer DJ, AlphaTheta, Korg and Numark. Home and DJ models. AUD prices inc. GST.',
    h1: 'Turntable, Record Player & CDJ Range',
    intro: 'Enjoy vinyl at home or play to a crowd. Choose a turntable for listening, a direct-drive deck for DJing or a media player for digital sets.',
    sections: [
      {
        heading: 'Which turntable for vinyl records should you buy?',
        paragraphs: [
          'Choose automatic if you want to press a button and listen, and manual if you want more control. Automatic models lower and lift the arm for you, which protects records. Then check for a built-in preamp, because without one you need an amplifier with a phono input.',
          'An Audio-Technica turntable such as the LP60X is an easy start. The Audio Technica turntable Bluetooth versions, marked BT, can play to wireless speakers.',
        ],
      },
      {
        heading: 'Is belt drive or direct drive better?',
        paragraphs: [
          'Belt drive is quiet and suits home listening. Direct drive starts faster, holds speed firmly and can handle back-spinning, so DJs prefer it. Never scratch on a belt-drive record player, because it can wear the belt and strain the motor. For casual listening, either type can sound excellent.',
          'The Pioneer PLX series is made for DJs. A Numark turntable, the PT01 Scratch, is portable.',
        ],
      },
      {
        heading: 'What is a media player such as a CDJ?',
        paragraphs: [
          'It is a digital deck that plays music from USB, memory cards or a network, with a large jog wheel to control the track. A Pioneer CDJ is what many clubs provide, so learning on one helps you prepare. You need two players and a mixer for a full setup.',
          'Compare DJ decks for sale by screen size, file support and software. Mixers are in [DJ Controllers & Mixers](/shop/dj-live-sound/dj-controllers-mixers/), and speakers are in [Studio Monitors](/shop/music-audio/studio-monitors-subwoofers/).',
        ],
      },
    ],
    faq: [
      { q: 'Does an Audio Technica record player need speakers?', a: 'Yes. Connect powered speakers, an amplifier or Bluetooth speakers, depending on the outputs of the model.' },
      { q: 'When should I replace an Audio Technica stylus?', a: 'Many makers suggest a new stylus after several hundred hours of play. Check the guide for yours, and replace it if the sound turns harsh.' },
      { q: 'How do I stop a turntable skipping?', a: 'Level the turntable, clean the record and stylus, then check the arm weight against the cartridge guide.' },
      { q: 'Can I record vinyl to a computer?', a: 'Yes. Models with USB connect directly. Otherwise use an audio interface and a phono preamp.' },
    ],
  },

  'dj-live-sound/dj-headphones-accessories': {
    title: 'DJ Headphones Shop — Pioneer DJ, Sennheiser',
    description: 'Shop DJ headphones, controller bags and desktop speakers from Pioneer DJ, Sennheiser, V-MODA, Behringer and Gator. AUD prices inc. 10% GST.',
    h1: 'DJ Headphones & Accessories Range',
    intro: 'Hear the next track clearly in a loud room. DJ headphones are built to block noise, flip off one ear and survive life in a gig bag.',
    sections: [
      {
        heading: 'What are the best headphones for DJ sets?',
        paragraphs: [
          'The best headphones for DJ work are closed, loud enough and comfortable on one ear. Closed cups block the main speakers, so you can cue at a lower level. Swivel cups make single-ear listening easier. A detachable cable is worth having, because the cable is often the first part to fail.',
          'The Sennheiser HD25 is light, simple and easy to repair. Larger over-ear models block more noise but feel warmer.',
        ],
      },
      {
        heading: 'Which Pioneer model should you compare?',
        paragraphs: [
          'Compare the X5, X7 and X10. The numbers rise with build quality, comfort and sound detail. The X5 suits home practice and first gigs. The X7 and X10 are made for regular club use. All of them fold, so they pack easily with a controller or laptop.',
          'A Pioneer DJ headset usually means one of these models. If you need a microphone for streaming, check for it before buying Pioneer DJ headphones.',
        ],
      },
      {
        heading: 'What else belongs in a DJ kit?',
        paragraphs: [
          'Pack a spare DJ headphone cable, a plug adapter, a USB drive with your music and a padded case. At home, small desktop speakers make practice more enjoyable and kinder to your ears. Choose a bag by the exact size of your controller, as a loose fit lets it move.',
          'Gator bags come in several sizes. Hard cases from Pioneer DJ and UDG fit named controllers. Pioneer DJ speakers, such as the VM and DM desktop models, are in [Studio Monitors](/shop/music-audio/studio-monitors-subwoofers/). Cool DJ headphones are nice, but protect your hearing first. For decks, see [DJ Controllers & Mixers](/shop/dj-live-sound/dj-controllers-mixers/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use normal headphones instead of DJ headphones?', a: 'Yes, for practice. DJ headphones handle loud rooms, one-ear use and travel better.' },
      { q: 'What are the best DJ headphones for small budgets?', a: 'Look for closed cups, swivel ears and a replaceable cable. Behringer and Numark have entry models in this range.' },
      { q: 'Is Bluetooth good for mixing?', a: 'Standard Bluetooth has delay, so use a cable. Some systems use a special low-delay transmitter.' },
      { q: 'How loud is safe?', a: 'Keep the level as low as you can, take breaks and consider earplugs. Ringing ears are a warning sign.' },
    ],
  },

  'dj-live-sound/pa-speakers-subwoofers': {
    title: 'PA Speakers & Subwoofer Shop — Yamaha, Bose',
    description: 'Shop PA speakers, subwoofers and personal monitors from Yamaha, Bose, Behringer, Peavey and Proel. Bands, DJs and events. AUD inc. 10% GST.',
    h1: 'PA Speakers & Subwoofers for Live Sound',
    intro: 'Be heard clearly at every gig. Compare PA speakers for bands, DJs and events, plus subwoofers for deeper bass and compact personal monitors.',
    sections: [
      {
        heading: 'What size PA speakers do you need?',
        paragraphs: [
          'Match the size to the crowd and the music. Ten-inch models suit speech, acoustic acts and small parties. Twelve and fifteen-inch models move more air, so they suit DJs and full bands. For a crowd over about one hundred people, plan on two speakers and at least one subwoofer.',
          'Outdoor events need more power, because there are no walls to reflect the sound.',
        ],
      },
      {
        heading: 'Are active PA speakers easier to use?',
        paragraphs: [
          'Yes. The amplifier is inside, so you plug in power and a signal and you are ready. The maker has already matched the amplifier to the speaker, and many include tone settings for speech or music. Passive models are lighter, but need a separate amplifier and more planning.',
          'Yamaha powered PA speakers here include the DBR15 and DXR10. Behringer speakers are a lower-cost option for speeches and practice.',
        ],
      },
      {
        heading: 'When should you add a subwoofer?',
        paragraphs: [
          'Add one for dance music, kick drum or bass guitar at higher volume. The sub takes the lowest notes, so the main speakers sound cleaner and work less hard. For speech and acoustic music, you can usually leave it at home. Place it on the floor, near the main speakers.',
          'Bose and Peavey subs are listed here. If you want a portable PA speaker with batteries, see [Column & Portable PA](/shop/dj-live-sound/column-portable-pa/). For fixed venues, see [PA Speakers & Amplifiers](/shop/audio-visual/pa-speakers-amplifiers/).',
        ],
      },
    ],
    faq: [
      { q: 'What should I check in PA speakers for sale?', a: 'Check the power rating, inputs, weight and stand socket. Confirm whether the price is for one speaker or a pair.' },
      { q: 'How high should a PA loudspeaker be?', a: 'Raise it so the horn is above the heads of the front row, and point it slightly down towards the crowd.' },
      { q: 'Do I need a mixer?', a: 'Only if you have more sources than inputs. Two microphones and a phone often fit straight into one speaker.' },
      { q: 'Can I leave speakers outside overnight?', a: 'No. Most are not weatherproof. Cover them in light rain and pack them away after the event.' },
    ],
  },

  'dj-live-sound/column-portable-pa': {
    title: 'Portable PA System Shop — Bose, EV, Yamaha',
    description: 'Shop a portable PA system from Electro-Voice, Bose, LD Systems, Yamaha and HK Audio. Column and battery models for events. AUD prices inc. GST.',
    h1: 'Portable PA System & Column Speaker Range',
    intro: 'Set up in minutes and carry it alone. A portable PA system gives singers, speakers, schools and celebrants clear sound without a van full of gear.',
    sections: [
      {
        heading: 'Which portable PA system should you buy?',
        paragraphs: [
          'Choose battery power for parks, markets and ceremonies, and mains power for longer indoor shows. Then count your microphones and instruments, because the number of inputs decides how flexible it will be. For weddings and speeches, clear voice matters more than high power, so listen to speech before you decide.',
          'The Yamaha STAGEPAS range includes both compact and column models. LD Systems ANNY units are battery-powered, and some include a wireless microphone.',
        ],
      },
      {
        heading: 'Why choose a portable column PA system?',
        paragraphs: [
          'A column spreads sound wide and evenly, so people at the front are not blasted while people at the back strain to hear. It is slim, quick to assemble and looks tidy at formal events. A column speaker also needs no tripod, because the bass unit forms the base.',
          'The Bose L1 Pro line comes in three sizes. EV Evolve, HK Audio and LD Systems MAUI models are alternatives.',
        ],
      },
      {
        heading: 'Is a battery powered speaker loud enough?',
        paragraphs: [
          'Yes, for speeches, busking and background music for a small crowd. For dancing or large outdoor groups, use a bigger mains system. Battery life falls as you turn up, so charge fully and test for the length of your event. Bring the power lead as a backup.',
          'The Bose S1 Pro+ portable PA system can also power wireless transmitters. Any Bose PA system or portable PA speaker sounds better raised to ear height. For band setups, see [PA Speakers & Subwoofers](/shop/dj-live-sound/pa-speakers-subwoofers/).',
        ],
      },
    ],
    faq: [
      { q: 'How many people can a portable PA system cover?', a: 'Small battery models suit up to about 50 people for speech. Larger columns can cover 100 or more, depending on the room.' },
      { q: 'Can I connect two units together?', a: 'Often, by cable or a wireless stereo mode. Two smaller portable PA system speakers can cover a room more evenly than one loud one.' },
      { q: 'Does a portable PA sound system include microphones?', a: 'Some do. Check the box contents and the wireless frequency band before you order.' },
      { q: 'Can I hire instead?', a: 'We sell new gear. If you use one more than a few times a year, buying may work out better than hiring.' },
    ],
  },

  'dj-live-sound/live-mixers': {
    title: 'Live Sound Mixer Shop — Behringer, Yamaha',
    description: 'Shop a live sound mixer from Behringer, Allen & Heath, Yamaha and Midas. Compact, rack and digital desks for bands and venues. AUD inc. GST.',
    h1: 'Live Sound Mixer Range',
    intro: 'Take control of the whole show. A live sound mixer balances voices and instruments, feeds the speakers and gives each performer a clear monitor mix.',
    sections: [
      {
        heading: 'How many channels does a live sound mixer need?',
        paragraphs: [
          'Count every microphone and instrument, then add about a third for guests and growth. A duo may need eight channels. A five-piece band with drum microphones can use twenty-four or more. Stereo keyboards count as two. Check how many inputs accept microphones, as line inputs are not the same.',
          'Next, count the monitor mixes you need. Each separate mix uses one auxiliary output.',
        ],
      },
      {
        heading: 'Is an analogue or digital desk better?',
        paragraphs: [
          'Analogue is easier to learn, because every control is in front of you. Digital saves your settings, includes effects and often works from a tablet. If you play the same venues or run several bands a night, saved scenes are a big help. Beginners with four microphones may not need them.',
          'Each Behringer digital mixer in the X32 family shares a similar layout. A Yamaha digital mixer in the TF or DM line suits venues and houses of worship.',
        ],
      },
      {
        heading: 'When does a rack mount mixer make sense?',
        paragraphs: [
          'Choose one when space is tight and you are happy to mix from a tablet or laptop. It sits on stage, so you do not need a long multicore cable. Use a good dedicated Wi-Fi router, and keep a wired option ready in case the wireless link drops.',
          'The Behringer X Air XR18 mixer and Behringer X32 Rack are two examples. The Allen and Heath CQ18T is a compact desk with a touchscreen. For smaller recording desks, see [Recorders & Mixers](/shop/music-audio/recorders-mixers/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I record from a live sound mixer?', a: 'Many digital models record to USB or a computer. Check whether you get separate tracks or only a stereo mix.' },
      { q: 'Is an Allen and Heath digital mixer hard to learn?', a: 'No, with some practice. Start with gain, EQ and level, and use the setup guides before trying advanced routing.' },
      { q: 'What is the difference between a mixer and a mixing console?', a: 'They do the same job. A mixing console usually means a larger desk with more faders.' },
      { q: 'Does a Behringer mixer come with an Australian warranty?', a: 'Yes. Theatricalz sells genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'dj-live-sound/in-ear-monitoring': {
    title: 'In Ear Monitors Shop — Shure, Sennheiser',
    description: 'Shop in ear monitors and wireless systems from Shure, Sennheiser, Xvive, Behringer and MEE Audio. Clear stage sound. AUD prices inc. 10% GST.',
    h1: 'In Ear Monitors & Wireless Systems',
    intro: 'Hear yourself without a wall of speakers. In ear monitors give you a clean, personal mix, reduce stage noise and help you sing in tune.',
    sections: [
      {
        heading: 'Which in ear monitors should you buy first?',
        paragraphs: [
          'Start with a comfortable pair that seals well, because fit matters more than the number of drivers. A poor seal removes the bass and lets stage noise in. Try each tip size, then move your jaw and head to test it. Upgrade later if you need more detail or volume.',
          'Shure SE215 earphones and the Sennheiser IE 100 PRO are common starting points. MEE Audio offers lower-cost models.',
        ],
      },
      {
        heading: 'Do you need a wireless system?',
        paragraphs: [
          'You need one if you move around the stage. Drummers and keyboard players can use a wired belt pack, which costs less and never drops out. A wireless kit has a transmitter by the mixer and a receiver on your belt. Extra receivers let bandmates share one mix.',
          'A wireless IEM system from Xvive is small and quick to set up. The Sennheiser IEM G4 sets use UHF bands for larger stages.',
        ],
      },
      {
        heading: 'What is the best IEM for your role?',
        paragraphs: [
          'Singers need clear mids, drummers and bass players need strong lows, and keyboard players benefit from a wide, even sound. More drivers can add detail, but they do not guarantee a better result. The best IEM is the one you can wear for a whole show without pain.',
          'Shure IEMs go up in steps. Shure 425 earphones, listed as the SE425, have two drivers, and the SE846 is the top choice here. Send your mix from a desk in [Live Mixers](/shop/dj-live-sound/live-mixers/).',
        ],
      },
    ],
    faq: [
      { q: 'Are in ear monitors safe for hearing?', a: 'They can help, because a good seal lets you listen at a lower level. They can also harm hearing if they are too loud, so use a limiter.' },
      { q: 'Can I use in ear earphones made for music?', a: 'Yes, to try the idea. Stage models usually seal better and have cables that loop over the ear.' },
      { q: 'Are Shure monitors in ear systems sold with earphones?', a: 'Some are. The PSM300 sets listed here include SE112 or SE215 earphones.' },
      { q: 'Are wireless in ear monitors legal in Australia?', a: 'Yes, on approved frequency bands. Check the band of the exact model against current ACMA rules.' },
    ],
  },

  'prop-money/australian-dollar-aud': {
    title: 'Australian Prop Money — Shop AUD Film Notes',
    description: 'Shop Australian prop money for film, TV, theatre and photography: $5 to $100 stacks or a full set. Marked as props, not legal tender. AUD inc. GST.',
    h1: 'Australian Prop Money (AUD)',
    intro: 'Australian prop money lets a production show local cash on screen or stage without risking real notes. Every note is marked as a prop, is not legal tender and must never be spent.',
    sections: [
      {
        heading: 'What is Australian prop money used for?',
        paragraphs: [
          'It is used for film, television, theatre, music videos and photography set in Australia. Typical scenes include a shop till, a wallet, a poker table or a briefcase. The notes are clearly marked as props and have no cash value. They are not for payments, pranks or novelty change.',
          'Searches for a fake Australian money prop often lead here. We sell AU prop money for supervised production use only.',
        ],
      },
      {
        heading: 'Which notes should your scene use?',
        paragraphs: [
          'Match the denomination to the story. Fives, tens and twenties suit tills, tips and everyday wallets. Fifties and hundreds suit a large payout or a safe. A full set gives you one of each of the five notes, which helps when the camera shows a mix.',
          'Stacks are sold by denomination from $5 to $100. Work out how much will be seen in the shot, not how much the character is meant to have.',
        ],
      },
      {
        heading: 'How should Aus prop money be handled on set?',
        paragraphs: [
          'Give one person control of the notes. Count them out before each scene and back in afterwards, then lock them away. Tell the cast and crew that they are props, and never leave them at a public location. Passing any prop note as real currency is a serious crime.',
          'Rules on reproducing banknotes apply, so confirm what your production needs before filming. Read our [disclaimer](/disclaimer/), or see the full [Prop Money](/shop/prop-money/) range for other currencies.',
        ],
      },
    ],
    faq: [
      { q: 'Is Australian prop money legal?', a: 'Rules on reproducing banknotes apply across Australia, and using a prop as real money is a crime. Our notes are marked as props. Seek legal advice if you are unsure about your project.' },
      { q: 'Can I use it as Australian play money for children?', a: 'We do not recommend it. Simple, brightly coloured play money from an education supplier is a better choice for games and classrooms.' },
      { q: 'Can the notes be banked or exchanged?', a: 'No. They have no value and must never be deposited, exchanged or offered as payment.' },
      { q: 'Do you ship prop money AU wide?', a: 'Yes. Australia prop money orders ship from Melbourne, and delivery is free over $500.' },
    ],
  },

  'drums-percussion/acoustic-drum-kits-shells': {
    title: 'Acoustic Drum Kit Shop — Yamaha, Tama, Pearl',
    description: 'Shop an acoustic drum kit or shell pack from Yamaha, Tama, Pearl, Sonor and PDP. Junior, beginner and stage sets. AUD prices inc. 10% GST.',
    h1: 'Acoustic Drum Kit & Shell Pack Range',
    intro: 'Find a kit that makes you want to play. Choose an acoustic drum kit with everything included, or a shell pack to match the hardware you already own.',
    sections: [
      {
        heading: 'What is included in an acoustic drum kit?',
        paragraphs: [
          'It depends on the listing. A complete kit usually has drums, stands, a pedal and sometimes cymbals. A shell pack has drums only, so you must add hardware, cymbals and often a snare. Read the product name closely, because two similar photos can have very different contents and total costs.',
          'Look for "w/Hardware" or "w/HW + Cymbals" in the name. When comparing drum kits for sale, add up the missing parts first.',
        ],
      },
      {
        heading: 'Which is the best beginner drum set?',
        paragraphs: [
          'A good beginner drum set is complete, easy to tune and the right height for the player. Children up to about ten often suit a junior kit with a small bass drum. Teenagers and adults can start on a full-size kit. Allow for a stool, sticks and some sound control too.',
          'The Pearl Roadshow Junior suits young players. PDP CenterStage kits come with hardware and cymbals.',
        ],
      },
      {
        heading: 'How do shell size and wood change the sound?',
        paragraphs: [
          'Larger shells sound deeper and louder, while smaller ones are tighter and easier to fit in a room. Maple is warm and balanced. Birch has more attack and is easy to record. Fresh heads and good tuning matter more than wood when you are choosing between similar kits.',
          'A Yamaha drum kit, a Tama drum kit or a Pearl drum kit can suit home, school or stage. Compact Club-JAM kits fit small venues. For quiet practice, compare [Electronic Drum Kits](/shop/drums-percussion/electronic-drum-kits/).',
        ],
      },
    ],
    faq: [
      { q: 'Does an acoustic drum kit come with cymbals?', a: 'Only some do. Check the product name, or add a set from [Cymbal Packs](/shop/drums-percussion/cymbal-packs/).' },
      { q: 'How much space do acoustic drums need?', a: 'Allow about two metres by two metres for a five-piece kit and the player. Compact kits need less.' },
      { q: 'How can I make an acoustic drum set quieter?', a: 'Use mesh heads, low-volume cymbals or mutes. Rugs help a little, but they do not soundproof a room.' },
      { q: 'What should I check in a drum set for sale?', a: 'Check the sizes, contents, shell wood and warranty. Confirm whether the snare and stands are included.' },
    ],
  },

  'drums-percussion/electronic-drum-kits': {
    title: 'Electronic Drum Kit Shop — Roland, Yamaha',
    description: 'Shop an electronic drum kit from Roland, EFNOTE, Alesis, Yamaha and DW. Mesh heads, compact frames and stage models. AUD prices inc. GST.',
    h1: 'Electronic Drum Kit Range',
    intro: 'Play at any hour with headphones on. An electronic drum kit saves space, records easily and gives you many drum sounds in one frame.',
    sections: [
      {
        heading: 'Which is the best electronic drum kit for beginners?',
        paragraphs: [
          'The best electronic drum kit for a beginner has a mesh snare, a stable frame and a real kick pedal. Mesh feels closer to a drum than rubber and is quieter to hit. Built-in lessons and a metronome help too. Check whether the pedal, stool, sticks and headphones are included.',
          'The Alesis Nitro range and Roland TD-02 are common starting points. Yamaha DTX packages may include a stool, sticks and headphones.',
        ],
      },
      {
        heading: 'Are electronic drums quiet enough for a flat?',
        paragraphs: [
          'They are much quieter than acoustic drums, but not silent. Neighbours below may feel the kick pedal through the floor. A thick mat, a separate platform or a quiet kick design helps. Agree on playing times, and test by asking someone to listen from the room below.',
          'The Roland VQD106 is designed to be quieter, but is sold without a module, so you need a compatible one.',
        ],
      },
      {
        heading: 'What do more expensive kits add?',
        paragraphs: [
          'You get larger pads, more natural sounds, better response to soft notes and more outputs. Some have full-size wooden shells, so they look like an acoustic set on stage. If you only practise at home, spend on the snare and hi-hat first, because you use them most.',
          'A Roland electric drum kit in the V-Drums line ranges from compact to stage size. If you search for a Roland V Drum or Yamaha electronic drum kit, compare the module as well as the pads. Extra pads are in [Electronic Percussion & Pads](/shop/drums-percussion/electronic-percussion-pads/).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need an amplifier for an electric drum kit?', a: 'Not for headphones. To play with others, use a drum amp, keyboard amp or PA speaker.' },
      { q: 'Can I record with an electronic drum set?', a: 'Yes. Many connect by USB for audio, MIDI or both. Check which one the module supports.' },
      { q: 'Is an electronic drum kit good for learning acoustic drums?', a: 'Yes, for timing, coordination and rudiments. Try to play acoustic drums now and then to build touch and volume control.' },
      { q: 'Where can I buy an electronic drum kit Australia wide?', a: 'Order electronic drum kits online from Theatricalz in Melbourne. We ship Australia-wide, and delivery is free over $500.' },
    ],
  },

  'drums-percussion/electronic-percussion-pads': {
    title: 'Drum Pads Shop — Roland, Yamaha, Alesis',
    description: 'Shop drum pads, sample pads, kick pads and triggers from Roland, Yamaha, EFNOTE and Alesis. Add sounds to any kit. AUD prices inc. 10% GST.',
    h1: 'Drum Pads, Sample Pads & Triggers',
    intro: 'Add new sounds to your setup. Drum pads can expand an electronic kit, play samples on stage or give percussionists a full rig in one small unit.',
    sections: [
      {
        heading: 'What kind of drum pads do you need?',
        paragraphs: [
          'It depends on what you own. If you have an electronic kit, buy a single trigger pad that plugs into the module. If you play acoustic drums or keys, buy a multi-pad with its own sounds and outputs. A trigger pad makes no useful sound without a module or sampler.',
          'Before you buy an electronic drum pad, check for a free trigger input and a matching cable.',
        ],
      },
      {
        heading: 'What is a sample pad used for?',
        paragraphs: [
          'A sample pad plays recorded sounds when you hit it, such as claps, loops, vocals or backing tracks. Bands use one to bring studio sounds to the stage. Look for enough memory, easy loading from a computer and separate outputs if you want to send a click track to the drummer.',
          'The Roland SPD-SX Pro is made for this job. The Alesis Strike MultiPad also samples and loops.',
        ],
      },
      {
        heading: 'How do you choose a kick pad or cymbal pad?',
        paragraphs: [
          'Match the brand and trigger type to your module first. Then check the size and the stand or clamp. A kick pad must stay still under a hard pedal, and a larger one can take a double pedal. For cymbals, more zones give you separate bow, edge and bell sounds.',
          'Parts in the Roland V Drums electronic line list compatible modules. An electric drum pad from another brand may work with fewer features. For a full set, see [Electronic Drum Kits](/shop/drums-percussion/electronic-drum-kits/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I add drum pads to an acoustic kit?', a: 'Yes. Clamp a pad to a stand, or fit triggers to your drums. You will need a module, sampler or interface with trigger inputs.' },
      { q: 'Do electronic drum pads work with any module?', a: 'Not always. Zones and hi-hat control vary by brand. Check the compatibility list before you order.' },
      { q: 'Can I play an e drum pad with my hands?', a: 'Some multi-pads have a hand mode. Standard stick pads may not respond well to light finger taps.' },
      { q: 'Are clamps and cables included?', a: 'Sometimes. Read the box contents, as many trigger pads are sold without a mount or cable.' },
    ],
  },

  'drums-percussion/snare-drums': {
    title: 'Snare Drum Shop — Ludwig, Pearl, Tama',
    description: 'Shop a snare drum from Pearl, Tama, Yamaha, Ludwig, Noble & Cooley, Sonor and DW. Steel, brass, maple and more. AUD prices inc. 10% GST.',
    h1: 'Snare Drum Range',
    intro: 'Change your whole sound with one drum. A snare drum is the voice of the kit, so a better one is often the most satisfying upgrade you can make.',
    sections: [
      {
        heading: 'Which size snare drum should you choose?',
        paragraphs: [
          'Choose 14 by 5.5 or 14 by 6.5 inches for one drum that covers most music. Shallower drums respond quickly and sound crisp. Deeper drums sound fuller and suit rock or ballads. A smaller 12 or 13-inch model makes a bright second snare, but may not replace your main one.',
          'Check that your stand opens wide enough, and that it can go low if you choose a deep shell.',
        ],
      },
      {
        heading: 'Is a metal or wood shell better?',
        paragraphs: [
          'Metal is brighter and louder, and wood is warmer and drier. Steel cuts through guitars. Brass is loud but richer. Aluminium is crisp and controlled. Maple is balanced, and birch has more attack. Heads and tuning change the result as much as the shell, so experiment before you replace a drum.',
          'The Ludwig Black Beauty snare drum is a well-known brass model in this range.',
        ],
      },
      {
        heading: 'Which brand should you compare?',
        paragraphs: [
          'Compare by strainer, hoops and shell, not only by name. A smooth strainer makes it easy to switch the wires off. Heavy cast hoops give a strong rim sound, while thinner steel hoops feel more open. Try to hear the drum at the volume you will really play.',
          'A Pearl snare drum may be a simple steel or a Free Floater. A Tama snare drum in the S.L.P. or Starphonic line has its own character. For new skins, see [Drum Heads](/shop/drums-percussion/drum-heads/).',
        ],
      },
    ],
    faq: [
      { q: 'What should I check in a snare drum for sale?', a: 'Check the size, shell material, number of lugs and strainer. Confirm whether a bag or stand is included.' },
      { q: 'Why does my snare drum buzz?', a: 'The wires respond to other notes. Tune the snare drum slightly up or down, or loosen the wires a little.' },
      { q: 'Should beginners buy snare drum upgrades first?', a: 'New heads and careful tuning come first. After that, a better snare is a good step before new toms.' },
      { q: 'Is a Ludwig snare drum available in Australia?', a: 'Yes. We list several Ludwig models with genuine Australian stock and local warranty.' },
    ],
  },

  'drums-percussion/crash-cymbals': {
    title: 'Crash Cymbal Shop — Zildjian, Sabian, Paiste',
    description: 'Shop a crash cymbal from Sabian, Zildjian, Paiste, Meinl and Bosphorus. Thin, medium and rock weights, 14 to 20 inch. AUD prices inc. GST.',
    h1: 'Crash Cymbal Range',
    intro: 'Mark every big moment. A crash cymbal adds a fast burst of sound for accents and chorus hits, and its size and weight decide how it speaks.',
    sections: [
      {
        heading: 'What size crash cymbal should you buy?',
        paragraphs: [
          'Start with 16 or 18 inches. A 16-inch crash is quick and bright, while an 18-inch one is fuller and lasts longer. Two crashes should be about two inches apart, so they sound clearly different. Larger 19 and 20-inch models suit loud rock or drummers who ride on the crash.',
          'If you have one now, buy the second to contrast with it, not to match it.',
        ],
      },
      {
        heading: 'Should you choose thin or heavy?',
        paragraphs: [
          'Choose thin for a fast, open sound at lower volume, which suits studios, churches and small rooms. Choose medium or heavy if you hit hard and need to cut through loud guitars. Thin models feel softer under the stick, but can crack sooner if you strike them straight on the edge.',
          'A glancing stroke sounds better and helps percussion cymbals of any weight last longer.',
        ],
      },
      {
        heading: 'Which series should you compare?',
        paragraphs: [
          'Compare the tone you want first: bright, dark or dry. Bright models suit pop and rock. Darker, hand-hammered ones blend well in jazz and worship music. Dry or trashy designs stop quickly, which suits busy modern parts. Listen on proper speakers, because phones hide the low tones.',
          'The Zildjian A Custom line is bright and polished. Paiste 2002 crashes are a classic rock choice. For a full matched set of cymbals, see [Cymbal Packs](/shop/drums-percussion/cymbal-packs/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a crash cymbal as a ride?', a: 'Yes, if it is 18 inches or larger. The stick sound will be less clear than on a proper ride.' },
      { q: 'How do I stop cymbals cracking?', a: 'Use felts and sleeves, leave the wing nut a little loose and avoid hitting the edge flat with the stick shoulder.' },
      { q: 'How should I clean a Zildjian cymbal?', a: 'Use warm water and mild soap, then dry it well. Use polish only if the maker says it is safe for that finish.' },
      { q: 'Are expensive crashes worth it?', a: 'They often have a richer tone, but an entry model is fine while you learn.' },
    ],
  },

  'drums-percussion/ride-cymbals': {
    title: 'Ride Cymbals Shop — Sabian, Zildjian, Meinl',
    description: 'Shop ride cymbals from Sabian, Zildjian, Paiste, Bosphorus and Meinl. Jazz, rock and crash-ride models, 20 to 24 inch. AUD prices inc. GST.',
    h1: 'Ride Cymbals Range',
    intro: 'Keep time with a sound you love. Ride cymbals carry the pulse, so clear stick definition and the right amount of wash make every groove easier to follow.',
    sections: [
      {
        heading: 'How do you choose between ride cymbals?',
        paragraphs: [
          'Listen for three things: the stick sound, the wash behind it and the bell. A clear stick sound helps the band follow you. More wash feels warm and open, but can blur fast patterns. A strong bell matters for Latin, rock and gospel parts. Choose the balance that suits your music.',
          'A 20 or 21-inch medium model is a safe first choice for mixed styles.',
        ],
      },
      {
        heading: 'What suits jazz, and what suits rock?',
        paragraphs: [
          'Jazz players often choose thin, dark models of 20 to 22 inches, sometimes with dry or unlathed areas. Rock players often choose medium or heavy ones with a loud bell. If you play both, look for a medium-thin design that stays clear when you play harder.',
          'Zildjian K, Sabian Artisan and Bosphorus lean dark. The Zildjian A Custom 20-inch Medium Ride is brighter and more even.',
        ],
      },
      {
        heading: 'What is a crash ride?',
        paragraphs: [
          'It is a thinner model that can keep time and also open up into a crash. It suits small kits, travel and players who like a loose sound. The trade-off is less stick clarity and a softer bell. For one-cymbal setups, it can be a very practical choice.',
          'Paiste 2002 rides here include the 24-inch Swish model. A Zildjian cymbal in the K Custom Hybrid style mixes bright and dark areas. Pair your ride with [Hi-Hat Cymbals](/shop/drums-percussion/hi-hat-cymbals/) and [Crash Cymbals](/shop/drums-percussion/crash-cymbals/).',
        ],
      },
    ],
    faq: [
      { q: 'Are bigger ride cymbals louder?', a: 'Usually, and larger ride cymbals also last longer after each stroke. Weight matters as well, so compare both.' },
      { q: 'What are rivets for?', a: 'Rivets add a soft sizzle that lasts after each stroke. They suit jazz, ballads and brushes.' },
      { q: 'Do sticks change the sound?', a: 'Yes. Nylon tips sound brighter, and wood tips sound warmer on percussion cymbals.' },
      { q: 'Do I need a heavy stand?', a: 'Yes, for larger cymbals. A double-braced stand is safer for 21 inches and above.' },
    ],
  },

  'drums-percussion/hi-hat-cymbals': {
    title: 'Hi Hat Cymbals Shop — Paiste, Zildjian',
    description: 'Shop hi hat cymbals from Paiste, Zildjian, Sabian, Meinl and Bosphorus. Pairs from 13 to 17 inches for every style. AUD prices inc. 10% GST.',
    h1: 'Hi Hat Cymbals Range',
    intro: 'Tighten your groove. Hi hat cymbals set the feel of almost every beat, from crisp closed notes to a loud, open wash in the chorus.',
    sections: [
      {
        heading: 'What size hi hat cymbals are best?',
        paragraphs: [
          'Fourteen-inch pairs are the standard and suit almost any style. Thirteen-inch pairs feel quicker and sound higher, which suits funk and tight studio parts. Fifteen and sixteen-inch pairs sound lower and wider, which suits rock and slower grooves. If you are unsure, start with fourteen and learn what you want to change.',
          'Most listings are for a pair, but always check the product name.',
        ],
      },
      {
        heading: 'Why are the top and bottom different weights?',
        paragraphs: [
          'The bottom is usually heavier, which gives a clean, strong sound when the pair closes. The lighter top responds to the stick. A bigger difference sounds crisper. Two similar weights sound softer and darker. Some bottoms have waves or holes, so trapped air can escape and the foot sound stays clear.',
          'Zildjian Mastersound and Paiste Sound Edge models use shaped bottoms.',
        ],
      },
      {
        heading: 'Which tone suits your band?',
        paragraphs: [
          'Choose bright for pop, rock and funk, and dark for jazz, soul and quiet rooms. In a loud band, a medium or heavy pair keeps its shape. In a small venue, thinner pairs help the singer stay on top. Try them closed, half open and with the foot.',
          'Zildjian A Custom hats are bright. The Paiste 2002 Sound Edge is a rock standard. Zildjian hi hat cymbals in the K line are darker. Match them with your other cymbals from [Ride Cymbals](/shop/drums-percussion/ride-cymbals/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I mix two different hi hat cymbals?', a: 'Yes. Many drummers pair a light top with a heavier bottom from another set. Keep the sizes the same.' },
      { q: 'Do Zildjian hi hats include a stand or clutch?', a: 'No. Pairs are sold as cymbals only, so check that your stand has a clutch.' },
      { q: 'How far apart should they sit?', a: 'About two to three centimetres is a good start. Use less space for speed and more for a louder foot sound.' },
      { q: 'Why do mine sound dull?', a: 'Dirt, tight clutch settings or old felts are common causes. Clean percussion cymbals gently and loosen the top slightly.' },
    ],
  },

  'drums-percussion/splash-china-fx-cymbals': {
    title: 'China Cymbal, Splash & FX Cymbal Shop',
    description: 'Shop a china cymbal, splash, bell or stack from Paiste, Sabian, Zildjian and Meinl. Short, trashy and bright accents. AUD prices inc. 10% GST.',
    h1: 'China Cymbal, Splash & FX Range',
    intro: 'Add character to your kit. A china cymbal gives you a rough, explosive accent, while splashes and bells add small, bright details.',
    sections: [
      {
        heading: 'What does a china cymbal sound like?',
        paragraphs: [
          'It is loud, rough and quick, with a sound close to a small gong or metal sheet. The turned-up edge gives it that bite. Metal and rock drummers use it for heavy accents, and big-band players sometimes use it as a ride. Larger sizes are lower and last longer.',
          'Start with 16 or 18 inches. Sabian Holy China models have holes, which make them sharper and louder.',
        ],
      },
      {
        heading: 'How should you mount one?',
        paragraphs: [
          'Many players mount it upside down, so the stick meets the curved edge smoothly. If you mount it the right way up, tilt it so you do not strike the raised lip. Leave the nut loose enough to let it move. A boom stand helps you place it above a crash.',
          'Use good felts, because rough edges and tight nuts shorten the life of thin cymbals.',
        ],
      },
      {
        heading: 'When should you use a splash or stack?',
        paragraphs: [
          'Use a splash for a short, bright accent that ends quickly. Eight and ten-inch sizes are the most useful. A stack is two pieces placed together for a dry, electronic-style sound. Both leave space in the music, so they work well in fast fills and quiet songs.',
          'The Zildjian A Custom range has splashes from six to ten inches, and Paiste 2002 has both splashes and chinas. To choose the main percussion cymbals first, see [Crash Cymbals](/shop/drums-percussion/crash-cymbals/) and [Cymbal Packs](/shop/drums-percussion/cymbal-packs/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a china cymbal needed for metal?', a: 'It is common, but not essential. Buy a ride, hats and one or two crashes first.' },
      { q: 'Can I put a splash on top of another cymbal?', a: 'Yes, with a small stacker or cymbal arm. It saves space and a stand.' },
      { q: 'What is a bell cymbal?', a: 'It is a small, thick piece with a clear ringing note. It suits accents and patterns in Latin and progressive music.' },
      { q: 'Does every Zildjian cymbal use the same stand?', a: 'Most fit a standard cymbal stand. Very small bells may need a different felt or rod.' },
    ],
  },

  'drums-percussion/cymbal-packs': {
    title: 'Cymbal Pack Shop — Zildjian, Sabian, Paiste',
    description: 'Shop a cymbal pack from Zildjian, Sabian, Paiste and Stagg. Beginner, professional and quiet practice sets with hats, crash and ride. AUD inc. GST.',
    h1: 'Cymbal Pack Range',
    intro: 'Get a full, matched sound in one purchase. A cymbal pack brings hats, crash and ride together, so you do not have to guess what works.',
    sections: [
      {
        heading: 'What comes in a cymbal pack?',
        paragraphs: [
          'Most sets include a pair of hi-hats, one or two crashes and a ride. The numbers in the name show the sizes in inches, such as 14/16/18/20. Smaller sets may have only hats and one crash-ride. Stands are not included, so count how many you will need.',
          'Buying cymbal packs usually means the pieces share one tone, which helps a first kit sound finished.',
        ],
      },
      {
        heading: 'Which set should a beginner buy?',
        paragraphs: [
          'Buy a simple bronze set with 14-inch hats, a 16-inch crash and a 20-inch ride. It covers school bands, lessons and first gigs. Brass sets cost less but sound duller. If you expect to keep playing, spending a little more now can save you from replacing the set in a year.',
          'The Zildjian I Series and Paiste PST5 are entry choices. Each Paiste cymbal pack lists its sizes in the name.',
        ],
      },
      {
        heading: 'Are low volume cymbals good for practice?',
        paragraphs: [
          'Yes. They have many small holes that cut the sound while keeping a real metal feel. They work best with mesh drum heads for quiet acoustic practice. They are not made for gigs, because the tone is thin and hard hitting can damage them. Expect quieter playing, not silence.',
          'Zildjian L80 and Sabian Quiet Tone are the two choices here. For stage use, a Zildjian cymbal pack in the A Custom or K line is a big step up. Quiet skins are in [Drum Heads](/shop/drums-percussion/drum-heads/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a cymbal pack cheaper than buying one at a time?', a: 'Often. Compare the total price of the same models before you decide, as sizes and bonuses vary.' },
      { q: 'Can I add to a Paiste cymbal set later?', a: 'Yes. Stay in the same series for a close match, or choose a different tone on purpose.' },
      { q: 'Do these cymbals fit electronic kits?', a: 'No. Standard cymbals have no trigger. Electronic kits need cymbal pads that match the module.' },
      { q: 'Is a bag included?', a: 'Some sets include one. Check the product details before you order.' },
    ],
  },

  'drums-percussion/drum-heads': {
    title: 'Drum Heads Shop — Remo, Evans, Aquarian',
    description: 'Shop drum heads from Remo, Evans and Aquarian for snare, toms and bass drum. Coated, clear, mesh and snare side. AUD prices inc. 10% GST.',
    h1: 'Drum Heads & Mesh Skins',
    intro: 'Make old drums sound new. Fresh drum heads improve tone, tuning and feel for far less than a new kit, and you can fit them at home.',
    sections: [
      {
        heading: 'Which drum heads should you choose?',
        paragraphs: [
          'Choose single-ply for a bright, open sound and two-ply for more control and strength. Coated surfaces sound warmer and work with brushes. Clear ones are brighter and have more attack. For a first change, use coated single-ply on the snare and two-ply on the toms, then adjust from there.',
          'Remo Ambassador and Emperor are common examples of single and double-ply. Evans drum heads use names such as G1 and G2.',
        ],
      },
      {
        heading: 'How do you measure for the right size?',
        paragraphs: [
          'Measure across the shell from edge to edge, not across the hoop, and use inches. Common toms are 10, 12, 14 and 16 inches. Bass drums are often 20 or 22. Remember that the bottom of a snare needs a special thin head, marked snare side or resonant.',
          'Never fit a snare side head on top, because one hit can break it.',
        ],
      },
      {
        heading: 'Are mesh drum heads worth it?',
        paragraphs: [
          'Yes, if noise stops you from practising. Mesh lets air pass through, so the drum makes only a soft tap. It feels bouncier than a normal skin. You can fit mesh drum skins to an acoustic kit in under an hour and change back when you want to perform.',
          'Remo SilentStroke comes in tom, snare and bass sizes. Use wood or nylon tips with smooth edges. Pair them with low-volume sets from [Cymbal Packs](/shop/drums-percussion/cymbal-packs/).',
        ],
      },
    ],
    faq: [
      { q: 'How often should drum heads be changed?', a: 'Regular players often change the snare top every few months and toms once or twice a year. Replace any that are dented or will not tune.' },
      { q: 'Are Remo drum skins and heads for drums the same thing?', a: 'Yes. Skins and heads are two words for the same part. Early ones were made from animal skin.' },
      { q: 'Do I need to change the bottom ones?', a: 'Less often. Every second or third top change is a fair guide for toms.' },
      { q: 'Can I tune drums without a special tool?', a: 'You need a drum key. Turn opposite lugs a little at a time and match the pitch near each one.' },
    ],
  },

  'drums-percussion/drum-pedals': {
    title: 'Drum Pedal Shop — Pearl, Tama, DW, Yamaha',
    description: 'Shop a drum pedal, double kick pedal or hi-hat stand from Pearl, Tama, DW, Yamaha and Gibraltar. Chain, belt and direct drive. AUD inc. GST.',
    h1: 'Drum Pedal & Double Kick Range',
    intro: 'Play faster with less effort. The right drum pedal feels natural under your foot, stays still on the floor and returns when you need it.',
    sections: [
      {
        heading: 'Is a chain, belt or direct drive drum pedal better?',
        paragraphs: [
          'Chain is strong and familiar, belt feels light and quiet, and direct drive feels immediate because a solid link joins the board to the beater. None is best for everyone. Beginners do well with a single or double chain. Fast players often try direct drive, though it can feel stiff at first.',
          'The Tama Iron Cobra, DW 5000 and Pearl Eliminator are three bass drum pedal families to compare.',
        ],
      },
      {
        heading: 'Do you need a double kick pedal?',
        paragraphs: [
          'You need one if you play metal, fusion or fast fills with two feet. It lets both feet play one bass drum, which saves the space and cost of a second drum. Practise with each foot alone first. If your music has simple kick patterns, a good single pedal is a better buy.',
          'A Pearl double kick pedal in the Eliminator line comes with belt or chain drive. Left-footed versions are also available.',
        ],
      },
      {
        heading: 'What should you adjust first?',
        paragraphs: [
          'Set the spring tension, then the beater angle, then the height. Tight springs return faster but tire your foot. A shorter beater throw feels quick and light, while a longer one gives more power. Change one setting at a time, play for a few minutes and write down what works.',
          'Clean and oil the moving parts now and then. For seating height, which changes your foot angle, see [Drum Thrones](/shop/drums-percussion/drum-thrones/). Stands are in [Stands & Hardware](/shop/drums-percussion/stands-hardware/).',
        ],
      },
    ],
    faq: [
      { q: 'Will any drum pedal fit my bass drum?', a: 'Most clamp to a standard hoop. Very small or thick hoops may need an adapter or lifter.' },
      { q: 'Can I use a bass drum kick pedal on an electronic kit?', a: 'Yes, on a kick pad with enough width. Use a plastic or felt beater as the pad maker recommends.' },
      { q: 'Why does my drum kick pedal slide?', a: 'Use a drum rug and lower the spurs. Check that the hoop clamp is tight and straight.' },
      { q: 'What is the difference between double kick drum pedal and twin pedal?', a: 'They are two names for the same item. Most drum pedals of this type have a main pedal and a slave pedal joined by a shaft.' },
    ],
  },

  'drums-percussion/stands-hardware': {
    title: 'Drum Hardware & Cymbal Stand Shop — DW',
    description: 'Shop drum hardware from Yamaha, DW, Pearl, Tama and Gibraltar: cymbal stands, snare stands, clamps, racks and full packs. AUD prices inc. GST.',
    h1: 'Drum Hardware: Stands, Racks & Clamps',
    intro: 'Build a kit that stays exactly where you put it. Good drum hardware holds steady, folds quickly and lasts for years of rehearsals and gigs.',
    sections: [
      {
        heading: 'What drum hardware does a basic kit need?',
        paragraphs: [
          'You need a snare stand, a hi-hat stand, a kick pedal, a throne and two cymbal stands. Buying a pack is often cheaper than buying each part. If you already own most of it, replace the weakest stand first, which is usually the one holding your heaviest cymbal.',
          'The Yamaha HW780 is a hardware pack. For the pedal, see [Drum Pedals](/shop/drums-percussion/drum-pedals/).',
        ],
      },
      {
        heading: 'Should you buy straight or boom cymbal stands?',
        paragraphs: [
          'Buy straight for a ride or low cymbal, and boom when you must reach over toms. Many boom stands also work as straight stands, so they are more flexible. Double-braced legs are steadier but heavier. If you carry your kit up stairs, a light flat-base design can be a relief.',
          'Put one leg directly under the cymbal, so its weight does not tip the stand.',
        ],
      },
      {
        heading: 'How do you choose parts for drum set repairs?',
        paragraphs: [
          'Match the tube diameter, thread and brand before you order. Clamps, wing nuts, tilters and tom arms look alike but often differ by a few millimetres. Take a photo of the old part next to a ruler. If you are unsure, ask us before you order.',
          'Drum kit hardware parts here include clamps, boom arms and tom mounts. A snare drum stand should also fit the diameter of your drum. A rack can replace several stands on a large kit.',
        ],
      },
    ],
    faq: [
      { q: 'Is all drum hardware interchangeable?', a: 'No. Tom arms and clamps often fit one brand or tube size. Stands for snares and cymbals are more universal.' },
      { q: 'How do I stop stands slipping?', a: 'Use memory locks, tighten each joint by hand and replace worn wing nuts. Do not force them with pliers.' },
      { q: 'What else belongs with drums and accessories?', a: 'A rug, drum key, felts, sleeves and a hardware bag make every gig easier.' },
      { q: 'Do you sell other drum percussion accessories?', a: 'Yes. See [Drum Heads](/shop/drums-percussion/drum-heads/) and [Drumsticks & Mallets](/shop/drums-percussion/drumsticks-mallets/).' },
    ],
  },

  'drums-percussion/drum-thrones': {
    title: 'Drum Throne Shop — Roc-N-Soc, Tama, DW',
    description: 'Shop a drum throne or stool from Roc-N-Soc, Tama, DW, Pearl and Yamaha. Round, saddle and backrest seats for comfort. AUD prices inc. GST.',
    h1: 'Drum Throne & Drum Stool Range',
    intro: 'Sit well and play longer. A steady drum throne supports your back, frees your feet and improves control more than most drummers expect.',
    sections: [
      {
        heading: 'What height should a drum throne be?',
        paragraphs: [
          'Set it so your thighs slope slightly down towards your knees and your feet rest flat on the pedals. Too low strains your hips and back. Too high makes you lean forward. Start with the seat level with your kneecap when standing, then adjust by small steps while you play.',
          'Check the minimum and maximum height before you buy, especially for children and tall players.',
        ],
      },
      {
        heading: 'Is a round or saddle seat better?',
        paragraphs: [
          'A round seat lets you move freely and is easy to share. A saddle seat has a cut-out front that supports your thighs without pressing on them, so many people find it better for long sessions. Firm foam lasts longer than very soft foam, which can flatten and leave you unsupported.',
          'A Roc N Soc drum throne comes with either shape. The drum throne Roc N Soc Nitro version uses a gas lift for smoother height changes.',
        ],
      },
      {
        heading: 'Do you need a drum throne with backrest?',
        paragraphs: [
          'You may like one for long rehearsals, theatre pits or if your back gets tired. It should support you between songs, not hold you in place while you play. Try to keep your posture upright anyway. If you have ongoing pain, ask a health professional before you rely on a new seat.',
          'The Tama HT741B has one fitted. Roc-N-Soc sells separate backrest kits. Set your seat height before you adjust your [Drum Pedals](/shop/drums-percussion/drum-pedals/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a drum stool the same as a throne?', a: 'Yes. Drum stool, drummer stool and drum throne are different names for the same seat.' },
      { q: 'Why does my throne wobble?', a: 'Tighten the seat clamp and leg joints. If the post is worn, replace it, as a loose seat is not safe.' },
      { q: 'Can children use these drum stools?', a: 'Choose a junior model or one with a low minimum height. The AMS DA1216 is a junior size.' },
      { q: 'Can I use a stool for drums at a keyboard?', a: 'Yes, if the height suits. A keyboard bench gives more room to move sideways.' },
    ],
  },

  'drums-percussion/drumsticks-mallets': {
    title: 'Drumsticks for Drums & Mallets — Vic Firth',
    description: 'Shop drumsticks for drums, brushes, rods and mallets from Vic Firth, Vater, Promark, Zildjian and Meinl. 5A, 5B, 7A and 2B. AUD inc. 10% GST.',
    h1: 'Drumsticks for Drums, Brushes & Mallets',
    intro: 'Small change, big difference. The right drumsticks for drums improve speed, comfort and tone, and trying a new pair costs very little.',
    sections: [
      {
        heading: 'Which drumsticks for drums suit a beginner?',
        paragraphs: [
          'Start with a 5A in hickory. It is a middle size that works for most hands and styles. Children often prefer the thinner 7A. Players who hit hard may like a 5B or 2B, which are thicker. Choose a pair that feels balanced, then stay with it for a few weeks.',
          'Vic Firth sticks 5A come with wood or nylon tips. The Vic Firth American Classic 5A drum sticks use hickory with a wood tip.',
        ],
      },
      {
        heading: 'Are wood or nylon tips better?',
        paragraphs: [
          'Wood tips sound warm and natural, but wear down over time. Nylon tips sound brighter on cymbals and last longer. On electronic pads, nylon is a safe choice because it does not splinter. Check mesh heads often, and stop using any stick with a rough or broken tip.',
          'Hickory takes shock well. Maple is lighter, and oak is heavier and harder.',
        ],
      },
      {
        heading: 'When should you use brushes, rods or mallets?',
        paragraphs: [
          'Use brushes for soft jazz, ballads and small rooms. Use rods when sticks are too loud but brushes are too quiet, such as in a cafe or church. Use soft mallets for cymbal swells and warm tom sounds. Keep one pair of each in your bag and you can handle most jobs.',
          'Promark drumsticks include Rebound and Classic shapes, so you can choose the balance point. The Promark drum stick page lists the size and tip for each pair. Cheap drumsticks are fine for practice, but check that they are straight. For quiet practice, see [Drum Heads](/shop/drums-percussion/drum-heads/).',
        ],
      },
    ],
    faq: [
      { q: 'What do the letters and numbers mean?', a: 'Lower numbers are usually thicker. A is lighter than B. Sizes vary slightly between brands.' },
      { q: 'How long should a pair last?', a: 'It depends on how hard you play. Rimshots and heavy crashes wear sticks fastest.' },
      { q: 'Can I use the same drumsticks for drums and electronic pads?', a: 'Yes, if they are clean and smooth. Nylon tips are a good choice for mesh and rubber.' },
      { q: 'How do I check for straight sticks?', a: 'Roll them on a flat table. A bent stick will wobble.' },
    ],
  },

  'drums-percussion/hand-orchestral-percussion': {
    title: 'Hand Percussion Shop — LP, Meinl, Mano',
    description: 'Shop hand percussion from LP, Meinl, Mano, Toca and Remo: handpans, tongue drums, timbales, shakers and classroom sets. AUD inc. 10% GST.',
    h1: 'Hand Percussion & Orchestral Range',
    intro: 'Add rhythm to any room. Hand percussion is easy to start and fun to share, with choices for bands, classrooms, orchestras and quiet time at home.',
    sections: [
      {
        heading: 'Which hand percussion is easiest to learn?',
        paragraphs: [
          'Shakers, triangles and tongue drums are the easiest, because you can make a pleasant sound in minutes. A tongue drum is tuned so most notes work together, which suits relaxation and beginners. Handpans are similar but larger, more sensitive and more expensive. For groups, tuned tubes such as Boomwhackers teach timing and teamwork.',
          'Mano makes both tongue drums and handpans in several sizes.',
        ],
      },
      {
        heading: 'What are the main Latin percussion instruments?',
        paragraphs: [
          'The main ones are congas, bongos, timbales, claves, guiro, maracas, cowbell and cabasa. Congas give the low, warm pattern, bongos sit higher, and timbales cut through a large band. If you play in a small group, start with shakers and a cowbell before you invest in drums.',
          'LP percussion instruments here include the Afuche Cabasa and triangle. Toca timbales come with a stand.',
        ],
      },
      {
        heading: 'What do schools and orchestras need?',
        paragraphs: [
          'They need durable instruments, clear tuning and replacement parts. Glockenspiels and xylophones help students learn notes, while tone chimes suit group playing. Check what is included, because stands, mallets and bags are often separate. For percussion instruments, drums and accessories on a school order, ask us for one quote.',
          'We list a Meinl signature conga and two small Remo Kongas for children, so contact us if you are looking for more congas for sale. The same goes for Latin Percussion bongos. Mallets are in [Drumsticks & Mallets](/shop/drums-percussion/drumsticks-mallets/).',
        ],
      },
    ],
    faq: [
      { q: 'Is hand percussion good for children?', a: 'Yes. Hand percussion builds timing and confidence. Choose rounded shapes, and supervise young children around small parts.' },
      { q: 'Can I tune a tongue drum?', a: 'Most are tuned at the factory. Some have small magnets for fine changes, so check the model.' },
      { q: 'How do I look after a handpan?', a: 'Wipe it after playing, keep it dry and out of the sun, and use a case. Play with your fingers, not sticks.' },
      { q: 'Do you quote for schools?', a: 'Yes. Send your list through the [contact page](/contact/) and our Melbourne team will help.' },
    ],
  },

  'outdoor-optics/binoculars': {
    title: 'Binoculars Shop — Vortex, Celestron, Bushnell',
    description: 'Shop binoculars from Vortex, Celestron, Bushnell, Zeiss, Pentax and Fujinon for birding, hunting, travel and boating. AUD prices inc. 10% GST.',
    h1: 'Binoculars for Birding, Hunting & Travel',
    intro: 'See more without getting closer. The right binoculars give you a bright, steady view and stay comfortable to hold all day.',
    sections: [
      {
        heading: 'Which are the best binoculars Australia has for your needs?',
        paragraphs: [
          'The best pair matches your use. For birds and general outdoor use, choose 8x42. For open country, choose 10x42. For travel, choose a compact 8x25 or 10x25. For stars, choose a larger front lens and a tripod. Higher power is not always better, because it also magnifies hand shake.',
          'The first number is the magnification. The second is the front lens width in millimetres.',
        ],
      },
      {
        heading: 'Should you choose 8x42 or 10x42 binoculars?',
        paragraphs: [
          'Choose 8x42 binoculars for a wider, steadier and brighter view, which helps you follow moving birds. Choose 10x42 binoculars for more detail at a distance, if you can hold them still. Both have the same front lens, so weight and size are usually close. Try each if you can.',
          'For bird watching binoculars, also check the close focus distance. Celestron TrailSeeker ED comes in both sizes.',
        ],
      },
      {
        heading: 'What matters in hunting binoculars?',
        paragraphs: [
          'Look for a bright view at dawn and dusk, waterproof seals, quiet rubber armour and a firm focus wheel. A 42mm lens is a good balance, while 50mm or larger gathers more light but weighs more. If you need the distance as well, a rangefinding model combines both tools in one body.',
          'Vortex binoculars here include Viper HD, Razor HD and the rangefinding Ranger HD. Bushnell binoculars range from the compact H2O to 15x56 models. For more power on a tripod, see [Spotting Scopes](/shop/outdoor-optics/spotting-scopes/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use binoculars for astronomy?', a: 'Yes. Celestron binoculars in the SkyMaster range have large lenses for the night sky, but they need a tripod.' },
      { q: 'Can I wear glasses with them?', a: 'Yes. Look for eye relief of about 15mm or more, and twist the eyecups down.' },
      { q: 'Are image-stabilised models worth it?', a: 'They help on boats and at high power. Fujinon Techno-Stabi models are the choice here, though they are heavier and use batteries.' },
      { q: 'What should I check in binoculars for sale?', a: 'Check size, weight, waterproofing and warranty. Pentax binoculars and other brands here are genuine Australian stock.' },
    ],
  },

  'outdoor-optics/spotting-scopes': {
    title: 'Spotting Scope & Telescope Shop — Vortex',
    description: 'Shop a spotting scope from Vortex, Zeiss or Bushnell, or a Celestron telescope for the night sky. Angled and straight. AUD prices inc. GST.',
    h1: 'Spotting Scope & Telescope Range',
    intro: 'Bring far-off detail close. A spotting scope shows more than binoculars can, and a telescope opens up the Moon, planets and deep sky.',
    sections: [
      {
        heading: 'Which is the best spotting scope for you?',
        paragraphs: [
          'The best spotting scope is one you will carry and can hold steady. For walking, choose a 50 to 65mm front lens. For a car, hide or range, choose 80 to 85mm for a brighter view. Most have a zoom eyepiece, but the lowest power often gives the clearest picture.',
          'A good tripod matters as much as the glass. Even light wind will shake a high-power view.',
        ],
      },
      {
        heading: 'Is an angled or straight body better?',
        paragraphs: [
          'Angled is more comfortable for long viewing, for sharing between people of different heights and for looking up. Straight is quicker to aim and easier from a car window or when lying down. If you mostly watch birds, go angled. If you mostly look across or downhill, go straight.',
          'The Vortex Optics spotting scope range includes Razor, Viper and Crossfire models. Check the name for the body type.',
        ],
      },
      {
        heading: 'Should you buy a telescope instead?',
        paragraphs: [
          'Buy a telescope for the night sky, and a spotting telescope for wildlife, sport and views. Many telescopes flip the image, are heavy and are not weather sealed, so they suit nature poorly. For space, a wider mirror shows fainter objects, but be honest about how much weight you will carry outside.',
          'Celestron StarSense Explorer telescopes use your phone to help you find objects. An 8 Dobsonian telescope has an 8-inch mirror on a simple base. A computerized telescope such as the NexStar 6SE moves itself. For hand-held viewing, see [Binoculars](/shop/outdoor-optics/binoculars/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I take photos through a spotting scope?', a: 'Yes. A phone adapter is the easiest way. Check that it fits both your phone and the eyepiece.' },
      { q: 'Is a Celestron telescope hard to set up?', a: 'Small models are simple. Large ones with a motorised mount need alignment, power and some practice.' },
      { q: 'Can I look at the Sun?', a: 'Never without a certified solar filter fitted over the front of the instrument. It can cause permanent eye damage at once.' },
      { q: 'Do you ship a spotting scope Australia wide?', a: 'Yes. Spotting scope and telescope sales ship from Melbourne, with free delivery over $500.' },
    ],
  },

  'outdoor-optics/torches-lighting': {
    title: 'Torches Shop — Nitecore LED & Headlamps',
    description: 'Shop Nitecore torches, headlamps and lanterns for camping, work, running and hunting. Rechargeable LED, up to 9,900 lumens. AUD inc. GST.',
    h1: 'Nitecore Torches & Headlamps',
    intro: 'Light the way with confidence. These rechargeable torches cover pocket carry, long-distance searching, running, camping and work.',
    sections: [
      {
        heading: 'Which are the best torches Australia has for you?',
        paragraphs: [
          'The best one matches the job, not the biggest number. For daily carry, choose a small light that fits your pocket. For searching, choose a long beam. For camp or repairs, choose a wide, soft beam or a headlamp. Check the runtime at medium power, because maximum output usually lasts only minutes.',
          'All the torches in this range are Nitecore, and many charge by USB-C.',
        ],
      },
      {
        heading: 'How many lumens do you need?',
        paragraphs: [
          'Around 100 to 300 lumens is enough for walking and camp. A 2000 lumen torch lights a large yard or track. A 3000 lumen torch or 4000 lumen torch suits searching and work outdoors, but it will get warm and step down to protect itself. More light also drains the battery faster.',
          'Lumens measure total light. Beam distance tells you how far it reaches, so compare both.',
        ],
      },
      {
        heading: 'Should you choose a headlamp or an EDC flashlight?',
        paragraphs: [
          'Choose a headlamp when you need both hands, such as for running, cooking or fixing a car. Choose an EDC flashlight, which means everyday carry, when you want quick light from a pocket. A headlamp should be light and balanced. A pocket model should have a clip and a switch lock.',
          'A Nitecore headlamp such as the UT6 suits trail running, and the NU21 is a simple small one. A Nitecore flashlight such as the EDC27 is slim and flat. For charging on the move, see [Outdoor Power](/shop/outdoor-optics/outdoor-power/).',
        ],
      },
    ],
    faq: [
      { q: 'Are LED torches safe for eyes?', a: 'Do not look into the beam or point it at people, animals or drivers. High-power LED torches can cause harm at close range.' },
      { q: 'Are Nitecore torches waterproof?', a: 'Many resist rain or short immersion. Check the IP rating of your model, and keep the charging cover closed.' },
      { q: 'Can I fly with rechargeable torches?', a: 'Usually in carry-on, as they hold lithium batteries. Lock the switch and check your airline rules first.' },
      { q: 'What should I check in torches for sale?', a: 'Check whether the battery and cable are included, the beam distance, the runtime and the local warranty.' },
    ],
  },

  'outdoor-optics/multi-tools': {
    title: 'Multitool Shop — Leatherman Wave, Signal',
    description: 'Shop a Leatherman multitool: Wave Plus, Wingman, Signal, Surge, Skeletool, Raptor and FREE models. For crew, camp and work. AUD inc. GST.',
    h1: 'Leatherman Multitool Range',
    intro: 'Fix it on the spot. A multitool puts pliers, drivers, a cutter and more in one pocket-sized body, ready for set, camp or the car.',
    sections: [
      {
        heading: 'Which is the best multi tool for you?',
        paragraphs: [
          'The best multi tool has the few functions you use often and a weight you will carry. For general work, look for pliers, a blade, scissors and changeable drivers. For heavy jobs, choose a larger frame. For light carry, choose fewer tools. If it stays in a drawer, it is too big.',
          'The Leatherman Wave Plus multi tool is the all-round choice. The Surge is larger, and the Skeletool is lighter.',
        ],
      },
      {
        heading: 'How do the main models differ?',
        paragraphs: [
          'The Leatherman Wingman is light and has a pocket clip. The Leatherman Signal multi tool adds a fire starter and whistle for camping. The Leatherman Raptor is a folding medical shear made for emergency workers, so it is not a pliers tool. FREE models have magnetic parts that open easily with one hand.',
          'Compare the tool list on each page, because models with similar shapes can have different blades and drivers.',
        ],
      },
      {
        heading: 'What should film crews look for?',
        paragraphs: [
          'Look for a flat driver that fits camera plates, wire cutters, strong pliers and locks that keep each part open. A bit driver gives you hex and cross-head sizes for rigs. Turn power off before you touch any cable, because the handles are metal and are not insulated against electric shock.',
          'A Leatherman multi tool pairs well with a small light from [Torches & Lighting](/shop/outdoor-optics/torches-lighting/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I carry a multi tool knife in Australia?', a: 'Rules differ by state, and you generally need a lawful reason, such as work or camping. Check your local police website.' },
      { q: 'Can I take a multitool on a plane?', a: 'Not in carry-on if it has a blade or sharp parts. Pack it in checked baggage and check your airline rules.' },
      { q: 'How do I look after a Leatherman multitool?', a: 'Rinse off salt and dirt, dry it fully and add a drop of light oil to the joints.' },
      { q: 'Do you sell a simple multi tool pocket knife?', a: 'Yes. The Skeletool KBx is a small folding knife with a clip. It has far fewer functions than the full tools.' },
    ],
  },

  'outdoor-optics/outdoor-power': {
    title: 'Portable Power Stations Shop — EcoFlow',
    description: 'Shop portable power stations, add-on batteries and power banks from EcoFlow and Nitecore, plus V-mount batteries. AUD prices inc. 10% GST.',
    h1: 'Portable Power Stations & Batteries',
    intro: 'Keep working when there is no wall socket. Portable power stations run lights, laptops and chargers at camp or on location, without fumes.',
    sections: [
      {
        heading: 'Which is the best portable power station Australia wide?',
        paragraphs: [
          'The best portable power station is the one that covers your total use with room to spare. Add the watts of everything you will run at once, then multiply by the hours. Compare that with the capacity in watt-hours, and allow about 15 per cent for losses. Weight matters if you must carry it.',
          'For example, a 60W light for five hours needs about 300Wh, or roughly 350Wh after losses.',
        ],
      },
      {
        heading: 'What is in stock, and what is an add-on?',
        paragraphs: [
          'Complete units here include the EcoFlow River 600 Pro, the Nitecore 600Wh and the DJI Power 1000 V2. Most other EcoFlow Australia items on this page are extra batteries, which do nothing useful without the matching main unit. Check the product name for the words "extra battery" and confirm the compatible model before you order.',
          'There are also EcoFlow Glacier portable fridges and plug-in batteries for them.',
        ],
      },
      {
        heading: 'Is a camp power station or a V-mount battery better?',
        paragraphs: [
          'A camp power station is better for wall-plug devices, fridges and several people. A V-mount battery is better for a camera, monitor or light on a rig, because it is small and gives direct DC power. Film crews often take both, using the larger unit to recharge the small ones between scenes.',
          'V-mount choices include IDX, Core SWX and Anton Bauer. For phones and small lights, a Nitecore power bank is easier to carry. See also [Torches & Lighting](/shop/outdoor-optics/torches-lighting/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use portable power stations indoors?', a: 'Yes. They make no exhaust. Keep them dry, leave space for air and never cover them while charging.' },
      { q: 'Can I take a portable camping power station on a plane?', a: 'Generally no. Airlines limit lithium batteries, usually to 100Wh without approval, so check with yours before you travel.' },
      { q: 'Can I charge one from solar?', a: 'Many units accept solar panels. Check the input voltage limit and connector before you buy a panel.' },
      { q: 'How should I store it?', a: 'Keep it cool and dry at about half charge, and top it up every few months.' },
    ],
  },

  'keys-synths/pianos-digital-pianos': {
    title: 'Digital Pianos Shop — Yamaha, Kawai, Casio',
    description: 'Shop digital pianos from Casio, Kawai, Roland, Korg and Yamaha, plus Kawai upright and grand pianos. 88 weighted keys. AUD prices inc. GST.',
    h1: 'Digital Pianos, Uprights & Grands',
    intro: 'Bring a real piano feel home. Digital pianos let you practise with headphones, never need tuning and fit in rooms where an acoustic piano cannot.',
    sections: [
      {
        heading: 'How do you choose between digital pianos?',
        paragraphs: [
          'Compare the keys first, then the sound, then the size. Look for 88 full-size keys with hammer action, because they build finger strength for acoustic piano. Good speakers matter if you will not use headphones. Extra sounds are fun, but they matter far less than touch for a new player.',
          'When you compare digital piano weighted keys, press them softly as well as firmly. On a digital piano keyboard, 88 keys give you the full classical range.',
        ],
      },
      {
        heading: 'Which brand should you compare?',
        paragraphs: [
          'Play or listen to at least two brands, because touch is personal. Some actions feel light and quick, while others feel deep and firm. Compare models at the same price, with the same type of stand. Then check the pedals, headphone sockets and Bluetooth, since these differ more than the sales pages suggest.',
          'A Yamaha digital piano, a Casio digital piano and Roland digital pianos all come in portable and furniture styles. A Kawai electric piano such as the ES120 is easy to move.',
        ],
      },
      {
        heading: 'Should you buy an acoustic piano instead?',
        paragraphs: [
          'Buy acoustic if you have the space, the budget and neighbours who will not mind. It gives natural tone and fine control, but needs regular tuning and careful moving. Choose digital if you need quiet practice, recording or a light instrument. Many families start digital and move to acoustic later.',
          'A Kawai upright piano in the K series starts at 122cm tall. A Kawai grand piano starts at 153cm long. For stands and stools, see [Keyboard Stands, Benches & Pedals](/shop/keys-synths/keyboard-stands-benches-pedals/).',
        ],
      },
    ],
    faq: [
      { q: 'Do digital pianos need tuning?', a: 'No. Digital pianos stay in tune. Acoustic pianos usually need tuning once or twice a year.' },
      { q: 'Are electric pianos good for beginners?', a: 'Yes, if they have full-size weighted keys and a pedal. Lighter keys are fine for a young child to try.' },
      { q: 'Is a stand included?', a: 'Not always. Furniture models include one, but many portable models are sold without it. Check the listing.' },
      { q: 'Can I get a digital piano Australia wide?', a: 'Yes. We ship from Melbourne. For a heavy acoustic piano, contact us first about delivery and access.' },
    ],
  },

  'keys-synths/stage-pianos-organs': {
    title: 'Stage Piano & Organ Shop — Nord, Yamaha',
    description: 'Shop a stage piano or organ from Nord, Dexibell, Yamaha, Korg and Roland. Weighted and semi-weighted keys for gigs. AUD prices inc. 10% GST.',
    h1: 'Stage Piano & Organ Range',
    intro: 'Sound great on every gig. A stage piano gives you strong core sounds, fast controls and a tough body that is ready to travel.',
    sections: [
      {
        heading: 'What makes a stage piano different?',
        paragraphs: [
          'It is built for performance, not the living room. Most have no speakers, so the weight stays low and the sound goes to a PA. You get knobs or sliders for quick changes, balanced outputs on many models and stronger cases. Home pianos put their money into furniture and built-in speakers instead.',
          'Plan for a monitor or in-ears, because you will not hear a stage keyboard piano without them.',
        ],
      },
      {
        heading: 'Do you need fully weighted keys?',
        paragraphs: [
          'Choose fully weighted if you mainly play piano. Choose semi-weighted if you play organ, synth and brass parts, because fast slides are easier. On a keyboard, weighted keys also add to what you carry. If you play both styles, think about which one fills most of your set, then choose for that.',
          'The Nord Electro 7 comes both ways: a 73-note hammer version and a semi-weighted waterfall version.',
        ],
      },
      {
        heading: 'Which models suit your music?',
        paragraphs: [
          'Match the instrument to your main sound. Piano players should compare the core grand and electric piano tones first. Organ players need drawbars and a rotary speaker effect. Players who cover many styles need layers, splits and quick preset changes. Also check the weight, since stairs come with every gig.',
          'If you search for "piano Nord", compare the Piano 6, Grand 2 and Stage 4. A Yamaha stage piano such as the CP88 has direct controls. A Korg piano for the stage is the SV-2 or Grandstage X. For home practice, see [Pianos & Digital Pianos](/shop/keys-synths/pianos-digital-pianos/).',
        ],
      },
    ],
    faq: [
      { q: 'Do stage pianos have speakers?', a: 'Most do not. Use headphones, a keyboard amp or a PA. Some versions add speakers, so check the listing.' },
      { q: 'Is 73 keys enough?', a: 'It is enough for most band parts and easier to carry. Choose 88 for classical or solo piano.' },
      { q: 'Can a digital stage piano control a computer?', a: 'Many send MIDI over USB. Check the connections listed for your model.' },
      { q: 'Should I run a stage piano in stereo?', a: 'Stereo sounds wider on stage and in headphones. Use the mono output if the PA is mono.' },
    ],
  },

  'keys-synths/portable-arranger-keyboards': {
    title: 'Portable Keyboard Shop — Yamaha, Casio',
    description: 'Shop a portable keyboard from Yamaha, Casio, Korg and Roland. Beginner models, light-up keys and arrangers with backing. AUD prices inc. GST.',
    h1: 'Portable Keyboard & Arranger Range',
    intro: 'Start playing today, almost anywhere. A portable keyboard is light, easy to use and full of sounds, so practice feels less like work.',
    sections: [
      {
        heading: 'Which portable keyboard for beginners is best?',
        paragraphs: [
          'Choose one with 61 full-size, touch-sensitive keys, a headphone socket and simple controls. Touch-sensitive means the note gets louder when you press harder, which is important for learning. Light-up keys can help children start, but lessons and regular practice matter more. Avoid mini keys unless space is very tight.',
          'The PSR-E283 is a beginner portable keyboard from Yamaha. The Casio Casiotone CT-S1 has a simple, clean design.',
        ],
      },
      {
        heading: 'What does an arranger do?',
        paragraphs: [
          'It plays a backing band that follows your left-hand chords. You press a chord, and drums, bass and other parts follow in the style you choose. It suits solo singers, restaurants, worship and home fun. Better models have more realistic styles, more outputs and space for your own rhythms.',
          'The Korg Pa5X is a professional choice. The Yamaha PSR-E583 costs far less.',
        ],
      },
      {
        heading: 'Is a keyboard enough to learn piano?',
        paragraphs: [
          'It is enough for the first months, especially for notes, rhythm and chords. After that, most piano students need weighted keys and a proper pedal. If you already plan to take piano exams, start with an 88-key model instead. For pop, songwriting and fun, a lighter instrument may be all you need.',
          'A Yamaha keyboard piano such as the Piaggero NP35 has 76 keys and sits between both types. See also [Pianos & Digital Pianos](/shop/keys-synths/pianos-digital-pianos/).',
        ],
      },
    ],
    faq: [
      { q: 'Can a portable digital keyboard run on batteries?', a: 'Many can. Check the listing for the battery type, as not every model supports it.' },
      { q: 'Is a Yamaha portable keyboard good for children?', a: 'Yes. Pick a model with key lights or lessons, and use a stand at the right height.' },
      { q: 'Does a portable keyboard piano include a stand?', a: 'Usually not. Check the box contents, and add an X or Z-frame stand if needed.' },
      { q: 'Can I connect an electronic keyboard to a computer?', a: 'Most current models have USB for MIDI. Some also send audio.' },
    ],
  },

  'keys-synths/synthesizers': {
    title: 'Synths Shop — Korg, Moog, Roland, Behringer',
    description: 'Shop synths from Behringer, Korg, Roland, Yamaha, Moog, Arturia and Waldorf. Analog, digital, pocket and workstation. AUD prices inc. GST.',
    h1: 'Synths: Analog, Digital & Workstations',
    intro: 'Find a sound nobody else has. Synths let you shape every note by hand, from deep bass and soft pads to sharp leads and strange effects.',
    sections: [
      {
        heading: 'Which synths are best for beginners?',
        paragraphs: [
          'Start with one that has a knob for each main control, a few presets and speakers or headphones. You learn faster when you can see and touch what changes the sound. Small models are cheap and fun, while a 37-key model is easier to play. Avoid deep menus until you know the basics.',
          'A portable synthesizer such as the Korg microKORG is easy to carry. The Korg Volca and Stylophone units are smaller still.',
        ],
      },
      {
        heading: 'Is an analog synth better than digital?',
        paragraphs: [
          'Neither is better. An analog synth uses electrical circuits and has a warm, slightly changing tone. Digital models use software, so they often have more voices, effects and memory. For bass and leads, one analog voice is plenty. For chords and layered pads, check that the instrument can play at least eight notes together.',
          'The Moog Model D synthesizer is a classic analog synthesizer. The Waldorf Blofeld synthesizer is digital, in desktop and keyboard versions.',
        ],
      },
      {
        heading: 'Do you need a workstation?',
        paragraphs: [
          'You need one if you want to write whole songs or play many sounds in one show. A workstation has pianos, strings, drums and a sequencer in one synthesizer keyboard. If you already record on a computer, a smaller, more hands-on model may be more useful and will cost less.',
          'A Yamaha synthesizer such as the Montage M or MODX M is a workstation. A Korg keyboard synthesizer such as the Kronos fills the same role. For a synthesizer, Roland Juno models include the JUNO-X and JUNO-D. To patch your own system, see [Eurorack & Modular](/shop/keys-synths/eurorack-modular/).',
        ],
      },
    ],
    faq: [
      { q: 'What is polyphony?', a: 'It is how many notes can sound at once. One voice suits bass, and eight or more suits chords.' },
      { q: 'Do synths have speakers?', a: 'Some small ones do. Most need headphones, monitors or an amp.' },
      { q: 'Is a Behringer synthesizer a good first buy?', a: 'It can be, as many are priced low and have hands-on controls. Check whether the model has keys or is desktop only.' },
      { q: 'Can I connect synths to a computer?', a: 'Yes. Use USB or MIDI for notes, and an audio interface to record the sound.' },
    ],
  },

  'keys-synths/eurorack-modular': {
    title: 'Eurorack Modules & Case Shop — Behringer',
    description: 'Shop Eurorack modules, cases and semi-modular synths from Behringer, Moog, Korg and more. Build your own system. AUD prices inc. 10% GST.',
    h1: 'Eurorack Modules & Semi-Modular Synths',
    intro: 'Design your own instrument, one piece at a time. Eurorack lets you choose each part and connect it your way, so no two systems sound the same.',
    sections: [
      {
        heading: 'What do you need to start with Eurorack?',
        paragraphs: [
          'You need a powered case, a sound source, a filter, an amplifier module, an envelope and something to play notes. That list surprises many people, because one module alone does nothing. A semi-modular synth is often the easier start, since it works without cables and can connect to other modules later.',
          'The Moog Mother 32 synthesizer is a good example. You can play it alone, then add more.',
        ],
      },
      {
        heading: 'How do you check size and power?',
        paragraphs: [
          'Add the width of every module in HP, then add the current each one draws in milliamps. Both totals must stay below what your case can hold. Leave about 20 per cent spare. Check the depth as well, because shallow cases do not fit every module. Always match the red stripe on the power cable.',
          'The Eurorack GO is a two-row case. If you search for a Behringer Eurorack rack, that is the model to compare.',
        ],
      },
      {
        heading: 'Which Eurorack modules should you add next?',
        paragraphs: [
          'Add what you miss when you play, not what looks interesting. If the sound never changes, buy an envelope or slow modulation source. If patterns feel boring, buy a sequencer. If it sounds flat, add a filter or effect. Utilities such as mixers and splitters are dull to buy but useful every day.',
          'Behringer Eurorack units include the 960 sequencer and 921A driver, based on classic modular synthesizer modules. A desktop synth module from Modal or Dexibell is a separate unit and does not mount as a normal module. For instruments with keys, see [Synthesizers](/shop/keys-synths/synthesizers/).',
        ],
      },
    ],
    faq: [
      { q: 'Is Eurorack expensive?', a: 'It can be, because each function is a separate purchase. Plan a small system and set a budget first.' },
      { q: 'Do all Eurorack modules work together?', a: 'Most share the same size and signal type. Check power, depth and pitch standard before you mix brands.' },
      { q: 'Can a module be damaged by wrong wiring?', a: 'Yes. Turn off the power, and check the cable direction on both ends before you switch it on.' },
      { q: 'Can I control it from a computer?', a: 'Yes, with a MIDI-to-CV converter or an interface that has suitable outputs.' },
    ],
  },

  'keys-synths/drum-machines-samplers-grooveboxes': {
    title: 'Drum Machines & Sampler Shop — Akai, Roland',
    description: 'Shop drum machines, samplers and grooveboxes from Akai, Roland, Korg, Behringer and Native Instruments. Studio or live. AUD prices inc. GST.',
    h1: 'Drum Machines, Samplers & Grooveboxes',
    intro: 'Build beats with your hands, not a mouse. Drum machines, samplers and grooveboxes turn small ideas into full tracks at home or on stage.',
    sections: [
      {
        heading: 'Which is the best drum machine for you?',
        paragraphs: [
          'The best drum machine is the one that matches how you work. For quick patterns, choose step buttons and a knob for each sound. For finger drumming, choose large pads. For live shows, look for separate outputs and easy pattern changes. If you want to use your own recordings, buy a sampler instead.',
          'If you are looking for a Roland drum machine, TR8 models here include the TR-8S. The smaller TR-6S is easier to carry.',
        ],
      },
      {
        heading: 'What is the difference between a sampler and a groovebox?',
        paragraphs: [
          'A sampler records and plays back any sound. A groovebox combines drums, bass, melody and a sequencer, so you can build a whole track in one unit. Many modern products do both. Check the memory, the number of tracks and whether it can run without a computer, because these limits affect you most.',
          'An MPC sampler works as a full studio in one box. The Akai MPC sampler family here runs from the MPC Sample to the MPC XL.',
        ],
      },
      {
        heading: 'Do you want analog or digital drums?',
        paragraphs: [
          'Choose analog for punchy electronic kicks and simple, hands-on control. Choose digital for realistic kits, more variety and your own samples. An analog drum machine usually has fewer sounds, but each one is easy to shape. Many producers use analog for the kick and samples for everything else.',
          'A Behringer drum machine such as the RD-6 is analog. The Korg Volca Beats and Volca Sample are small and cheap ways to try both. A Roland SP404 MK2 is a portable sampler with performance effects. Native Instruments Maschine pairs pads with software, and Maschine Plus works alone. For keys, see [MIDI Controllers](/shop/keys-synths/midi-controllers/).',
        ],
      },
    ],
    faq: [
      { q: 'Can drum machines work without a computer?', a: 'Yes, most can. Some controllers need software, so look for the word "standalone".' },
      { q: 'How do I sync two machines?', a: 'Use MIDI clock, USB or analog sync. Set one unit as the main clock and the others to follow it.' },
      { q: 'Can I legally sample other songs?', a: 'You usually need permission from the rights holders before you release the music. Use cleared or original sounds to be safe.' },
      { q: 'Do they run on batteries?', a: 'Some do. Check the listing, as larger units often need mains power.' },
    ],
  },

  'keys-synths/midi-controllers': {
    title: 'MIDI Keyboard Shop — Novation, Akai, Arturia',
    description: 'Shop a MIDI keyboard or pad controller from Novation, Akai, Arturia, Korg and M-Audio. 25 to 88 keys for any studio. AUD prices inc. 10% GST.',
    h1: 'MIDI Keyboard & Pad Controllers',
    intro: 'Play your software like an instrument. A MIDI keyboard gives you real keys, pads and knobs, so ideas move from your head to your computer faster.',
    sections: [
      {
        heading: 'What size MIDI keyboard do you need?',
        paragraphs: [
          'Choose 25 keys for travel and simple beats, 49 for two-hand chords, 61 for full parts and 88 for piano. Measure your desk first, because an 88-key model is over a metre wide. If you are unsure, a 49 key MIDI keyboard fits most desks and most styles.',
          'Mini keys save space but feel tight for trained pianists. Read the listing to see which type you get.',
        ],
      },
      {
        heading: 'Which controls are worth paying for?',
        paragraphs: [
          'Pay for the controls you will use each day. Pads help with drums. Knobs and faders help with mixing and synth sounds. Play and record buttons save many trips to the mouse. Deep support for your music software matters more than the number of buttons, so check your software is listed.',
          'The Launchkey MK4 range has pads and chord tools. The Arturia KeyLab MK3 adds a larger screen and faders. The Akai MIDI keyboard MPK Mini is made for small desks.',
        ],
      },
      {
        heading: 'Does a MIDI controller make sound?',
        paragraphs: [
          'Usually not. It sends notes to a computer, tablet or synth, and that device makes the sound. This is why it can be light and affordable. A few models have a small speaker and built-in sounds, such as the MPK Mini Play 3. If you want sound with no computer, choose a digital piano or synth.',
          'A USB MIDI controller takes power and data through one cable. For a Novation MIDI keyboard, 49-key models include the Launchkey 49 and FLkey 49. If you prefer to tap beats, a MIDI pad such as the Akai LPD8 is enough. For sounds without a computer, see [Synthesizers](/shop/keys-synths/synthesizers/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a controller MIDI keyboard good for learning piano?', a: 'Only an 88-key weighted model is close. Others are better for music production.' },
      { q: 'Can I use a MIDI keyboard with an iPad?', a: 'Often, yes. Check that it is class compliant and that you have the right USB adapter.' },
      { q: 'Does a MIDI keyboard controller USB cable carry audio?', a: 'Normally it carries only notes and control data. You still need an interface or computer output for sound.' },
      { q: 'Is software included with a keyboard and MIDI controller?', a: 'Many include a starter bundle. The offer can change, so check the maker\'s page before you buy.' },
    ],
  },

  'keys-synths/keyboard-stands-benches-pedals': {
    title: 'Keyboard Stand & Piano Bench Shop',
    description: 'Shop a keyboard stand, piano bench, pedal or dust cover from On-Stage, Hercules, Casio, Roland and Yamaha. Matched sets too. AUD inc. GST.',
    h1: 'Keyboard Stand, Bench & Pedal Range',
    intro: 'Play in comfort and avoid sore wrists. A solid keyboard stand and the right seat height make practice easier from the first day.',
    sections: [
      {
        heading: 'Which type of keyboard stand should you choose?',
        paragraphs: [
          'Choose an X-frame for light keyboards and easy travel. Choose a Z-frame or table style for heavy, 88-key models, because it is steadier and leaves more room for your knees. Choose tiers for two or more instruments. Check the weight limit, and add the force of your hands, not only the instrument.',
          'Keyboard stands with double bracing wobble less. The Hercules EZ-LOK is a single X, and On-Stage makes a Z-style model.',
        ],
      },
      {
        heading: 'How high should the keys and seat be?',
        paragraphs: [
          'Your elbows should be level with the keys or slightly above, with relaxed shoulders and flat feet. Set the seat first, then the instrument. The top of the white keys is often about 70 to 75cm from the floor. Children may need a higher seat and a footrest to stay balanced.',
          'If you buy a piano stand and stool together, check that both can adjust. A stool for piano should not roll or tip.',
        ],
      },
      {
        heading: 'Will any digital piano stand fit?',
        paragraphs: [
          'No. Many wooden stands screw into one series only, so the holes must match. Folding frames are more universal, but still have width and weight limits. Check the exact model number in the product name. The same is true for triple pedal units, which often connect only to their matching piano and stand.',
          'For a keyboard stand for Yamaha P-145, the L-100B is the matching choice. Casio and Roland stands also list their models. Digital pianos sold as a set with a bench are in [Pianos & Digital Pianos](/shop/keys-synths/pianos-digital-pianos/).',
        ],
      },
    ],
    faq: [
      { q: 'Are keyboard piano stands safe for children?', a: 'Use a wide, locked stand on a flat floor. Do not let children lean on the instrument.' },
      { q: 'Do I need a sustain pedal?', a: 'Yes for piano music. Check the plug and polarity, as some pedals work in reverse with other brands.' },
      { q: 'Is a music keyboard cover useful?', a: 'Yes. It keeps dust out of the keys and controls. AMS covers come in small and large sizes.' },
      { q: 'Can one keyboard stand hold two instruments?', a: 'Only if it has a second tier or an approved add-on. Check the limit for each level.' },
    ],
  },

  'radio-security/two-way-radios': {
    title: 'Two Way Radio Shop — Uniden UHF & XTRAK',
    description: 'Shop a Uniden two way radio: UHF handhelds, XTRAK smart radios, in-car UHF CB, marine VHF and walkie talkies. AUD prices inc. 10% GST.',
    h1: 'Uniden Two Way Radio Range',
    intro: 'Stay in touch when phones drop out. A two way radio is instant, simple and needs no mobile coverage, which suits crews, convoys and farms.',
    sections: [
      {
        heading: 'Which two way radio should you choose?',
        paragraphs: [
          'Choose by where you will talk. For a family camp or small event, a low-power handheld is enough. For off-road travel, farms and large sites, choose a 5-watt handheld or an in-car unit with an outside antenna. For boats, use a marine VHF radio, because UHF CB does not reach marine channels.',
          'The range is Uniden UHF and marine VHF, plus two radio scanners. If you search for Uniden walkie talkies, the UH45 packs are small and light.',
        ],
      },
      {
        heading: 'How far will a UHF handheld radio reach?',
        paragraphs: [
          'Expect one to three kilometres among buildings or trees, and more across open ground or water. The distance printed on a box assumes perfect conditions. Hills and metal reduce it most. Height helps more than power, so standing on a rise or using a roof antenna often fixes a weak signal.',
          'Handheld UHF models such as the XTRAK 50 are easy to carry. Repeater channels can extend range where a local repeater exists.',
        ],
      },
      {
        heading: 'Is a handheld or in-car UHF CB radio better?',
        paragraphs: [
          'An in-car UHF CB radio is better for driving, as it uses vehicle power and a tall outside antenna. A handheld is better when you leave the car to guide, walk or work. Convoys often use both. If you can buy only one, choose a 5-watt handheld that accepts an external antenna.',
          'The Uniden XTRAK 80 Pro is an in-car smart radio with a large display. The Uniden XTRAK 50 Pro is the handheld version. For antennas and batteries, see [Headsets & Accessories](/shop/radio-security/headsets-accessories/).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a licence for a two way radio?', a: 'UHF CB is covered by a class licence in Australia, so there is no personal licence or fee. Marine VHF needs an operator qualification.' },
      { q: 'Which channels should I avoid?', a: 'Channels 5 and 35 are for emergencies only. Channels 22 and 23 are for data, not voice.' },
      { q: 'Do walkie talkies from different brands work together?', a: 'Yes, if both use Australian UHF CB and are on the same channel and tone settings.' },
      { q: 'What should I check in CB radios for sale?', a: 'Check that the unit is approved for Australia, has 80 channels and includes the battery, charger or antenna you need.' },
    ],
  },

  'radio-security/headsets-accessories': {
    title: 'Intercom Headset & UHF Antenna Shop',
    description: 'Shop an intercom headset, headset mic, UHF antenna, earpiece or radio battery from Sennheiser, Audio-Technica, Uniden and Shure. AUD inc. GST.',
    h1: 'Intercom Headset, Antenna & Radio Range',
    intro: 'Hear every cue and be heard clearly. The right intercom headset or antenna fixes most communication problems on set, on stage and on the road.',
    sections: [
      {
        heading: 'How do you choose an intercom headset?',
        paragraphs: [
          'Start with the connector and wiring, because a good headset is useless if it does not match your beltpack. Then choose one ear or two. One ear lets you hear the room, while two block more noise. A directional microphone on a short arm keeps crowd and machine sound out of the line.',
          'The Audio-Technica BPHS2 and Sennheiser HMD 27 are broadcast models with different cables. Ask us before you order for a specific system.',
        ],
      },
      {
        heading: 'Which UHF radio antenna should you buy?',
        paragraphs: [
          'Choose by terrain. A lower gain, about 3 dBi, suits hills and forest. A medium gain near 6 dBi suits mixed driving. Higher gain suits flat, open country. The number describes how the signal spreads, not extra power. Mount the UHF radio aerial high and clear of metal for the best result.',
          'A Uniden UHF radio antenna such as the AT880 comes with two whips, so you can change for the trip.',
        ],
      },
      {
        heading: 'What helps on a noisy site?',
        paragraphs: [
          'Use an earpiece or a speaker microphone. An earpiece keeps messages private and leaves your hands free. A speaker microphone clips to your collar, so you do not need to hold the radio. Match the plug to your exact radio, because Uniden uses several types and they are not all the same.',
          'Each 2 way radio earpiece here lists its model, such as the EM755. For wireless crew systems, see [Crew Intercom](/shop/radio-security/crew-intercom/). For the radios, see [Two-Way Radios](/shop/radio-security/two-way-radios/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a gaming headset as an intercom headset?', a: 'Usually not. Plugs, microphone type and wiring differ, so it may be silent or noisy.' },
      { q: 'Will any Uniden aerial fit my car?', a: 'The cable plug is often the same, but the bracket differs. Check the mount, cable length and height first.' },
      { q: 'What is a Sennheiser headset mic used for?', a: 'It keeps a presenter\'s voice steady with free hands. It needs a matching wireless transmitter and does not play intercom audio.' },
      { q: 'Does a two way radio headset work with every radio?', a: 'No. Match the brand, plug and radio model before you buy.' },
    ],
  },

  'radio-security/security-cameras': {
    title: 'CCTV Camera, Trail & Dash Cam Shop',
    description: 'Shop a CCTV camera, trail camera, dash cam or time-lapse camera from Uniden, Bushnell and Brinno. Solar and 4G options. AUD prices inc. GST.',
    h1: 'CCTV Camera, Trail & Dash Cam Range',
    intro: 'Keep an eye on what matters. A CCTV camera, trail camera or dash cam gives you a clear record at home, on site, on the farm or on the road.',
    sections: [
      {
        heading: 'Which CCTV camera suits your site?',
        paragraphs: [
          'Choose by power and internet. If you have both nearby, a mains camera is the most reliable. If you have only Wi-Fi, choose a battery model. If you have neither, choose solar with a 4G SIM. Then check night vision, storage and whether a monthly fee applies to cloud recording or mobile data.',
          'The Uniden SOLO X2K 4G Plus is for remote places. Solar powered CCTV security cameras still need a few hours of good sun.',
        ],
      },
      {
        heading: 'Should you use a trail camera instead?',
        paragraphs: [
          'Use a trail camera to record animals or visitors in places you check only now and then. It wakes when something warm moves, saves a photo or clip and runs for a long time on batteries. It is not made for live alarms, unless you choose a cellular version with a data plan.',
          'Bushnell Core and CelluCORE are the main lines here. "No glow" means the night light is hidden from view.',
        ],
      },
      {
        heading: 'What should you check in dash cameras?',
        paragraphs: [
          'Check the picture quality at night, the viewing angle and whether it records front, rear or cabin. Loop recording saves over old clips, so lock the ones you need. Parking mode often needs a wiring kit. Place the unit where it does not block your view, and use a memory card made for constant recording.',
          'Uniden dash cams include the iGO CAM 63R and 90R. For building projects, a Brinno time-lapse camera records progress over weeks. For [Two-Way Radios](/shop/radio-security/two-way-radios/), see the next range.',
        ],
      },
    ],
    faq: [
      { q: 'Is it legal to use a CCTV camera at home?', a: 'Generally yes, but surveillance and privacy laws differ by state. Point it at your own property, and check the rules on recording sound.' },
      { q: 'Do Uniden security cameras need the internet?', a: 'You need Wi-Fi or 4G for live view and alerts. Some models can still record to local storage without it.' },
      { q: 'Are wireless outdoor security cameras reliable?', a: 'Yes, with a strong signal and charged battery. Test the signal at the exact mounting point first.' },
      { q: 'How long is footage kept?', a: 'It depends on storage size, quality and motion settings. Save important clips straight away.' },
    ],
  },

  'brass-woodwind/trumpets-cornets': {
    title: 'Trumpet & Cornet Shop — Yamaha, Bach, Zo',
    description: 'Shop a trumpet or cornet from Yamaha, Bach, Schagerl, XO, Jupiter and Zo. Student, intermediate and professional models. AUD prices inc. GST.',
    h1: 'Trumpet & Cornet Range',
    intro: 'Make a confident start or move up a level. The right trumpet responds easily, plays in tune and makes you want to pick it up every day.',
    sections: [
      {
        heading: 'Which student trumpet should you buy?',
        paragraphs: [
          'Buy a Bb trumpet with smooth valves, a medium-large bore and a strong case. Bb is the standard for school bands. A student trumpet should be easy to blow and able to survive a school bag. Ask the teacher before you order, because some programs have preferred models or mouthpiece sizes.',
          'The Yamaha YTR-2330 and Bach BTR212 are student models. A Yamaha trumpet with an "S" on the end is usually silver plated.',
        ],
      },
      {
        heading: 'Is a plastic trumpet a good idea?',
        paragraphs: [
          'It is a good idea for young beginners, outdoor use and fun. It is light, tough and cheaper to replace. The tone and valve feel are not the same as metal, so most students later move to brass. If a school band is already planned, a brass student model may save buying twice.',
          'Zo makes plastic versions in several colours.',
        ],
      },
      {
        heading: 'When is it time to upgrade?',
        paragraphs: [
          'Upgrade when your instrument holds back your tone, tuning or range, and your teacher agrees. Clean and service the old one first, because sticky valves can feel like a bad instrument. Better models offer finer bells, more bore choices and smoother valves. Try your own mouthpiece, so you compare the instrument and nothing else.',
          'A Bach trumpet in the Stradivarius line and the Yamaha Xeno range are professional choices. Protect it with one of our [Instrument Cases & Gig Bags](/shop/brass-woodwind/instrument-cases-gig-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'What is the difference between a trumpet and a cornet?', a: 'Both are often in Bb. The cornet is more compact and sounds warmer, and brass bands use it most.' },
      { q: 'What should I check in a trumpet for sale?', a: 'Check the key, bore, finish, case and mouthpiece. Then compare trumpets for sale at the same level.' },
      { q: 'Should I buy a trumpet or rent one?', a: 'Rent if a child is unsure. Buy if they will play for more than a year or two.' },
      { q: 'How do I care for a new brass trumpet?', a: 'Oil the valves often, empty the water and wash it with lukewarm water every few months. Every brass trumpet for sale here is new Australian stock.' },
    ],
  },

  'brass-woodwind/trombones-tubas': {
    title: 'Trombone & Tuba Shop — Yamaha, Jupiter, Zo',
    description: 'Shop a trombone or tuba from Yamaha, Zo, Jupiter, Schagerl and Bach. Student, plastic and professional models. AUD prices inc. 10% GST.',
    h1: 'Trombone & Tuba Range',
    intro: 'Give your band its power and warmth. A trombone or tuba that suits your size and level is easier to hold, blow and enjoy.',
    sections: [
      {
        heading: 'Which student trombone is right?',
        paragraphs: [
          'Choose a tenor trombone in Bb with a light body and a smooth slide. This is the normal start for school bands. A small bore is easier for young players to fill. If the player has short arms, ask about an F attachment or a smaller instrument, because the far slide positions can be hard to reach.',
          'The Yamaha YSL-154 and Bach BTB212 are student models.',
        ],
      },
      {
        heading: 'Do you need an F attachment?',
        paragraphs: [
          'Not in the first year. An F attachment is extra tubing with a thumb trigger. It gives low notes and avoids some long slide moves, which helps in orchestra and advanced band parts. It also adds weight, cost and another part to maintain. Jazz players often choose a simple straight instrument instead.',
          'The Yamaha YSL-640 has the attachment. The Yamaha YSL-882 Xeno is a professional tenor.',
        ],
      },
      {
        heading: 'How do you choose between brass tubas?',
        paragraphs: [
          'Choose by key, size and valves. School bands usually use BBb, while brass bands use both Eb and Bb. Younger players do better with a three-quarter size, which is easier to hold and fill with air. Four valves improve low notes and tuning, but cost more and add weight.',
          'The Yamaha YBB-105 is a student model. Plastic Zo tubas are much lighter. For stands, see [Music & Instrument Stands](/shop/brass-woodwind/music-instrument-stands/).',
        ],
      },
    ],
    faq: [
      { q: 'What affects trombone price most?', a: 'The slide quality, the F attachment and the bell material. A plastic trombone costs the least.' },
      { q: 'What should I check in a trombone for sale?', a: 'Check the slide, bore size, case and mouthpiece. Ask the same questions about all trombones for sale.' },
      { q: 'How do I look after the slide?', a: 'Wipe it, use slide oil or cream, and lock it before you put it down. Even a small dent can stop it moving well.' },
      { q: 'Is a Yamaha trombone good for school?', a: 'Yes. The student line suits school bands. Any trombone instrument for sale here has a local warranty.' },
    ],
  },

  'brass-woodwind/flugelhorns-euphoniums': {
    title: 'Flugelhorn & Euphonium Shop — Yamaha, Zo',
    description: 'Shop a flugelhorn or euphonium from Yamaha, Zo, Schagerl, Jupiter and Besson. Plastic, intermediate and professional. AUD prices inc. GST.',
    h1: 'Flugelhorn & Euphonium Range',
    intro: 'Discover a softer side of brass. The flugelhorn and euphonium share a round, singing tone that suits ballads, jazz and brass band solos.',
    sections: [
      {
        heading: 'Is a flugelhorn easy for trumpet players?',
        paragraphs: [
          'Yes. The fingering is the same and it is also in Bb, so you can play a tune at once. The sound is darker and the tuning feels looser, so you must listen more closely. Use a deep flugel mouthpiece, because a trumpet mouthpiece may not fit and will make the tone too bright.',
          'The Yamaha YFH-631G has a red brass bell. The Schagerl SLFL850 is an intermediate model.',
        ],
      },
      {
        heading: 'What should a euphonium beginner choose?',
        paragraphs: [
          'Choose a three-valve model that the player can hold while sitting upright. It covers most school music and weighs less. Move to four valves when low notes and tuning start to matter. For younger players, a plastic body is light and hard to dent. Ask the band director which clef the music uses.',
          'The Jupiter JEP700S has three valves. Zo makes plastic euphonium instruments in several colours.',
        ],
      },
      {
        heading: 'What do professional euphoniums add?',
        paragraphs: [
          'They add a compensating valve system, a larger bell and closer hand work. Compensating means extra tubing corrects the tuning when you use the fourth valve. This helps in brass bands and solos, where low notes are exposed. The instrument is heavier and costs much more, so try to play one first.',
          'The Besson Sovereign 967 and Yamaha Neo YEP-642 are at this level. For cases, see [Instrument Cases & Gig Bags](/shop/brass-woodwind/instrument-cases-gig-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'What should I check in a flugelhorn for sale?', a: 'Check the bell material, valve feel, mouthpiece shank and case. Shanks differ, so a spare mouthpiece may not fit.' },
      { q: 'Is a euphonium the same as a baritone?', a: 'No. They share a pitch, but the euphonium has a wider tube and a fuller sound.' },
      { q: 'Does a euphonium for sale include a mouthpiece?', a: 'Often, but check the listing. Shank sizes vary between small, medium and large.' },
      { q: 'Can I get help choosing?', a: 'Yes. For any flugelhorn or euphonium instrument for sale here, call our Melbourne team before you order.' },
    ],
  },

  'brass-woodwind/french-horns': {
    title: 'French Horn Shop — Yamaha, Schagerl, Jupiter',
    description: 'Shop a French horn from Yamaha, Schagerl and Jupiter. Compact children\'s horns, single and full double models. AUD prices inc. 10% GST.',
    h1: 'French Horn Range',
    intro: 'Play one of the richest voices in the orchestra. A French horn takes patience, so a well-made one that fits the player makes a big difference.',
    sections: [
      {
        heading: 'What is the best beginner French horn?',
        paragraphs: [
          'A beginner French horn should be light, easy to hold and in the key the teacher uses. Small children often start on a compact Bb or F model. Teenagers can begin on a full-size single. If the player is strong and committed, a double lasts longer and avoids an early upgrade.',
          'Schagerl makes compact children\'s horns in both F and Bb. The Yamaha YHR-314II is a student single.',
        ],
      },
      {
        heading: 'Should you choose a single or double?',
        paragraphs: [
          'Choose a single for lower weight and cost. Choose a double for range, tuning and orchestra work. A double combines F and Bb tubing, and a thumb valve switches between them. High notes feel safer on the Bb side, while the F side has the traditional tone. Most advanced students use a double.',
          'The Jupiter JHR1150L and Yamaha YHR-567 are doubles.',
        ],
      },
      {
        heading: 'Why buy a detachable bell?',
        paragraphs: [
          'It makes the case much smaller, so the instrument is easier to carry on trains and planes. The bell screws off and packs flat. It costs more, and the threads must be kept clean and straight. If you mostly travel by car, a fixed bell is simpler and has one less part to damage.',
          'A Yamaha French horn with a "D" in its name, such as the YHR-672D, has a detachable bell. For cleaning kits, see [Reeds, Care & Accessories](/shop/brass-woodwind/reeds-care-accessories/).',
        ],
      },
    ],
    faq: [
      { q: 'What affects French horn price?', a: 'Single or double design, the bell, the metal and the amount of hand work. A case and mouthpiece may also be included.' },
      { q: 'What should I check in a French horn for sale?', a: 'Check the key, valve action, bell type and case. Compare French horns for sale of the same type only.' },
      { q: 'Should I buy French horn models online?', a: 'Yes, if you know the type you need. Ask the teacher first, and test every valve when it arrives.' },
      { q: 'How often does it need oil?', a: 'Use light rotor oil every week or two. Ask a technician to service it about once a year.' },
    ],
  },

  'brass-woodwind/saxophones': {
    title: 'Saxophone Shop — Yamaha, Yanagisawa, Jupiter',
    description: 'Shop a saxophone from Yamaha, Yanagisawa, Schagerl and Jupiter. Alto, tenor, soprano and baritone for every level. AUD prices inc. 10% GST.',
    h1: 'Saxophone Range: Alto, Tenor & More',
    intro: 'Find your voice. A saxophone can whisper, shout and sing, and a well-adjusted one makes the first notes far easier.',
    sections: [
      {
        heading: 'Which saxophone should a beginner buy?',
        paragraphs: [
          'Most beginners should buy an alto. It is smaller, lighter and easier to blow than a tenor, and many school parts are written for it. A tall teenager or adult who loves the deeper sound can start on tenor. Look for smooth keys, a solid case and a mouthpiece that a teacher approves.',
          'If you want a sax, alto models such as the Yamaha YAS-280 are made for students. A Yamaha alto saxophone in the YAS-62 line is for advanced players.',
        ],
      },
      {
        heading: 'How do the four main types differ?',
        paragraphs: [
          'They differ in size and pitch. The soprano is small, high and hard to play in tune. The alto is bright and flexible. The tenor is deeper and common in jazz and rock. The baritone is large and heavy, and gives a band its low notes. The fingering is almost the same on all four.',
          'A soprano saxophone or baritone saxophone is usually a second instrument. The Yamaha tenor saxophone range runs from the YTS-280 to the YTS-82Z.',
        ],
      },
      {
        heading: 'What does a professional model give you?',
        paragraphs: [
          'You get richer tone, more even tuning and keys that feel closer to your hands. Bronze and silver models have a different colour from yellow brass. Before you upgrade, have your current one serviced and try a new mouthpiece, since both can change the sound a lot for less money.',
          'Yanagisawa offers bronze and solid silver choices. For reeds and swabs, see [Reeds, Care & Accessories](/shop/brass-woodwind/reeds-care-accessories/).',
        ],
      },
    ],
    faq: [
      { q: 'What affects saxophone price?', a: 'The type, metal, finish and level. Larger ones and professional models cost more.' },
      { q: 'What should I check in a saxophone for sale?', a: 'Check the case, mouthpiece, warranty and setup. Look for the same points when you compare saxophones for sale.' },
      { q: 'Is an alto saxophone for sale here ready to play?', a: 'You will need reeds and a strap if they are not included. A technician\'s check is wise after shipping.' },
      { q: 'Can I switch from alto to tenor saxophone?', a: 'Yes. The fingering is the same, but you need more air and a looser mouth.' },
    ],
  },

  'brass-woodwind/clarinets-oboes-bassoons': {
    title: 'Clarinet & Oboe Shop — Buffet, Yamaha',
    description: 'Shop a clarinet or oboe from Buffet, Yamaha, Jupiter, Schagerl and Leblanc. Student, bass and professional models. AUD prices inc. 10% GST.',
    h1: 'Clarinet & Oboe Range',
    intro: 'Start with a sound that grows with you. A good clarinet speaks easily, stays in tune and works in school bands, orchestras and jazz groups.',
    sections: [
      {
        heading: 'Which student clarinet should you choose?',
        paragraphs: [
          'Choose a Bb model with a plastic or resin body. It copes with heat, cold and school bags better than wood. A student clarinet should have light keys that seal well, because leaks cause most squeaks. Ask the teacher about the mouthpiece and reed strength, as these matter as much as the brand.',
          'The Buffet Prodige and Yamaha YCL-255 are student models. A B flat clarinet instrument is what most school bands ask for.',
        ],
      },
      {
        heading: 'When should you move to wood?',
        paragraphs: [
          'Move to wood when you practise often and want a warmer, more focused tone. This is usually after a few years. Wooden clarinets need care: play a new one for short periods at first, dry it after use and keep it away from heaters and hot cars, because the wood can crack.',
          'A Buffet clarinet such as the E13 suits advancing players, and the R13 is a professional model. A Yamaha clarinet such as the YCL-650 is another option.',
        ],
      },
      {
        heading: 'Is an oboe or bass clarinet harder?',
        paragraphs: [
          'An oboe is harder to start, because its double reed needs strong, steady air and careful care. A bass clarinet uses familiar fingering, but it is large and needs more breath. Both are less common, so capable players are often welcome in bands and orchestras. Regular lessons are strongly advised for either one.',
          'If you want an oboe for sale at student level, compare the Yamaha YOB-241 and Buffet Prodige. We have no bassoons listed at present. For cleaning swabs, see [Reeds, Care & Accessories](/shop/brass-woodwind/reeds-care-accessories/).',
        ],
      },
    ],
    faq: [
      { q: 'Why does my clarinet squeak?', a: 'Usually a damaged reed, uncovered hole or tight mouth. If it continues, ask a technician to check the pads.' },
      { q: 'What should I check in a clarinet for sale?', a: 'Check the key, body material, case and mouthpiece. An Eb or A model is not a normal first choice.' },
      { q: 'Should I buy clarinet reeds in a box?', a: 'Yes. Reeds wear out, so keep several ready and change between them.' },
      { q: 'How do I clean it?', a: 'Pull a dry swab through after each use, and grease the corks when the joints feel tight.' },
    ],
  },

  'brass-woodwind/flutes-piccolos': {
    title: 'Flutes & Piccolo Shop — Pearl, Yamaha, Azumi',
    description: 'Shop flutes and piccolos from Pearl, Yamaha, Azumi, Jupiter and Zo. Curved heads, student and professional models. AUD prices inc. 10% GST.',
    h1: 'Flutes & Piccolos Range',
    intro: 'Clear, light and easy to carry. Flutes suit children and adults alike, and the right one helps you make a pure tone sooner.',
    sections: [
      {
        heading: 'Which flutes are best for beginners?',
        paragraphs: [
          'Choose a silver-plated model with closed holes, an offset G key and a C foot. These features make the hand position easier. For a small child, a curved head joint brings the keys closer. If you can, let the player try to make a sound on the head joint before you buy.',
          'A Yamaha flute such as the YFL-222 is a student model. The Pearl P505EUS comes with a curved head.',
        ],
      },
      {
        heading: 'What changes at intermediate level?',
        paragraphs: [
          'You usually get a silver lip plate or head joint, open holes and sometimes a B foot. The silver head gives a richer tone and more control over loud and soft notes. Open holes allow special effects but need accurate fingers. Plugs can cover the holes while you learn.',
          'Azumi makes intermediate models with silver lip plates. A split E mechanism helps with one difficult high note.',
        ],
      },
      {
        heading: 'Is it time to add a piccolo?',
        paragraphs: [
          'Add one when your flute tone and tuning are steady, because the piccolo makes every small problem louder. It sounds an octave higher and uses almost the same fingering. For outdoor bands, choose a metal or composite body. For orchestra, many players prefer wood, which is warmer but needs more care.',
          'For flutes, piccolo and alto models, Pearl has the widest range here. On the piccolo instrument, music sounds one octave higher than written. For stands, see [Music & Instrument Stands](/shop/brass-woodwind/music-instrument-stands/).',
        ],
      },
    ],
    faq: [
      { q: 'What affects flute price?', a: 'The amount of silver, the hand work and the key options. Student models are mostly plated.' },
      { q: 'What should I check in a flute for sale?', a: 'Check the head joint, key type, foot joint and case. Use the same list for all flutes for sale.' },
      { q: 'Can a school purchase flute instrument sets?', a: 'Yes. Send us the number and level you need, and we will prepare a quote.' },
      { q: 'How do I clean flutes?', a: 'Dry the inside with a cloth on a rod after playing. Wipe off fingerprints, but do not polish near the pads.' },
    ],
  },

  'brass-woodwind/instrument-cases-gig-bags': {
    title: 'Instrument Cases & Gig Bag Shop — BAM',
    description: 'Shop instrument cases and gig bags from Protec, BAM and Gard for trumpet, sax, clarinet, trombone, violin and cello. AUD prices inc. 10% GST.',
    h1: 'Instrument Cases & Gig Bags',
    intro: 'Protect what you play. Good instrument cases prevent dents, bent keys and cracked wood, and they make every trip easier on your back.',
    sections: [
      {
        heading: 'Should you choose a hard case or gig bag?',
        paragraphs: [
          'Choose hard instrument cases for flights, car boots and school storage, where other things may press on them. Choose a padded bag for short trips when you carry the instrument yourself. A semi-hard case sits between the two and suits most students. Weight matters too, so think about how far you walk.',
          'BAM Hightech models are light and rigid. Gard makes padded bags in synthetic or leather finishes.',
        ],
      },
      {
        heading: 'How do you check the fit?',
        paragraphs: [
          'Measure the length, the bell and the widest point, then compare them with the inside size. With any case, instrument movement should be small when you gently tilt it. Never force the lid. Also check for special features, such as a low A key, F attachment or detached bell, which need extra room.',
          'A trumpet case can be single, double or triple. A trombone case must suit your bell size and any trigger.',
        ],
      },
      {
        heading: 'Which case suits your instrument?',
        paragraphs: [
          'Match the case to the way you travel. Small woodwind fits inside a backpack, so a slim model is ideal. Large brass needs wheels or two shoulder straps. String players should look for a suspended interior, which keeps the body off the bottom if the case is dropped. Look for rain cover as well.',
          'A Protec clarinet case can fit in a school bag. A BAM violin case comes in several shapes, including a cabin size. A BAM cello case in the Hightech line is made to be light. For stands, see [Music & Instrument Stands](/shop/brass-woodwind/music-instrument-stands/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I take instrument cases on a plane?', a: 'Small ones may fit as carry-on. Rules differ, so check the airline size limit before you travel.' },
      { q: 'Are musical instrument cases waterproof?', a: 'Most resist light rain only. Use a rain cover, and dry the case before you store the instrument.' },
      { q: 'Do they lock?', a: 'Some do. Latches keep the lid shut, but they do not stop theft, so never leave it in a car.' },
      { q: 'Can I store the instrument in its case?', a: 'Yes. Dry it first, loosen the bow on string instruments and keep the case away from heat.' },
    ],
  },

  'brass-woodwind/music-instrument-stands': {
    title: 'Sheet Music Stand Shop — Manhasset, K&M',
    description: 'Shop a sheet music stand or instrument stand from Manhasset, K&M, Hercules and Portastand. Folding and orchestral types. AUD inc. 10% GST.',
    h1: 'Sheet Music Stand & Instrument Stands',
    intro: 'Sit up, see clearly and play better. The right sheet music stand keeps the page at eye level, and an instrument stand prevents costly falls.',
    sections: [
      {
        heading: 'Which sheet music stand should you buy?',
        paragraphs: [
          'Buy a solid desk model for one room and a folding model for travel. Solid desks hold heavy books and do not wobble. Folding wire models are light and cheap, but thick folders can tip them over. If several people share it, choose a height adjustment that moves with one hand.',
          'A Manhasset music stand such as the Symphony suits schools and studios. It also comes in bright colours.',
        ],
      },
      {
        heading: 'Is a folding music stand strong enough?',
        paragraphs: [
          'Yes, for loose pages and thin books. For thick folders or a tablet, choose one with a solid desk that still folds. Spread the legs fully and place one leg under the heavy side. Outdoors, use clips and a weight on the base, because even a light wind can blow it over.',
          'The Hercules BS301B is a foldable music stand. Portastand makes several portable music stand designs.',
        ],
      },
      {
        heading: 'How do you choose an instrument stand?',
        paragraphs: [
          'Match it to the exact instrument, then check the base. Wide legs are safer on a busy stage. In-bell designs fold very small, while full-size ones hold more firmly. If you change instruments during a show, buy a combination model that holds both. Always test it at home before the first concert.',
          'A Hercules in-bell trombone stand is easy to carry, and K&M makes heavier ones. There are also models for flute, clarinet, sax and tuba. For travel protection, see [Instrument Cases & Gig Bags](/shop/brass-woodwind/instrument-cases-gig-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'How high should a sheet music stand be?', a: 'Set the top of the page just below eye level, so you can see both the music and the conductor.' },
      { q: 'Do you have a tabletop music stand?', a: 'We do not list one at present. Contact us and we can check what is available.' },
      { q: 'Are there music stands for sale in bulk for schools?', a: 'Yes. Send us the quantity and we will prepare a quote. Ask about a storage cart too.' },
      { q: 'Will a stand mark my instrument?', a: 'Soft padding is normally safe. Clean it often, and check with the maker for special lacquer finishes.' },
    ],
  },

  'brass-woodwind/reeds-care-accessories': {
    title: 'Saxophone Reeds, Valve Oil & Care Kit Shop',
    description: 'Shop saxophone reeds, valve oil, slide oil, swabs and care kits from Vandoren, Rico, Monster Oil, Yamaha and BG. AUD prices inc. 10% GST.',
    h1: 'Saxophone Reeds, Oils & Care Kits',
    intro: 'Small items keep your sound alive. Fresh saxophone reeds, clean valves and a dry instrument prevent most problems before they reach a repair bench.',
    sections: [
      {
        heading: 'Which strength of saxophone reeds should you use?',
        paragraphs: [
          'Beginners usually start at 1.5 or 2, then move to 2.5 after some months. A higher number is harder and needs more air. Harder is not better, so stay with the strength that gives a clear sound without strain. Brands number their strengths differently, so a 2.5 from one maker may feel like another\'s 3.',
          'Rico alto saxophone reeds come in small packs, which are good for testing. Vandoren saxophone reeds here are the V12 type in boxes of ten.',
        ],
      },
      {
        heading: 'How do you make a reed last longer?',
        paragraphs: [
          'Wet it before playing, dry it afterwards and store it flat in a reed case. Use three or four in turn, so each one can rest. Throw it away if the tip is chipped, dark or soft. With good care, a reed for saxophone may last several weeks of regular practice.',
          'Protec reed cases hold ten. Check that you choose the right size for your instrument.',
        ],
      },
      {
        heading: 'What care products do you really need?',
        paragraphs: [
          'Woodwind players need a swab, cork grease and a soft cloth. Trumpet players need valve oil, slide grease and a cleaning brush. Trombone players need slide oil or cream. A kit is a simple way to get the basics. Do not use household oil or metal polish, because they can damage valves and finishes.',
          'Monster Oil and Yamaha make valve oils in different weights. BG and Hodge make swabs for sax and clarinet. To protect the whole instrument, see [Instrument Cases & Gig Bags](/shop/brass-woodwind/instrument-cases-gig-bags/).',
        ],
      },
    ],
    faq: [
      { q: 'Can alto saxophone reeds fit a tenor?', a: 'No. Each size is different. The reeds for a saxophone here are for alto, so ask us about tenor.' },
      { q: 'How often should I oil valves?', a: 'Before each practice while the valves are new, then every few days. Wipe off the old oil when they feel slow.' },
      { q: 'Are synthetic reeds good?', a: 'They last longer and do not need wetting, but the feel is different. For natural reeds, saxophone players often mix both types.' },
      { q: 'Can I wash my trumpet at home?', a: 'Yes, with lukewarm water and mild soap. Remove the slides and valves first, and never use hot water.' },
    ],
  },
};
