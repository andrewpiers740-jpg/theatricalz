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

  vox: {
    title: 'Vox Amps: Shop AC15, AC30, Mini & amPlug',
    description: 'Shop Vox amps from the amPlug and MINI GO to the AC10, AC15 and AC30, plus wah pedals. Genuine Australian stock with local warranty. AUD inc. GST.',
    h1: 'Vox Amps, Wah Pedals & Accessories',
    intro: 'Compare Vox amps for headphones, home practice and stage, from the tiny amPlug to hand-wired valve combos, then add a wah, cabinet or footswitch.',
    sections: [
      {
        heading: 'Which Vox amps are best for home?',
        paragraphs: [
          'Choose a small model that sounds good at low volume. If you must play silently, a headphone unit that plugs into your guitar is the simplest answer. If you want to fill a room, look at a compact battery or mains combo. Low-watt valve models also work, but they can still be loud.',
          'The [amPlug3 AC30](/shop/amps-effects/vox-amplug3-ac30/) is a Vox amPlug headphone amp that needs no cable. The [Pathfinder 10](/shop/amps-effects/vox-pathfinder-10w-guitar-amplifier/) is a simple practice combo, and the [MINI GO 10](/shop/amps-effects/vox-mini-go-10w-guitar-amp-green/) offers more sounds. For valves at home, compare the [Vox AC4 amp](/shop/amps-effects/vox-ac4c1-12-4w-guitar-amp-combo-ac4c1-12/).',
        ],
      },
      {
        heading: 'Which valve model should you take on stage?',
        paragraphs: [
          'The number in the name is a guide to the power. An AC10 suits small rooms and recording. An AC15 is a flexible size for rehearsals and many venues. An AC30 is louder, cleaner and heavier, so think about how often you will need to carry it up a flight of stairs.',
          'The [Vox AC10](/shop/amps-effects/vox-ac10-custom-series-1x10-guitar-amp-combo-ac10c1/) is the easiest to move. The [AC15C1](/shop/amps-effects/vox-ac15-1x12-guitar-amp-combo-ac15c1/) has one 12-inch speaker, and the [AC30C2](/shop/amps-effects/vox-ac30-2x12-guitar-amp-combo-ac30c2/) has two. If you prefer a separate cabinet, the [Vox MV50 AC](/shop/amps-effects/vox-mv50-ac-50w-nutube-amp-head/) is a very small head.',
        ],
      },
    ],
    faq: [
      { q: 'Are all Vox amps valve powered?', a: 'No. The AC range uses valves. Pathfinder is solid state, and the MV50 and Cambridge50 use a Nutube, which is a modern type of valve.' },
      { q: 'Is there a Vox bass amp?', a: 'Yes. The [Pathfinder Bass 10](/shop/amps-effects/vox-pathfinder-bass-10w-bass-guitar-amplifier/) and VX50 BA are practice-size models. There is an amPlug3 for bass too.' },
      { q: 'Which Vox wah pedal should I choose?', a: 'The [V845](/shop/amps-effects/vox-v845-wah-pedal/) is the lower-cost option. The [V847](/shop/amps-effects/vox-v847-wah-pedal/) and V846 models are built with a more vintage feel in mind.' },
      { q: 'Can I pay for a Vox guitar amp over time?', a: 'Pay in 4 is available on products from $400 AUD with no interest, subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  logitech: {
    title: 'Logitech Keyboard, Mouse & Webcam Shop',
    description: 'Shop a Logitech keyboard, mouse, webcam or Rally Bar for home, studio and meeting rooms. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'Logitech Keyboards, Mice, Webcams & Rally Bars',
    intro: 'Set up a desk or meeting room with a Logitech keyboard, a comfortable mouse, a clear webcam or a complete video conferencing bar.',
    sections: [
      {
        heading: 'Which Logitech keyboard should you choose?',
        paragraphs: [
          'Choose by feel, size and computer. A slim board has short, quiet keys. A mechanical board has deeper travel and more feedback. A compact layout leaves room for a mouse or editing panel, but drops the number pad. Mac versions have the correct key labels, so check that before you order.',
          'The [Logitech MX Keys Mini](/shop/computers/logitech-mx-keys-mini-for-mac-wireless-keyboard-pale-grey/) for Mac is a compact slim board. The [K580](/shop/computers/logitech-k580-slim-multi-device-wireless-keyboard-graphite/) is a lower-cost Logitech wireless keyboard that can switch between devices. To buy both parts together, compare a Logitech wireless keyboard and mouse set such as the [MK540](/shop/computers/logitech-mk540-advanced-wireless-keyboard-and-mouse-combo/).',
        ],
      },
      {
        heading: 'Which webcam or conference camera do you need?',
        paragraphs: [
          'One person at a desk needs a webcam. A group around a table needs a wider camera, better microphones and a proper speaker, which is what a video bar provides. Whichever you choose, put a light in front of you. It improves the picture more than extra resolution does.',
          'Among Logitech webcams, the [C922](/shop/streaming-podcasting/logitech-c922-pro-stream-webcam/) is a common choice for streaming, and the [Logitech StreamCam](/shop/streaming-podcasting/logitech-streamcam-full-hd-webcam-graphite/) connects by USB-C. For meeting rooms, the [Logitech Rally Bar Mini](/shop/audio-visual/logitech-rally-bar-mini-graphite/) suits smaller spaces, while the full [Logitech Rally Bar](/shop/audio-visual/logitech-rally-bar-all-in-one-vc-system-graphite/) is for medium and larger rooms.',
        ],
      },
    ],
    faq: [
      { q: 'Will a Logitech keyboard work with Mac and Windows?', a: 'Many do, but key labels and some functions differ. Models named “for Mac” are laid out for Apple computers.' },
      { q: 'Do I need a separate microphone?', a: 'A webcam microphone is fine for calls. For podcasts or streams, a USB microphone such as the [Blue Yeti Nano](/shop/streaming-podcasting/logitech-blue-yeti-nano-usb-mic-black/) will sound fuller.' },
      { q: 'Which mouse is best for long editing days?', a: 'Try a shape that relaxes your wrist. The [MX Vertical](/shop/computers/logitech-mx-vertical-advanced-ergonomic-mouse/) uses a handshake grip, and the MX Ergo S is a trackball.' },
      { q: 'Can you help with a meeting room?', a: 'Yes. [Contact us](/contact/) with the room size, table shape and the meeting software you use.' },
    ],
  },

  orange: {
    title: 'Orange Amps, Cabs & Bass Amps Shop',
    description: 'Shop Orange amps including Crush, Rocker, Rockerverb and Micro Dark, plus cabinets and bass amps. Genuine stock, AUD prices inc. 10% GST.',
    h1: 'Orange Amps, Cabinets & Bass Amps',
    intro: 'Find Orange amps for the bedroom, rehearsal room and stage. The range covers small Crush combos, valve heads, cabinets, bass amps and pedals.',
    sections: [
      {
        heading: 'Which Orange amps suit practice?',
        paragraphs: [
          'Start with the Crush range. These are solid-state combos, so they need little care and sound consistent at low volume. Pick the smallest size if you only play at home. Step up if you want reverb, a tuner or enough volume to play along with a friend on bass.',
          'The [Crush 12](/shop/amps-effects/orange-crush-12-combo-black/) is the simplest Orange guitar amplifier here. The [Crush 20RT](/shop/amps-effects/orange-crush-20rt-combo-w-reverb-black/) adds reverb, and the [Orange Crush 35RT](/shop/amps-effects/orange-crush-35rt-combo-w-reverb-black/) has a larger speaker. All three Orange Crush amps have a headphone output for quiet playing.',
        ],
      },
      {
        heading: 'Which model works for gigs and recording?',
        paragraphs: [
          'Look at the valve models if touch and tone matter most. The Rocker 15 has low-power settings, so it can move from studio to small venue. Rockerverb models add more gain, reverb and stage volume. A solid-state head is a sensible choice if you want lower weight and less upkeep.',
          'Compare the [Rocker 15](/shop/amps-effects/orange-rocker-15-combo/) with the [Rockerverb 50C](/shop/amps-effects/orange-rockerverb-50c-neo-mkiii-2x12in-guitar-combo/). The [Super Crush 100](/shop/amps-effects/orange-super-crush-100-guitar-amp-head-black/) is a solid-state head. For a very small rig, pair the [Micro Dark](/shop/amps-effects/orange-md20-micro-dark-guitar-amp-head/) with a [PPC112](/shop/amps-effects/orange-ppc112-1x12in-guitar-cab/) cabinet.',
        ],
      },
    ],
    faq: [
      { q: 'Are Orange amps only for heavy music?', a: 'No. They are known for thick, driven sounds, but models with a clean channel suit blues, indie and country as well.' },
      { q: 'Which Orange bass amp should I start with?', a: 'The [Crush Bass 25](/shop/amps-effects/orange-crush-bass-25-1x8in-bass-combo/) suits home practice. The [Orange Crush Bass 50](/shop/amps-effects/orange-crush-bass-50-1x12in-bass-combo/) has a 12-inch speaker and more room to grow.' },
      { q: 'Can I use any cabinet with an Orange amp head?', a: 'Match the impedance and make sure the cabinet can handle the power. Never switch on a valve head without a speaker load.' },
      { q: 'How much is freight on a large cabinet?', a: 'Orders over $500 ship free within Australia. See [shipping](/shipping/) for delivery times by region.' },
    ],
  },

  'pro-tec': {
    title: 'Protec Cases for Brass & Woodwind',
    description: 'Shop Protec cases for trumpet, sax, flute, clarinet, trombone and French horn, plus reed cases and pouches. Genuine stock, AUD prices inc. GST.',
    h1: 'Protec Cases & Gig Bags for Brass & Woodwind',
    intro: 'Protect your instrument with Protec cases shaped for trumpet, saxophone, flute, clarinet, trombone and more, along with pouches and reed cases.',
    sections: [
      {
        heading: 'Which Protec cases are right for your instrument?',
        paragraphs: [
          'Match the instrument first, then the amount of protection. A Pro Pac has a firm frame and storage for accessories. A MAX case is compact and light for daily travel. A gig bag is the lightest option, but it gives less protection, so it suits careful, short trips.',
          'For trumpet, compare the standard [Pro Pac PB301](/shop/brass-woodwind/protec-standard-trumpet-pro-pac-case-pb301/) with the lighter [MAX MX301](/shop/brass-woodwind/protec-max-standard-trumpet-case-black-mx301/). If you play two horns, a Protec double trumpet case such as the [IPAC IP301D](/shop/brass-woodwind/protec-ipac-double-trumpet-case-ip301d/) carries both. See more in [Instrument Cases & Gig Bags](/shop/brass-woodwind/instrument-cases-gig-bags/).',
        ],
      },
      {
        heading: 'What about saxophone, flute and clarinet?',
        paragraphs: [
          'Decide between a contoured and a standard shape. A contoured case follows the instrument, so it is smaller and easier to carry on a bus or train. A standard rectangle has more room for music, a stand and reeds. Check the keywork layout if your instrument is an unusual or older design.',
          'The [Pro Pac PB304CT](/shop/brass-woodwind/protec-contoured-alto-saxophone-pro-pac-case-pb304ct/) is a contoured Protec alto sax case. For larger horns, look at the [BLT311CT](/shop/brass-woodwind/protec-blt311ct-baritone-sax-case/) Protec baritone sax case. The [MAX MX308](/shop/brass-woodwind/protec-max-flute-case-black-mx308/) is a slim Protec flute case, and the [Slimline PB307](/shop/brass-woodwind/protec-slimline-clarinet-pro-pac-case-black-pb307/) is a tidy Protec clarinet case.',
        ],
      },
    ],
    faq: [
      { q: 'Do Protec cases include the instrument?', a: 'No. They are sold empty. Any instrument, mouthpiece or reeds shown are for display only.' },
      { q: 'Is there a Protec bassoon case?', a: 'Yes. The [Pro Pac PB317](/shop/brass-woodwind/protec-pb317-pro-pac-bassoon-case/) is made for bassoon, and a matching style of reed case is available.' },
      { q: 'Can I wear a case on my back?', a: 'Many can take straps. [Backpack straps](/shop/brass-woodwind/protec-backpack-straps-suits-most-protec-cases/) are sold separately and suit most models.' },
      { q: 'How do I check the fit?', a: 'Measure the length and bell of your instrument, then [ask us](/contact/) before you open the box. Change-of-mind returns only cover unopened products.' },
    ],
  },

  'gibson-epiphone': {
    title: 'Epiphone Guitars: Acoustic & Electric',
    description: 'Shop Epiphone guitars: Hummingbird, J-45, J-200, Dove and DR-100 acoustics, plus Les Paul electrics. Genuine stock, AUD prices inc. 10% GST.',
    h1: 'Epiphone Guitars by Gibson',
    intro: 'Shop Epiphone guitars with classic Gibson shapes at more approachable prices. Most of this range is acoustic, with a small group of electrics and basses.',
    sections: [
      {
        heading: 'Which Epiphone guitars are best for beginners?',
        paragraphs: [
          'Start with a simple dreadnought. It has a full sound, suits strumming and works for most songs you will learn first. You do not need a pickup until you want to play through a PA. Spend what you save on a tuner, a strap, spare strings and a few lessons.',
          'The [DR-100](/shop/guitars-basses/gibson-epiphone-epiphone-dr-100-acoustic-guitar-natural/) is the entry-level Epiphone acoustic guitar. The [J-45 Studio](/shop/guitars-basses/gibson-epiphone-epiphone-j-45-studio-natural/) is a step up in the round-shouldered shape. If you want 12 strings, compare the [Songmaker DR-212](/shop/guitars-basses/gibson-epiphone-epiphone-songmaker-dr-212-12-string-acoustic-guitar-natural/).',
        ],
      },
      {
        heading: 'What do Studio, Standard and EC mean?',
        paragraphs: [
          'They describe the trim and features. Studio models keep the main shape and sound with simpler decoration. Standard models look closer to the traditional design. EC means a cutaway for reaching high notes and electronics for plugging in. Reissue models follow the details of guitars from a particular year.',
          'The [Hummingbird Studio EC](/shop/guitars-basses/gibson-epiphone-epiphone-hummingbird-studio-ec-natural/) is an Epiphone acoustic electric guitar with both features. The [J-200 Studio](/shop/guitars-basses/gibson-epiphone-epiphone-j-200-studio-natural/) has a much larger body. For an Epiphone electric guitar, look at the [Les Paul Tribute Plus](/shop/guitars-basses/gibson-epiphone-epiphone-les-paul-tribute-plus-heritage-cherry-sunburst/) or the [1962 ES-335 Reissue](/shop/guitars-basses/gibson-epiphone-epiphone-1962-es-335-reissue-vintage-burst/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Epiphone guitars made by Gibson?', a: 'Epiphone is owned by Gibson and uses many of its body shapes. The two brands differ in materials, construction and price, so compare them side by side if you can.' },
      { q: 'Do you stock left-handed models?', a: 'Yes. Left-handed Epiphone acoustic guitars include the [Hummingbird Studio](/shop/guitars-basses/gibson-epiphone-epiphone-hummingbird-studio-natural-left-handed/), J-45 Studio, J-200 Studio and Dove Studio.' },
      { q: 'Is a case included?', a: 'Not always. Models that include one usually say “w/Case” in the name. Ask us before you order if you are unsure.' },
      { q: 'Do you deliver Epiphone guitars Australia wide?', a: 'Yes. Orders leave from Melbourne, and orders over $500 ship free. See [shipping](/shipping/).' },
    ],
  },

  godox: {
    title: 'Godox Light, Flash & Softbox Shop',
    description: 'Shop a Godox light for video or photo: SL, Litemons and Knowled LEDs, V1 and AD flashes, triggers and softboxes. AUD prices inc. 10% GST.',
    h1: 'Godox Lights, Flashes & Softboxes',
    intro: 'Choose a Godox light for video, portraits or location work. The range includes LED heads, panels, tubes, camera flashes, triggers and softboxes.',
    sections: [
      {
        heading: 'Which Godox light should you buy for video?',
        paragraphs: [
          'Choose a continuous LED, because video needs light that stays on. Bi-colour lets you match daylight or warm room lamps. RGB adds creative colour. For one person at a desk, 60 to 100 watts with a softbox is a practical start. Larger rooms and thick diffusion need more output.',
          'The [SL100Bi](/shop/lighting-studio/godox-sl100bi-bi-colour-100w-led-light-inc-reflector/) is a straightforward bi-colour head. Litemons models such as the [LA150Bi](/shop/lighting-studio/godox-litemons-la150bi-bi-colour-light/) suit small studios. Knowled is the professional line, including the [M600D](/shop/lighting-studio/godox-knowled-m600d-daylight-600w-led-light/). Soften any Bowens-mount head with a [Godox softbox](/shop/lighting-studio/godox-120cm-quick-release-parabolic-octa-softbox/).',
        ],
      },
      {
        heading: 'Which Godox flash fits your camera?',
        paragraphs: [
          'Buy the version made for your camera brand, because automatic exposure depends on it. An on-camera flash is best for events. A pocket or outdoor flash gives more power and can sit on a stand. Add a wireless trigger when you want the light away from the camera.',
          'The V1 comes as a [Godox flash for Canon](/shop/photography/godox-v1-ttl-li-ion-round-head-camera-flash-for-canon/), a [Godox flash for Sony](/shop/photography/godox-v1-ttl-li-ion-round-head-speedlite-flash-for-sony/) and a Fujifilm version. The [Godox AD600 Pro II](/shop/photography/godox-ad600pro-ii-all-in-one-outdoor-flash/) is a powerful outdoor unit. For a small retro look, see the [Godox Lux Master](/shop/photography/godox-lux-master-retro-camera-flash/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use one Godox light for photo and video?', a: 'A continuous LED does both, but a flash freezes movement better and is far brighter for its size. Many studios own one of each.' },
      { q: 'Which Godox flash trigger do I need?', a: 'Choose the one for your camera. The [X3-C](/shop/photography/godox-x3-c-touchscreen-ttl-wireless-flash-trigger-for-canon/) is for Canon. It will not give full control on other brands.' },
      { q: 'Do Godox lights include a stand?', a: 'Usually not. Buy a stand rated for the head and softbox together, and add a sandbag for safety.' },
      { q: 'Do I get a Godox Australia warranty?', a: 'We sell genuine Australian stock with local warranty support. Your Australian Consumer Law rights also apply. See [returns](/returns/).' },
    ],
  },

  gibson: {
    title: 'Gibson Guitars: J-45, Hummingbird & More',
    description: 'Shop Gibson guitars: J-45, Hummingbird, SJ-200 and L-00 acoustics, left-handed models and Falcon amps. Genuine stock, AUD prices inc. GST.',
    h1: 'Gibson Guitars: Acoustics & Falcon Amps',
    intro: 'Browse Gibson guitars built around famous acoustic shapes. You will find the J-45, Hummingbird, SJ-200 and L-00, along with three Falcon amps.',
    sections: [
      {
        heading: 'Which Gibson guitars suit your playing?',
        paragraphs: [
          'Choose by body shape. The J-45 is a round-shouldered dreadnought with a warm, balanced sound that suits singers. The Hummingbird has square shoulders and a rich strumming voice. The SJ-200 is a jumbo with a big, wide sound. The L-00 is small, clear and comfortable for fingerpicking.',
          'Compare the [Gibson J45 Standard](/shop/guitars-basses/gibson-j-45-standard-w-case-vintage-sunburst/), the [Gibson Hummingbird](/shop/guitars-basses/gibson-hummingbird-standard-w-case-vintage-sunburst/) Standard and the [Gibson L-00](/shop/guitars-basses/gibson-l-00-standard-w-case-vintage-sunburst/) Standard. If you want the lowest price in a full-size Gibson acoustic guitar, start with the Special models in a satin finish.',
        ],
      },
      {
        heading: 'What separates Special, Standard and Custom Shop?',
        paragraphs: [
          'Finish, detail and build are the main differences. Special models have a plainer satin look. Standard models have the traditional gloss finish and trim. Original models follow designs from past decades. Custom Shop and Murphy Lab guitars are the most detailed, and some are finished to look aged.',
          'A [J-45 Special in ebony](/shop/guitars-basses/gibson-j-45-special-satin-ebony/) is a practical working Gibson J-45 acoustic guitar. The [50s J-45 Original](/shop/guitars-basses/gibson-50s-j-45-original-w-case-vintage-sunburst/) looks back to an earlier era. Collectors can compare the [Murphy Lab 1942 Banner J-45](/shop/guitars-basses/gibson-custom-shop-murphy-lab-1942-banner-j-45-light-aged-vintage-sunburst/).',
        ],
      },
    ],
    faq: [
      { q: 'Do you sell electric Gibson guitars?', a: 'Our current range is almost entirely acoustic, with one SG bass. The Les Paul Parlor listed here is an acoustic, not a solid-body electric.' },
      { q: 'Are left-handed Gibson acoustic guitars available?', a: 'Yes. There is a good choice, including the [Hummingbird Special](/shop/guitars-basses/gibson-hummingbird-special-satin-natural-left-handed/), J-45 Special and L-00 Special.' },
      { q: 'What does EC mean in the name?', a: 'It shows a cutaway body with electronics, so you can reach higher notes and plug into an amp or PA.' },
      { q: 'How should I look after a Gibson?', a: 'Keep it in its case at a steady humidity. Avoid hot cars, and wipe the strings and body with a soft cloth after playing.' },
    ],
  },

  'tc-electronic': {
    title: 'TC Electronic Pedals: Ditto & Hall of Fame',
    description: 'Shop TC Electronic pedals: Ditto loopers, Hall of Fame reverb, Flashback delay, Spark boost and more. Genuine stock, AUD prices inc. 10% GST.',
    h1: 'TC Electronic Pedals, Loopers & Multi-Effects',
    intro: 'Explore TC Electronic pedals for looping, delay, reverb, chorus, drive and noise control, plus Plethora multi-effects boards and compact bass heads.',
    sections: [
      {
        heading: 'Which TC Electronic pedals should you start with?',
        paragraphs: [
          'Start with the effect you would use in most songs. For many guitarists that is a small amount of reverb or delay. If you practise alone, a looper may be more useful, because it lets you record a chord part and play over it. Add drive or modulation once the basics are covered.',
          'The [TC Electronic Hall of Fame 2](/shop/amps-effects/tc-electronic-hall-of-fame-2-reverb-pedal/) covers many types of reverb. The [Triple Delay](/shop/amps-effects/tc-electronic-flashback-triple-delay-pedal-w-built-in-toneprints/) and [Mini](/shop/amps-effects/tc-electronic-flashback-2-mini-delay-pedal/) are both versions of the TC Electronic Flashback delay pedal. For more volume with little change in tone, use the [TC Electronic Spark Booster](/shop/amps-effects/tc-electronic-spark-booster-clean-boost-pedal/).',
        ],
      },
      {
        heading: 'Which looper is right for you?',
        paragraphs: [
          'Choose the simplest looper that does what you need. One switch is easy to learn and quick to use on stage. Extra switches help you stop, clear or change loops without tapping twice. A two-track model is better if you build verses and choruses as separate parts.',
          'The [TC Electronic Ditto Looper](/shop/amps-effects/tc-electronic-ditto-looper-pedal/) is the small, simple option. The [Ditto X2](/shop/amps-effects/tc-electronic-ditto-x2-looper-pedal/) adds a second footswitch. The [TC Electronic Ditto X4 Looper](/shop/amps-effects/tc-electronic-ditto-x4-looper-pedal/) gives you two loops to control. Compare others in [Loopers](/shop/amps-effects/loopers/).',
        ],
      },
    ],
    faq: [
      { q: 'What is TonePrint?', a: 'It is a way to load different sounds into supported TC Electronic pedals from an app or computer. Not every model has it.' },
      { q: 'Do these pedals run on batteries?', a: 'Some do, but many small ones do not. A 9-volt pedal supply is safer for regular use. Check the current each pedal needs.' },
      { q: 'What does the Plethora do?', a: 'The [TC Electronic Plethora X3](/shop/amps-effects/tc-electronic-plethora-x3-toneprint-pedalboard-effects-unit/) runs several TonePrint effects from one unit. The X1 and X5 are smaller and larger versions.' },
      { q: 'Can I use TC Electronic guitar pedals with bass?', a: 'Many work well with bass. Check that low notes stay full, particularly with drive and chorus effects.' },
    ],
  },

  laowa: {
    title: 'Laowa Lenses: Nanomorph & Zero-D Wide',
    description: 'Shop Laowa lenses: Nanomorph anamorphic sets, Zero-D wide angles, fisheyes and cine primes for most mounts. Genuine stock, AUD inc. GST.',
    h1: 'Laowa Lenses: Anamorphic, Wide & Fisheye',
    intro: 'Explore Laowa lenses for looks that ordinary glass cannot give you, including compact anamorphic primes, very wide angles and circular fisheyes.',
    sections: [
      {
        heading: 'Which Laowa lenses suit filmmakers?',
        paragraphs: [
          'Look at the Nanomorph series first. These small anamorphic lenses squeeze a wider view onto a Super 35 sensor, then you stretch the picture back in editing. You get a wide frame, oval background highlights and streak flares. They are manual focus, so allow time to practise or add a follow focus.',
          'The three Laowa Nanomorph cinema lenses are 27mm, 35mm and 50mm. Buy one, such as the [35mm in Sony FE mount](/shop/photography/laowa-nanomorph-35mm-t2-4-anamorphic-lens-sony-fe-mount-amber/), or a [three-lens set](/shop/photography/laowa-nanomorph-s35-prime-3-lens-bundle-27mm-35mm-50mm-sony-fe-mount-blue/). Each Laowa Nanomorph anamorphic comes in amber, blue or silver, which sets the colour of the flare.',
        ],
      },
      {
        heading: 'Which wide or fisheye lens should you choose?',
        paragraphs: [
          'Choose a Zero-D model when straight lines matter, such as buildings and interiors. The name means very low distortion, so walls stay straight near the edge of the frame. Choose a fisheye when you want the opposite, with strong curves and an extreme view. Match the mount and sensor size first.',
          'The [Laowa 12mm](/shop/photography/laowa-12mm-f-2-8-lite-zero-d-af-lens-sony-fe-mount/) f/2.8 Lite covers full-frame Sony and has autofocus. The [Laowa 10mm](/shop/photography/laowa-10mm-f-2-zero-d-lens-micro-four-thirds/) f/2 is made for Micro Four Thirds. The [4mm](/shop/photography/laowa-4mm-f-2-8-fisheye-lens-sony-e-mount/) is a tiny circular fisheye.',
        ],
      },
    ],
    faq: [
      { q: 'Are Laowa lenses manual focus?', a: 'Most are. A few newer models, including the 12mm f/2.8 Lite AF for Sony and Nikon, have autofocus.' },
      { q: 'Can I change the mount later?', a: 'Do not rely on it. Buy the version for the camera you use now, and ask us about mount options before you order.' },
      { q: 'Which flare colour should I pick?', a: 'Blue is the familiar cinema look, amber is warmer and silver is neutral. If you plan to buy a set, keep every Laowa lens the same colour.' },
      { q: 'Will the Nanomorph work on full frame?', a: 'It is designed for Super 35. Use your camera’s Super 35 or APS-C crop mode to avoid dark corners.' },
    ],
  },

  'friedman-amplification': {
    title: 'Friedman Amps, Cabs & Pedals Shop',
    description: 'Shop Friedman amps including BE-100, Runt, Dirty Shirley and Pink Taco, plus cabs, BE-OD pedals and pedalboards. AUD prices inc. 10% GST.',
    h1: 'Friedman Amps, Cabinets, Pedals & Boards',
    intro: 'Compare Friedman amps for classic rock and modern gain, then look at matching cabinets, overdrive pedals, tube preamps and Tour Pro pedalboards.',
    sections: [
      {
        heading: 'Which Friedman amps should you compare?',
        paragraphs: [
          'Compare gain and power. The BE-100 is a full-size, high-gain head for loud stages. The Runt keeps a similar attitude in a smaller format. Dirty Shirley has less gain and suits classic rock and blues. The 20-watt models are the easiest to use in a studio or small venue.',
          'The [BE-100 Deluxe](/shop/amps-effects/friedman-be-100-deluxe-guitar-amp-head/) is the full-size Friedman BE amp. The [Runt 20 combo](/shop/amps-effects/friedman-runt-20-1x12in-guitar-amp-combo/) is easier to carry, and the [Pink Taco V2](/shop/amps-effects/friedman-pink-taco-v2-20w-el84-guitar-amp-head/) uses EL84 valves. For a looser feel, try the [Dirty Shirley](/shop/amps-effects/friedman-dirty-shirley-guitar-amp-head/).',
        ],
      },
      {
        heading: 'Can a pedal give you a similar sound?',
        paragraphs: [
          'Yes, to a useful degree. A drive pedal in front of a clean amp gives you much of the gain character for less money and weight. A preamp pedal goes further, because it can feed a power amp, an interface or a PA. You still need a speaker or cabinet simulation.',
          'The [BE-OD](/shop/amps-effects/friedman-be-od-overdrive-pedal/) is the simplest Friedman overdrive pedal here. The [BE-OD Deluxe](/shop/amps-effects/friedman-be-od-deluxe-dual-overdrive-pedal/) puts two drives in one box. The [IR-X](/shop/amps-effects/friedman-ir-x-dual-tube-high-voltage-preamp-pedal/) is a two-channel tube preamp with cabinet simulation, so it can connect directly for recording.',
        ],
      },
    ],
    faq: [
      { q: 'Are Friedman amps suitable for home use?', a: 'A 20-watt model with a master volume can work, but it is still loud. A preamp pedal with headphones or an interface is quieter.' },
      { q: 'Does a Friedman amp head need a matching cabinet?', a: 'It needs one with the correct impedance and enough power handling. Any brand will do. See [Guitar Speaker Cabinets](/shop/amps-effects/guitar-speaker-cabinets/).' },
      { q: 'Is the BE-OD a Friedman distortion pedal or an overdrive?', a: 'It is sold as an overdrive, but it has enough gain to cover distortion sounds too.' },
      { q: 'Can I buy Friedman amplifiers in instalments?', a: 'Pay in 4 is available on products from $400 AUD with no interest, subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  panasonic: {
    title: 'Panasonic Lumix Camera & Toughbook Shop',
    description: 'Shop a Panasonic Lumix camera, lens, pro camcorder or Toughbook laptop. Genuine Australian stock with local warranty. AUD prices inc. 10% GST.',
    h1: 'Panasonic Lumix Cameras, Lenses & Toughbooks',
    intro: 'Pick a Panasonic Lumix camera for photo and video work, add the right lens, or compare professional camcorders and rugged Toughbook laptops.',
    sections: [
      {
        heading: 'Which Panasonic Lumix camera should you buy?',
        paragraphs: [
          'Decide on sensor size first. The S series is full frame, which helps in low light and gives a softer background. The G and GH models use Micro Four Thirds, so the lenses are smaller and reach further. Choose GH for long video work and S for a mix of stills and video.',
          'Among full-frame Lumix cameras, the [Panasonic Lumix S9](/shop/photography/panasonic-lumix-s9-mirrorless-camera-body-only/) is compact, while the [Panasonic S5 II](/shop/photography/panasonic-lumix-s5-ii-mirrorless-camera-with-20-60mm-lens/) has a viewfinder and is available with a lens. The [GH7](/shop/photography/panasonic-lumix-gh7/) is the video-focused Micro Four Thirds model.',
        ],
      },
      {
        heading: 'Which lens, camcorder or Toughbook do you need?',
        paragraphs: [
          'Match Lumix S lenses to S cameras, and Lumix G or Leica DG lenses to Micro Four Thirds bodies. The two mounts are different. Choose a camcorder if you record long events and want a built-in zoom. Choose a Toughbook if your laptop must survive dust, rain or a hard working day outdoors.',
          'Useful Panasonic Lumix lenses include the [G 25mm f/1.7](/shop/photography/panasonic-lumix-g-25mm-f-1-7-ii-asph-black-lens/) and the [S 24-105mm f/4](/shop/photography/panasonic-lumix-s-24-105mm-f-4-macro-o-i-s-lens/). The [HC-X1500](/shop/video/panasonic-hc-x1500-uhd-4k-hdmi-pro-camcorder-with-24x-zoom/) is a compact professional Panasonic video camera. Compare every Panasonic Toughbook in [Laptops & Notebooks](/shop/computers/laptops-notebooks/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a Panasonic Lumix camera come with a lens?', a: 'Some are sold as a kit, and others are body only. “Body” in the product name means you need to buy a lens separately.' },
      { q: 'Which Panasonic Toughbook laptop is the most rugged?', a: 'The Toughbook 40 is a fully rugged model. The 55 is lighter and semi-rugged. The CF-33 has a screen that detaches for tablet use.' },
      { q: 'Will my old Micro Four Thirds lenses fit an S5 II?', a: 'No. The S5 II uses the L-Mount. Keep those lenses for a G or GH body.' },
      { q: 'Can I ask for advice before buying?', a: 'Yes. [Contact our team](/contact/) and tell us what you shoot, what you own and your budget.' },
    ],
  },

  uniden: {
    title: 'Uniden UHF Radios, Antennas & Dash Cams',
    description: 'Shop Uniden UHF radios, XTRAK handhelds, antennas, walkie talkies, dash cams and security cameras. Genuine stock, AUD prices inc. 10% GST.',
    h1: 'Uniden UHF Radios, Antennas & Cameras',
    intro: 'Keep in touch on the road, farm or worksite with Uniden UHF radios. You can also compare antennas, batteries, dash cams and home security cameras.',
    sections: [
      {
        heading: 'Which Uniden UHF radio should you choose?',
        paragraphs: [
          'Choose handheld if you need to walk around, and in-vehicle if you mostly drive. More power and a better antenna usually improve range, but hills, trees and buildings matter just as much. For work or remote travel, look for a stronger battery and protection against dust and water.',
          'The [UH825](/shop/radio-security/uniden-uh825-hand-held-uhf-radio/) is a 2-watt Uniden UHF handheld. The [Uniden XTRAK 50](/shop/radio-security/uniden-xtrak-50-smart-uhf-hand-held-radio/) is a smart handheld. For a four-wheel drive, the [Uniden XTRAK 80 Pro](/shop/radio-security/uniden-xtrak-80-pro-4x4-pack/) pack bundles a Uniden UHF radio with vehicle gear, and the [X76 Value Pack](/shop/radio-security/uniden-x76-value-pack-compact-uhf-and-5-5-dbi-antenna-and-dual-watch-function/) includes an antenna.',
        ],
      },
      {
        heading: 'How do you pick a UHF antenna?',
        paragraphs: [
          'Match the antenna to the land you drive on. A lower gain spreads the signal higher and wider, which helps in hills. A higher gain sends it further along flat, open country. The mount matters too, so check your bull bar or bracket and the cable plug before you order.',
          'The [AT380](/shop/radio-security/uniden-at380-3db-flexible-uhf-antenna-kit/) is a flexible 3dB Uniden UHF antenna for hills and town use. The [AT850BK](/shop/radio-security/uniden-at850bk-antenna-elevated-feed-and-fibreglass-whip-black-6-6-dbi-gain/) is a 6.6 dBi whip for more open areas. The [AT880 Twin](/shop/radio-security/uniden-at880-twin-antenna-6-6-dbi-gain/) is another 6.6 dBi option.',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a licence for a Uniden UHF CB?', a: 'UHF CB radios are covered by a class licence, so you do not apply for your own, but its rules still apply. Channels 5 and 35 are for emergencies only. Check the ACMA website for current rules.' },
      { q: 'Which Uniden walkie talkie suits a family?', a: 'The [UH45-3Max](/shop/radio-security/uniden-uh45-3max-walkie-talkie/) is light and simple for short distances, such as campsites and theme parks.' },
      { q: 'Do you sell a Uniden dash cam?', a: 'Yes. The [iGO CAM 90](/shop/radio-security/uniden-igo-cam-90-smart-dash-cam-with-front-camera/) and 63R are listed, among others. Place it where it does not block your view.' },
      { q: 'Is there a Uniden security camera that works without power?', a: 'The [SOLO X2K 4G Plus](/shop/radio-security/uniden-solo-x2k-4g-plus-4g-solar-security-camera-with-300-tilt/) uses solar power and a 4G connection. It needs a mobile signal and a suitable data plan.' },
    ],
  },

  tilta: {
    title: 'Tilta Camera Cage, Nucleus & Rig Shop',
    description: 'Shop a Tilta camera cage for Sony, Canon or Blackmagic, plus Nucleus follow focus, matte boxes and Hydra Alien mounts. AUD prices inc. GST.',
    h1: 'Tilta Camera Cages, Follow Focus & Car Mounts',
    intro: 'Build a safer, faster rig with a Tilta camera cage made for your body, then add lens control, a matte box, battery plate or car mount.',
    sections: [
      {
        heading: 'Which Tilta camera cage fits your camera?',
        paragraphs: [
          'Buy the cage made for your exact model, because buttons, doors and ports sit in different places. A basic kit is enough if you only need mounting points. A pro or advanced kit adds handles, a baseplate or power. Decide what you will attach before you pay for parts you may not use.',
          'The [FX3 Tilta cage](/shop/video/tilta-full-camera-cage-for-sony-fx3-fx30-v2/) also fits the FX30. The [FX6 Tilta cage](/shop/video/tilta-camera-cage-sony-fx6-basic-kit/) comes as a basic kit. Canon users can choose a Tilta cage for the [C50](/shop/video/tilta-camera-cage-pro-kit-for-canon-c50-black/), C80 or C400, and there is a version for the [BMPCC 6K Pro](/shop/video/tilta-full-camera-cage-for-bmpcc-6k-pro-g2-bmpcc-6k-black/).',
        ],
      },
      {
        heading: 'What should you add to the rig next?',
        paragraphs: [
          'Add whatever slows you down today. If focus is hard to hold, choose a follow focus. If you change filters often, choose a matte box. If you swap batteries all day, choose a larger battery plate. Add one part at a time and check the balance, because every piece adds weight.',
          'The [Tilta Nucleus Nano II](/shop/video/tilta-nucleus-nano-ii/) is a wireless Tilta follow focus for small rigs. The [MB-T12](/shop/video/tilta-mb-t12-matte-box/) is a clamp-on Tilta matte box. A Tilta battery plate such as the [PD V-Mount](/shop/video/tilta-pd-v-mount-battery-plate-black/) lets one battery run more of your kit.',
        ],
      },
    ],
    faq: [
      { q: 'Can I still change the battery with a Tilta camera cage fitted?', a: 'Usually, because cages are cut around the battery and card doors. Large plates or handles can get in the way, so check your full setup.' },
      { q: 'What is the Tilta Hydra Alien?', a: 'It is a car mounting system for a camera and gimbal. The [Mini](/shop/mobile/tilta-hydra-alien-mini-car-mount-kit-with-electronic-suction-cup-titanium-grey/) is for lighter setups. Use safety cables, and check road rules and permits before filming in traffic.' },
      { q: 'Do I need lens gears for the Nucleus?', a: 'Cinema lenses often have them built in. Photo lenses need a gear ring in the right size, and we list several.' },
      { q: 'Can you help me plan a rig?', a: 'Yes. [Send us](/contact/) your camera, lens and accessory list, and we will check what fits.' },
    ],
  },

  'warm-audio': {
    title: 'Warm Audio Microphone, Preamp & Pedal Shop',
    description: 'Shop a Warm Audio microphone, preamp, compressor or pedal inspired by classic studio gear. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'Warm Audio Microphones, Preamps & Pedals',
    intro: 'Choose a Warm Audio microphone for vocals and instruments, then add the preamps, compressors and pedals that bring vintage-style colour to a recording.',
    sections: [
      {
        heading: 'Which Warm Audio microphone should you choose?',
        paragraphs: [
          'Choose between a tube and an FET design. Tube models tend to sound rich and full on vocals, but cost more and need their own power supply. FET models are simpler, run from phantom power and suit many sources. Your room matters as much as the model, so treat echoes first.',
          'The [Warm Audio WA-47](/shop/music-audio/warm-audio-wa-47-tube-condenser-microphone/) is a tube condenser. The [Warm Audio WA 47jr microphone](/shop/music-audio/warm-audio-wa47jr-se-mic-black/) is the smaller FET version at a lower price. If you prefer a different classic flavour, the [WA-87 Junior](/shop/music-audio/warm-audio-wa-87-junior-fet-condenser-microphone-black/) is the Warm Audio mic to compare.',
        ],
      },
      {
        heading: 'What do the preamps, compressors and pedals add?',
        paragraphs: [
          'They add colour and control. A preamp lifts a microphone signal and can thicken it slightly. A compressor evens out loud and quiet parts. The pedals bring familiar drive, fuzz and chorus sounds to a guitar. Your interface already has a preamp, so treat these as upgrades, not essentials.',
          'The [Warm Audio WA73](/shop/music-audio/warm-audio-wa73-single-channel-british-style-mic-preamp/) is a single-channel Warm Audio preamp in a British style. The [WA-2A](/shop/music-audio/warm-audio-wa-2a-opto-compressor/) is a smooth optical Warm Audio compressor for vocals. Among Warm Audio pedals, the [Centavo](/shop/amps-effects/warm-audio-wa-cv-centavo-overdrive-pedal/) overdrive is a good place to start.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Warm Audio microphone need phantom power?', a: 'FET condensers such as the WA-47jr do. Tube models such as the WA-47 use the power supply made for them instead.' },
      { q: 'Are these exact copies of vintage gear?', a: 'No. They are modern products inspired by well-known designs. They are not made or endorsed by the original manufacturers.' },
      { q: 'Do I need a separate preamp to begin?', a: 'No. Start with a good microphone, a pop filter and a quiet room. Upgrade the preamp later if you hear a need for it.' },
      { q: 'Can I record guitar amps with the same mic?', a: 'Often, yes. Use the pad if it has one, keep some distance at first and listen for distortion.' },
    ],
  },

  ashdown: {
    title: 'Ashdown Bass Amp, Cab & Combo Shop',
    description: 'Shop an Ashdown bass amp: Studio combos, ABM and Rootmaster heads and cabs, plus valve models. Genuine stock, AUD prices inc. 10% GST.',
    h1: 'Ashdown Bass Amps, Cabinets & Combos',
    intro: 'Find an Ashdown bass amp for practice, rehearsals or larger stages. Compare light combos, separate heads, matching cabinets and small valve models.',
    sections: [
      {
        heading: 'Which Ashdown bass amp should you choose?',
        paragraphs: [
          'Begin with where you play. A 50-watt combo is enough for home and quiet rehearsals. With a drummer, look for about 300 watts or more, because low notes need plenty of clean power. If you play larger stages, a separate head and cabinet makes it easier to add speakers later.',
          'The [Studio 10](/shop/amps-effects/ashdown-studio-10-lightweight-50w-10in-bass-combo/) is a compact Ashdown bass combo for home. The [Ashdown Studio 12](/shop/amps-effects/ashdown-studio-12-lightweight-110w-12in-bass-combo/) has 110 watts, and the [Studio 15](/shop/amps-effects/ashdown-studio-15-lightweight-300w-15in-bass-combo/) has 300. For a head, compare the [ABM-300 EVO IV](/shop/amps-effects/ashdown-abm-300-evo-iv-bass-amp-head/).',
        ],
      },
      {
        heading: 'How do you match a head and cabinet?',
        paragraphs: [
          'Check two numbers: impedance in ohms and power handling in watts. The total load must not drop below the minimum your head allows. Two 8-ohm cabinets together make a 4-ohm load, which is the lowest many heads accept. Use speaker cable, not a guitar lead, between them.',
          'The [RM-210T](/shop/amps-effects/ashdown-rm-210t-evoiii-2x10in-bass-cab-8ohm/) is an 8-ohm Ashdown bass cabinet with two 10-inch speakers, so you can add another later. The [RM-414T](/shop/amps-effects/ashdown-rm-414t-evoiii-4x10-bass-cab-4-ohm/) is a 4-ohm Ashdown 4x10 bass cab. For deeper lows, look at the ABM [1x15](/shop/amps-effects/ashdown-abm-115h-evo-iv-compact-1x15in-bass-cabinet/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use an Ashdown bass amp with headphones?', a: 'Some models have a headphone output and some do not. Ask us to confirm before you buy if quiet practice is important.' },
      { q: 'Is there an Ashdown bass amplifier with valves?', a: 'Yes. The [CTM-15](/shop/amps-effects/ashdown-ctm-15-mini-valve-bass-amp-head/) is a small valve head for recording and low-volume playing.' },
      { q: 'Does Ashdown make guitar amps too?', a: 'Yes. A few SX valve amps and cabinets for guitar are listed in this range, from 5 to 50 watts.' },
      { q: 'What are the Meters headphones?', a: 'They are a headphone line from Ashdown with moving level meters on the ear cups. Some versions have Bluetooth.' },
    ],
  },

  'mesa-boogie': {
    title: 'Mesa Boogie Amps, Cabs & Valves Shop',
    description: 'Shop Mesa Boogie amps: Rectifier, Mark, Fillmore and Badlander, plus Subway bass, cabinets and valves. Genuine stock, AUD prices inc. GST.',
    h1: 'Mesa Boogie Amps, Cabinets & Valves',
    intro: 'Compare Mesa Boogie amps for guitar and bass, from smaller combos to Rectifier and Mark Series heads, and find replacement valves and cabinets.',
    sections: [
      {
        heading: 'Which Mesa Boogie amps match your style?',
        paragraphs: [
          'Match the series to your main sound. Rectifier models have thick, heavy gain. Mark Series models are tighter and more focused, with detailed controls. Fillmore and California Tweed models lean towards clean and vintage drive. Badlander sits closer to a modern British style of high gain.',
          'For heavy rhythm, compare the [Mesa Boogie Triple Rectifier](/shop/amps-effects/mesa-boogie-triple-rectifier-guitar-amp-head/) head with the smaller [Rectoverb 25](/shop/amps-effects/mesa-boogie-rectoverb-25-1x12-combo-amplifier/). The [Mesa Boogie Mark VII](/shop/amps-effects/mesa-boogie-mark-vii-guitar-amp-head/) covers several eras of the Mark sound. The [Mesa Boogie California Tweed](/shop/amps-effects/mesa-boogie-california-tweed-4-40-1x12in-guitar-combo/) is for players who prefer less gain.',
        ],
      },
      {
        heading: 'What should bass players look at?',
        paragraphs: [
          'Look at the Subway series. These heads are light and powerful, so they are easy to take to a gig. Pair one with a Subway Ultra-Lite cabinet for a rig that one person can move. Check the minimum impedance before you connect two cabinets to the same head.',
          'The [Subway D-350](/shop/amps-effects/mesa-boogie-subway-d-350-class-d-bass-amp-head/) is the smaller Mesa Boogie bass amp. The [D-800+](/shop/amps-effects/mesa-boogie-subway-d800-bass-amp-head/) adds power and features. A [1x12 cabinet](/shop/amps-effects/mesa-boogie-subway-ultra-lite-1x12in-bass-cabinet/) suits smaller venues, and a 4x10 gives you more punch on larger stages.',
        ],
      },
    ],
    faq: [
      { q: 'Are Mesa Boogie amps all valve powered?', a: 'The guitar amps listed here are. The Subway bass heads use light Class D power sections, and some have a valve in the preamp.' },
      { q: 'How often do Mesa Boogie tube amps need new valves?', a: 'It depends on use. Changes in volume, noise or tone are common signs. Ask a technician if you are not experienced, because these amps hold dangerous voltages.' },
      { q: 'Which valves should I order?', a: 'Match the type printed in your manual, such as [12AX7](/shop/amps-effects/mesa-boogie-12ax7-preamp-valve-tube-single/) or 6L6. Do not swap types unless the amp is designed for it.' },
      { q: 'Can I record a Mesa Boogie amp silently?', a: 'The [CabClone IR](/shop/amps-effects/mesa-boogie-cabclone-ir-cab-simulator-8ohm/) can act as a load and cabinet simulator. Buy the version that matches your amp’s impedance.' },
    ],
  },

  'peak-design': {
    title: 'Peak Design Camera Bag, Tripod & Mount Shop',
    description: 'Shop a Peak Design camera bag, Everyday Backpack, sling, travel tripod or phone mount. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'Peak Design Camera Bags, Tripods & Mounts',
    intro: 'Choose a Peak Design camera bag for daily carry or travel, and compare packing cubes, compact tripods and phone mounts from the same system.',
    sections: [
      {
        heading: 'Which Peak Design camera bag should you buy?',
        paragraphs: [
          'Pick the style by how much you carry and how quickly you need it. A sling suits one camera and a couple of small lenses. An Everyday bag has folding dividers and side access for a larger kit. A Travel bag is mainly for clothes, so add a camera cube to protect your gear.',
          'The [Peak Design Everyday Sling 6L](/shop/cases-bags/peak-design-everyday-sling-6l-v3-black/) is a handy size for a mirrorless kit. The [Peak Design Everyday Backpack](/shop/cases-bags/peak-design-everyday-backpack-20l-v2/) comes in 20 and 30 litres. For trips, the [Peak Design Travel Backpack 45L](/shop/cases-bags/peak-design-travel-backpack-45l/) works with a [Peak Design camera cube](/shop/cases-bags/peak-design-camera-cube-v2-black-large/).',
        ],
      },
      {
        heading: 'Are the tripods and mounts worth a look?',
        paragraphs: [
          'Yes, if you value small size. The travel tripods fold down to a slim shape that slides into a bag pocket. Carbon is lighter, while aluminium costs less. The mobile mounts connect to a compatible case, so check which phone case you need before you order any mount.',
          'Compare the [aluminium](/shop/photography/peak-design-aluminum-travel-tripod/) and [carbon](/shop/photography/peak-design-travel-tripod-carbon/) versions of the Peak Design tripod. For the car, a [vent mount](/shop/mobile/peak-design-mobile-car-mount-vent-v2-qi2-charging-black/) charges as it holds. The [bike mount](/shop/mobile/peak-design-mobile-bike-mount-out-front-v2-black/) is another Peak Design phone mount to consider.',
        ],
      },
    ],
    faq: [
      { q: 'Will a Peak Design camera bag fit a laptop?', a: 'Backpacks and larger bags have a laptop sleeve, but sizes differ. Measure your laptop and compare it with the bag you want.' },
      { q: 'Can I take the 45L backpack as carry-on?', a: 'It is designed around common carry-on sizes, but airlines set their own limits. Check your fare rules before you fly.' },
      { q: 'What are Peak Design packing cubes for?', a: 'They keep clothes compressed and sorted. The [medium cube](/shop/cases-bags/peak-design-packing-cube-medium/) is a good first size. They do not have padding for cameras.' },
      { q: 'Do you stock Peak Design straps and clips?', a: 'Not at the moment. This range covers bags, cubes, tripods, wallets and mobile mounts. [Ask us](/contact/) if you need something else.' },
    ],
  },

  nisi: {
    title: 'NiSi Filters: ND, CPL & Black Mist Kits',
    description: 'Shop NiSi filters including variable ND, CPL, black mist, JetMag Pro magnetic kits and cinema 4x5.65. Genuine stock, AUD prices inc. 10% GST.',
    h1: 'NiSi Filters, Magnetic Kits & Matte Boxes',
    intro: 'Control light, reflections and highlights with NiSi filters for photo and video, in screw-in, magnetic and 4 x 5.65-inch cinema sizes.',
    sections: [
      {
        heading: 'Which NiSi filters should you buy first?',
        paragraphs: [
          'Buy the one that solves your current problem. A neutral density filter cuts light, so you can use a slower shutter for smooth water or natural-looking video. A polariser reduces reflections and deepens skies. A mist filter softens highlights for portraits and film. Most people start with ND or a polariser.',
          'A variable NiSi ND filter such as the [ND-VARIO 77mm](/shop/video/nisi-true-colour-nd-vario-pro-nano-1-to-5-stop-variable-nd-filter-77mm/) covers one to five stops. The [82mm CPL](/shop/photography/nisi-82mm-true-color-pro-nano-cpl-circular-polarising-filter-brass-frame/) is a NiSi CPL for outdoor work. For a softer look, try [NiSi Black Mist](/shop/photography/nisi-82mm-circular-black-mist-1-4-filter/) in 1/4 strength.',
        ],
      },
      {
        heading: 'Is a magnetic system worth paying for?',
        paragraphs: [
          'It is if you change filters often. Magnetic frames click on and off, so you spend less time turning threads and are less likely to cross-thread one. A screw-in filter costs less and stays put, which suits a lens that keeps the same filter most of the day.',
          'The [NiSi JetMag Pro](/shop/photography/nisi-jetmag-pro-vnd-flex-kit-82mag-magnetic-filter-kit/) kits combine magnetic pieces for different light. The [Swift VND kit](/shop/video/nisi-77mm-swift-true-colour-vnd-kit-1-5-stop-vnd-and-4-stop-nd/) pairs a variable ND with a fixed four-stop. For cinema lenses, the [C5](/shop/video/nisi-cinema-c5-matte-box-starter-kit/) is a compact NiSi matte box.',
        ],
      },
    ],
    faq: [
      { q: 'How do I find the right size for NiSi filters?', a: 'Look for the number beside the ø symbol on the front of your lens, such as ø77mm. It is not the focal length.' },
      { q: 'Can I use one NiSi filter on several lenses?', a: 'Yes. Buy the size of your largest lens and use step-up rings on the smaller ones. Check that your lens hood still fits.' },
      { q: 'Will a variable ND cause a dark cross?', a: 'It can on very wide lenses or near its strongest setting. Stay within the marked range and test your widest focal length.' },
      { q: 'Do you ship NiSi filters Australia wide?', a: 'Yes, from Melbourne. Orders under $500 have a $15 freight charge, and orders over $500 ship free. See [shipping](/shipping/).' },
    ],
  },

  audix: {
    title: 'Audix Drum Mic Kit, Vocal & Studio Mics',
    description: 'Shop an Audix drum mic kit, D6 kick mic, studio condenser, choir or lavalier microphone. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'Audix Drum Mic Kits, Condensers & Headphones',
    intro: 'Mic a full kit in one purchase with an Audix drum mic kit, or choose single microphones for studio, choir, stage and speech.',
    sections: [
      {
        heading: 'Which Audix drum mic kit do you need?',
        paragraphs: [
          'Count your drums, then count your mixer inputs. Four microphones can cover a small kit with a kick, snare and two overheads. Seven let you put one on each tom as well. More microphones give you more control, but they also take longer to set up and need more channels.',
          'The [DP7](/shop/music-audio/audix-adx-dp7-7pc-pro-drum-mic-package/) is a seven-piece professional set. The [FP7](/shop/music-audio/audix-adx-fp7-7-piece-fusion-drum-microphone-package/) is a seven-piece set from the lower-priced Fusion line. For smaller kits, compare the four-piece [DP4](/shop/music-audio/audix-adx-dp4-4-piece-pro-drum-microphone-package/). These Audix drum mics are matched to the job each one does.',
        ],
      },
      {
        heading: 'Which single microphones are useful?',
        paragraphs: [
          'Choose by the sound source. A large dynamic model handles the force of a kick drum. A small dynamic suits toms and horns. A condenser captures more detail, so it works for overheads, acoustic instruments and voices. Hanging and miniature models help when a stand would be in the way.',
          'The [D6](/shop/music-audio/audix-adx-d6-prof-dynamic-bass-and-kick-drum-mic-for-low-end/) is a well-known Audix kick drum mic. Audix condenser microphones include the [ADX51](/shop/music-audio/audix-adx-adx51-pencil-condenser-microphone/) pencil model and the large-diaphragm [A131](/shop/music-audio/audix-adx-a131-large-diaphragm-condenser-microphone/). For singers in a church or hall, the [ADX40](/shop/music-audio/audix-adx-adx40-c-hanging-choir-microphone/) is a hanging Audix choir mic.',
        ],
      },
    ],
    faq: [
      { q: 'Does an Audix drum mic kit need phantom power?', a: 'The condenser overheads do. The dynamic kick, snare and tom microphones do not.' },
      { q: 'Can I use the D6 on a bass amp?', a: 'Yes. It suits low sounds, so many engineers try it on bass cabinets too. Compare a few positions before you record.' },
      { q: 'Do you sell Audix headphones?', a: 'Yes. The [A140](/shop/music-audio/audix-adx-a140-high-fidelity-headphones-w-case-and-1-8m-cable/) and [A150](/shop/music-audio/audix-adx-a150-studio-reference-headphones-w-case-and-1-8m-cable/) both come with a case and cable.' },
      { q: 'How many inputs does my interface need?', a: 'You need one microphone input for each mic you want to record separately. A seven-piece set needs at least seven.' },
    ],
  },

  nitecore: {
    title: 'Nitecore Torch, Headlamp & Power Bank',
    description: 'Shop a Nitecore torch, headlamp, lantern or power bank for work, camping and travel. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'Nitecore Torches, Headlamps & Power Banks',
    intro: 'Find a Nitecore torch for your pocket, vehicle, campsite or location kit, or free your hands with a rechargeable headlamp.',
    sections: [
      {
        heading: 'Which Nitecore torch should you carry?',
        paragraphs: [
          'Think about size, distance and run time before brightness. A key ring light is enough for a lock or a dark bag. A flat pocket model suits daily use. A larger long-throw torch reaches further outdoors. The highest lumen setting usually lasts for a short burst, so look at the middle modes too.',
          'The [Tiki](/shop/outdoor-optics/nitecore-tiki-300-lumen-key/) clips to your keys. The [EDC27 UHi](/shop/outdoor-optics/nitecore-edc27-uhi-3100-lumen-ultra-slim-flat-edc-flashlight/) is a slim Nitecore flashlight for a pocket, and the [Nitecore EDC37 flashlight](/shop/outdoor-optics/nitecore-edc37-8000-lumen-usb-c-rechargeable-flat-edc-flashlight/) is much brighter. For distance, compare the [MH40 Pro](/shop/outdoor-optics/nitecore-mh40-pro-3500-lumen-long-throw-flashlight/).',
        ],
      },
      {
        heading: 'When is a headlamp the better choice?',
        paragraphs: [
          'Choose a headlamp whenever you need both hands, such as rigging lights, setting up a tent, running or fixing a vehicle. A light model is more comfortable for hours at a time. A brighter model with a larger battery is better for work. A red or warm mode is easier on night vision.',
          'The [NU21](/shop/outdoor-optics/nitecore-nu21-360-lumen-head-lamp/) is a small Nitecore head torch. The [UT6 MCT](/shop/outdoor-optics/nitecore-ut6-mct-1600-lumen-rechargeable-trail-running-headlamp/) is a Nitecore headlamp made for trail running. The [HC35](/shop/outdoor-optics/nitecore-hc35-2700-lumen-usb-rechargeable-headlamp/) is a stronger work light. See the rest in [Torches & Lighting](/shop/outdoor-optics/torches-lighting/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a Nitecore torch rechargeable?', a: 'Many are, often by USB-C. Some use removable lithium cells, so check whether a battery is included before you order.' },
      { q: 'Can I take a Nitecore power bank on a plane?', a: 'Lithium power banks normally go in carry-on, not checked bags, and size limits apply. The [Carbo 20](/shop/outdoor-optics/nitecore-carbo-20-20-000mah-65w-waterproof-usb-c-power-bank/) is 20,000mAh. Check with your airline first.' },
      { q: 'How should I store lithium batteries?', a: 'Keep them cool and dry, and never carry loose cells with keys or coins. Stop using any battery that is swollen or damaged.' },
      { q: 'Can I order Nitecore Australia wide?', a: 'Yes. We ship from Melbourne. Orders under $500 have a $15 freight charge, and orders over $500 ship free.' },
    ],
  },
};
