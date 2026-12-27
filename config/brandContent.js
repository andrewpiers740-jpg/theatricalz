// config/brandContent.js - SEO copy for brand pages, keyed by brand slug (see lib/brandsCore.js).
// Same shape and limits as config/categoryContent.js. Brands without an entry keep the default title, description and heading.
// Shown on page 1 of a brand only. Name only models that are in the catalogue.
export const BRAND_CONTENT = {
  yamaha: {
    title: 'Shop Yamaha Guitars, Pianos & Drums',
    description: 'Shop Yamaha guitars, digital pianos, keyboards, drums, brass and studio monitors. Genuine Australian stock with local warranty, AUD prices inc. GST.',
    h1: 'Yamaha Guitars, Pianos, Drums & Brass',
    intro: 'Browse Yamaha guitars for every level, plus digital pianos, drum kits, saxophones, trumpets and studio monitors, all sold as genuine Australian stock.',
    sections: [
      {
        heading: 'Which Yamaha guitars suit beginners?',
        paragraphs: [
          'Start with a Yamaha acoustic guitar from the FG or F series if you want to strum and sing, a C40 if you want nylon strings, or a Pacifica if you want to play electric. All three are full-size instruments, and the Gigmaker packs add the basic accessories.',
          'The [FG800 Gigmaker pack](/shop/guitars-basses/yamaha-fg800-gigmaker-acoustic-guitar-value-pack-gloss-finish/) and the [Yamaha Pacifica 012](/shop/guitars-basses/yamaha-pacifica-012-electric-guitar-black/) are the usual first choices. For low end, the [TRBX174](/shop/guitars-basses/yamaha-trbx174-bass-guitar-black/) is a four-string Yamaha bass guitar that is simple to set up. Step-up players can move to the Revstar, APX and LL models.',
        ],
      },
      {
        heading: 'What else does Yamaha make for home and stage?',
        paragraphs: [
          'Yamaha covers most of a music room. Choose a Yamaha digital piano for weighted keys, a Yamaha keyboard for built-in sounds and rhythms, or a DTX kit for quiet drum practice. For listening back, HS studio monitors give a flatter sound than ordinary hi-fi speakers.',
          'The [P45](/shop/keys-synths/yamaha-p45-portable-piano-black-p-45b/) has 88 weighted keys, while the [PSR-E383](/shop/keys-synths/yamaha-psr-e383-61-key-portable-keyboard-psre383/) is lighter and has 61. Compare each Yamaha electronic drum kit in [Electronic Drum Kits](/shop/drums-percussion/electronic-drum-kits/). Yamaha speakers for live use, such as the DBR15 and DXR10mkIII, are in [PA Speakers](/shop/dj-live-sound/pa-speakers-subwoofers/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Yamaha guitars good for beginners?', a: 'Yes. The FG, F, C40 and Pacifica models are built for new players, and several come as packs. Choose the body style you will enjoy holding, because comfort matters most in the first months.' },
      { q: 'Do Yamaha guitars come with a case?', a: 'Some do. Look for "w/Case", "Hard Bag" or "Pack" in the product name. If it is not listed, add one from [Guitar Cases & Gig Bags](/shop/guitars-basses/guitar-cases-gig-bags/).' },
      { q: 'Does a digital piano include a stand?', a: 'Not always. Portable models are often sold without one, so check the product page and add a matching stand if you need it.' },
      { q: 'Can I pay for a Yamaha instrument in instalments?', a: 'Pay in 4 is available on products priced from $400 AUD, with no interest and subject to eligibility checks. See [how financing works](/financing/).' },
    ],
  },

  behringer: {
    title: 'Behringer Mixer, Synth & Interface Shop',
    description: 'Shop a Behringer mixer, synthesizer, audio interface, pedal or studio monitor. Genuine Australian stock with local warranty. AUD prices inc. GST.',
    h1: 'Behringer Mixer, Synth & Studio Range',
    intro: 'Find a Behringer mixer for the stage or studio, then add synths, Eurorack modules, interfaces, pedals, microphones and monitors from the same brand.',
    sections: [
      {
        heading: 'Which Behringer mixer should you buy?',
        paragraphs: [
          'Count your inputs first, then decide between analogue and digital. A small Xenyx desk suits a solo act, podcast or meeting room. A digital desk suits a full band, because it stores settings and puts effects, EQ and dynamics on the channels without extra rack gear.',
          'The [Xenyx 1204USB](/shop/dj-live-sound/behringer-xenyx-1204usb-mixer/) is a hands-on analogue model with USB. The [Behringer X Air XR18 mixer](/shop/dj-live-sound/behringer-xr18-x-air-rackmount-wireless-digital-mixer-w-tablet-control/) lives in a rack and is run from a tablet. The [X32 Compact](/shop/dj-live-sound/behringer-x32-compact-32-channel-digital-mixer/) gives you real faders and 32 channels. Compare every Behringer sound mixer in [Live Mixers](/shop/dj-live-sound/live-mixers/).',
        ],
      },
      {
        heading: 'What can you build around it?',
        paragraphs: [
          'You can put together a full home studio from one brand. Start with a Behringer audio interface for recording, add a condenser Behringer microphone for vocals or guitar, and finish with powered monitors. Synth players can add a compact analogue model or a complete modular system.',
          'The [U-Phoria UMC22](/shop/music-audio/behringer-u-phoria-umc22-usb-audio-interface/) handles simple recording. The [TD-3](/shop/keys-synths/behringer-td-3-sr-analog-bass-line-synthesizer/) is a Behringer synthesizer made for bass lines, and Behringer guitar pedals cover compression, drive and modulation. For live sound, compare Behringer speakers with other brands in [PA Speakers](/shop/dj-live-sound/pa-speakers-subwoofers/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a Behringer mixer good for live bands?', a: 'Yes, if it has enough inputs. Allow one channel for each microphone and instrument, plus two for playback, and keep a few spare.' },
      { q: 'Can I record through a Behringer mixer?', a: 'Many models have USB. Some send only the stereo mix to a computer, while others send separate channels, so check the product page before buying for multitrack recording.' },
      { q: 'Do Eurorack modules work on their own?', a: 'No. They need a powered Eurorack case and patch cables. See [Eurorack & Modular](/shop/keys-synths/eurorack-modular/) for the range.' },
      { q: 'What does delivery cost?', a: 'Orders over $500 ship free within Australia. Smaller Australian orders pay $15 freight.' },
    ],
  },

  roland: {
    title: 'Roland Keyboard, Piano & V-Drums Shop',
    description: 'Shop a Roland keyboard, digital piano, synth or V-Drums kit. Genuine Australian stock with local warranty, sent from Melbourne. AUD prices inc. GST.',
    h1: 'Roland Keyboard, Piano & V-Drums Range',
    intro: 'Choose a Roland keyboard for songwriting, a weighted digital piano for practice, or a V-Drums kit you can play with headphones on.',
    sections: [
      {
        heading: 'Which Roland keyboard is right for you?',
        paragraphs: [
          'Match the keys to how you play. Pick GO:KEYS for quick songwriting and built-in backing styles, a weighted FP or F series piano for lessons, and a JUNO or FANTOM for stage work and sound design. Weighted keys feel like a piano, while synth keys are lighter and faster.',
          'The [Roland GO:KEYS 3](/shop/keys-synths/roland-go-keys-3-61-note-keyboard-synth-red/) has 61 keys and suits casual players. The [FP-10](/shop/keys-synths/roland-fp-10-portable-digital-piano-black-fp10/) is the compact pick among Roland digital pianos. If you want a Roland keyboard synth for gigs, compare the [JUNO-D6](/shop/keys-synths/roland-junod6-synthesizer/) with the [FANTOM-06](/shop/keys-synths/roland-fantom-06-synthesizer-workstation-keyboard/).',
        ],
      },
      {
        heading: 'Which Roland V Drums kit should you choose?',
        paragraphs: [
          'Choose by space, noise and feel. A compact Roland electric drum kit fits a bedroom and works with headphones. Larger V-Drums add bigger pads, more inputs and a stronger hi-hat feel. The V-Drums Acoustic Design kits use full-depth shells, so they look at home on a stage.',
          'The [TD02KV](/shop/drums-percussion/roland-td02kv-compact-v-drum-kit/) is an easy starting point, and the [TD07KV](/shop/drums-percussion/roland-td07kv-v-drum-electronic-drum-kit-w-bluetooth/) adds Bluetooth for playing along to music. A Roland drum kit can also grow over time with extra cymbals and triggers from [Electronic Percussion & Pads](/shop/drums-percussion/electronic-percussion-pads/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a Roland keyboard good for learning piano?', a: 'Choose one with 88 weighted keys if you are taking piano lessons, such as the FP-10. A 61-key model is fine for chords, songwriting and fun.' },
      { q: 'Are V-Drums quiet enough for an apartment?', a: 'They are much quieter than acoustic drums, but the kick pedal still sends vibration through the floor. A thick mat or isolation platform helps.' },
      { q: 'Does Roland also make guitar amps?', a: 'Yes. We stock the Jazz Chorus series, including the [JC-40](/shop/amps-effects/roland-jc-40-jazz-chorus-2-x-10in-40w-guitar-amp-combo-jc40/).' },
      { q: 'Is the warranty Australian?', a: 'Yes. Roland products from Theatricalz are genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  smallrig: {
    title: 'SmallRig Australia: Shop Cages & Rigs',
    description: 'Shop SmallRig Australia stock at Theatricalz: camera cages, magic arms, V-mount batteries, tripods and cables. AUD prices inc. GST, sent from Melbourne.',
    h1: 'SmallRig Australia: Cages, Power & Support',
    intro: 'Shop SmallRig Australia stock in one place: cages, handles, clamps, batteries, tripods and slim cables that turn a bare camera into a working rig.',
    sections: [
      {
        heading: 'What should you buy first from SmallRig Australia?',
        paragraphs: [
          'Buy the cage first. A SmallRig camera cage is made for a specific body, protects it, and gives you threaded points for everything else. Add a handle next, then an arm for your monitor. Confirm the exact camera model in the product name, because cages are rarely interchangeable.',
          'The [3764](/shop/video/smallrig-3764-top-handle-with-cold-shoe/) is a SmallRig top handle with a cold shoe for a microphone or light. A SmallRig magic arm such as the [2157](/shop/video/smallrig-2157-universal-magic-arm-with-small-ballhead/) holds a small monitor, and a SmallRig clamp such as the [1138](/shop/video/smallrig-1138-super-clamp-with-ball-head-arm/) grips a pole or table edge.',
        ],
      },
      {
        heading: 'How do you power and support a full rig?',
        paragraphs: [
          'Use one larger battery instead of several small ones. A SmallRig V mount battery can run a camera, monitor and transmitter together through a plate with the right outputs. For support, choose a tripod rated above the weight of the finished rig, not just the camera body.',
          'See plates, chargers and packs in [Batteries & Power](/shop/video/batteries-power/). The [5474](/shop/video/smallrig-5474-portable-aluminium-video-tripod-with-center-column-172cm/) is a portable aluminium SmallRig tripod for light kits, and the AD-100 FreeBlazer suits heavier builds. Short HDMI and USB-C leads keep cables tidy, and phone users will find SmallRig cages in [Phone Rigs & Mounts](/shop/mobile/phone-rigs-mounts/).',
        ],
      },
    ],
    faq: [
      { q: 'Where can I buy SmallRig in Australia?', a: 'Theatricalz sells SmallRig Australia-wide from Melbourne. Prices are in AUD including GST, and orders over $500 ship free within Australia.' },
      { q: 'Will a SmallRig cage fit my camera?', a: 'Only if your exact model is named. Two versions of the same camera can have different buttons and ports, so check the listing or ask us first.' },
      { q: 'Can I take a V-mount battery on a plane?', a: 'Airlines limit lithium batteries by watt-hours. Check the Wh rating in the product name against your airline\'s rules before you travel.' },
      { q: 'Are the screws standard sizes?', a: 'Most SmallRig accessories use 1/4"-20 or 3/8"-16 threads, the common sizes for camera gear. The listing states which one applies.' },
    ],
  },

  rode: {
    title: 'Shop a RODE Microphone: Wireless, USB, XLR',
    description: 'Buy a RODE microphone for video, podcasts, streaming or studio. Wireless kits, lavaliers, NT1, PodMic and VideoMic. AUD prices inc. GST, local warranty.',
    h1: 'RODE Microphone Range for Video & Studio',
    intro: 'Find the right RODE microphone for filming, podcasting, streaming or recording, along with the arms, mounts and RODECaster gear to go with it.',
    sections: [
      {
        heading: 'Which RODE microphone is best for video?',
        paragraphs: [
          'Use a wireless kit when the speaker moves, and an on-camera shotgun when you film alone or need general sound. A wireless mic stays close to the voice, so it copes better with distance. A shotgun is quicker to set up because nobody has to wear anything.',
          'The [Wireless GO III](/shop/music-audio/rode-wireless-go-iii-2-person-compact-digital-wireless-microphone-system-recorde/) covers two people, and the Rode Wireless Micro is made for phones. A wired Rode lav mic is a simple option for seated interviews. On camera, the Rode VideoMic Pro family includes the [VideoMic Pro+](/shop/music-audio/rode-videomic-pro-camera-mount-shotgun-microphone/).',
        ],
      },
      {
        heading: 'Which RODE mic should you use for podcasts and recording?',
        paragraphs: [
          'Choose a dynamic mic for an untreated room and a condenser for a quiet one. Dynamic mics pick up less of the room around you. Condensers capture more detail, which suits singing and acoustic guitar. USB models plug straight into a computer, while XLR models need an interface.',
          'The [Rode PodMic USB](/shop/music-audio/rode-podmic-usb-dynamic-podcasting-microphone-white/) works both ways. The [Rode NT-USB Mini](/shop/streaming-podcasting/rode-nt-usb-mini-usb-microphone/) is a small desk mic for calls and streams. For studio vocals, the [Rode NT1](/shop/music-audio/rode-nt1-signature-series-large-diaphragm-condenser-microphone/) is a large-diaphragm condenser. A Rode mic arm such as the [PSA1+](/shop/streaming-podcasting/rode-psa1-professional-studio-arm/) keeps your desk clear.',
        ],
      },
    ],
    faq: [
      { q: 'Does a RODE microphone need phantom power?', a: 'XLR condenser models do, and it comes from your interface or mixer. USB, dynamic and most on-camera models do not. The product page states what each one needs.' },
      { q: 'Will a RODE wireless kit work with my phone?', a: 'Many do, but check the connector. Newer phones use USB-C and older iPhones use Lightning, and some kits need a separate cable.' },
      { q: 'Is RODE an Australian brand?', a: 'Yes, RODE is an Australian audio company. Our RODE range is genuine local stock with the manufacturer warranty.' },
      { q: 'How quickly can I get one?', a: 'Orders ship from Melbourne. See [shipping and delivery](/shipping/) for times and costs.' },
    ],
  },

  sennheiser: {
    title: 'Sennheiser Wireless Microphone & Audio Shop',
    description: 'Shop a Sennheiser wireless microphone, shotgun mic, in-ear system or studio headphones. Genuine Australian stock, local warranty, AUD prices inc. GST.',
    h1: 'Sennheiser Wireless Microphone & Headphone Range',
    intro: 'Compare each Sennheiser wireless microphone system we stock, then add shotgun mics, vocal mics, in-ear monitors and headphones for stage, film or studio.',
    sections: [
      {
        heading: 'Which Sennheiser wireless microphone do you need?',
        paragraphs: [
          'Start with who wears or holds it. A lavalier set suits presenters and interviews, a headset suits fitness and theatre, and a handheld suits singers and Q&A. Then choose the series: XSW for simple setups, EW-D for digital sound, and EW-DX for larger multi-channel systems.',
          'Check the frequency range in the product name before you order a Sennheiser radio mic. Wireless microphones in Australia generally use 520 to 694 MHz, and TV channels differ by area, so ask us if you are unsure. Compare sets in [Wireless Systems](/shop/music-audio/wireless-systems/).',
        ],
      },
      {
        heading: 'What are the best-known Sennheiser mics and headphones?',
        paragraphs: [
          'For film sound, the Sennheiser 416 microphone is a short shotgun with a tight pickup pattern, used on booms and in voice-over rooms. For monitoring, Sennheiser headphones range from closed models that keep sound in to open-back models for quiet listening and mixing.',
          'The [MKH 416](/shop/music-audio/sennheiser-mkh-416-shotgun-mic/) needs phantom power. The [Sennheiser HD 25](/shop/music-audio/sennheiser-hd-25-monitor-headphones/) is a light on-ear pair for DJs and camera crews, and the [HD 600](/shop/music-audio/sennheiser-hd-600-high-end-audiophile-headphones/) is open-back. Performers can try the [Sennheiser IE 100 PRO](/shop/dj-live-sound/sennheiser-ie-100-pro-in-ear-monitors-black/), and the [e835](/shop/music-audio/sennheiser-e835-cardioid-handheld-dynamic-microphone/) is a dependable wired Sennheiser microphone for vocals.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use two Sennheiser wireless microphones together?', a: 'Yes, as long as each one is on its own frequency and the series supports the number of channels you want. Digital sets make this easier with automatic scanning.' },
      { q: 'Does a Sennheiser wireless microphone set include the receiver?', a: 'Products named "SET" are complete systems. Items listed as a transmitter, receiver, capsule or battery pack are single parts, so read the title closely.' },
      { q: 'Which headphones are best for recording vocals?', a: 'Use a closed pair such as the HD 280 PRO, so the backing track does not leak into the microphone.' },
      { q: 'Is the warranty local?', a: 'Yes. We sell genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  'denis-wick': {
    title: 'Denis Wick Mouthpieces & Mutes: Buy Online',
    description: 'Shop Denis Wick mouthpieces for cornet, trumpet, trombone, euphonium, tuba and horn, plus straight, cup and practice mutes. AUD prices inc. GST.',
    h1: 'Denis Wick Mouthpieces & Mutes',
    intro: 'Choose from Denis Wick mouthpieces for most brass instruments, along with straight, cup, wah-wah, plunger and practice mutes.',
    sections: [
      {
        heading: 'How do you choose Denis Wick mouthpieces?',
        paragraphs: [
          'Match the instrument first, then the shank, then the cup. The shank is the part that slides into the leadpipe, and it must be the right size. In general, a lower model number means a wider cup, which gives a fuller sound but asks more of the player.',
          'A Denis Wick cornet mouthpiece is not the same as a Denis Wick trumpet mouthpiece, because the shanks and cups differ. A Denis Wick trombone mouthpiece comes in small and large shank versions, usually shown by an S or L in the code. If you play a smaller-bore instrument, check with your teacher or measure your current mouthpiece before ordering.',
        ],
      },
      {
        heading: 'Which Denis Wick mutes should you own?',
        paragraphs: [
          'Buy a straight mute first, because band and orchestral parts ask for it most often. Add a cup mute for a softer, rounder tone, and a practice mute if you play at home or in hotels. Mutes are made for one instrument, so buy the version that names yours.',
          'The [synthetic straight mute for trumpet](/shop/brass-woodwind/denis-wick-synthetic-straight-mute-for-trumpet-dw5571/) is a light, affordable start, and there is a [trombone version](/shop/brass-woodwind/denis-wick-synthetic-straight-mute-for-trombone-dw5572/) too. The Denis Wick cup mute for trombone is adjustable, so you can change the tone. See more brass gear in [Trumpets & Cornets](/shop/brass-woodwind/trumpets-cornets/) and [Trombones & Tubas](/shop/brass-woodwind/trombones-tubas/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Denis Wick mouthpieces suitable for students?', a: 'Yes. Mid-sized models suit most developing players. Avoid the largest cups until your stamina has built up, and ask your teacher which size they recommend.' },
      { q: 'What do the letters in the model number mean?', a: 'They describe the cup or the shank. On low brass, L usually means large shank, S small shank and Y the medium European shank. The product page lists the instrument it fits.' },
      { q: 'Can I return a mouthpiece if the size is wrong?', a: 'Items that touch the mouth may be excluded for hygiene reasons. Read the [returns policy](/returns/) or ask us before you order.' },
      { q: 'Do practice mutes change the tuning?', a: 'Most mutes affect pitch slightly, so check with a tuner and adjust your slide.' },
    ],
  },

  sabian: {
    title: 'Sabian Cymbals: Shop Crash, Ride & Hi-Hats',
    description: 'Shop Sabian cymbals from SBR and B8X to AAX, HHX and Artisan. Crash, ride, hi-hat, splash and packs. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Sabian Cymbals for Every Drum Kit',
    intro: 'Compare Sabian cymbals by series, size and sound, from a first SBR pack to hand-finished Artisan rides.',
    sections: [
      {
        heading: 'Which series of Sabian cymbals should you choose?',
        paragraphs: [
          'Choose by budget and tone. SBR and B8X are the starter ranges, with a bright, direct sound. XSR moves up to B20 bronze, the alloy used in professional cymbals. AAX stays bright and clear for louder music, while HHX is darker and suits jazz, worship and studio work.',
          'Packs are the easiest way to begin, because the sizes and tones are matched. The [B8X Performance Set Plus](/shop/drums-percussion/sabian-b8x-performance-set-plus-cymbal-pack-45003xg/) is a complete setup. Compare it with other brands in [Cymbal Packs](/shop/drums-percussion/cymbal-packs/).',
        ],
      },
      {
        heading: 'What sizes work best for crash, ride and hi-hats?',
        paragraphs: [
          'A common setup is 14-inch hi-hats, a 16 or 18-inch crash and a 20 or 21-inch ride. Larger cymbals are louder and lower in pitch, and thinner ones respond faster. Sabian crash cymbals in two sizes, such as 16 and 18, give you a clear change between accents.',
          'A thin Sabian AAX crash cymbal opens quickly and cuts through guitars. A Sabian HHX ride cymbal such as the [22-inch Legacy Heavy Ride](/shop/drums-percussion/sabian-hhx-22in-legacy-heavy-ride-12233xln/) has a darker wash, while the [21-inch XSR](/shop/drums-percussion/sabian-xsr-21in-ride-xsr2112b/) is a more affordable Sabian ride cymbal. For tight, crisp time, look at Sabian hi hat cymbals in 13 or 14 inches.',
        ],
      },
    ],
    faq: [
      { q: 'Are Sabian cymbals good for beginners?', a: 'Yes. SBR and B8X are made for new drummers. If you expect to keep playing, starting with XSR can save an upgrade later.' },
      { q: 'Can I mix Sabian cymbals with other brands?', a: 'Yes. Many drummers do. Keep the hi-hats as a matched pair and choose the rest by ear.' },
      { q: 'What does brilliant finish mean?', a: 'It is a polished surface. It looks shinier and often sounds a little smoother than the traditional finish.' },
      { q: 'How do I stop cymbals cracking?', a: 'Use felts and sleeves, leave the wing nut loose enough for the cymbal to swing, and strike with a glancing motion.' },
    ],
  },

  'blackmagic-design': {
    title: 'Blackmagic Design Cinema Camera Shop',
    description: 'Shop a Blackmagic Design cinema camera, ATEM switcher, converter, HyperDeck or Video Assist. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Blackmagic Design Cinema Camera & Broadcast Range',
    intro: 'Pick a Blackmagic Design cinema camera for your next production, then add the switchers, recorders, converters and capture cards that connect it all.',
    sections: [
      {
        heading: 'Which Blackmagic Design cinema camera should you buy?',
        paragraphs: [
          'Choose by lens mount and sensor size. The Pocket 4K uses Micro Four Thirds lenses, the Pocket 6K G2 takes Canon EF lenses, and the Cinema Camera 6K has a full-frame sensor with L-Mount. All of them record Blackmagic RAW, which leaves room for colour grading.',
          'The [Blackmagic Pocket Cinema Camera 4K](/shop/video/blackmagic-design-pocket-cinema-4k-camera/) is the lowest-cost way in. The [Blackmagic Pocket Cinema Camera 6K](/shop/video/blackmagic-design-pocket-cinema-camera-6k-g2-body-only/) G2 suits owners of EF glass. The [Blackmagic Cinema Camera 6K](/shop/video/blackmagic-cinema-camera-6k/) gives a shallower depth of field. If you need a larger Blackmagic film camera, compare the PYXIS and URSA models in [Cinema Cameras](/shop/video/cinema-cameras/).',
        ],
      },
      {
        heading: 'What do you need for live production?',
        paragraphs: [
          'You need a switcher, a way to connect your sources, and a recorder. A Blackmagic ATEM switcher cuts between cameras and graphics. Converters join HDMI and SDI equipment. A recorder keeps a clean master copy in case the stream drops or you want to edit later.',
          'Compare switchers and panels in [Capture & Encoding](/shop/streaming-podcasting/capture-encoding/). A Blackmagic HyperDeck such as the [Studio HD Mini](/shop/video/blackmagic-design-hyperdeck-studio-hd-mini/) records to common media, and the [Web Presenter HD](/shop/streaming-podcasting/blackmagic-design-web-presenter-hd/) sends one signal to a streaming service. For on-set monitoring, the [Video Assist 5-inch](/shop/video/blackmagic-design-video-assist-3g-5in-recorder-monitor/) records and displays in one unit.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Blackmagic Design cinema camera include a lens?', a: 'No. They are sold body only, so budget for lenses, media and batteries as well.' },
      { q: 'What storage do these cameras use?', a: 'It depends on the model. Options include SD, CFast, CFexpress and external USB-C drives. High-quality RAW needs fast media, so check the supported list before buying.' },
      { q: 'Do I need a converter to join HDMI and SDI?', a: 'Yes. They are different signals. See [Converters & Mini Converters](/shop/audio-visual/converters-mini-converters/) and match the resolution and frame rate you use.' },
      { q: 'Can I pay over time?', a: 'Pay in 4 is available on products from $400 AUD with no interest, subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  boss: {
    title: 'Boss Pedals & Katana Amps: Shop Online',
    description: 'Shop Boss pedals, loop stations, multi-effects and Katana amps. Genuine Australian stock with local warranty, sent from Melbourne. AUD prices inc. GST.',
    h1: 'Boss Pedals, Loop Stations & Katana Amps',
    intro: 'Build your sound with Boss pedals for drive, delay and modulation, or go straight to a loop station, multi-effects unit or Katana amp.',
    sections: [
      {
        heading: 'Which Boss pedals should you start with?',
        paragraphs: [
          'Start with one drive pedal and one delay. Drive shapes your main tone, and delay adds depth to clean parts and solos. After that, add a chorus or a looper. Boss guitar pedals share the same compact size and 9V power, so they fit together easily on a small board.',
          'The [DS-1](/shop/amps-effects/boss-ds-1-distortion-ds1/) is a hard-edged Boss distortion pedal. The [SD-1](/shop/amps-effects/boss-sd-1-super-overdrive-sd1/) is the Boss Super Overdrive pedal, with a smoother push that works well into a valve amp. For looping, the [RC-1](/shop/amps-effects/boss-rc-1-loop-station-pedal-rc1/) is the simplest Boss guitar loop pedal, and the [RC-5](/shop/amps-effects/boss-rc-5-loop-station-pedal/) adds memories and rhythms.',
        ],
      },
      {
        heading: 'Is a multi-effects unit or a Katana better value?',
        paragraphs: [
          'A multi-effects unit is better if you already own an amp or play through headphones. A Katana is better if you need the amp too, because it has effects built in. Separate pedals cost more in total, but each one is easy to adjust, swap and resell.',
          'The [Boss GX1](/shop/amps-effects/boss-gx1-guitar-effects-processor/) is compact, while the [ME-90](/shop/amps-effects/boss-me-90-guitar-multi-effects-unit/) is a Boss multi effects pedal with knobs you can reach mid-song. For a Boss Katana amp, 50 watts is plenty for home and rehearsal. Compare sizes in [Guitar Amp Combos](/shop/amps-effects/guitar-amp-combos/).',
        ],
      },
    ],
    faq: [
      { q: 'What power supply do Boss pedals use?', a: 'Most compact Boss pedals use 9V DC with a centre-negative plug. Larger units may need more current, so check the listing. See [Pedal Power, Boards & Cables](/shop/amps-effects/pedal-power-boards-cables/).' },
      { q: 'What is the difference between Waza Craft and standard Boss pedals?', a: 'Waza Craft pedals, marked with a W, are premium versions with extra modes and analogue circuits. The standard versions cost less and keep the classic sound.' },
      { q: 'Can bass players use Boss pedals?', a: 'Yes. Some models are made for bass, such as the GX1B and ME-90B, and keep more low end.' },
      { q: 'What order should pedals go in?', a: 'A common order is tuner, wah, drive, modulation, delay, then reverb. Experiment, because there is no fixed rule.' },
    ],
  },

  zildjian: {
    title: 'Zildjian Cymbals: Shop A, K & Custom',
    description: 'Shop Zildjian cymbals: A, A Custom, K, K Custom and I Series, plus packs, L80 low volume sets and drumsticks. Australian stock, AUD prices inc. GST.',
    h1: 'Zildjian Cymbals, Packs & Drumsticks',
    intro: 'Shop Zildjian cymbals by series, from the affordable I range to the darker K family, with matched packs and signature sticks.',
    sections: [
      {
        heading: 'Which Zildjian cymbals are right for your music?',
        paragraphs: [
          'Choose A for all-round use, A Custom for a brighter and cleaner sound, and K for darker, warmer tones. K Custom adds more variety, including dry and hybrid models. The I Series is the budget option and suits first kits, practice rooms and schools.',
          'Rock and pop drummers often like Zildjian A Custom for its quick, shiny attack. Jazz and studio players tend to prefer K. Zildjian hi hats also differ by series: the [14-inch New Beat](/shop/drums-percussion/zildjian-a-series-14in-new-beat-hi-hats/) is the classic all-rounder, while the [A Custom Mastersound](/shop/drums-percussion/zildjian-a-custom-14in-mastersound-hi-hats/) has a sharper chick.',
        ],
      },
      {
        heading: 'Should you buy a Zildjian cymbal pack?',
        paragraphs: [
          'Yes, if you are starting out or replacing a whole set. A pack gives you hi-hats, crashes and a ride that are chosen to work together, usually for less than buying each one alone. Buy single cymbals when you already know which sound is missing from your kit.',
          'The [I Essentials pack](/shop/drums-percussion/zildjian-i-essentials-cymbal-pack-14-18/) is a two-size starter, and a Zildjian K cymbal pack suits experienced players. For quiet practice, the [L80 Low Volume set](/shop/drums-percussion/zildjian-l80-inlow-volumein-cymbal-set-lv38/) has small holes that cut the sound level. Compare Zildjian ride cymbals in [Ride Cymbals](/shop/drums-percussion/ride-cymbals/) and Zildjian hi hat cymbals in [Hi-Hat Cymbals](/shop/drums-percussion/hi-hat-cymbals/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Zildjian cymbals worth the money?', a: 'The A and K families use B20 bronze and hold up well to regular playing. For occasional practice, the I Series gives you the name and a good sound for much less.' },
      { q: 'What is the difference between A and K Zildjian cymbals?', a: 'A cymbals are brighter and cut through a loud band. K cymbals are darker and more complex, and blend better at lower volume.' },
      { q: 'Do packs include cymbal stands?', a: 'No. Add them from [Stands & Hardware](/shop/drums-percussion/stands-hardware/).' },
      { q: 'How should I clean them?', a: 'Wipe off fingerprints with a soft cloth after playing. Avoid harsh metal polish, which can remove the logo and change the finish.' },
    ],
  },

  sony: {
    title: 'Sony Camera Shop: Alpha, FX & E-Mount Lenses',
    description: 'Buy a Sony camera with local warranty: Alpha mirrorless, ZV vlogging, RX compact and FX cinema bodies, plus lenses and cards. AUD prices inc. GST.',
    h1: 'Sony Camera, Lens & Audio Range',
    intro: 'Choose a Sony camera for stills, vlogging or film, then add E-mount lenses, CFexpress cards and wireless audio that work with it.',
    sections: [
      {
        heading: 'Which Sony camera should you buy?',
        paragraphs: [
          'Choose an Alpha for photos and video, a ZV for vlogging, an RX if you want one compact camera with a fixed lens, and an FX for filmmaking. Then decide on sensor size. Full frame performs better in low light, while APS-C bodies and lenses are smaller and cheaper.',
          'The [Sony a7 IV](/shop/photography/sony-alpha-a7-iv-mirrorless-digital-camera-body-only/) is a balanced Sony mirrorless camera for mixed work. The [a6700](/shop/photography/sony-a6700-body-only-black/) is the APS-C pick, and the [Sony ZV-E1](/shop/photography/sony-zv-e1-full-frame-mirrorless-camera-black/) puts a full-frame sensor in a small body. If you want a pocket-size Sony digital camera, see the [Cyber-shot RX100 M7](/shop/photography/sony-cybershot-dsc-rx100-m7/).',
        ],
      },
      {
        heading: 'Is a Sony cinema body worth it for video?',
        paragraphs: [
          'It is worth it if video is your main job. FX bodies add cooling, more mounting points and better audio options, which helps on long takes. If you shoot as many photos as videos, an Alpha is the better value, because it has a viewfinder and handles stills more comfortably.',
          'The [Sony FX3](/shop/video/sony-fx3-cinema-line-camera/) is full frame and small enough for a gimbal. The [FX30](/shop/video/sony-fx30-super-35-cinema-camera/) uses a Super 35 sensor and costs less, and the [FX6](/shop/video/sony-fx6-full-frame-cinema-camera/) suits broadcast and documentary crews. All three take E-mount glass from [Lenses](/shop/photography/lenses/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a Sony camera come with a lens?', a: 'Only if the name says so. "Body Only" means no lens. Kits list the lens, such as the ZV-E10 II with the 16-50mm.' },
      { q: 'Which memory card does a Sony camera need?', a: 'Many use SD cards, and newer Alpha and FX bodies also take CFexpress Type A. See [Card Readers & Media](/shop/computers/card-readers-media/) and check the manual for the video modes you plan to use.' },
      { q: 'Will older E-mount lenses fit?', a: 'Yes. FE and E lenses share the same mount. An APS-C lens on a full-frame body records a cropped image.' },
      { q: 'Is it Australian stock?', a: 'Yes. We sell genuine Australian stock with the local manufacturer warranty.' },
    ],
  },

  ibanez: {
    title: 'Ibanez Guitars: Shop Acoustic, Bass, Electric',
    description: 'Shop Ibanez guitars: acoustic, acoustic-electric, nylon, electric and bass, plus Tube Screamer pedals. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Ibanez Guitars, Basses & Pedals',
    intro: 'Browse Ibanez guitars for players at every stage, with a large acoustic range alongside SR basses, RG electrics and the Tube Screamer.',
    sections: [
      {
        heading: 'Which Ibanez guitars should you look at first?',
        paragraphs: [
          'Decide on the type before the model. An Ibanez acoustic guitar needs no other gear and suits singers and beginners. An acoustic-electric plugs in for gigs. An Ibanez electric guitar needs an amp, but its thin neck is easy on the hands and suits rock and metal styles.',
          'The V44 Mini is a good size for travel or younger players, and the AEG and AE series add pickups. The Ibanez RG shape is known for fast playing, and the [RG121DX](/shop/guitars-basses/ibanez-rg121dx-bkf-electric-guitar/) is a simple way in. The Ibanez Gio range, including the [RGR221PA](/shop/guitars-basses/ibanez-rgr221pa-aqb-gio-electric-guitar-aqua-burst/), keeps costs down for new players.',
        ],
      },
      {
        heading: 'Are Ibanez basses and pedals any good?',
        paragraphs: [
          'Yes, and they are among the brand\'s best-known products. An Ibanez bass guitar from the SR series has a slim neck and a light body, which helps in long sets. The Tube Screamer is a mid-focused overdrive that tightens an amp and lifts solos.',
          'The [SR180](/shop/guitars-basses/ibanez-sr180-bk-bass-guitar-black/) is an affordable Ibanez electric bass, and the short-scale TMB30 suits smaller hands. For drive, compare the full-size [Ibanez Tube Screamer TS9](/shop/amps-effects/ibanez-ts9-tube-screamer-overdrive-ts-9/) with the [TS Mini](/shop/amps-effects/ibanez-tsmini-tube-screamer-mini-overdrive-pedal-ts-mini/), which takes up less room on a board. You can compare more basses in [Bass Guitars](/shop/guitars-basses/bass-guitars/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Ibanez guitars good for beginners?', a: 'Yes. The slim necks make chords easier to reach. Look at the V44 Mini for acoustic, or the RG121DX and Gio models for electric.' },
      { q: 'Do you sell seven-string models?', a: 'We stock seven-string acoustic and nylon models. Check [Electric Guitars](/shop/guitars-basses/electric-guitars/) or ask us about electric versions.' },
      { q: 'Do Ibanez guitars come with a case?', a: 'Some do, and the product name will say "w/Case" or "w/Bag". Otherwise, choose one from [Guitar Cases & Gig Bags](/shop/guitars-basses/guitar-cases-gig-bags/).' },
      { q: 'Can I return a guitar?', a: 'Eligible items can be returned within 30 days. See the [returns policy](/returns/) for the conditions.' },
    ],
  },

  'electro-harmonix': {
    title: 'Electro Harmonix Pedals: Shop Big Muff & POG',
    description: 'Shop Electro Harmonix pedals: Big Muff, POG, Soul Food, Small Clone, Freeze and Memory Man. Genuine Australian stock with warranty. AUD inc. GST.',
    h1: 'Electro Harmonix Pedals for Guitar & Bass',
    intro: 'Explore Electro Harmonix pedals for fuzz, octave, delay, chorus and looping, in full-size, Nano and Pico formats.',
    sections: [
      {
        heading: 'Which Electro Harmonix pedals are the most useful?',
        paragraphs: [
          'Pick a fuzz, a drive and an octave, and you have the core of the range. The Big Muff gives thick, sustained fuzz. The Soul Food is a clear overdrive that keeps the sound of your guitar. The POG adds notes above and below what you play.',
          'The [Nano Big Muff](/shop/amps-effects/electro-harmonix-nano-big-muff-pi-fuzz-pedal/) is an Electro-Harmonix Big Muff Pi fuzz pedal in a smaller box. The [EHX Soul Food](/shop/amps-effects/electro-harmonix-soul-food-transparent-overdrive-pedal/) works well as an always-on boost. The [Nano POG](/shop/amps-effects/electro-harmonix-nano-pog-pedal/) can make a guitar sound like an organ or a 12-string.',
        ],
      },
      {
        heading: 'What should you try for ambient and synth sounds?',
        paragraphs: [
          'Try a sound retainer, a chorus and a delay together. A retainer holds a chord while you play over it, chorus adds movement, and delay fills the space. This works for solo players and ambient sets, because one guitar can cover the pad and the melody.',
          'The [Electro Harmonix Freeze pedal](/shop/amps-effects/electro-harmonix-freeze-sound-retainer-pedal/) holds a note or chord for as long as you press it. The [Electro Harmonix Small Clone](/shop/amps-effects/electro-harmonix-small-clone-analog-chorus-pedal/) is a simple analogue chorus. The [Electro Harmonix Pitch Fork pedal](/shop/amps-effects/electro-harmonix-pitch-fork-polyphonic-pitch-shifter-pedal/) shifts whole chords up or down, and the [Electro Harmonix Micro Synthesizer](/shop/amps-effects/electro-harmonix-micro-synthesizer-pedal/) turns a guitar into a vintage-style synth. Find echoes in [Delay & Reverb](/shop/amps-effects/delay-reverb/).',
        ],
      },
    ],
    faq: [
      { q: 'What power do Electro Harmonix pedals need?', a: 'Many use a standard 9V centre-negative supply, but some larger models need a different voltage or more current. Check the listing before you connect a shared power supply.' },
      { q: 'What is the difference between Nano and Pico pedals?', a: 'Both are smaller than the original boxes. Pico is the smallest format, so it saves the most board space, but the controls sit closer together.' },
      { q: 'Can I use Electro Harmonix pedals with bass?', a: 'Yes. Some are made for it, such as the Bass Micro Synth. Others work best with a clean blend to keep the low end.' },
      { q: 'Which Big Muff should I buy?', a: 'The Nano suits small boards, and the Deluxe versions add tone controls. Compare them in [Fuzz & Boost](/shop/amps-effects/fuzz-boost/).' },
    ],
  },

  dji: {
    title: 'DJI Australia: Shop Drones, Gimbals & Mics',
    description: 'Shop DJI Australia stock: drones, Osmo Pocket and Action cameras, Ronin gimbals and wireless mics. Local warranty, AUD prices inc. GST, from Melbourne.',
    h1: 'DJI Australia: Drones, Cameras & Gimbals',
    intro: 'Shop DJI Australia stock with a local warranty: folding drones, pocket cameras, action cameras, stabilisers and wireless microphones.',
    sections: [
      {
        heading: 'Which drone should you buy from DJI Australia?',
        paragraphs: [
          'Choose by how you want to fly. The Mini and Flip ranges are light and easy to carry, the Air and Mavic ranges add larger camera systems, and the Avata range is for immersive flying with goggles. Fly More combos cost extra but add batteries, which matters on a full day out.',
          'The DJI Mini 5 Pro drone is sold [by itself](/shop/video/dji-mini-5-pro/) or as the [DJI Mini 5 Pro Fly More Combo](/shop/video/dji-mini-5-pro-fly-more-combo-dji-rc-n3/). The [DJI Avata 360](/shop/video/dji-avata-360-dji-rc-2/) is the one to compare for 360 footage. Before your first flight, read our notes on [drone rules in Australia](/disclaimer/#drone).',
        ],
      },
      {
        heading: 'Which DJI camera, gimbal or mic do you need?',
        paragraphs: [
          'Buy a Pocket if you want steady video with no setup, an Action camera for sport and water, and a gimbal if you already own a mirrorless camera. A clip-on wireless mic improves all of them, because built-in microphones pick up wind and room noise.',
          'The [DJI Osmo Pocket 3](/shop/video/dji-osmo-pocket-3/) has a built-in stabiliser and a screen that turns. The [DJI Osmo Action 5 Pro](/shop/video/dji-osmo-action-5-pro-adventure-combo/) suits travel and outdoor work. For mirrorless bodies, the [RS 4 Mini](/shop/video/dji-rs-4-mini/) is a compact DJI gimbal. The [DJI Mic 3](/shop/music-audio/dji-mic-3-1-tx-1-rx/) records speech to a camera or phone.',
        ],
      },
    ],
    faq: [
      { q: 'Where can I buy DJI in Australia?', a: 'You can buy DJI Australia stock online from Theatricalz in Melbourne. Prices are in AUD including GST, and orders over $500 ship free within Australia.' },
      { q: 'Do I need a licence to fly a DJI drone?', a: 'Rules depend on the drone and whether you fly for fun or for work. Check the [CASA drone rules](/disclaimer/#drone) section and CASA\'s own website before flying.' },
      { q: 'What does RC 2 or RC-N3 mean?', a: 'They are controllers. The RC 2 has its own screen, while the RC-N3 uses your phone as the display.' },
      { q: 'Can I pay in instalments?', a: 'Pay in 4 is available on products priced from $400 AUD, with no interest and subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  tama: {
    title: 'Tama Drums: Shop Kits, Snares & Pedals',
    description: 'Shop Tama drums: Stagestar, Imperialstar, Superstar and Starclassic kits, snares, Iron Cobra pedals and stands. Australian stock, AUD prices inc. GST.',
    h1: 'Tama Drums, Snares, Pedals & Hardware',
    intro: 'Compare Tama drums from compact Club-JAM kits to STAR shell packs, with matching snares, pedals, thrones and stands.',
    sections: [
      {
        heading: 'Which Tama drums are right for you?',
        paragraphs: [
          'Beginners should start with Stagestar or Imperialstar, because the kits come ready to play or close to it. Superstar is the step up for regular gigs. Starclassic and STAR are for serious players and studios. If you are short on space, choose the smaller Club-JAM instead.',
          'The [Stagestar 5-piece](/shop/drums-percussion/tama-stagestar-5pc-drum-kit-w-hardware-and-cymbals-wine-red/) is a Tama drum kit that includes hardware and cymbals. Tama Imperialstar drums, such as the [IP52H6W](/shop/drums-percussion/tama-ip52h6w-imperialstar-5pc-drum-kit-w-22in-bass-drum-coffee-teak-wrap/), are a sturdier choice for growing players. The [Tama Superstar](/shop/drums-percussion/tama-superstar-classic-maple-4pc-drum-kit-w-hardware-indigo-sparkle/) Classic uses maple shells, and [Tama Club Jam](/shop/drums-percussion/tama-club-jam-mini-drum-kit-charcoal-mist/) kits fit small rooms.',
        ],
      },
      {
        heading: 'Which Tama pedals and snares are worth adding?',
        paragraphs: [
          'Upgrade the pedal first, then the snare. A better pedal feels smoother from the first beat, and you can move it to any kit. A second snare changes your sound more than any other drum. Match the snare size to your stand, with 14 inches the most common.',
          'The [Iron Cobra 600](/shop/drums-percussion/tama-iron-cobra-hp600d-bass-drum-pedal/) is a smooth all-rounder, and the [Speed Cobra 310](/shop/drums-percussion/tama-hp310l-speed-cobra-bass-drum-pedal/) has a longer footboard. Tama snare drums range from the metal and wood S.L.P. models to the [Tama Starclassic](/shop/drums-percussion/tama-starclassic-performer-14x6-5-snare-drum-molten-steel-blue-burst/) Performer. See [Drum Pedals](/shop/drums-percussion/drum-pedals/) for more.',
        ],
      },
    ],
    faq: [
      { q: 'Do Tama drums come with cymbals?', a: 'Only some. The name will say "w/Hardware and Cymbals" when they are included. Otherwise, add a set from [Cymbal Packs](/shop/drums-percussion/cymbal-packs/).' },
      { q: 'What is a shell pack?', a: 'A shell pack is the drums only. You will need stands, a pedal, a throne and cymbals as well, and often a snare.' },
      { q: 'Are Tama drums good for beginners?', a: 'Yes. Stagestar is made for new drummers, and the Club-JAM Mini suits children and small rooms.' },
      { q: 'How are large kits delivered?', a: 'Kits ship from Melbourne in one or more cartons. Orders over $500 ship free within Australia. See [shipping](/shipping/).' },
    ],
  },

  aja: {
    title: 'AJA Converter, Capture & Routing Shop',
    description: 'Shop an AJA converter, frame sync, embedder, capture device or KUMO router. Genuine Australian stock for broadcast and AV. AUD prices inc. GST.',
    h1: 'AJA Converter, Capture & Broadcast Range',
    intro: 'Find the AJA converter you need for SDI, HDMI, fibre or IP, along with capture devices, audio embedders, frame synchronisers and routers.',
    sections: [
      {
        heading: 'Which AJA converter do you need?',
        paragraphs: [
          'Work out the direction first. To send SDI to an HDMI screen, choose the Hi5 family. To bring an HDMI source into an SDI system, choose the HA5 family. Then match the signal: 3G-SDI covers HD up to 1080p60, while 12G-SDI carries 4K at 60 frames on one cable.',
          'The [Hi5-Plus](/shop/audio-visual/aja-hi5-plus-3g-sdi-to-hdmi-mini-converter/) feeds a monitor or projector, and the [AJA HA5](/shop/audio-visual/aja-ha5-plus-hdmi-to-3g-sdi-mini-converter/) Plus takes a laptop or camera into a switcher. For long cable runs between buildings, an AJA fiber converter avoids the distance limits of copper. Compare them in [Fibre, IP & NDI](/shop/audio-visual/fibre-ip-ndi/).',
        ],
      },
      {
        heading: 'What about audio, capture and sync?',
        paragraphs: [
          'Use an embedder to add audio to an SDI signal, a capture device to bring video into a computer, and a frame synchroniser to fix sources that are not in time with each other. Large venues often need all three, plus a router to send any input to any screen.',
          'The [3G-AM-BNC](/shop/audio-visual/aja-3g-am-bnc-8-channel-aes-embedder-disembedder-with-bnc-connector-cable/) is an AJA embedder and disembedder for AES audio. The [U-TAP HDMI](/shop/audio-visual/aja-u-tap-usb-3-0-3-1-gen-1-powered-hdmi-capture-device/) is a USB-powered AJA capture device. The [AJA FS2](/shop/audio-visual/aja-fs2-dual-channel-frame-synchronizer-and-converter/) handles two channels, and [AJA Dante AV](/shop/audio-visual/aja-dante-av-12g-sdi-hdmi-4k-transmitter/) units send video over a network. See KUMO routers in [Switchers, Routers & Matrix](/shop/audio-visual/switchers-routers-matrix/).',
        ],
      },
    ],
    faq: [
      { q: 'Does an AJA converter include a power supply?', a: 'Many mini converters do, but openGear cards take power from a rack frame. Check what is included on the product page before you order.' },
      { q: 'Can one AJA converter work in both directions?', a: 'Usually not. Most are one-way, so SDI to HDMI and HDMI to SDI are separate products. Bidirectional models say so in the name.' },
      { q: 'What is an openGear card?', a: 'It is a converter on a card that slides into a shared rack frame. It suits installations with many signals in one place.' },
      { q: 'Can you quote for a larger project?', a: 'Yes. Send us your signal list through the [contact page](/contact/) and we will confirm models, stock and pricing.' },
    ],
  },

  korg: {
    title: 'Shop a Korg Synth, Piano or Volca',
    description: 'Shop a Korg synth, digital piano, Volca, workstation or MIDI controller. Genuine Australian stock with local warranty. AUD prices inc. GST.',
    h1: 'Korg Synth, Piano & Volca Range',
    intro: 'Find a Korg synth for your studio or stage, from pocket-size Volca boxes to the Kronos workstation, along with home digital pianos.',
    sections: [
      {
        heading: 'Which Korg synth should you buy first?',
        paragraphs: [
          'Buy a polyphonic model if you want to play chords, and a monophonic one if you mainly want bass and lead lines. Analogue synths are hands-on and quick to learn. Digital models offer more kinds of sound. Small keys save space, but full-size keys are easier for piano players.',
          'The [Minilogue](/shop/keys-synths/korg-minilogue-polyphonic-analog-synth/) is a polyphonic analogue starting point. The [Korg microKORG synth](/shop/keys-synths/korg-microkorg-portable-synthesizer/) adds a vocoder and runs in tight spaces. The [Korg MS-20](/shop/keys-synths/korg-ms-20-mini-monophonic-analog-synthesizer-ms20/) Mini is monophonic, with a patch panel for experiments, and the [Korg Wavestate](/shop/keys-synths/korg-wavestate-mkii-sequencing-synthesizer/) builds moving, layered sounds.',
        ],
      },
      {
        heading: 'Is a Volca, workstation or piano a better fit?',
        paragraphs: [
          'Choose a Volca to make beats on a small budget, a workstation to run a whole live set, and a digital piano for lessons and home playing. They solve different problems, so think about where you will use it most, and whether you need weighted keys.',
          'Each Korg Volca does one job, such as the [Volca Beats](/shop/keys-synths/korg-volca-beats-analogue-drum-machine-sequencer/) drum machine, and they can be linked together. The [Korg Kronos](/shop/keys-synths/korg-kronos-3-music-workstation-61-synth-keys/) 3 combines several sound engines with a sequencer. For practice, the [B2+](/shop/keys-synths/korg-b2-digital-piano-black/) is a Korg piano with 88 weighted keys. If you want a Korg keyboard with built-in styles, see [Portable & Arranger Keyboards](/shop/keys-synths/portable-arranger-keyboards/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a Korg synth good for beginners?', a: 'Yes. The Minilogue and Volca models have a control for most functions, so you can hear what each one does as you learn.' },
      { q: 'Does a Korg synth have speakers?', a: 'Most do not. You will need headphones, powered monitors or a keyboard amp. The microKORG S is one that has speakers built in.' },
      { q: 'Can I connect one to a computer?', a: 'Most current models have USB or MIDI, so they can work with recording software. Check the connections listed on the product page.' },
      { q: 'What does freight cost?', a: 'Orders over $500 ship free within Australia. Smaller Australian orders pay $15 freight.' },
    ],
  },

  manfrotto: {
    title: 'Manfrotto Tripod, Head & Grip Shop',
    description: 'Shop a Manfrotto tripod, fluid head, monopod, Super Clamp, Autopole or camera bag. Genuine Australian stock, local warranty. AUD prices inc. GST.',
    h1: 'Manfrotto Tripod, Head & Support Range',
    intro: 'Choose a Manfrotto tripod for travel, stills or video, then add the heads, clamps, light stands and bags that work with it.',
    sections: [
      {
        heading: 'Which Manfrotto tripod should you buy?',
        paragraphs: [
          'Match the tripod to the weight of your kit and how far you carry it. Befree models fold small for travel. The 290 range is a good first tripod. The 190 and 055 ranges are taller and stronger for regular work, and Nitrotech systems are made for heavier video cameras.',
          'The [Befree Live Advanced kit](/shop/photography/manfrotto-befree-3-way-live-advanced-alpha-aluminium-tripod-kit/) is a Manfrotto Befree tripod with a video head. The [290 Xtra](/shop/photography/manfrotto-mk290xta3-3w-290-xtra-aluminum-tripod-with-804-3-way-pan-tilt-head/) has a three-way head for careful framing. The [Manfrotto 055](/shop/video/manfrotto-mt055xpro3-3w-aluminium-tripod-with-3-way-pan-tilt-head/) is the sturdy choice for landscapes, studio work and longer lenses.',
        ],
      },
      {
        heading: 'Which Manfrotto support gear is useful on set?',
        paragraphs: [
          'Clamps, arms and poles solve most rigging problems. A clamp grips a pipe or shelf, an arm positions a light or monitor, and a pole braces between the floor and ceiling where a stand will not fit. Always check the load rating and add a safety cable overhead.',
          'The [Manfrotto Super Clamp](/shop/video/manfrotto-035b-super-clamp/) is the usual starting point, and it pairs with a [Manfrotto Magic Arm](/shop/lighting-studio/manfrotto-143n-magic-arm-without-camera-bracket/). A [Manfrotto Autopole](/shop/lighting-studio/manfrotto-076-autopole-black-extends-1-5m-to-2-7m-each/) holds backdrops without floor stands. For events, a [Manfrotto monopod](/shop/video/manfrotto-mvmxproa4-aluminium-4-section-fluid-video-monopod/) is faster than three legs, and a [Manfrotto camera backpack](/shop/cases-bags/manfrotto-pro-light-backloader-19l-camera-backpack-small/) keeps it all portable.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Manfrotto tripod include a head?', a: 'Kits do, and the product name lists the head. Items described as "Legs Only" or "without Head" need one added. See [Tripods & Flash](/shop/photography/tripods-flash/).' },
      { q: 'Which quick release plate fits my head?', a: 'Manfrotto uses several plate types, such as 200PL for photo heads and longer sliding plates for video. Match the plate number printed on your head.' },
      { q: 'Is aluminium or carbon fibre better?', a: 'Aluminium costs less and handles knocks well. Carbon fibre is lighter, which helps if you walk a lot.' },
      { q: 'Can I use a photo tripod for video?', a: 'Yes, with a fluid head. It gives smoother pans and tilts than a ball head.' },
    ],
  },

  remo: {
    title: 'Remo Drum Heads: Shop Ambassador & Emperor',
    description: 'Shop Remo drum heads: Ambassador, Emperor, Pinstripe, Powerstroke and SilentStroke for toms, snare and bass drum. Australian stock, AUD inc. GST.',
    h1: 'Remo Drum Heads for Toms, Snare & Kick',
    intro: 'Refresh your kit with Remo drum heads in the common tom, snare and bass drum sizes, in clear, coated and mesh versions.',
    sections: [
      {
        heading: 'Which Remo drum heads should you choose?',
        paragraphs: [
          'Choose Ambassador for an open, ringing sound, Emperor for more attack and durability, and Pinstripe for a short, controlled tone. Ambassador is a single ply, while Emperor and Pinstripe use two. Heavy hitters usually prefer two plies, and jazz players usually prefer one.',
          'A [Remo Ambassador](/shop/drums-percussion/remo-ambassador-clear-8in-drum-head/) works on almost any drum, top or bottom. A [Remo Emperor](/shop/drums-percussion/remo-emperor-coated-10in-drum-head/) lasts longer on toms that take a lot of stick. The [Pinstripe](/shop/drums-percussion/remo-pinstripe-clear-10in-drum-head/) has a ring around the edge that cuts overtones. Clear Remo heads sound brighter, and coated ones sound warmer and work with brushes.',
        ],
      },
      {
        heading: 'What do you need for snare, kick and quiet practice?',
        paragraphs: [
          'Use a coated single ply on top of the snare and a thin Hazy head underneath. For the kick, a Powerstroke 3 has a built-in ring that reduces ring without extra padding. For quiet practice, SilentStroke mesh heads cut the volume while keeping a natural bounce.',
          'Remo Ambassador Coated is the usual choice for the batter side of a snare, with an [Ambassador Hazy](/shop/drums-percussion/remo-ambassador-hazy-13in-snare-side-drum-head/) on the other side. The [Powerstroke 3](/shop/drums-percussion/remo-powerstroke-3-clear-20in-bass-drum-head/) is made for bass drums, and [SilentStroke](/shop/drums-percussion/remo-silentstroke-10in-drum-head/) comes in kit sizes. Compare more Remo drum skins with other brands in [Drum Heads](/shop/drums-percussion/drum-heads/).',
        ],
      },
    ],
    faq: [
      { q: 'What size Remo drum heads do I need?', a: 'Measure across the shell, edge to edge, without the hoop. Common sizes are 10, 12, 14 and 16 inches for toms, 14 for snare and 20 or 22 for the kick.' },
      { q: 'How often should I change a Remo drum head?', a: 'Change it when it is dented, the coating has worn through, or it will not hold its tuning. Regular players often replace batter heads several times a year.' },
      { q: 'Do I need to replace the bottom heads too?', a: 'Less often. Resonant heads are not struck, so they last much longer, but old ones can make a drum sound dull.' },
      { q: 'Do Remo drum heads fit any brand of drum?', a: 'They fit most modern kits with standard sizes. Some vintage drums have unusual measurements, so measure first or ask us.' },
    ],
  },
};
