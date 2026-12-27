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

  paiste: {
    title: 'Paiste Cymbals: Packs, Crashes & Rides',
    description: 'Shop Paiste cymbals from PST3 packs to 2002, 900 Series, Masters and Signature. Genuine Australian stock with local warranty. AUD prices inc. GST.',
    h1: 'Paiste Cymbals, Packs & Gongs',
    intro: 'Choose Paiste cymbals one at a time, or start with a matched pack. The range covers hi-hats, crashes, rides, splashes, chinas and two deco gongs.',
    sections: [
      {
        heading: 'Which Paiste cymbals should you buy first?',
        paragraphs: [
          'Start with a pack if you own no cymbals. A Paiste cymbal pack gives you hi-hats, a crash and a ride made to work together, usually for less thought and effort than choosing singles. If you already have a set, replace the cymbal you hit most often first.',
          'The [PST3 Universal pack](/shop/drums-percussion/paiste-pst3-universal-cymbal-pack-14-16-20/) suits a first kit. A Paiste PST7 set such as the [Light / Session pack](/shop/drums-percussion/paiste-pst7-light-session-cymbal-pack-14-16-20/) is a step up for rehearsal and recording. Compare every Paiste cymbal set in [Cymbal Packs](/shop/drums-percussion/cymbal-packs/).',
        ],
      },
      {
        heading: 'How do the Paiste ranges differ?',
        paragraphs: [
          'They differ mainly in brightness, volume and how much detail you hear. The 900 Series and Paiste 2002 lines are strong choices for louder music. Masters and Formula 602 models lean towards a darker or more delicate response. Signature sits between them, with many weights to compare.',
          'A Paiste 900 Series crash, such as the [17-inch Heavy Crash](/shop/drums-percussion/paiste-17in-900-series-heavy-crash-cymbal/), cuts through guitars. The [2002 Power Crash](/shop/drums-percussion/paiste-18in-2002-power-crash/) is another loud option. See all [Paiste crash cymbals](/shop/drums-percussion/crash-cymbals/), [Paiste ride cymbals](/shop/drums-percussion/ride-cymbals/) and [Paiste hi hat cymbals](/shop/drums-percussion/hi-hat-cymbals/) beside other brands.',
        ],
      },
    ],
    faq: [
      { q: 'Are Paiste cymbals good for beginners?', a: 'Yes. The PST3 and PST5 packs are the simplest place to begin, because the sizes are already matched.' },
      { q: 'What sizes come in a Universal pack?', a: 'The PST3, PST5 and PST7 Universal sets use 14-inch hi-hats, a 16-inch crash and a 20-inch ride. Smaller packs contain fewer cymbals.' },
      { q: 'Should I choose a thin or heavy crash?', a: 'Thin crashes open quickly and suit lower volumes. Heavy crashes are louder and need a harder hit to speak.' },
      { q: 'How should I look after my cymbals?', a: 'Use felts and sleeves on every stand, leave the wing nut slightly loose, and wipe off fingerprints after playing.' },
    ],
  },

  'pearl-drums': {
    title: 'Pearl Drum Kit, Snare & Pedal Shop',
    description: 'Shop a Pearl drum kit, snare, double pedal, throne or stand. Roadshow to Masters Maple, genuine Australian stock. AUD prices inc. GST.',
    h1: 'Pearl Drum Kits, Snares, Pedals & Hardware',
    intro: 'Find a Pearl drum kit for a first lesson or a professional stage, then add the snare, pedal, throne and stands to finish it.',
    sections: [
      {
        heading: 'Which Pearl drum kit is right for you?',
        paragraphs: [
          'Choose by what you already own. A beginner needs a complete set with cymbals, stands and a pedal. An experienced player usually has those parts and only needs shells. Room size matters too, because a smaller bass drum is easier to fit, move and control at home.',
          'The Roadshow [22-inch Fusion Plus](/shop/drums-percussion/pearl-roadshow-22in-fusion-plus-drum-kit-w-cymbals-and-hardware-black/) is a complete Pearl drum set. The Pearl Midtown [4-piece](/shop/drums-percussion/pearl-midtown-4pc-drum-kit-w-hardware-pure-white/) is compact and includes hardware. The [Pearl Decade Maple drum kit](/shop/drums-percussion/pearl-decade-maple-5pc-fusion-drum-kit-shell-pack-gloss-deep-red-burst/) and Pearl [Masters Maple](/shop/drums-percussion/pearl-masters-maple-4-piece-shell-pack-kobalt-blue-fade-metallic/) are shell packs.',
        ],
      },
      {
        heading: 'Which Pearl snare and pedal should you add?',
        paragraphs: [
          'Match the snare to the sound you want and the pedal to how you play. Wood shells are usually warmer, while steel and brass are brighter and louder. A single pedal suits most styles. A double pedal lets both feet play the same bass drum, which many metal players need.',
          'For a Pearl snare drum with a clear metal sound, compare the [Primal Collective Steel](/shop/drums-percussion/pearl-primal-collective-14x5-5-steel-snare-drum/). The [Demonator P-932](/shop/drums-percussion/pearl-demonator-double-bass-drum-pedal-p-932/) is a simple Pearl double kick pedal. A Pearl Eliminator double pedal such as the [Mono Pro](/shop/drums-percussion/pearl-p-2502cx-eliminator-mono-pro-double-bass-drum-pedal/) gives you more to adjust.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Pearl drum kit come with cymbals?', a: 'Roadshow kits do. Shell packs do not, and they also leave out stands and pedals. Read the contents on each listing.' },
      { q: 'Is there a kit for children?', a: 'Yes. The [Roadshow Junior](/shop/drums-percussion/pearl-roadshow-junior-drum-kit-w-cymbals-jet-black/) is a smaller set with cymbals, sized for younger players.' },
      { q: 'Do you sell left-footed double pedals?', a: 'Yes. Left-footed versions of the Demonator and Eliminator Redline are listed in [Drum Pedals](/shop/drums-percussion/drum-pedals/).' },
      { q: 'Can I pay for a kit in instalments?', a: 'Pay in 4 is available on products from $400 AUD with no interest, subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  'audio-technica': {
    title: 'Audio Technica Microphone & Turntable Shop',
    description: 'Shop an Audio Technica microphone, M50x headphones or a turntable. Genuine Australian stock with local warranty and AUD prices inc. GST.',
    h1: 'Audio Technica Microphones, Headphones & Turntables',
    intro: 'Pick an Audio Technica microphone for a voice or instrument, headphones for monitoring, or a turntable for your records. All three ranges are here.',
    sections: [
      {
        heading: 'Which Audio Technica microphone should you choose?',
        paragraphs: [
          'Choose by your room and how you will connect it. A condenser captures more detail and suits a quiet space. A dynamic model picks up less of an untreated room. USB plugs straight into a computer, while XLR needs an interface or mixer but gives you more room to upgrade.',
          'The [Audio-Technica AT2020](/shop/streaming-podcasting/audio-technica-at2020-cardioid-condenser-microphone-black/) is a popular first condenser, and it needs phantom power. The [AT2020USB-X](/shop/streaming-podcasting/audio-technica-at2020usb-x-usb-microphone/) works without an interface. For speech in a normal room, try the dynamic [AT2040](/shop/streaming-podcasting/audio-technica-at2040-hypercardioid-dynamic-podcast-microphone/).',
        ],
      },
      {
        heading: 'Which headphones and turntables are worth comparing?',
        paragraphs: [
          'For headphones, decide between closed and open backs. Closed designs keep sound out of a microphone while you record. Open designs feel more spacious but leak. For turntables, decide between automatic play, which is simplest, and manual play, which gives you more control over the arm and cartridge.',
          'Popular closed Audio Technica headphones include the [Audio Technica ATH-M50x](/shop/music-audio/audio-technica-m50x-studio-headphones-black/) and the lower-cost [M20x](/shop/music-audio/audio-technica-m20x-studio-headphones-black/). The automatic [LP60X](/shop/dj-live-sound/audio-technica-lp60x-fully-automatic-belt-drive-stereo-turntable-black/) is an easy Audio Technica record player to live with. The direct-drive [LP120X](/shop/dj-live-sound/audio-technica-lp120xusb-direct-drive-turntable-w-usb-black/) is an Audio-Technica turntable with USB for copying records to a computer.',
        ],
      },
    ],
    faq: [
      { q: 'Does an Audio Technica microphone need phantom power?', a: 'XLR condensers such as the AT2020 do. Dynamic and USB models do not. Most audio interfaces have a phantom power switch, often marked 48V.' },
      { q: 'Can I replace an Audio Technica stylus myself?', a: 'On many cartridges, yes. The [VMN95E](/shop/dj-live-sound/audio-technica-vmn95e-stylus/) fits VM95 Series cartridges. Check your cartridge model before ordering.' },
      { q: 'Do these turntables need a phono preamp?', a: 'Some have one built in, so they can connect to powered speakers. Others need a phono input. Ask us if you are unsure about a model.' },
      { q: 'Are the M50x headphones wireless?', a: 'The standard M50x is wired. The [M50x BT2](/shop/music-audio/audio-technica-m50x-bt2-wireless-over-ear-headphones/) adds Bluetooth.' },
    ],
  },

  blackstar: {
    title: 'Blackstar Amps: Shop Guitar & Bass Amps',
    description: 'Shop Blackstar amps from the FLY 3 mini to HT valve combos, heads, cabs and Unity bass amps. Genuine Australian stock. AUD prices inc. GST.',
    h1: 'Blackstar Amps for Guitar & Bass',
    intro: 'Compare Blackstar amps for a desk, bedroom, rehearsal room or stage. The range runs from battery-powered minis to 100-watt heads.',
    sections: [
      {
        heading: 'Which Blackstar amps suit home practice?',
        paragraphs: [
          'Choose a small digital or battery model for home. These sound good at low volume, take headphones and often include effects, so you need fewer pedals. A valve amp can work at home too, but it tends to sound its best louder, and that may not suit your neighbours.',
          'The [Blackstar FLY 3](/shop/amps-effects/blackstar-fly-3-mini-guitar-amp/) is a Blackstar mini amp that runs on batteries. The [Blackstar Beam Mini](/shop/amps-effects/blackstar-beam-mini-portable-mini-guitar-amp-w-bluetooth/) adds Bluetooth. For one amp that covers many sounds, look at the [ID:CORE 10](/shop/amps-effects/blackstar-id-core-10-v4-stereo-guitar-amp/).',
        ],
      },
      {
        heading: 'What should you use for rehearsal and stage?',
        paragraphs: [
          'Use enough clean volume to keep up with your drummer. A 40 or 50-watt valve combo is plenty for many small venues, especially with a microphone in front of it. If you use a modeller, a powered speaker or a compact pedal-style amplifier may be easier to carry.',
          'The [HT Club 40](/shop/amps-effects/blackstar-ht-club-40-1x12-mkiii-guitar-amp-combo/) is a valve combo. The [Blackstar IDX](/shop/amps-effects/blackstar-idx-50-1x12-50w-digital-guitar-amp/) 50 is digital, and the [Blackstar IDX Floor 1](/shop/amps-effects/blackstar-idx-floor-1-multi-fx-unit/) puts effects at your feet. A [Blackstar Amped 1](/shop/amps-effects/blackstar-amped-1-100w-guitar-pedal-amplifier/) fits on a pedalboard. For modellers, compare the [Blackstar FRFR](/shop/amps-effects/blackstar-artist-frfr-standard-powered-cab-50w/) powered cab.',
        ],
      },
    ],
    faq: [
      { q: 'Are Blackstar amps valve or digital?', a: 'Both. HT, St. James and Series One models use valves. ID:CORE, IDX and Silverline models are digital. Try to compare both types at the volume you will really use.' },
      { q: 'Is there a Blackstar bass amp?', a: 'Yes. The Unity range includes combos from 30 to 500 watts, such as the [Unity 30](/shop/amps-effects/blackstar-unity-30w-1x8in-bass-combo-u-30/), plus a separate head and cabinets.' },
      { q: 'Does an amp head work without a cabinet?', a: 'You need a speaker cabinet that matches its impedance. Never run a valve head without a suitable load connected.' },
      { q: 'Is delivery free?', a: 'Orders over $500 ship free within Australia. See [shipping](/shipping/) for smaller and heavier items.' },
    ],
  },

  sigma: {
    title: 'Sigma Guitars & Lenses: Shop Online',
    description: 'Shop Sigma guitars, from dreadnoughts to travel models, plus Sigma Art, Sports and cine lenses. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Sigma Guitars & Sigma Lenses',
    intro: 'This page covers two separate makers that share a name: Sigma guitars for acoustic players, and Sigma lenses for photographers and film crews.',
    sections: [
      {
        heading: 'Which Sigma guitars should you compare?',
        paragraphs: [
          'Start with body shape, because it changes both comfort and volume. A dreadnought is full and loud, which suits strumming. A 000 or OM body is smaller and more even, which many fingerpickers prefer. Then decide whether you need a pickup for stage use or a solid top for tone.',
          'The [DM-1](/shop/guitars-basses/sigma-dm-1-1-series-dreadnought-acoustic-guitar/) is a simple Sigma acoustic guitar in the dreadnought shape. The [000ME](/shop/guitars-basses/sigma-000me-se-series-acoustic-electric-guitar/) has a smaller body and a pickup. For trips, look at the [TM-12](/shop/guitars-basses/sigma-tm-12-travel-guitar-w-bag/) with its bag. See more in [Acoustic Guitars](/shop/guitars-basses/acoustic-guitars/).',
        ],
      },
      {
        heading: 'Which Sigma lenses fit your camera?',
        paragraphs: [
          'Match the mount first, then the sensor size. The lenses here are mainly for Sony E and Leica L mounts, and one cannot be swapped for the other. DG lenses cover full-frame sensors. DC lenses are made for smaller APS-C sensors and will crop the image on full frame.',
          'Popular Sigma lenses for Sony include the compact [Sigma 18-50mm](/shop/photography/sigma-18-50mm-f-2-8-dc-dn-contemporary-lens-for-sony-e-mount/) f/2.8 for APS-C and the [Sigma 150-600mm](/shop/photography/sigma-150-600mm-f-5-6-3-dg-dn-os-sports-lens-for-sony-e/) for wildlife and sport. Among the Art primes, a [Sigma 35mm 1.4](/shop/photography/sigma-35mm-f-1-4-dg-dn-art-lens-for-sony-e-mount/) suits people in their surroundings, and the [Sigma 85mm 1.4](/shop/photography/sigma-85mm-f-1-4-dg-dn-art-lens-for-sony-e/) suits portraits.',
        ],
      },
    ],
    faq: [
      { q: 'Are Sigma guitars and Sigma lenses made by the same company?', a: 'No. They are separate businesses with the same name. We list both here because they share a brand name, so check the product type before you order.' },
      { q: 'Do any of the guitars suit left-handed players?', a: 'Yes. The [000MEL](/shop/guitars-basses/sigma-000mel-se-series-acoustic-electric-guitar-left-handed/) is a left-handed acoustic electric.' },
      { q: 'Will an L-mount lens fit a Sony camera?', a: 'No. Order the Sony E version. Contact us if you are not sure which mount your camera uses.' },
      { q: 'Do you have cinema lenses?', a: 'Yes. T1.5 primes and T2 zooms are in [Cinema Lenses](/shop/video/cinema-lenses/).' },
    ],
  },

  zoom: {
    title: 'Zoom Recorder, Mixer & Effects Shop',
    description: 'Shop a Zoom recorder for film, music or podcasts, plus LiveTrak mixers and multi-effects pedals. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Zoom Recorders, LiveTrak Mixers & Effects',
    intro: 'Choose a Zoom recorder for interviews, film sound, rehearsals or podcasts. You will also find LiveTrak mixers, interfaces and guitar effects here.',
    sections: [
      {
        heading: 'Which Zoom recorder do you need?',
        paragraphs: [
          'Count the microphones you want to connect. A small two-track model is enough for notes, practice or one voice. Choose more XLR inputs for several people or a film set. If levels change suddenly, 32-bit float recording is helpful, because loud peaks can usually be recovered later.',
          'The [H1essential](/shop/music-audio/zoom-h1essential-handy-recorder-fxr001e/) is the pocket option. The [Zoom H5 Handy Recorder](/shop/music-audio/zoom-h5-handy-portable-recorder/) takes swappable microphone capsules. In the Zoom H6 family, compare the [H6essential](/shop/music-audio/zoom-h6essential-6-track-32-bit-float-portable-audio-recorder/) and H6studio. For location sound, the [Zoom F6](/shop/music-audio/zoom-f6-multitrack-field-recorder/) is a compact field unit.',
        ],
      },
      {
        heading: 'What else does Zoom make for musicians and podcasters?',
        paragraphs: [
          'Zoom makes mixers that record, podcast consoles and guitar effects. A recording mixer saves each channel as its own track, so you can rebalance a show later. A podcast unit adds headphone outputs and sound pads. A multi-effects pedal gives a guitarist many sounds in one box.',
          'The [Zoom LiveTrak L6](/shop/music-audio/zoom-livetrak-l-6-portable-6-channel-digital-mixer-and-multitrack-recorder/) is a small mixer and recorder, while the larger Zoom LiveTrak [L-20](/shop/music-audio/zoom-livetrak-l-20-20-input-digital-mixer-and-multitrack-recorder/) handles a full band. The [PodTrak P4](/shop/music-audio/zoom-podtrak-p4-podcast-recorder/) is made for talk shows. For guitar, the [G1 FOUR](/shop/amps-effects/zoom-g1-four-guitar-multi-effects-pedal/) is an affordable Zoom multi effects pedal.',
        ],
      },
    ],
    faq: [
      { q: 'Can a Zoom recorder work as a USB microphone?', a: 'Many models can act as a USB microphone or audio interface. Confirm support for your computer or phone before you order.' },
      { q: 'Is a Zoom audio recorder better than a camera microphone?', a: 'Usually, because you can place it closer to the sound. You will need to sync the audio with your video while editing.' },
      { q: 'Are memory cards included?', a: 'Do not assume so. Check what is in the box and which card size and type your model accepts.' },
      { q: 'What does 32-bit float mean?', a: 'It is a recording format with a very wide range between quiet and loud. It reduces the need to set perfect levels, but microphone placement still matters.' },
    ],
  },

  hosa: {
    title: 'Hosa Cables, Adapters & Snakes Shop',
    description: 'Shop Hosa cables, adapters, patch leads and snakes for studio and stage. Genuine Australian stock sent from Melbourne. AUD prices inc. 10% GST.',
    h1: 'Hosa Cables, Adapters & Snakes',
    intro: 'Find Hosa cables for microphones, instruments, synths, mixers and patch bays, plus the small adapters that solve a last-minute connection problem.',
    sections: [
      {
        heading: 'Which Hosa cables do you need?',
        paragraphs: [
          'Look at the socket at each end, then check whether the connection is balanced. XLR and TRS plugs can carry a balanced signal, which helps reject noise over longer runs. TS and RCA plugs are unbalanced, so keep those runs short. Measure the path and allow a little slack.',
          'Common Hosa audio cables include the [HXS-003](/shop/cables-connectors/hosa-hxs-003-pro-xlr-to-1-4-cable-3ft/) for XLR to quarter-inch TRS and the [CMS-110](/shop/cables-connectors/hosa-cms-110-3-5-mini-to-1-4-cable-3m/) for headphone-size sockets. The [HGTR-015](/shop/cables-connectors/hosa-hgtr-015-pro-guitar-cable-15ft/) is a Hosa guitar cable with REAN jacks, and the [MID-305BK](/shop/cables-connectors/hosa-mid-305bk-midi-cable-5ft-black/) is a standard five-pin Hosa MIDI cable.',
        ],
      },
      {
        heading: 'When should you use a snake or patch cables?',
        paragraphs: [
          'Use a snake when several signals travel the same path. It keeps eight channels in one tidy bundle instead of eight loose leads. Use short patch cables between units in a rack or patch bay, where long leads would tangle. Label both ends before you install anything.',
          'The [CSS-803](/shop/cables-connectors/hosa-css-803-1-4-snake-cable-3m/) is an eight-channel Hosa cable snake with TRS plugs. [CSS-830](/shop/cables-connectors/hosa-css-830-1-4-patch-cables-1ft-8pk/) is a pack of eight Hosa balanced patch cables. To connect a compressor through one mixer socket, use a Hosa insert cable such as the [STP-202](/shop/cables-connectors/hosa-stp-202-1-4-insert-cable-2m/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Hosa cables balanced?', a: 'Some are. XLR and TRS versions can be balanced when both devices support it. TS and RCA versions are not.' },
      { q: 'Which Hosa adapters are useful to keep in a kit?', a: 'A [headphone adapter](/shop/cables-connectors/hosa-ghp-105-3-5mm-trs-to-1-4-trs-headphone-plug-adaptor/), an XLR to TRS adapter and a 3.5mm coupler solve many common problems.' },
      { q: 'What is the difference between TS and TRS?', a: 'TS has two contacts and carries one unbalanced signal. TRS has three, so it can carry balanced mono, stereo or an insert send and return.' },
      { q: 'How much is delivery?', a: 'Orders under $500 have a $15 freight charge within Australia. Orders over $500 ship free. See [shipping](/shipping/).' },
    ],
  },

  'kondor-blue': {
    title: 'Kondor Blue Cables: HDMI, SDI & D-Tap',
    description: 'Shop Kondor Blue cables for camera rigs: coiled HDMI, SDI, D-Tap, USB-C and mini XLR, plus handles and a cage. AUD prices inc. 10% GST.',
    h1: 'Kondor Blue Cables & Camera Accessories',
    intro: 'Tidy up your rig with Kondor Blue cables made for camera work, including short, coiled and right-angle versions in several colours.',
    sections: [
      {
        heading: 'Which Kondor Blue cables does your rig need?',
        paragraphs: [
          'List every link in your rig: picture, power, sound and data. Then check the exact socket on each device, because full, mini and micro HDMI look similar. Short or coiled leads keep weight close to the camera. Right-angle plugs stick out less, so they are less likely to be knocked.',
          'A Kondor Blue coiled HDMI cable such as the [30–60cm Raven Black](/shop/cables-connectors/kondor-blue-coiled-hdmi-cable-black-30-5-to-61cm/) stretches when a monitor moves. For a fixed run, choose a straight Kondor Blue HDMI cable like the [45cm red](/shop/cables-connectors/kondor-blue-ultra-high-speed-hdmi-cable-45cm-red/). Compare more in [Video Cables](/shop/cables-connectors/video-cables/).',
        ],
      },
      {
        heading: 'How do you power and connect accessories?',
        paragraphs: [
          'Use one large battery where you can, then split its power to each device. D-Tap outputs are common on V-mount and Gold Mount batteries. Check the voltage and current each accessory accepts before you connect it, because a plug that fits is not always a safe match.',
          'The [D-Tap splitter hub](/shop/cables-connectors/kondor-blue-male-d-tap-to-4-port-female-d-tap-splitter-hub-with-voltmeter-40cm/) turns one Kondor Blue D-Tap lead into four outputs. A [Kondor Blue USB C cable](/shop/cables-connectors/kondor-blue-usb-c-to-usb-c-high-speed-cable-for-ssd-recording-right-angle-30cm/) can link a camera to an SSD. For sound, a Kondor Blue XLR cable with a [mini XLR plug](/shop/cables-connectors/kondor-blue-mini-xlr-to-xlr-for-blackmagic-pocket-4k-6k-camera-blue-40cm/) suits Blackmagic Pocket cameras.',
        ],
      },
    ],
    faq: [
      { q: 'Are Kondor Blue cables suitable for 4K?', a: 'Many are, but the rating depends on the lead. Match the HDMI or SDI version to your resolution and frame rate.' },
      { q: 'Which Kondor Blue SDI cable handles 4K60?', a: 'Choose a [12G-SDI version](/shop/cables-connectors/kondor-blue-12g-sdi-cable-for-4k60-camera-monitors-and-transmitters-right-angle-56cm/). The 3G and 6G types are for lower data rates.' },
      { q: 'Do you stock a Kondor Blue cage?', a: 'Yes. The [full cage](/shop/video/kondor-blue-canon-r5-r6-full-cage/) is made for the Canon R5, R6 and R.' },
      { q: 'How long is a coiled lead?', a: 'Most product names give two figures. The first is the relaxed length and the second is the maximum stretch.' },
    ],
  },

  shure: {
    title: 'Shure Microphone, Wireless & In-Ear Shop',
    description: 'Shop a Shure microphone for stage, studio or podcast, plus wireless systems, in-ear monitors and headphones. Genuine stock, AUD prices inc. GST.',
    h1: 'Shure Microphones, Wireless Systems & In-Ears',
    intro: 'Choose a Shure microphone for singing, speech, instruments or streaming, then add the wireless system or in-ear monitors your setup needs.',
    sections: [
      {
        heading: 'Which Shure microphone is best for your voice?',
        paragraphs: [
          'For live singing, start with a handheld dynamic model, because it handles volume and rejects sound from the sides. For podcasts and broadcast, use a dynamic model on an arm, close to your mouth. For detailed studio vocals in a treated room, compare a condenser instead.',
          'The [Shure SM58 microphone](/shop/streaming-podcasting/shure-sm58-cardioid-dynamic-microphone/) is a familiar sight on stages. The [Shure SM58S mic](/shop/streaming-podcasting/shure-sm58s-vocal-microphone-with-on-off-switch/) adds an on/off switch. The [Shure SM7dB](/shop/streaming-podcasting/shure-sm7db-vocal-microphone-with-built-in-preamp/) has a built-in preamp, which helps if your interface has little gain. The [MV7+](/shop/music-audio/shure-mv7-podcast-xlr-usb-microphone-black/) connects by USB or XLR.',
        ],
      },
      {
        heading: 'How do you choose a Shure wireless system?',
        paragraphs: [
          'Decide what each person will wear or hold, then count the channels. Handheld suits singers and hosts. A lavalier or headset leaves the hands free. Check the frequency band against current Australian rules and other equipment at the venue before you buy, especially if you plan to add channels.',
          'The [BLX24 with SM58](/shop/music-audio/shure-blx24-handheld-wireless-system-with-sm58-mic-k14-614-638-mhz/) is a straightforward Shure wireless microphone set. The [GLXD24R+](/shop/music-audio/shure-glxd24r-dual-band-wireless-vocal-rack-system-with-sm58-microphone/) is a rack-mounted digital Shure wireless mic that works in the 2.4 and 5.8 GHz bands. See others in [Wireless Systems](/shop/music-audio/wireless-systems/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a Shure microphone need phantom power?', a: 'The SM58 and SM7B do not. The SM7dB needs it to run the built-in preamp, and condenser models need it too. Wireless and USB models do not.' },
      { q: 'What is the difference between the SM7B and SM7dB?', a: 'The SM7dB adds a preamp inside the body, with a bypass. The SM7B needs more gain from your interface or mixer.' },
      { q: 'Which Shure headphones are for mixing?', a: 'The closed-back [SRH840A](/shop/music-audio/shure-srh840a-professional-studio-headphones/) and [SRH440A](/shop/music-audio/shure-srh440a-professional-studio-headphones/) are both studio models.' },
      { q: 'Do you sell in-ear monitors?', a: 'Yes. The [SE215](/shop/dj-live-sound/shure-se215-sound-isolating-earphones-clear-shrse215-cl/) is a common starting point. The PSM300 is a wireless stage system.' },
    ],
  },

  taylor: {
    title: 'Taylor Guitars: Shop Acoustic & GS Mini',
    description: 'Shop Taylor guitars: GS Mini, Baby Taylor, Academy, 200 Series and Next Generation models. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Taylor Guitars: Acoustic & Acoustic Electric',
    intro: 'Compare Taylor guitars by size, wood and electronics, from travel-friendly minis to full-size models with solid wood and a case.',
    sections: [
      {
        heading: 'Which Taylor guitars suit a first purchase?',
        paragraphs: [
          'Begin with size and comfort. A smaller body is easier to hold and carry, while a full-size guitar gives more volume and bass. Then decide whether you need a pickup. If you may play on stage, choose a model with electronics now, because adding them later costs extra.',
          'The Taylor GS Mini acoustic is a favourite small guitar. Compare the [Sapele](/shop/guitars-basses/taylor-gs-mini-sapele-acoustic-guitar-w-hard-bag-sapele/) version with the [Taylor GS Mini-e Mahogany](/shop/guitars-basses/taylor-gs-mini-e-mahogany-acoustic-electric-guitar-w-hard-bag/), which has a pickup. For a full-size Taylor acoustic guitar, start with the [Academy 10E](/shop/guitars-basses/taylor-academy-10e-acoustic-electric-guitar-w-bag/).',
        ],
      },
      {
        heading: 'What do the model numbers mean?',
        paragraphs: [
          'The number and letters describe the guitar. The first digit usually shows the series, and the last digit points to the body shape. The letter C means a cutaway for reaching high frets. The letter E means electronics, so you can plug into an amplifier or PA.',
          'The [Taylor 214ce Plus](/shop/guitars-basses/taylor-214ce-plus-acoustic-electric-guitar-w-aerocase-natural/), for example, is a cutaway Taylor acoustic electric guitar from the 200 Series. The [Next Generation 314ce](/shop/guitars-basses/taylor-next-generation-314ce-acoustic-electric-guitar/) is a step up. If you want nylon strings, the [Taylor Academy 12E-N](/shop/guitars-basses/taylor-academy-12e-n-nylon-electric-guitar-w-bag/) is a modern take on a classical guitar.',
        ],
      },
    ],
    faq: [
      { q: 'Do Taylor guitars come with a case?', a: 'Most listings include a gig bag, hard bag, AeroCase or case. The type depends on the model, so check the product name.' },
      { q: 'Is the GS Mini only for children?', a: 'No. Adults use it for travel, couch playing and stage work. The Baby Taylor is smaller again.' },
      { q: 'Is there a Taylor classical guitar?', a: 'Not in the traditional sense, but three nylon-string models are listed. They have pickups and narrower necks than many classical guitars.' },
      { q: 'How should I store a solid-wood guitar?', a: 'Keep it in its case, away from heat and direct sun. Avoid very dry or damp rooms, and use a humidity pack if needed.' },
    ],
  },

  hollyland: {
    title: 'Hollyland Solidcom, Lark & Pyro Shop',
    description: 'Shop Hollyland Solidcom intercoms, Lark wireless mics and Pyro video links. Genuine Australian stock with local warranty. AUD prices inc. GST.',
    h1: 'Hollyland Solidcom Intercoms, Lark Mics & Video',
    intro: 'Keep a crew talking with a Hollyland Solidcom headset system, record clear speech with a Lark kit, or send pictures to a monitor without a cable.',
    sections: [
      {
        heading: 'Which Hollyland Solidcom system should you choose?',
        paragraphs: [
          'Count the people who need to talk, then add a spare if you can. The number and S in each name show how many headsets are included. The SE models are the simpler choice for small teams. The C1 Pro adds stronger noise cancelling for loud venues.',
          'Compare the [SE Pro 2S](/shop/radio-security/hollyland-solidcom-se-pro-2s-2-person-full-duplex-single-ear-headset-intercom-sy/) for two people with the [C1 Pro-4S](/shop/radio-security/hollyland-solidcom-c1-pro-4s-full-duplex-enc-wireless-intercom-system-with-4-hea/) for four. Every Hollyland headset in these kits is full duplex, so people can speak at the same time. See them all in [Crew Intercom](/shop/radio-security/crew-intercom/).',
        ],
      },
      {
        heading: 'What else should creators and crews look at?',
        paragraphs: [
          'Look at Lark for sound and Pyro or Mars for picture. A Lark kit clips to the speaker and sends audio to a camera, phone or computer. A Pyro or Mars set sends HDMI or SDI video to a monitor, so a director or client can watch from elsewhere.',
          'Popular Hollyland mics include the low-cost [Hollyland Lark A1](/shop/mobile/hollyland-lark-a1-duo-2-person-wireless-microphone-system-with-usb-c-connector-f/). The [Hollyland Lark M2 wireless microphone](/shop/mobile/hollyland-lark-m2-ultimate-combo-kit-suits-cameras-android-and-apple-ios/) combo suits cameras and phones. For streaming, compare the [Hollyland Lyra](/shop/streaming-podcasting/hollyland-lyra-4k-streaming-web-camera/) webcam with the [Hollyland Astra P1](/shop/streaming-podcasting/hollyland-astra-p1-uhd-4k-ndi-ptz-camera-with-30x-optical-zoom/) PTZ camera.',
        ],
      },
    ],
    faq: [
      { q: 'Can I add headsets to a Hollyland Solidcom kit?', a: 'Often, but there is a limit for each model, and ranges do not all mix. Check compatibility, or [contact us](/contact/) with your kit name.' },
      { q: 'Does the Lark A1 work with an iPhone?', a: 'Choose a version with the right connector. USB-C suits newer iPhones, and the [Combo](/shop/mobile/hollyland-lark-a1-combo-2-person-wireless-microphone-system-with-usb-c-and-light/) also includes Lightning.' },
      { q: 'What is the Hollyland Mars 4K for?', a: 'The [Mars 4K](/shop/video/hollyland-mars-4k/) sends camera video to a receiver or a compatible mobile device for monitoring.' },
      { q: 'Will I get the full wireless range?', a: 'Quoted ranges assume a clear line of sight. Walls, crowds and other wireless gear reduce them, so test at your venue.' },
    ],
  },

  aputure: {
    title: 'Aputure Lighting: STORM, MC & Amaran',
    description: 'Shop Aputure lighting: STORM and Light Storm LEDs, MC pocket lights, amaran panels, softboxes and lenses. Genuine stock, AUD prices inc. GST.',
    h1: 'Aputure Lighting for Film, Photo & Studio',
    intro: 'Build a set with Aputure lighting, from a pocket MC to a high-output STORM, then shape it with domes, lanterns, fresnels and spotlight lenses.',
    sections: [
      {
        heading: 'Which Aputure lighting should you start with?',
        paragraphs: [
          'Start with one strong key light and a large softbox. That pairing covers interviews, products and portraits. Add a small colour light for the background later. Choose bi-colour if you only need warm to cool white, or full colour if you want saturated looks as well.',
          'The [Aputure 60x](/shop/lighting-studio/aputure-light-storm-60x-bi-color-led-light/) is a compact bi-colour light. The [Aputure STORM 80c](/shop/lighting-studio/aputure-storm-80c-blair-cg-led-monolight/) adds full colour. The small [Aputure MC](/shop/lighting-studio/aputure-mc-rgbww-led-light/) hides behind props. If you are watching your budget, the Aputure amaran family is the place to look, such as the [Ace 25x](/shop/lighting-studio/aputure-amaran-ace-25x-charcoal-bi-colour-led-light-kit/).',
        ],
      },
      {
        heading: 'How much power do you need on location?',
        paragraphs: [
          'You need more output for daylight, large rooms and thick diffusion. Indoors, a smaller light close to the subject is often enough. Before you choose a very powerful model, check the circuit at your location, the weight your stand can hold and whether you need battery power.',
          'The [Aputure STORM 400x](/shop/lighting-studio/aputure-storm-400x-led-light-with-v-mount/) has a V-mount option, so it can work away from mains power. The [Aputure 1200x](/shop/lighting-studio/aputure-storm-1200x-bi-colour-led-monolight/) is for bigger sets. Soften either with an [Aputure Light Dome](/shop/lighting-studio/aputure-light-dome-150-softbox/) for one direction, or an [Aputure Lantern](/shop/lighting-studio/aputure-lantern-90-softbox-90cm/) to spread light around a room.',
        ],
      },
    ],
    faq: [
      { q: 'Is amaran the same as Aputure lighting?', a: 'Amaran is a sister range from the same company. It is aimed at creators who want simpler, lower-cost lights.' },
      { q: 'What do the letters x, c and d mean?', a: 'An x usually means bi-colour, c means full colour and d means daylight only. Names can vary, so ask if you are unsure.' },
      { q: 'Will other brands’ softboxes fit?', a: 'Many of these lights use a Bowens mount, so Bowens modifiers often fit. Small and very large models can use a different mount.' },
      { q: 'Can I control the lights by phone?', a: 'Many models work with the Sidus Link app. Ask us to confirm a model before you order if app control is essential.' },
    ],
  },

  meinl: {
    title: 'Meinl Cymbals & Percussion Shop',
    description: 'Shop Meinl cymbals including Byzance, Pure Alloy and Classics Custom, plus sticks and hand percussion. Genuine stock, AUD prices inc. GST.',
    h1: 'Meinl Cymbals, Sticks & Percussion',
    intro: 'Explore Meinl cymbals for jazz, rock, metal and studio work, along with drumsticks, tongue drums and hand percussion from the same maker.',
    sections: [
      {
        heading: 'How do you choose between Meinl cymbals?',
        paragraphs: [
          'Decide how bright and how loud you want them. Brilliant finishes tend to sound brighter. Traditional, Dark and Vintage finishes are usually drier or darker. Thin models respond quickly to a light touch, while heavier ones project more. Listen to recordings of the exact size before you decide.',
          'Meinl Byzance is the largest group here, with Brilliant, Jazz, Vintage, Dual and Traditional versions. Classics Custom Dark and Pure Alloy are worth comparing as well. If you want one Meinl cymbal to change your sound, start with the ride, because you hear it in most songs.',
        ],
      },
      {
        heading: 'Which Meinl crash, ride and hi-hats work together?',
        paragraphs: [
          'Keep to one series if you want an even blend, or mix finishes for contrast. A common starting set is 14-inch hi-hats, crashes around 16 and 18 inches, and a 20 or 22-inch ride. Your music and your room matter more than any fixed recipe.',
          'For a darker set, pair the [Classics Custom Dark 16-inch crash](/shop/drums-percussion/meinl-classics-custom-dark-16in-crash/) with the matching [20-inch ride](/shop/drums-percussion/meinl-classics-custom-dark-20in-ride/) and [14-inch hi-hats](/shop/drums-percussion/meinl-classics-custom-dark-14in-hi-hats/). For jazz, a Meinl crash cymbal from the [Byzance Jazz](/shop/drums-percussion/meinl-byzance-jazz-extra-thin-16in-crash/) line opens softly. Compare Meinl hi hat cymbals with other brands in [Hi-Hat Cymbals](/shop/drums-percussion/hi-hat-cymbals/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Meinl cymbals suitable for metal?', a: 'Yes. Many players choose Brilliant or Classics Custom Dark models. Pick medium or heavier weights if you need more volume.' },
      { q: 'Does Meinl make percussion too?', a: 'Yes. You can browse shakers, timbales, congas and [steel tongue drums](/shop/drums-percussion/meinl-se-mini-steel-tongue-drum-a-major-navy-blue/) in this range.' },
      { q: 'Do you sell a Meinl cajon?', a: 'We currently list cajon brushes, not the cajon itself. See [Hand & Orchestral Percussion](/shop/drums-percussion/hand-orchestral-percussion/) for other options.' },
      { q: 'Can I buy Meinl Australia wide?', a: 'Yes. We ship from Melbourne to every state and territory, and orders over $500 ship free.' },
    ],
  },

  martin: {
    title: 'Martin Guitars & Strings: Shop Online',
    description: 'Shop Martin guitars from Little Martin and X Series to Road and Standard Series, plus acoustic strings. Genuine stock, AUD prices inc. GST.',
    h1: 'Martin Guitars & Acoustic Strings',
    intro: 'Compare Martin guitars for travel, home and stage, from the Little Martin to the D-28, and pick up a fresh set of strings while you are here.',
    sections: [
      {
        heading: 'Which Martin guitars should you compare first?',
        paragraphs: [
          'Set your budget, then compare body shapes within it. The X Series is the most affordable full-size group and copes well with everyday use. The Road Series is made with performing in mind and includes electronics. The Standard Series holds the classic D-18 and D-28 models.',
          'In the Martin X Series, look at the [000-X2E](/shop/guitars-basses/martin-x-series-000-x2e-brazilian-acoustic-electric-guitar/). From the Martin guitar Road Series, compare the [SC-10E](/shop/guitars-basses/martin-sc-10e-road-series-acoustic-electric-guitar-sapele/), which has a deep cutaway. For a traditional Martin acoustic guitar, consider the [D-28 Satin](/shop/guitars-basses/martin-d-28-satin-acoustic-guitar-w-case/) with its case.',
        ],
      },
      {
        heading: 'Is a small Martin guitar a good choice?',
        paragraphs: [
          'Yes, if you travel, have smaller hands or want something relaxed for the couch. A short scale is easier to fret, and the body takes up less space. You give up some volume and bass compared with a full dreadnought, so try to compare recordings of both sizes.',
          'The [Martin LX1](/shop/guitars-basses/martin-lx1-little-martin-acoustic-guitar-w-gigbag/) travel guitar is the best-known small model, and the [LX1E](/shop/guitars-basses/martin-lx1e-little-martin-acoustic-electric-guitar-w-gigbag/) adds a pickup. A Martin Dreadnought Junior guitar such as the [D-JRE](/shop/guitars-basses/martin-junior-series-d-jre-travel-dreadnought-acoustic-electric-guitar/) is larger and fuller, but still easy to carry. See every Martin travel guitar in [Travel & Mini Guitars](/shop/guitars-basses/travel-mini-guitars/).',
        ],
      },
    ],
    faq: [
      { q: 'Do Martin guitars include a case?', a: 'Most include either a gig bag, a soft case or a hard case. The product name or description shows which one.' },
      { q: 'What is the difference between 000 and D bodies?', a: 'A 000 is smaller with a narrower waist and an even sound. A D, or dreadnought, is larger with more bass and volume.' },
      { q: 'Which strings should I use?', a: 'Check the gauge your guitar was set up for. Light and medium sets are in [Strings & Guitar Accessories](/shop/guitars-basses/strings-guitar-accessories/).' },
      { q: 'Can I pay for a guitar over time?', a: 'Pay in 4 is available on products from $400 AUD with no interest, subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  nanlite: {
    title: 'Nanlite Forza, PavoTube & LED Panel Shop',
    description: 'Shop Nanlite Forza monolights, PavoTube tubes, PavoSlim panels and softboxes for film and photo. Genuine stock, AUD prices inc. 10% GST.',
    h1: 'Nanlite Forza Lights, PavoTubes & Panels',
    intro: 'Light interviews, products and film sets with a Nanlite Forza spotlight, a colour tube or a slim panel, and shape the result with a softbox.',
    sections: [
      {
        heading: 'Which Nanlite Forza light should you buy?',
        paragraphs: [
          'Choose by output first and colour second. A 60-watt model is easy to carry and works well close to a person. A 300 or 500-watt model suits larger rooms and thicker diffusion. In the name, B means bi-colour, C means full colour, and no letter usually means daylight.',
          'The [Nanlite Forza 60B](/shop/lighting-studio/nanlite-forza-60b-ii-bi-colour-led-light/) II is the travel-friendly choice. The [Forza 300B II](/shop/lighting-studio/nanlite-forza-300b-ii-bi-colour-led-monolight/) sits in the middle, and the [Nanlite Forza 500](/shop/lighting-studio/nanlite-forza-500-led-ii-monolight-5600k-led-light/) II gives more output. If you want fewer extras, the [Nanlite FS-300B](/shop/lighting-studio/nanlite-fs-300b-led-bi-colour-monolight/) is a simpler studio light.',
        ],
      },
      {
        heading: 'When are tubes and panels a better choice?',
        paragraphs: [
          'Choose a tube when the light may appear in shot, or when you need a thin strip of colour. Choose a panel when you want soft light without fitting a separate softbox. Both are quick to set up in small rooms, although neither throws light as far as a spotlight.',
          'The [Nanlite PavoTube II 6C](/shop/lighting-studio/nanlite-pavotube-ii-6c-2-light-kit/) kit gives you two short tubes. The [Nanlite PavoTube II 30X](/shop/lighting-studio/nanlite-pavotube-ii-30x-4ft-rgbw-led-tube/) is four feet long. For a thin panel, compare the [Nanlite PavoSlim](/shop/lighting-studio/nanlite-pavoslim-60c-rgb-led-panel/) 60C. A Nanlite 120 softbox such as the [Para 120](/shop/lighting-studio/nanlite-para-120-quick-open-softbox-with-bowens-mount-47in/) suits spotlights with a Bowens mount.',
        ],
      },
    ],
    faq: [
      { q: 'Does the Nanlite Forza use a Bowens mount?', a: 'Larger models do. The Forza 60 uses a smaller mount and needs an adaptor, which some kits include.' },
      { q: 'Can these lights run on batteries?', a: 'Some can, with the correct handle or plate. Batteries may be sold separately, so ask us which type fits your light.' },
      { q: 'What is the difference between Forza and FS lights?', a: 'Forza models are aimed at location work, with options such as battery power. FS models are designed mainly for studio use on mains power.' },
      { q: 'Do you ship Nanlite Australia wide?', a: 'Yes. Orders leave from Melbourne, and orders over $500 ship free. See [shipping](/shipping/) for details.' },
    ],
  },

  dw: {
    title: 'DW Drums, Pedals & Hardware Shop',
    description: 'Shop DW drums, snares, 5000 and 9000 pedals, stands and thrones. Genuine Australian stock with local warranty and AUD prices inc. 10% GST.',
    h1: 'DW Drums, Pedals & Hardware',
    intro: 'Browse DW drums for stage and studio, from Design Series shell packs to Collectors Series snares, plus pedals, stands, thrones and DWe electronic kits.',
    sections: [
      {
        heading: 'Which DW drums should you choose?',
        paragraphs: [
          'Choose the series by budget and how much choice you want. Design Series is the simplest way into a DW drum kit. Performance Series snares sit in the middle. Collectors Series is the premium line, with more shell and finish options. Most kits here are shell packs, so plan for hardware.',
          'The [DW Design Series 4-piece](/shop/drums-percussion/dw-design-series-4pc-drum-kit-shell-pack-cherry-red-10-12-16-22/) covers most gigs, and the [Mini-Pro](/shop/drums-percussion/dw-design-series-mini-pro-4pc-drum-kit-shell-pack-black-satin/) is easier to transport. The [DW Collectors Series 5-piece](/shop/drums-percussion/dw-collectors-series-5pc-drum-kit-w-tom-mounts-broken-glass/) is a statement kit. For one new voice, compare the [Performance Series steel snare](/shop/drums-percussion/dw-performance-series-14in-x-5-5in-steel-snare-drum/).',
        ],
      },
      {
        heading: 'How do DW pedals compare?',
        paragraphs: [
          'The number shows where each pedal sits in the range. The 2000 and 3000 are lower-cost choices for practice and regular playing. The 5000 is the long-running standard. The 9000 has more adjustment, and the MDD2 is a machined direct-drive design for players who want a very quick response.',
          'The [DW 5000 double pedal](/shop/drums-percussion/dw-5000-double-bass-drum-pedal/) suits most heavy styles. The [DW 9000 double pedal](/shop/drums-percussion/dw-9000-series-double-bass-drum-pedal/) lets you tune the feel in more detail. If you are upgrading from an entry-level kit, the [3000 single](/shop/drums-percussion/dw-3000-double-chain-single-bass-drum-pedal-dwcp3000a/) is a sensible first step.',
        ],
      },
    ],
    faq: [
      { q: 'Do DW drums come with stands and cymbals?', a: 'Shell packs do not. Some DWe electronic packs include cymbals and hardware, so read the full product name.' },
      { q: 'What is a DWe kit?', a: 'It is a DW kit that can be played with electronic sounds through a V51 module. The product name shows whether cymbals and hardware are included.' },
      { q: 'Does PDP belong to DW?', a: 'Yes. PDP is the more affordable sister brand. See other options in [Snare Drums](/shop/drums-percussion/snare-drums/).' },
      { q: 'Can I get DW drums Australia wide?', a: 'Yes. We ship nationally from Melbourne, and orders over $500 ship free.' },
    ],
  },

  fender: {
    title: 'Fender Guitars, Basses & Amps Shop',
    description: 'Shop Fender guitars, Precision basses, Mustang and Rumble amps, pedals and strings. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'Fender Guitars, Basses & Amps',
    intro: 'See Fender guitars and basses beside the amps, pedals and strings that go with them. Acoustics and amplifiers make up most of this range.',
    sections: [
      {
        heading: 'Which Fender guitars are in the range?',
        paragraphs: [
          'Most are acoustics, with a smaller choice of electrics and basses. Beginners often start with the CD-60 family, while the California models offer brighter colours and different body shapes. If you want an electric or a bass, look at the Player II models, which keep the classic Fender outlines.',
          'The [CD-60S](/shop/guitars-basses/fender-cd-60s-acoustic-guitar-natural/) is an easy first Fender acoustic guitar. The [Player II](/shop/guitars-basses/fender-player-ii-stratocaster-maple-fingerboard-black/) Fender Stratocaster is the Fender electric guitar to compare. For low notes, a [Player II](/shop/guitars-basses/fender-75th-anniversary-player-ii-precision-bass-maple-fingerboard-candy-apple-r/) Fender Precision Bass works in almost any style.',
        ],
      },
      {
        heading: 'Which Fender amp should you pair with it?',
        paragraphs: [
          'Pick a digital amp for practice and variety, or a valve amp for touch and stage volume. Mustang and Champion models include several sounds and suit most homes. A valve combo reacts more to how hard you play, but it is heavier, louder and needs new valves from time to time.',
          'Among smaller Fender amps, the [Mustang LT25](/shop/amps-effects/fender-mustang-lt25-guitar-amplifier/) is simple to use. The [Fender Blues Junior](/shop/amps-effects/fender-blues-junior-iv-15w-guitar-amp-combo/) is a 15-watt valve combo that takes pedals well. For a Fender bass, choose a proper bass amp such as the [Rumble 25](/shop/amps-effects/fender-rumble-25-v3-1x8in-bass-combo/) or [Rumble 100](/shop/amps-effects/fender-rumble-100-v3-1x12in-bass-combo/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Fender guitars good for beginners?', a: 'Yes. The CD-60S is a comfortable steel-string acoustic at the lower end of the range. You will also need a tuner and spare strings.' },
      { q: 'Do you stock left-handed models?', a: 'Yes. The [CD-60S LH](/shop/guitars-basses/fender-cd-60s-lh-dreadnought-acoustic-natural-wn-left-handed/) is a left-handed acoustic. Choice changes, so ask us about electrics.' },
      { q: 'Can I play a bass through a guitar amp?', a: 'Only at low volume, and with care. Low notes can damage a small guitar speaker, so a bass amp is the safer choice.' },
      { q: 'Is the Acoustasonic electric or acoustic?', a: 'It is a hybrid. The [Acoustasonic Player Telecaster](/shop/guitars-basses/fender-acoustasonic-player-telecaster-w-gigbag-shadow-burst-rw/) has a hollow body and blends acoustic and electric sounds.' },
    ],
  },

  marshall: {
    title: 'Marshall Amplifiers, Heads & Cabs Shop',
    description: 'Shop Marshall amplifiers: DSL, Origin, CODE, JCM800, Studio heads, combos and cabinets. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'Marshall Amplifiers: Combos, Heads & Cabinets',
    intro: 'Compare Marshall amplifiers for home, studio and stage, from small digital combos to vintage reissue heads and 4x12 cabinets.',
    sections: [
      {
        heading: 'Which Marshall amplifiers suit you best?',
        paragraphs: [
          'Match the power and features to where you play. CODE and MG combos include effects and suit practice. DSL models give you valve clean and high-gain sounds in one amp. Origin is simpler and takes pedals well. Vintage reissues are for players who want one classic sound and plenty of volume.',
          'For home, look at the [MG15GFX](/shop/amps-effects/marshall-mg15gfx-guitar-amplifier-w-effects/). The [Marshall DSL 40C](/shop/amps-effects/marshall-dsl40c-1x12in-guitar-amp-combo/) is a flexible valve-driven Marshall guitar amp for rehearsals and gigs. A [Marshall Origin 20C](/shop/amps-effects/marshall-origin-20c-1x10-guitar-amp-combo/) is a good base if your sound comes from pedals.',
        ],
      },
      {
        heading: 'Can you get a classic Marshall sound at lower volume?',
        paragraphs: [
          'Yes. The Studio models take well-known circuits and reduce the power to 20 watts, with a lower setting as well. They are still loud for a bedroom, but far easier to manage than a 100-watt head. Studio Classic follows the JCM800, and Studio Vintage follows the older Plexi style.',
          'Compare the [Studio Classic SC20C](/shop/amps-effects/marshall-studio-classic-sc20c-1x10in-guitar-amp/) and [Marshall Studio Vintage SV20C](/shop/amps-effects/marshall-studio-vintage-sv20c-1x10in-guitar-amp-combo/) combos. If you want the full-size version, the [Marshall JCM 800](/shop/amps-effects/marshall-jcm800-2203-vintage-re-issue-guitar-amp-head/) 2203 reissue is here too. Find a matching cabinet in [Guitar Speaker Cabinets](/shop/amps-effects/guitar-speaker-cabinets/).',
        ],
      },
    ],
    faq: [
      { q: 'Are all Marshall amplifiers valve powered?', a: 'No. CODE is digital and MG is solid state. DSL, Origin, Studio, JVM and the vintage reissues use valves.' },
      { q: 'Do I need a cabinet with a Marshall head?', a: 'Yes. Connect a speaker cabinet with the correct impedance before you switch it on. Running a valve head without a load can damage it.' },
      { q: 'Do you sell Marshall Bluetooth speakers?', a: 'Not at the moment. This range covers guitar and acoustic amps, cabinets and pedals.' },
      { q: 'Are Marshall amps the same brand as Marshall Electronics?', a: 'No. Marshall Electronics is a separate company that makes compact video cameras and lenses. A few of its products appear on this page because of the shared name.' },
    ],
  },

  pelican: {
    title: 'Pelican Cases: Hard, Air & Wheeled',
    description: 'Shop Pelican cases for cameras, audio, laptops and tools. Foam, dividers, Air and wheeled models. Genuine stock, AUD prices inc. 10% GST.',
    h1: 'Pelican Cases for Camera, Audio & Travel',
    intro: 'Protect valuable equipment with Pelican cases in sizes from a pocket micro case to a wheeled transport case, with foam, dividers or an empty shell.',
    sections: [
      {
        heading: 'Which Pelican cases fit your equipment?',
        paragraphs: [
          'Measure your equipment first, then compare it with the interior size, not the outside size. Leave room for foam or dividers on every side. Think about weight as well, because a full hard case can be difficult to lift. Wheels help once you carry more than a few items.',
          'A small Pelican box such as the [1200](/shop/cases-bags/pelican-1200-case-with-foam-black/) suits meters, drives and microphones. The [Pelican 1450](/shop/cases-bags/pelican-1450-case-with-padded-dividers/) holds a camera body and a few lenses. For heavier kits, choose a Pelican case with wheels from [Wheeled Cases](/shop/cases-bags/wheeled-cases/).',
        ],
      },
      {
        heading: 'Should you choose a standard or Air model?',
        paragraphs: [
          'Choose Air if weight matters, for example when you fly often. The Air series uses a lighter shell than the original Protector models while still sealing against dust and water. Choose a standard Pelican hard case if you want the traditional heavy-duty shell and do not mind the extra weight.',
          'The [Pelican 1510 case](/shop/cases-bags/pelican-1510-case-black-with-trekpak-dividers/) is a wheeled carry-on size with a TrekPak layout. The [1535 Air](/shop/cases-bags/pelican-1535-air-carry-on-case-with-padded-dividers-in-black/) is a lighter Pelican Air case of a similar size. For check-in, compare the [1615 Air](/shop/cases-bags/pelican-1615-air-case-with-foam-in-black/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Pelican cases waterproof?', a: 'Most are built to be watertight when closed correctly, but ratings differ by model. Keep the seal clean and free of grit.' },
      { q: 'Should I choose foam or dividers?', a: 'Foam holds one fixed set of gear firmly. Padded or TrekPak dividers are better if your kit changes, and they suit a Pelican camera case well.' },
      { q: 'Can I take one on a plane?', a: 'The 1510 and 1535 Air are made as carry-on sizes. Airlines set their own size and weight limits, so check before you fly.' },
      { q: 'Can I return a case if the foam is cut?', a: 'Change-of-mind returns only cover unopened products, so confirm the size before you open the box. Faulty items are a separate matter. See [returns](/returns/).' },
    ],
  },

  mxr: {
    title: 'MXR Pedals: Phase 90, Carbon Copy & More',
    description: 'Shop MXR pedals: Phase 90, Carbon Copy, Dyna Comp, 10-band EQ, distortion and bass effects. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'MXR Pedals for Guitar & Bass',
    intro: 'Compare MXR pedals by the job they do: phasers, chorus, delay, overdrive, distortion, fuzz, compression and EQ for guitar and bass.',
    sections: [
      {
        heading: 'Which MXR pedals should you try first?',
        paragraphs: [
          'Start with the sound you are missing. A phaser or chorus adds movement. A delay adds space. An overdrive or distortion adds grit, and a compressor evens out your playing. Most MXR guitar effects have only a few knobs, so they are quick to learn and easy to set on stage.',
          'The [MXR Phase 90 pedal](/shop/amps-effects/mxr-phase-90-phaser-pedal/) has a single speed knob. The [MXR Carbon Copy](/shop/amps-effects/mxr-carbon-copy-analog-delay-pedal/) is an MXR delay pedal with a warm analogue tone. For a gentle shimmer, try the [MXR Analog Chorus](/shop/amps-effects/mxr-analog-chorus-pedal/).',
        ],
      },
      {
        heading: 'How should you order and power them?',
        paragraphs: [
          'A common order is compressor, drive, modulation, then delay and reverb. It is a starting point, not a rule, so move things around and listen. For power, use a supply with isolated outputs, and match the voltage, current and plug polarity printed on each pedal.',
          'Put a [Dyna Comp](/shop/amps-effects/mxr-dyna-comp-compressor-pedal/) near the front, followed by a drive such as the [GT-OD](/shop/amps-effects/mxr-gt-od-overdrive-pedal/). An MXR ten band EQ like the [M1085](/shop/amps-effects/mxr-m1085-10-band-graphic-eq-pedal/) can shape your tone or lift a solo. Finish with an [MXR Reverb](/shop/amps-effects/mxr-reverb-pedal-m300/).',
        ],
      },
    ],
    faq: [
      { q: 'Do MXR pedals come with a power supply?', a: 'Usually not. Many run from a standard 9-volt pedal supply, but some differ. See [Pedal Power, Boards & Cables](/shop/amps-effects/pedal-power-boards-cables/).' },
      { q: 'Can I use them with a bass?', a: 'Yes, but some guitar pedals reduce low notes. Bass versions such as the [Bass Octave Deluxe](/shop/amps-effects/mxr-bass-octave-deluxe-pedal/) are designed for the job.' },
      { q: 'What is the difference between the Carbon Copy versions?', a: 'The MINI saves space, and the [Deluxe](/shop/amps-effects/mxr-carbon-copy-deluxe-analog-delay-pedal/) adds more delay time and controls such as tap tempo.' },
      { q: 'Do I need a buffer in my chain?', a: 'It can help if you use long cables or many true-bypass pedals and notice a loss of brightness.' },
    ],
  },
};
