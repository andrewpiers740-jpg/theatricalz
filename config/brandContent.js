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

  presonus: {
    title: 'PreSonus Speakers, Mixers & Studio Gear',
    description: 'Shop PreSonus speakers, StudioLive mixers, headphone amps and FaderPort controllers. Genuine Australian stock with local warranty. AUD inc. GST.',
    h1: 'PreSonus Speakers, Mixers & Studio Gear',
    intro: 'Build a desk, studio or live rig around PreSonus speakers, from small Eris pairs to coaxial monitors, then add a mixer, headphone amp or fader controller.',
    sections: [
      {
        heading: 'Which PreSonus speakers suit your room?',
        paragraphs: [
          'Match the speaker to the size of your room and how close you sit. A small pair is right for a desk, where big woofers can sound boomy. Larger monitors reach lower and play louder, so they suit a treated room with space behind them. If you are unsure, go smaller and add a subwoofer later.',
          'The [Eris 3.5](/shop/music-audio/presonus-eris-3-5-2nd-gen-3-5-inch-active-media-reference-monitors-pair/) is sold as a pair, so PreSonus Eris 3.5 studio monitors are an easy start. The [Eris Studio 5](/shop/music-audio/presonus-eris-studio-5-active-5-inch-studio-monitor-single/) and [Eris Studio 8](/shop/music-audio/presonus-eris-studio-8-active-8-inch-studio-monitor-single/) are priced each, so order two for stereo. Among PreSonus Eris speakers, the [Eris Pro 6](/shop/music-audio/presonus-eris-pro-6-active-6-inch-coax-monitor-single/) uses a coaxial design.',
        ],
      },
      {
        heading: 'Which StudioLive mixer should you choose?',
        paragraphs: [
          'Count your microphones and instruments first, then leave a few spare channels. A mixer with physical faders is quick to use at a gig. A rack mixer has no faders and is controlled from a computer or tablet, which saves space. Either way, check how many outputs you need for stage monitors.',
          'The [StudioLive AR12c](/shop/dj-live-sound/presonus-studiolive-ar12c-usb-c-recording-mixer-w-studio-one-ableton-live-lite/) is a hands-on PreSonus StudioLive model that also records over USB-C. The [StudioLive SE 24R](/shop/music-audio/presonus-studiolive-se-24r-digital-rack-mixer/) is the rack version, and the [SE 32](/shop/dj-live-sound/presonus-se32-digital-mixer/) is the largest PreSonus Studio Live mixer here.',
        ],
      },
    ],
    faq: [
      { q: 'Are PreSonus speakers sold singly or in pairs?', a: 'Both. Eris media speakers such as the 3.5 come as a pair. Eris Studio and Eris Pro models are single speakers. The product name tells you which.' },
      { q: 'What does the PreSonus FaderPort do?', a: 'The [FaderPort](/shop/keys-synths/presonus-faderport-usb-daw-controller/) gives you a real motorised fader and transport buttons for recording software. The FaderPort 16 has sixteen faders.' },
      { q: 'Which PreSonus studio monitor speakers have Bluetooth?', a: 'Look for BT in the name, such as the [Eris 4.5BT](/shop/music-audio/presonus-eris-4-5bt-2nd-gen-4-5-inch-bluetooth-active-media-monitors-pair/).' },
      { q: 'Can several people listen on headphones?', a: 'Yes. The [HP4](/shop/music-audio/presonus-hp4-4-channel-headphone-amplifier/) sends one mix to four pairs of headphones, each with its own volume.' },
    ],
  },

  canare: {
    title: 'Canare Cable: SDI, Star Quad & BNC',
    description: 'Shop Canare cable for 12G-SDI video, star quad microphones and speakers, plus BNC parts, tools and patchbays. Genuine Australian stock, AUD inc. GST.',
    h1: 'Canare Cable, Connectors & Patchbays',
    intro: 'Wire a truck, studio or venue with Canare cable, sold as ready-made leads and full reels, with the BNC parts, tools and panels to finish the job.',
    sections: [
      {
        heading: 'Which Canare cable do you need for SDI video?',
        paragraphs: [
          'Check two things: the highest signal you will send, and the length of the run. Higher video rates travel shorter distances on the same coaxial lead. Choose 12G-SDI for UHD at high frame rates. HD-SDI cable is fine for HD work. Thin cable is easier to carry, but thicker cable reaches further.',
          'A ready-made Canare 12G SDI cable starts with short leads such as the [6ft BNC cable](/shop/cables-connectors/canare-12g-sdi-uhd-4k-single-channel-bnc-cable-6/) and goes up to the [300ft version](/shop/cables-connectors/canare-12g-sdi-uhd-4k-single-channel-bnc-cable-300/). For tight camera rigs, look at the [slim Micro BNC lead](/shop/cables-connectors/canare-mini-rg59-12g-sdi-uhd-4k-micro-bnc-to-bnc-cable-3m/). Installers can order the [100m flexible reel](/shop/cables-connectors/canare-l-5-5cuhws-12g-sdi-flexible-coaxial-cable-100m/) and cut it to length.',
        ],
      },
      {
        heading: 'What is star quad cable and when does it help?',
        paragraphs: [
          'Star quad has four inner conductors twisted together instead of two. The layout helps a balanced line reject hum from power leads, lights and dimmers. It is most useful for microphones, where the signal is small. In a quiet room with short runs, a normal twisted pair cable may be all you need.',
          'The [L-4E6S lead](/shop/cables-connectors/canare-star-quad-l-4e6s-microphone-cable-75-22-86-m/) is a long Canare microphone cable, and a Canare L-4E6S XLR lead also comes in short [white versions](/shop/cables-connectors/canare-starquad-xlrf-xlrm-cable-white-3/). For amplifiers, the [Canare 4S11 speaker cable](/shop/cables-connectors/canare-4s11-starquad-4-pole-speakon-cable-3/) has speakON plugs. Speaker cable and microphone cable are not interchangeable.',
        ],
      },
    ],
    faq: [
      { q: 'Can I make my own Canare cable?', a: 'Yes. You need the right plug, a stripper such as the [TS100U](/shop/cables-connectors/canare-ts100u-coaxial-cable-stripper-5-in-1/), and a Canare crimp tool such as the [TC-1](/shop/cables-connectors/canare-tc-1-handheld-crimp-tool/) with a matching die.' },
      { q: 'Do Canare BNC connectors fit every coaxial cable?', a: 'No. Each plug is made for certain cable sizes. The [3GHz BNC plug](/shop/cables-connectors/canare-3-0-ghz-75-ohm-bnc-plug-for-belden-1694a-cable/), for example, is for Belden 1694A.' },
      { q: 'Is there Canare star quad for permanent installs?', a: 'Ask us before you order. Fixed wiring can have fire-rating rules, so [contact us](/contact/) with the job details.' },
      { q: 'Where can I buy Canare cable in Australia?', a: 'You can order it here. Canare cable Australia-wide delivery is covered on our [shipping page](/shipping/).' },
    ],
  },

  casio: {
    title: 'Casio Keyboard & Digital Piano Range',
    description: 'Find a Casio keyboard or digital piano, from light Casiotone models to Privia and Celviano. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'Casio Keyboards & Digital Pianos',
    intro: 'Start playing on a light Casio keyboard, or choose a full-size digital piano with weighted keys, then add the stand, bench or pedal to match.',
    sections: [
      {
        heading: 'Which Casio keyboard is best for a beginner?',
        paragraphs: [
          'Think about what the player wants to learn. A light 61-note board is easy to carry and good for songs, chords and fun. For piano lessons, a full 88-note model with weighted keys is the better choice, because it builds finger strength. Touch-sensitive keys matter too, as they let you play softly or loudly.',
          'Among Casio keyboards, the [CT-S300](/shop/keys-synths/casio-ct-s300bk-casiotone-keyboard-black/) is simple and portable. The [Casio CT-S1](/shop/keys-synths/casio-cts1-casiotone-keyboard-red/) has a cleaner look and fewer buttons. The [LK-S450](/shop/keys-synths/casio-casiotone-lk-s450-61-note-light-up-keyboard/) lights up keys to show you what to play. If you want a Casio 88 key keyboard, begin with the [CDP-S110](/shop/keys-synths/casio-cdp-s110-digital-piano-black/).',
        ],
      },
      {
        heading: 'Should you choose a Privia or a Celviano?',
        paragraphs: [
          'Choose by where it will live. Privia models are slim, so they suit small rooms, shared spaces and players who travel. Celviano models sit in a furniture-style cabinet with fixed pedals, so they feel more like an upright piano at home. Measure your space and the doorways before you order the larger ones.',
          'The [PX-S1100](/shop/keys-synths/casio-px-s1100-privia-portable-digital-piano-black/) is a compact Casio Privia electric piano. The [AP-550](/shop/keys-synths/casio-celviano-ap550bk-digital-piano-w-matching-bench-black/) is a Casio Celviano with a matching bench. At the top, the [GP-510](/shop/keys-synths/casio-gp-510-grand-hybrid-digital-piano-w-matching-bench-black-polish/) Grand Hybrid is a Casio digital piano designed to feel closer to a grand.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Casio keyboard come with a stand?', a: 'Usually not for portable models. Check for a matching Casio keyboard stand, such as the [CS-68P](/shop/keys-synths/casio-cs68pbk-timber-stand-black-suits-pxs1100-3100-5000-models/) for the PX-S1100.' },
      { q: 'Can I practise silently?', a: 'Yes. Plug headphones into the piano and only you will hear it. A Casio electric piano is useful in flats for this reason.' },
      { q: 'Is a Casio piano keyboard good enough for exams?', a: 'Many exam boards and teachers want 88 weighted keys. Ask your teacher before you buy.' },
      { q: 'Can I spread the cost?', a: 'Pay in 4 is available on products from $400 AUD, interest-free and subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  katoh: {
    title: 'Katoh Guitars: Classical & Flamenco',
    description: 'Shop Katoh guitars, from student and 3/4 classical models to flamenco and cased concert styles. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'Katoh Guitars: Classical, Flamenco & Hispania',
    intro: 'Compare Katoh guitars for first lessons, exams and performance, with nylon strings, smaller sizes for children and models with a pickup built in.',
    sections: [
      {
        heading: 'Which Katoh guitars are good for students?',
        paragraphs: [
          'Get the size right first. A child may need a three-quarter guitar, a smaller teenager may suit seven-eighths, and most adults play full size. Nylon strings are gentle on new fingers. After size, look at the top. A solid top costs more, but its sound can open up as the guitar is played.',
          'The [MCG20](/shop/guitars-basses/katoh-mcg20-student-classical-guitar/) is made for beginners, and the Katoh MCG20 classical guitar also comes in [3/4 size](/shop/guitars-basses/katoh-mcg20-3-3-4-nylon-string-classical-guitar/). The [Katoh MCG40C](/shop/guitars-basses/katoh-mcg40c-classical-guitar-cedar-mahogany/) is a common next step with a cedar top. The [EV10](/shop/guitars-basses/katoh-ev10-evolution-classical-guitar-w-solid-spruce-top/) has a solid spruce top at a modest price.',
        ],
      },
      {
        heading: 'Should you choose a cedar or a spruce top?',
        paragraphs: [
          'Neither is better. Cedar tends to sound warm and responds easily to a light touch. Spruce tends to sound clearer and holds together when you play hard. Many players pick with their ears, so listen to recordings of both. The letter C or S in most model names tells you which one it is.',
          'The [Katoh MCG80C](/shop/guitars-basses/katoh-mcg80c-classical-guitar-cedar-rosewood/) has a cedar top, and the [MCG80S](/shop/guitars-basses/katoh-mcg80s-classical-guitar-spruce-rosewood/) is the spruce partner. For concert use, the [Katoh Madrid](/shop/guitars-basses/katoh-madrid-classical-guitar-w-case-spruce-rosewood/) includes a case. If you play Spanish styles, the [KF](/shop/guitars-basses/katoh-kf-flamenco-guitar-spruce-agathis/) is a Katoh flamenco guitar with a spruce top.',
        ],
      },
    ],
    faq: [
      { q: 'Do Katoh guitars use nylon strings?', a: 'The classical and flamenco models do. Do not fit steel strings to a Katoh nylon string guitar, because the extra tension can damage it.' },
      { q: 'Which Katoh guitar can I plug in?', a: 'Look for EQ in the name, such as the [MCG40CEQ](/shop/guitars-basses/katoh-mcg40ceq-classical-guitar-w-pickup-cedar-mahogany/). The [Katoh Hispania](/shop/guitars-basses/katoh-hispania-chambered-solidbody-nylon-string-guitar-w-bag-natural/) range includes chambered models for stage use.' },
      { q: 'Is there a left-handed Katoh classical guitar?', a: 'Yes. The [MCG40CEQL](/shop/guitars-basses/katoh-mcg40ceql-classical-guitar-w-pickup-left-handed-cedar/) is left-handed and has a pickup.' },
      { q: 'Is a case included?', a: 'Only where the name says “w/Case” or “w/Bag”. Check the product page before you order.' },
    ],
  },

  sonor: {
    title: 'Sonor Drums: Kits, Shell Packs & Snares',
    description: 'Shop Sonor drums, including AQX, AQ1, AQ2, SQ1 and SQ2 kits, plus Kompressor and artist snares. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'Sonor Drums: Kits, Shell Packs & Snare Drums',
    intro: 'Choose Sonor drums by room, style and budget, from compact AQX kits for small spaces to SQ1 and SQ2 shell packs for stage and studio.',
    sections: [
      {
        heading: 'Which Sonor drums suit your style?',
        paragraphs: [
          'Start with the bass drum size, because it shapes the whole kit. A small bass drum is quick, light and easy to fit in a car. A 22-inch bass drum gives more weight for rock and pop. Then think about the wood. Maple is often described as warm, and birch as focused and punchy.',
          'The [Sonor AQ2](/shop/drums-percussion/sonor-bop-aq2-all-maple-drum-shell-pack-white-pearl/) range is all maple, with small Bop, Safari and Martini sizes for jazz and tight stages. The [Sonor AQ1](/shop/drums-percussion/sonor-stage-aq1-5pc-drum-kit-w-hardware-piano-white/) is a birch Sonor drum kit that includes hardware. For more output, compare the [Sonor SQ1](/shop/drums-percussion/sonor-sq1-3pc-drum-kit-shell-pack-cruiser-blue-12tt-14ft-20bd/) shell packs.',
        ],
      },
      {
        heading: 'What is included in a shell pack?',
        paragraphs: [
          'A shell pack is the drums only. Cymbals, stands, pedals and a stool are extra, and some packs leave out the snare as well. A full kit with hardware costs more at first but may be cheaper than buying each part. Write down what you already own, then compare the lists.',
          'If you need everything, the [AQX Stage](/shop/drums-percussion/sonor-aqx-stage-drum-kit-w-hardware-cymbals-black-midnight-sparkle/) is a Sonor drum set with hardware and cymbals. The [AQX Jungle](/shop/drums-percussion/sonor-aqx-jungle-drum-kit-blue-ocean-sparkle-shell-pack-only/) is shells only. At the top of the range, the [Sonor SQ2](/shop/drums-percussion/sonor-sq2-4pc-beech-wood-drum-kit-shell-pack-grey-white-finish-black-hw-10x8-12x/) pack here is beech.',
        ],
      },
    ],
    faq: [
      { q: 'Are Sonor drums a good choice for beginners?', a: 'AQX is the simplest place to start, as some Sonor drum kits in that series come ready with hardware and cymbals.' },
      { q: 'Which Sonor snare should I add?', a: 'The [Kompressor steel snare](/shop/drums-percussion/sonor-kompressor-14x6-5-steel-snare-drum/) is bright and loud. The [Sonor Benny Greb snare drum](/shop/drums-percussion/sonor-benny-greb-13x5-75in-snare-drum-vintage-brass-w-centred-stripe/) is a smaller brass artist model.' },
      { q: 'Can I buy Sonor drums in Australia with a local warranty?', a: 'Yes. We sell Sonor drums Australia-wide with an official local warranty. See [shipping](/shipping/) for large item delivery.' },
      { q: 'Can I pay in instalments?', a: 'Pay in 4 is available on products from $400 AUD with no interest, subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  nux: {
    title: 'NUX Pedals, Multi-Effects & Mighty Amps',
    description: 'Shop NUX pedals, MG multi-effects, Mighty amps and wireless in-ear systems for guitar and bass. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'NUX Pedals, Multi-Effects & Practice Amps',
    intro: 'Build a board with small NUX pedals, or replace it with one MG processor, then practise anywhere with a Mighty headphone amp or portable combo.',
    sections: [
      {
        heading: 'Which NUX pedals should you start with?',
        paragraphs: [
          'Buy for the sound you miss most. An overdrive warms up a clean amp and is the usual first pedal. A delay adds space to lead lines. A tuner and a proper power supply come next. If you want many sounds but only need one at a time, a multi-effects unit may cost less overall.',
          'For drive, the [Tube Man MKII](/shop/amps-effects/nux-nu-x-nod-2-tube-man-mkii-overdrive-pedal/) is a low-cost NUX guitar effect pedal. The [Atlantic](/shop/amps-effects/nux-nu-x-ndr-5-atlantic-delay-and-reverb-pedal/) puts delay and reverb in one box. To practise over your own chords, the [JTC Drum and Loop Pro](/shop/amps-effects/nux-nu-x-ndl-5-jtc-drum-and-loop-pro-dual-switch-looper-pedal/) is a NUX looper with drum patterns.',
        ],
      },
      {
        heading: 'Is a multi-effects unit better than separate pedals?',
        paragraphs: [
          'It depends on how you play. One processor is lighter, saves presets and can send a finished sound straight to a PA or a computer. Separate pedals are quicker to adjust with your hands, and you can change one at a time. Many players use both, with a favourite drive in front.',
          'The [NUX MG 300](/shop/amps-effects/nux-nu-x-mg-300-modelling-guitar-processor/) is a compact all-in-one, and the [MKII](/shop/amps-effects/nux-nu-x-mg-300mkii-guitar-modeling-processor/) is the newer version. The [NUX MG-50 Li](/shop/amps-effects/nux-mg-50li-guitar-bass-modeler-and-profiler-black/) is the larger option for guitar and bass. If you prefer single stompboxes, the [Cerberus](/shop/amps-effects/nux-nu-x-nme-3-cerberus-integrated-effects-and-controller/) brings several into one board.',
        ],
      },
    ],
    faq: [
      { q: 'Do NUX pedals work with bass?', a: 'Many do, but some are voiced for guitar. Check the product page, or [contact us](/contact/) with the model name.' },
      { q: 'What is the NUX Mighty Plug?', a: 'The [Mighty Plug Pro](/shop/amps-effects/nux-nu-x-mighty-plug-pro-bt-guitar-and-bass-amp-modelling-earphone-amplug/) plugs into your guitar and sends amp sounds to headphones. If you want a speaker, a NUX amp such as the [Mighty 8BT MKII](/shop/amps-effects/nux-nu-x-mighty-8bt-mkii-portable-digital-8w-guitar-amplifier-w-bluetooth/) is portable.' },
      { q: 'Can NUX guitar pedals be used in stereo?', a: 'Some can. The [NUX Dual Loop stereo](/shop/amps-effects/nux-nu-x-monarch-series-dual-loop-stereo-pedal/) pedal lets you switch two effect loops.' },
      { q: 'Is there a NUX drum kit?', a: 'Yes. The [DM210](/shop/drums-percussion/nux-nu-x-dm210-portable-8-piece-electronic-drum-kit/) is a portable electronic kit.' },
    ],
  },

  'bam-cases': {
    title: 'BAM Cases for Violin, Sax, Cello & More',
    description: 'Shop BAM cases for violin, saxophone, cello, clarinet, oboe and trombone, from Classic to Hightech. Genuine Australian stock, AUD prices inc. 10% GST.',
    h1: 'BAM Cases for Strings, Woodwind & Brass',
    intro: 'Protect an instrument you care about with BAM cases, made in fitted shapes for violin, saxophone, cello, clarinet, oboe, trombone and classical guitar.',
    sections: [
      {
        heading: 'Which BAM cases are best for travel?',
        paragraphs: [
          'Decide how you will carry it. For walking and trains, low weight and good straps matter most. For flights, size matters more, so check your airline’s cabin limits before you buy. A shaped case is smaller and lighter, while an oblong case has more room for a shoulder rest, music and spare strings.',
          'The [Hightech Cabin](/shop/brass-woodwind/bam-hightech-cabin-violin-case-black-carbon-2003xlc/) is a BAM Hightech violin case in a short shape for travel. The [Hightech Slim](/shop/brass-woodwind/bam-hightech-slim-violin-case-navy-blue-2000xlb/) is a close-fitting alternative. If you carry more accessories, choose the [Hightech Oblong](/shop/brass-woodwind/bam-hightech-oblong-violin-case-black-carbon-2001xlc/). No case makes an instrument safe in the hold, so ask the airline first.',
        ],
      },
      {
        heading: 'How do you choose a case for saxophone?',
        paragraphs: [
          'Match the case to your exact instrument: alto or tenor, and any unusual bell or key shape. A soft-sided case is cheaper and easy to store. A hard shell protects better in a full van. Pockets help if you carry reeds, a neck and sheet music, but they make the case bulkier.',
          'The [Softpack Alto](/shop/brass-woodwind/bam-softpack-alto-sax-case-black-4001sn/) is a lighter BAM alto sax case. For more protection, compare the [Cabine Tenor](/shop/brass-woodwind/bam-4012snn-cabine-tenor-saxophone-case-black/), a BAM Cabine tenor sax case with a compact shape. The [Hightech Tenor](/shop/brass-woodwind/bam-hightech-tenor-sax-case-with-pocket-black-carbon-4102xlpc/) adds a pocket.',
        ],
      },
    ],
    faq: [
      { q: 'Will BAM cases fit my instrument?', a: 'Measure the body length, the widest point and the depth, then [contact us](/contact/) before you order. Older and handmade instruments can vary.' },
      { q: 'Is there a BAM cello case?', a: 'Yes. The [Hightech Compact](/shop/brass-woodwind/bam-hightech-compact-cello-case-black-carbon-1004xlc/) comes in black carbon and silver carbon looks.' },
      { q: 'What is the lowest-cost BAM violin case here?', a: 'The [Classic III](/shop/brass-woodwind/bam-st-germain-classic-iii-violin-case-black-sg5003sn/) styles are the most affordable. A [BAM clarinet case](/shop/brass-woodwind/bam-trekking-bb-clarinet-case-black-3027sbn/) costs less again.' },
      { q: 'Do you sell BAM cases in Australia for guitar?', a: 'Yes. The [Classic ABS](/shop/guitars-basses/bam-classic-abs-classical-guitar-case-black/) is a BAM classical guitar case. We deliver BAM cases Australia-wide.' },
    ],
  },

  arturia: {
    title: 'Arturia MIDI Keyboard, Synth & MiniFuse',
    description: 'Shop an Arturia MIDI keyboard, synth or MiniFuse interface, from MicroLab to KeyLab and PolyBrute. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Arturia MIDI Keyboards, Synths & Interfaces',
    intro: 'Pick an Arturia MIDI keyboard for your software, a hardware synth for the stage, or a MiniFuse interface to record vocals and guitar.',
    sections: [
      {
        heading: 'Which Arturia MIDI keyboard should you buy?',
        paragraphs: [
          'Choose the number of keys first. Twenty-five keys fit beside a laptop and are fine for beats and bass lines. Forty-nine or sixty-one let you play with two hands. Eighty-eight suits pianists. After that, decide if you want pads, faders and knobs, because they add cost and take up room on the desk.',
          'The [Arturia MiniLab](/shop/keys-synths/arturia-minilab-37-keyboard-controller-black/) 37 gives you more notes than the usual mini board. The [KeyLab Essential 61](/shop/keys-synths/arturia-keylab-essential-3-61-key-controller-black/) is a good all-rounder. The [Arturia KeyLab](/shop/keys-synths/arturia-keylab-61-mk3-midi-controller-61-keys-black/) MK3 adds more hands-on control, and the [Arturia KeyLab 88](/shop/keys-synths/arturia-keylab-88-mkiii-keyboard-controller-black/) is the full-size choice.',
        ],
      },
      {
        heading: 'Do you need a controller or a synth?',
        paragraphs: [
          'A controller makes no sound of its own. It plays software on a computer or another instrument. A synth makes sound by itself, so you can take it on stage without a laptop. If you already record with software, a controller costs less. If you want to turn real knobs and explore, choose a synth.',
          'The [MicroFreak](/shop/keys-synths/arturia-microfreak-experimental-hybrid-synth/) is an unusual small Arturia synthesizer, and the [MiniFreak](/shop/keys-synths/arturia-minifreak-6-voice-polyphonic-hybrid-keyboard-synth/) plays up to six voices. The [Arturia AstroLab 37](/shop/keys-synths/arturia-astrolab-37-synth/) is a compact stage keyboard. To run several instruments in time, the [Arturia KeyStep Pro](/shop/keys-synths/arturia-keystep-pro-keyboard-controller/) is a keyboard and sequencer in one.',
        ],
      },
    ],
    faq: [
      { q: 'Does an Arturia MIDI keyboard need a computer?', a: 'For most sounds, yes. Models with MIDI out can also play a hardware synth directly.' },
      { q: 'Which Arturia MiniFuse should I choose?', a: 'The [MiniFuse 1](/shop/music-audio/arturia-minifuse-1-audio-interface-black/) records one microphone. The [Arturia MiniFuse 2](/shop/music-audio/arturia-minifuse-2-audio-interface-black/) records two sources, such as voice and guitar.' },
      { q: 'What is the Arturia BeatStep for?', a: 'The [BeatStep](/shop/keys-synths/arturia-beatstep-compact-control-powerhouse/) has pads and knobs for triggering sounds and simple patterns. The BeatStep Pro is a larger sequencer.' },
      { q: 'Can I return it if it does not suit me?', a: 'See our [returns page](/returns/) for the time limits and conditions.' },
    ],
  },

  bach: {
    title: 'Bach Trumpet, Trombone & Mouthpieces',
    description: 'Shop a Bach trumpet, trombone or mouthpiece, from student models to Stradivarius, plus oils and care. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Bach Trumpets, Trombones & Mouthpieces',
    intro: 'Find a Bach trumpet for school or stage, compare Stradivarius models, and choose a mouthpiece for trumpet, cornet, flugelhorn, horn, trombone or tuba.',
    sections: [
      {
        heading: 'Which Bach trumpet is right for your level?',
        paragraphs: [
          'Beginners need an instrument that is easy to blow, tough and simple to service. A step-up model suits a student who practises daily and plays in a band. Professional models cost much more, and the differences are subtle, so try to play before you decide. Ask your teacher which bell and bore they suggest.',
          'The [BTR212](/shop/brass-woodwind/bach-btr212-student-bb-trumpet-lacquer/) is the student choice, and the [BAVB400S](/shop/brass-woodwind/bach-intermediate-step-up-bb-trumpet-silver-bavb400s/) is a silver step-up model. For advanced players, the [180S37](/shop/brass-woodwind/bach-180-stradivarius-bb-trumpet-37-bell-silver-plated-csb180s37/) is a Vincent Bach trumpet from the Stradivarius line with a 37 bell. The [180S43](/shop/brass-woodwind/bach-180-stradivarius-bb-trumpet-43-bell-silver-plated-csb180s43/) has a 43 bell.',
        ],
      },
      {
        heading: 'How do you choose a mouthpiece size?',
        paragraphs: [
          'With this brand, a smaller number usually means a wider cup, and a letter closer to A means a deeper one. Wide and deep gives a fuller tone but takes more strength. Shallow helps with high notes. Change one thing at a time, and give your lips a few weeks to adjust.',
          'A [Bach 7C trumpet mouthpiece](/shop/brass-woodwind/bach-trumpet-mouthpiece-7c/) is a common starting size. A Bach 3C trumpet mouthpiece is a little wider, and the [Megatone 3C](/shop/brass-woodwind/bach-megatone-trumpet-mouthpiece-3c/) has a heavier body. Orchestral players can compare each [Bach Symphonic trumpet mouthpiece](/shop/brass-woodwind/bach-symphonic-trumpet-mouthpiece-1-5c-25-thr-csbs6511hc5/) by throat size.',
        ],
      },
    ],
    faq: [
      { q: 'Will any mouthpiece fit my Bach trumpet?', a: 'A standard Bach trumpet mouthpiece will. Cornet and flugelhorn mouthpieces have different shanks, so buy the one made for your instrument.' },
      { q: 'Is there a Bach trombone for students?', a: 'Yes. The [BTB212](/shop/brass-woodwind/bach-btb212-student-bb-tenor-trombone/) is the student tenor. For trombone mouthpieces, check if you need a small or large shank.' },
      { q: 'Do you stock other brass mouthpieces?', a: 'Yes. There is a [Bach flugelhorn mouthpiece](/shop/brass-woodwind/bach-flugelhorn-mouthpiece-5c/), a [Bach French horn mouthpiece](/shop/brass-woodwind/bach-classic-french-horn-mouthpiece-11-csb33611/) and a [Bach tuba mouthpiece](/shop/brass-woodwind/bach-classic-tuba-mouthpiece-24w-csb33524w/).' },
      { q: 'Which oil should I use?', a: 'Use [valve oil](/shop/brass-woodwind/bach-valve-oil-bavo1885/) for valves and [slide grease](/shop/brass-woodwind/bach-tuning-slide-grease-ba1887/) for tuning slides. They are not the same.' },
    ],
  },

  canon: {
    title: 'Canon Digital Camera, Lens & Cinema Range',
    description: 'Shop a Canon digital camera, RF or EF lens, camcorder or Cinema EOS body. Genuine Australian stock with official local warranty. AUD prices inc. GST.',
    h1: 'Canon Digital Cameras, Lenses & Video',
    intro: 'Choose a Canon digital camera for travel, family, paid photo work or film sets, then match it with the right lens, battery and flash.',
    sections: [
      {
        heading: 'Which Canon digital camera should you buy?',
        paragraphs: [
          'Start with what you shoot. For holidays, a compact is easy to carry. For learning, choose a small mirrorless body with a kit lens. For weddings and sport, a full-frame body handles low light better. Keep part of your budget for lenses, because you will probably own them for longer than the camera.',
          'The [EOS R50](/shop/photography/canon-eos-r50-mirrorless-camera-with-18-45mm-lens/) is a friendly start with interchangeable lenses. The [Canon R6 Mark II](/shop/photography/canon-eos-r6-mark-ii-mirrorless-camera-body-only/) is a full-frame body for photo and video. The [Canon R5 Mark II](/shop/photography/canon-eos-r5-mark-ii-mirrorless-digital-camera-body-only/) adds more resolution. In compact Canon cameras, see the [PowerShot G7 X Mark III](/shop/photography/canon-powershot-g7-x-mark-iii-digital-camera-silver/).',
        ],
      },
      {
        heading: 'Which model is best for video work?',
        paragraphs: [
          'A camcorder is simplest for long events, because the zoom, screen and audio inputs are built in. A cinema body gives you more control over the picture and accepts different lenses, but you need to add support, sound and power. Hybrid mirrorless cameras sit between the two, so they suit small crews.',
          'The [XA60](/shop/video/canon-xa60-professional-uhd-4k-camcorder/) is a compact Canon video camera for events and interviews. The [Canon C50](/shop/video/canon-eos-c50-full-frame-cinema-camera/) is a full-frame cinema body, and the [EOS C80](/shop/video/canon-eos-c80-cinema-body/) sits above it in price. For rooms and live streams, the [CR-N300](/shop/streaming-podcasting/canon-cr-n300-4k-ndi-ptz-camera-with-20x-zoom-black/) is a remote-controlled camera.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use older Canon lenses on a new body?', a: 'Yes. The [Canon EF to RF adapter](/shop/video/canon-ef-eos-r-mount-adapter/) lets EF and EF-S lenses work on EOS R bodies. Canon RF lenses do not fit DSLR cameras.' },
      { q: 'Does a Canon digital camera come with a lens?', a: 'Only if the name lists one. “Body only” means you need to buy a lens as well.' },
      { q: 'Are your Canon cameras Australian stock?', a: 'Yes. We sell genuine stock with the official local warranty, so you can buy Canon cameras Australia-wide with support here.' },
      { q: 'Which lens should I add first?', a: 'The [RF 50mm f/1.8](/shop/video/canon-rf-50mm-f-1-8-stm-lens/) is small, bright and good for portraits.' },
    ],
  },

  cort: {
    title: 'Cort Guitars: Acoustic, Electro & Mini',
    description: 'Shop Cort guitars, from the AD810 and Earth Mini to MR710F and the Gold series, with left-handed options. Genuine Australian stock, AUD inc. GST.',
    h1: 'Cort Guitars: Acoustic, Acoustic Electric & Mini',
    intro: 'Compare Cort guitars for first lessons, travel, songwriting and stage, with small bodies, left-handed models and pickups ready for a PA.',
    sections: [
      {
        heading: 'Which Cort guitars are best for beginners?',
        paragraphs: [
          'Pick a body that feels comfortable when you sit down. A dreadnought is loud and full, but it can feel large for smaller players. A mini or concert body is easier to hold. A guitar that is comfortable gets played more, and that matters more than extra features when you are starting out.',
          'The [AD810](/shop/guitars-basses/cort-ad810-acoustic-guitar-natural/) is a simple dreadnought, and the Cort acoustic guitar AD810 also comes [left-handed](/shop/guitars-basses/cort-ad810-dreadnought-acoustic-guitar-natural-left-handed/). For small hands or travel, look at the [Cort Earth Mini](/shop/guitars-basses/cort-earth-mini-acoustic-guitar-open-pore-natural/) or the [AD Mini](/shop/guitars-basses/cort-ad-mini-acoustic-guitar-mahogany-admm/). The [Trailblazer pack](/shop/guitars-basses/cort-trailblazer-acoustic-guitar-package-cap810/) is a starter package, which saves choosing each part yourself.',
        ],
      },
      {
        heading: 'When do you need a pickup?',
        paragraphs: [
          'You need one if you play through a PA, record without a microphone or use effects. At home, you may never plug in, so a plain acoustic gives you more guitar for the money. If you might perform later, choosing a pickup now is easier than having one fitted, and most still sound natural unplugged.',
          'The [Cort MR710F](/shop/guitars-basses/cort-mr710f-acoustic-electric-guitar-w-gig-bag/) is a Cort acoustic electric guitar with a gig bag, and there is a [12-string version](/shop/guitars-basses/cort-mr710f-12-12-string-acoustic-electric-guitar/). The [SFX-ME](/shop/guitars-basses/cort-sfx-me-acoustic-electric-guitar-natural/) costs less. For a finer instrument, the [Cort Gold](/shop/guitars-basses/cort-gold-a8-acoustic-electric-guitar-w-deluxe-soft-case-light-burst/) A8 includes a deluxe soft case.',
        ],
      },
    ],
    faq: [
      { q: 'Do you stock left-handed Cort guitars?', a: 'Yes. The AD810, [AD880CE](/shop/guitars-basses/cort-ad880cel-standard-series-acoustic-electric-guitar-left-handed/) and [MR710F](/shop/guitars-basses/cort-mr710fl-acoustic-electric-guitar-left-handed/) each have a left-handed version.' },
      { q: 'Do you have a Cort bass?', a: 'Yes. The [A4 Plus Artisan](/shop/guitars-basses/cort-a4pl-artisan-bass-open-pore-black-cherry/) is a four-string bass.' },
      { q: 'Does a Cort acoustic guitar come with a bag?', a: 'Some do. Look for “w/Bag”, “w/Gigbag” or “w/Soft Case” in the name.' },
      { q: 'Where can I buy Cort guitars in Australia?', a: 'You can order them here with a local warranty. We ship Cort guitars Australia-wide, and [delivery details](/shipping/) are on our shipping page.' },
    ],
  },

  dzofilm: {
    title: 'DZOFilm Lenses: Vespid, Arles & Pavo',
    description: 'Shop DZOFilm lenses: Vespid and Arles primes, Pictor and Catta zooms, Pavo anamorphics and Octopus adapters. Genuine Australian stock, AUD inc. GST.',
    h1: 'DZOFilm Lenses: Cine Primes, Zooms & Anamorphic',
    intro: 'Build a matched cine set with DZOFilm lenses, from Vespid primes and Pictor zooms to fast Arles glass and Pavo 2x anamorphics.',
    sections: [
      {
        heading: 'Which DZOFilm lenses should you choose first?',
        paragraphs: [
          'Decide between primes and zooms. Primes are faster and lighter on a gimbal, and they push you to plan each shot. A zoom covers several focal lengths, so a small crew loses less time changing lenses. Also check your sensor size, because a Super 35 lens may not cover a full-frame camera.',
          'The [Vespid 35mm](/shop/video/dzofilm-vespid-35mm-t2-1-lens-pl-and-ef-mounts/) is an easy way into DZOFilm prime lenses. The [seven-lens set](/shop/video/dzofilm-vespid-prime-7-lens-kit-v2-pl-and-ef-mounts/) is the DZOFilm Vespid Prime 7 lens kit for a complete range. For Super 35, the [DZOFilm Pictor Zoom](/shop/video/dzofilm-pictor-zoom-20-55mm-t2-8/) covers 20 to 55mm. The full-frame [DZOFilm Catta Ace](/shop/video/dzofilm-catta-ace-35-80mm-t2-9/) starts at 35mm.',
        ],
      },
      {
        heading: 'When should you use Arles, Gnosis or Pavo?',
        paragraphs: [
          'Choose Arles when you need a very fast aperture for low light or shallow focus. Gnosis is for close detail, such as products, food and eyes. Pavo is anamorphic, so it squeezes a wide view onto the sensor, and you stretch the picture back in the edit. Hire or borrow before you commit to a full set.',
          'The [DZOFilm Arles](/shop/video/dzofilm-arles-35mm-t1-4-ff-vv-prime-cine-lens-pl-mount-metres/) 35mm opens to T1.4. The [DZOFilm Gnosis](/shop/video/dzofilm-65mm-t2-8-gnosis-macro-prime-lens-lpl-with-pl-and-ef-mounts-imperial/) 65mm is a macro prime. For a DZOFilm Pavo anamorphic look, compare the [40mm](/shop/video/dzofilm-pavo-40mm-t2-1-2x-anamorphic-prime-lens-blue-coating-pl-ef-mount-metres/) with the [three-lens set](/shop/video/dzofilm-pavo-2x-anamorphic-32-55-t2-1-and-100mm-t2-4-3-lens-set-neutral-coating/).',
        ],
      },
    ],
    faq: [
      { q: 'Will DZOFilm lenses fit my camera?', a: 'Check the mount in the name. Many are PL or EF. A [DZOFilm Octopus adapter](/shop/video/dzofilm-octopus-lens-adapter-pl-to-sony-e-body/) can put a PL lens on a mirrorless body.' },
      { q: 'Are focus scales in feet or metres?', a: 'Both exist. The product name says metres, metric, feet or imperial, so match it to the way your focus puller works.' },
      { q: 'What is the difference between DZOFilm Vespid and Vespid II?', a: 'The [Vespid II 35mm](/shop/video/dzofilm-vespid-ii-35mm-t1-9-prime-lens-arri-pl-metres/) is faster at T1.9, compared with T2.1 on the first version.' },
      { q: 'Can I pay by card?', a: 'Yes, on orders from $1,999. We email a secure payment link after you place the order. See [financing](/financing/) for other options.' },
    ],
  },

  aquarian: {
    title: 'Aquarian Drum Heads: Snare, Tom & Kick',
    description: 'Shop Aquarian drum heads for snare, toms and bass drum, including Super-Kick, Response 2 and Studio-X. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Aquarian Drum Heads for Snare, Toms & Bass Drum',
    intro: 'Refresh a tired kit with Aquarian drum heads in clear or coated finishes, one or two plies, with sizes from 8 to 22 inches.',
    sections: [
      {
        heading: 'Which Aquarian drum heads should you choose?',
        paragraphs: [
          'Start with the number of plies. A single-ply head is open, bright and sensitive, which suits jazz, funk and lighter playing. A two-ply head is thicker, has a shorter ring and lasts better if you hit hard. Then pick the surface. Clear sounds brighter, while coated is warmer and works with brushes.',
          'For an open sound, try the [Classic Clear 12](/shop/drums-percussion/aquarian-12-inch-drum-head-clear-single-ply-cc12-classic-clear/). For a stronger attack, use the two-ply [Response 2](/shop/drums-percussion/aquarian-12-inch-drum-head-clear-2-ply-rsp2-12-response-2/). The [Studio-X 13](/shop/drums-percussion/aquarian-tcsx13-studio-x-13in-drum-head-coated/) has a ring that reduces overtones. If you play brushes, choose a coated head from 10 to 16 inches.',
        ],
      },
      {
        heading: 'What do you need for snare and bass drum?',
        paragraphs: [
          'A snare uses two different heads. The top one is struck, and the bottom one is very thin so the wires can respond. Never swap them. A bass drum also has a batter side and a front side. A built-in muffling ring on the batter side can save you from adding a pillow.',
          'Among Aquarian snare drum heads, the [Power Dot 14](/shop/drums-percussion/aquarian-14-inch-drum-head-coated-w-power-dot-tcpd14-texture-coated/) is an Aquarian Texture Coated 14-inch head with extra strength in the centre. Fit the [snare side head](/shop/drums-percussion/aquarian-14-inch-snare-drum-head-clear-snare-side-ccsn14-classic-clear/) underneath. For bass drum, compare the [Super-Kick I](/shop/drums-percussion/aquarian-22-inch-bass-drum-head-clear-single-ply-ski22-super-kick-i/), listed as an Aquarian Super Kick 22-inch single ply.',
        ],
      },
    ],
    faq: [
      { q: 'How do I measure for Aquarian drum heads?', a: 'Measure across the drum shell without the hoop. A shell that is 14 inches wide takes a 14-inch head.' },
      { q: 'What is the difference between Super-Kick I and II?', a: 'Super-Kick I has one ply and is more open. The [Super-Kick II](/shop/drums-percussion/aquarian-22-inch-bass-drum-head-clear-2-ply-skii22-super-kick-ii/), or Aquarian Super Kick 2 22-inch, has two plies and more punch.' },
      { q: 'Do you have Aquarian black drum heads?', a: 'Yes. The [black ported 22](/shop/drums-percussion/aquarian-22-inch-bass-drum-head-black-s-hole-smptcc22bbk-ported/) is for the front of the bass drum. Other Aquarian bass drum heads come clear or coated.' },
      { q: 'How often should I change an Aquarian drum head?', a: 'Replace it when it will not hold its tuning, or when you see dents or worn coating. We post Aquarian drum heads Australia-wide.' },
    ],
  },

  'think-tank': {
    title: 'Think Tank Camera Bag, Backpack & Roller',
    description: 'Find a Think Tank camera bag for travel or location work: backpacks, slings, holsters and rolling cases. Genuine Australian stock, AUD inc. GST.',
    h1: 'Think Tank Camera Bags, Backpacks & Rollers',
    intro: 'Choose a Think Tank camera bag by the gear you carry and how you travel, from a small holster to a backpack or a rolling airport case.',
    sections: [
      {
        heading: 'Which Think Tank camera bag suits you?',
        paragraphs: [
          'Lay out the gear you take on a normal day, not everything you own. One camera with a lens fits a holster or small shoulder bag. Two bodies and several lenses need a backpack. Heavy lights, or long walks through airports, call for wheels. Leave a little room for the next lens you buy.',
          'The [Digital Holster 30](/shop/cases-bags/thinktank-digital-holster-30-v3-0/) is a ThinkTank digital holster for a camera with a longer lens attached. The Think Tank Photo [Mirrorless Mover 20](/shop/cases-bags/think-tank-photo-mirrorless-mover-20-marine-blue/) is for smaller systems. For a day out with a laptop, compare the [Urban Access 15](/shop/cases-bags/think-tank-photo-urban-access-backpack-15/), a slim Think Tank Photo backpack.',
        ],
      },
      {
        heading: 'Will a rolling case fit in the cabin?',
        paragraphs: [
          'Do not assume it will. Airlines set their own size and weight limits, and small regional planes are stricter than large jets. Measure the outside of the case, including wheels and handles, then compare it with your fare rules. Camera gear is heavy, so weigh the packed case at home before you leave.',
          'The [Think Tank Airport International](/shop/cases-bags/think-tank-airport-international-v3-0/) and [Airport Navigator](/shop/cases-bags/think-tank-airport-navigator-v2-0/) are smaller rolling styles. The [Think Tank Airport Security V3](/shop/cases-bags/think-tank-photo-airport-security-v3/) holds more. For lights and stands that travel by road, look at the [Production Manager 50](/shop/cases-bags/think-tank-photo-production-manager-50-v2-rolling-gear-case/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a Think Tank camera bag waterproof?', a: 'Treat it as weather resistant, not waterproof. Use a rain cover in heavy rain, and never put a bag in water.' },
      { q: 'What Think Tank luggage works on rough ground?', a: 'A backpack with wheels gives you both options. See the [StreetWalker Rolling Backpack](/shop/cases-bags/thinktank-streetwalker-rolling-backpack-v2-0/).' },
      { q: 'Which Think Tank bags are for wildlife lenses?', a: 'The [FirstLight 46L+](/shop/cases-bags/thinktank-firstlight-46l-backpack/) is among the largest Think Tank Photo bags here. Check your lens length against the inside measurements.' },
      { q: 'Can I return Think Tank camera bags?', a: 'Eligible items can be returned under our [returns policy](/returns/). Keep the tags on until you have tested the fit.' },
    ],
  },

  'bosphorus-cymbals': {
    title: 'Bosphorus Cymbals: Ride, Crash & Hi-Hats',
    description: 'Shop Bosphorus cymbals, including Traditional, Antique, Turk and New Orleans rides, crashes and hi-hats. Genuine Australian stock, AUD inc. GST.',
    h1: 'Bosphorus Cymbals: Rides, Crashes & Hi-Hats',
    intro: 'Compare Bosphorus cymbals by series, size and weight, then build a set of ride, hi-hats, crash and splash that works for your music.',
    sections: [
      {
        heading: 'Which Bosphorus cymbals should you choose?',
        paragraphs: [
          'Listen for tone first, then think about volume. Thin cymbals open quickly, sound darker and blend with quiet music. Heavier ones are brighter and cut through loud guitars. If you play small rooms, choose thin or medium. If you play loud stages, go heavier, because a cymbal that is too thin can crack when hit hard.',
          'The Gold series has bright and rock choices, such as the [16-inch Power Crash](/shop/drums-percussion/bosphorus-gold-series-16in-power-crash-cymbal/). The Traditional series covers a wide mix, including the [14-inch Dark Hi-Hats](/shop/drums-percussion/bosphorus-traditional-series-14in-dark-hi-hats/). For thin, drier sounds, look at Bosphorus Turk cymbals such as the [18-inch Thin Crash](/shop/drums-percussion/bosphorus-turk-series-18in-thin-crash-cymbal/).',
        ],
      },
      {
        heading: 'How do you build a set?',
        paragraphs: [
          'Buy the ride and hi-hats first, because you play them the most. Add one crash next, usually 16 to 18 inches. A second crash should be at least an inch or two different, so you can hear the change. Leave splash and china cymbals until last. They are fun, but you will use them less.',
          'A 20-inch Bosphorus ride cymbal is a flexible size. Compare the [Traditional Light Ride](/shop/drums-percussion/bosphorus-traditional-series-20in-light-ride-cymbal/) with the [New Orleans Ride](/shop/drums-percussion/bosphorus-new-orleans-series-20in-ride-cymbal/). Add the [Antique 14-inch Hi-Hats](/shop/drums-percussion/bosphorus-antique-series-14in-crisp-hi-hats/) and a [New Orleans 16-inch Crash](/shop/drums-percussion/bosphorus-new-orleans-series-16in-crash-cymbal/). You can mix series in one Bosphorus cymbal set, so choose by sound and not by logo.',
        ],
      },
    ],
    faq: [
      { q: 'Are Bosphorus cymbals good for jazz?', a: 'Several suit it well. Start with thin or light rides, and see the [Antique Jazz Crash Ride](/shop/drums-percussion/bosphorus-antique-series-18in-jazz-crash-ride-cymbal/).' },
      { q: 'Do hi-hats come as a pair?', a: 'Yes. Hi-hats are sold as a matched top and bottom.' },
      { q: 'How do I stop a cymbal cracking?', a: 'Use a felt and sleeve, leave the wing nut a little loose, and strike with a glancing blow. Never clamp it tight.' },
      { q: 'Where can I find Bosphorus cymbals for sale locally?', a: 'You can order Bosphorus cymbals Australia-wide from this page. See [shipping](/shipping/) for delivery times.' },
    ],
  },

  efnote: {
    title: 'EFNOTE Drums: Electronic Kits & Pads',
    description: 'Shop EFNOTE drums, from the Mini and 3 series to Aura and Pro electronic kits, plus pads and cymbals. Genuine Australian stock, AUD inc. GST.',
    h1: 'EFNOTE Drums: Electronic Kits, Pads & Cymbals',
    intro: 'Play an electronic kit that looks like an acoustic one. EFNOTE drums range from the small Mini to full-size Pro kits for stage and studio.',
    sections: [
      {
        heading: 'Which EFNOTE drums are right for your room?',
        paragraphs: [
          'Measure the floor before you choose. Small kits fit a bedroom corner and are easier to move. Full-size kits feel closer to acoustic drums, but they need the same space. Think about neighbours too. Mesh heads are quiet, yet a kick pedal still sends thumps through the floor, so plan for a thick mat.',
          'The [EFNOTE Mini](/shop/drums-percussion/efnote-mini-compact-electronic-drum-kit/) is the compact choice. The [EFD3B](/shop/drums-percussion/efnote-efd3b-electronic-drum-kit-w-hardware/) is an EFNOTE electronic drum kit that comes with hardware. If you want more drums and cymbals, the [EFNOTE 7X](/shop/drums-percussion/efnote-est7x-electronic-drum-kit-w-a-c-e-package/) package is larger, and the [EFNOTE Aura](/shop/drums-percussion/efnote-aura-70-electronic-drum-kit/) 70 is another full-size option.',
        ],
      },
      {
        heading: 'What is different about the Pro series?',
        paragraphs: [
          'Pro kits are aimed at players who perform, and they use their own Pro sound module. They cost more, so they make sense if you perform often or need the kit to look right on camera. For home practice, a smaller series will do the job. Check what hardware is included in each package.',
          'The [Pro 500 Series](/shop/drums-percussion/efnote-pro-500-series-electronic-drum-kit-w-hardware/) kit includes hardware, and the [EFNOTE Pro 500X](/shop/drums-percussion/efnote-pro-500x-electronic-drum-kit/) is a bigger version. The [EFNOTE Pro 703X](/shop/drums-percussion/efnote-pro-703x-electronic-drum-kit-w-hardware/) is the highest-priced kit here. The [Pro module package](/shop/drums-percussion/efnote-pro-sound-module-base-control-accessories/) is sold separately.',
        ],
      },
    ],
    faq: [
      { q: 'Can I add more pads to EFNOTE drums?', a: 'Yes, if the module has a free input. Extension packs and single EFNOTE cymbals, such as the [16-inch crash ride](/shop/drums-percussion/efnote-efd-c16-16in-crash-ride-pad/), are available.' },
      { q: 'Is the EFNOTE hi hat sold separately?', a: 'Yes. The [14-inch hi-hat pads](/shop/drums-percussion/efnote-efd-h14-hi-hat-cymbal-pads/) can be ordered on their own. Check that your module supports them first.' },
      { q: 'Can I replace a worn mesh head?', a: 'Yes. Mesh heads come in sizes from 10 to 20 inches. Match the size to your pad.' },
      { q: 'Do you deliver EFNOTE drums in Australia?', a: 'Yes. We send EFNOTE drums Australia-wide. Large kits arrive in several boxes, so see [shipping](/shipping/) before you order.' },
    ],
  },

  pioneer: {
    title: 'Pioneer DJ Controllers, Decks & Mixers',
    description: 'Shop Pioneer DJ controllers, decks, mixers, turntables, headphones and speakers for home or club. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Pioneer DJ Controllers, Decks, Mixers & Headphones',
    intro: 'Learn, stream or play out with Pioneer DJ gear, from a two-channel controller for a laptop to all-in-one systems, mixers and turntables.',
    sections: [
      {
        heading: 'Which Pioneer DJ controller is best for beginners?',
        paragraphs: [
          'A two-channel controller teaches you everything you need: matching beats, setting levels and mixing two songs. It connects to a laptop and costs far less than club gear. Check which software it works with before you buy, because changing later means moving your music library. You will also need headphones and speakers.',
          'The [DDJ-FLX4](/shop/dj-live-sound/pioneer-ddj-flx4-2-channel-dj-controller/) is a common first Pioneer DJ controller. The [DDJ-REV1](/shop/dj-live-sound/pioneer-dj-ddj-rev-1-dj-controller/) uses a scratch-style layout. When you want four channels, the [DDJ-FLX10](/shop/dj-live-sound/pioneer-ddj-flx10-4-channel-dj-controller/) is the bigger Pioneer DDJ. For pads only, the [DDJ-XP2](/shop/dj-live-sound/pioneer-ddj-xp2-add-on-controller-for-rekordbox-dj-and-serato-dj-pro/) adds to the setup you have.',
        ],
      },
      {
        heading: 'Do you need a laptop to play?',
        paragraphs: [
          'Not always. An all-in-one system reads music from a USB drive, so you can play with no computer at all. Separate players and a mixer work the same way, and they are what many venues use. Controllers do need a laptop or another device. Always carry a second USB drive as a backup.',
          'The [XDJ-RX3](/shop/dj-live-sound/pioneer-dj-xdj-rx3-all-in-one-dj-system-for-rekordbox/) is a complete Pioneer XDJ system. The [OPUS-QUAD](/shop/dj-live-sound/pioneer-dj-opus-quad-all-in-one-dj-system/) has four channels. For separate Pioneer DJ decks, pair the [CDJ-900NXS](/shop/dj-live-sound/pioneer-dj-cdj-900nxs-pro-dj-multi-player/), a Pioneer CDJ player, with a Pioneer DJ mixer such as the [DJM-750MK2](/shop/dj-live-sound/pioneer-djm750mk2-4-channel-dj-mixer/).',
        ],
      },
    ],
    faq: [
      { q: 'Which Pioneer DJ headphones should I buy?', a: 'The [HDJ-X5](/shop/dj-live-sound/pioneer-hdj-x5k-dj-headphones-black-hdjx5k/) is the starting point. The [HDJ-X10](/shop/dj-live-sound/pioneer-hdj-x10k-dj-headphones-black-hdjx10k/) is the top model here. Try to buy closed cups that block noise.' },
      { q: 'Which Pioneer turntable is good for scratching?', a: 'Direct drive is what you want. Compare the [PLX-500](/shop/dj-live-sound/pioneer-plx-500-high-torque-direct-drive-turntable-black/) and the [PLX-1000](/shop/dj-live-sound/pioneer-plx-1000-pro-turntable/).' },
      { q: 'Do you sell Pioneer DJ speakers?', a: 'Yes. The [DM-40D BT](/shop/music-audio/pioneer-dm-40dbt-4in-compact-monitor-speakers-w-bluetooth-black/) is a small pair for a desk, and the VM series is larger.' },
      { q: 'Can I pay in four instalments?', a: 'Pay in 4 is available on products from $400 AUD, interest-free and subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  'gard-bags': {
    title: 'Gard Bags for Trumpet, Trombone & Tuba',
    description: 'Shop Gard bags for trumpet, cornet, flugelhorn, trombone, euphonium and tuba in leather or synthetic. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Gard Bags for Trumpet, Low Brass & More',
    intro: 'Carry brass comfortably with Gard bags, made in single, double and triple trumpet sizes and in shapes for horn, trombone, euphonium and tuba.',
    sections: [
      {
        heading: 'Which Gard bags fit your trumpet setup?',
        paragraphs: [
          'Count the instruments you take to most jobs. A single bag is light and easy on a train. A double holds two trumpets, or often a trumpet and something similar. A triple saves trips but is heavier when full. Compact versions take less space, so check there is still room for your mutes.',
          'The [single trumpet bag](/shop/brass-woodwind/gard-single-trumpet-gig-bag-synthetic-black-gatr1msk/) is the simplest Gard trumpet bag. The [compact double](/shop/brass-woodwind/gard-compact-double-trumpet-gig-bag-synthetic-black-gatr4mcsk/) suits two instruments. For three, choose a Gard triple trumpet gig bag such as the [compact triple](/shop/brass-woodwind/gard-compact-triple-trumpet-gig-bag-synthetic-black-gatr5mcsk/). If you double on flugel, the [Elite Trumpet and Flugel](/shop/brass-woodwind/gard-elite-trumpet-flugel-gig-bag-synthetic-black-w-tan-trim-gatr17esk/) works in place of a Gard trumpet flugelhorn case.',
        ],
      },
      {
        heading: 'Should you choose leather or synthetic?',
        paragraphs: [
          'Synthetic is lighter, costs less and is easier to wipe clean, so it suits students and daily use. Leather looks smart and ages well, but it needs occasional care and should be dried slowly if it gets wet. Both types are soft bags. If your instrument goes in a truck or a plane hold, use a hard case.',
          'Compare the two in the same shape. The [flugelhorn bag in synthetic](/shop/brass-woodwind/gard-single-flugelhorn-gig-bag-synthetic-black-gaflu2msk/) also comes in [brown leather](/shop/brass-woodwind/gard-single-flugelhorn-gig-bag-leather-brown-gaflu2mln/). For trombone there is a [synthetic version](/shop/brass-woodwind/gard-trombone-8in-bell-gig-bag-synthetic-black-slide-compartment-outside-gatb21m/) and a [leather version](/shop/brass-woodwind/gard-trombone-8in-bell-gig-bag-leather-black-slide-compartment-outside-gatb21mlk/).',
        ],
      },
    ],
    faq: [
      { q: 'How do I pick Gard bags for tuba?', a: 'Measure the bell width and the full height, then match both to the name. A Gard tuba gig bag may list a bell up to 19.5 inches, for example.' },
      { q: 'Are there Gard gig bags with wheels?', a: 'Yes. The [small 4/4 wheelie](/shop/brass-woodwind/gard-tuba-small-4-4-wheelie-gig-bag-synthetic-black-gatu62wbfsk/) and [large 4/4 wheelie](/shop/brass-woodwind/gard-tuba-large-4-4-wheelie-gig-bag-synthetic-black-gatu64wbfsk/) are for tuba.' },
      { q: 'Do Gard trumpet bags hold mutes?', a: 'It depends on the size. There is also a separate [mute bag](/shop/brass-woodwind/gard-trumpet-mute-bag-synthetic-gatr6msk/).' },
      { q: 'What if the bag does not fit?', a: '[Contact us](/contact/) before you order if you are unsure, and read our [returns page](/returns/) for the conditions.' },
    ],
  },

  ampeg: {
    title: 'Ampeg Bass Amp Heads, Combos & Cabs',
    description: 'Shop an Ampeg bass amp, from Rocket Bass combos to SVT and Venture heads, with cabs and pedals. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'Ampeg Bass Amps, Cabinets & Pedals',
    intro: 'Find an Ampeg bass amp for the bedroom, rehearsal room or a large stage, then match the head with the right cabinet and pedals.',
    sections: [
      {
        heading: 'Which Ampeg bass amp do you need?',
        paragraphs: [
          'Match the power to your drummer, not to your bedroom. A small combo is enough for practice. For rehearsals and small gigs, you need more power and at least a 12-inch or 15-inch speaker. If you play larger rooms, a separate head and cabinet lets you change one part without replacing everything.',
          'For home, the [Rocket Bass 108](/shop/amps-effects/ampeg-rocket-bass-rb-108-30w-bass-combo/) is the smallest combo, and the [Ampeg RB 110](/shop/amps-effects/ampeg-rocket-bass-rb-110-50w-bass-combo/) steps up to 50 watts. For gigs, the [RB-115](/shop/amps-effects/ampeg-rocket-bass-rb-115-200w-bass-combo/) has 200 watts. Light heads include the [Ampeg Venture V3](/shop/amps-effects/ampeg-venture-v3-bass-amp-head/) and the more powerful [Ampeg Venture V7](/shop/amps-effects/ampeg-venture-v7-bass-amp-head/).',
        ],
      },
      {
        heading: 'How do you match a head and cabinet?',
        paragraphs: [
          'Check two numbers: impedance in ohms and power in watts. The cabinet must not go below the lowest impedance the head allows. Its power rating should be higher than the head can deliver. Valve heads need special care, because running one with no speaker or the wrong setting can damage it.',
          'The [Ampeg SVT-CL Classic](/shop/amps-effects/ampeg-svt-cl-classic-bass-amp-head/) is an all-valve head that is often paired with an Ampeg 8x10 cab such as the [SVT-810E](/shop/amps-effects/ampeg-svt-810e-8x10-bass-cab/). The [Ampeg SVT-3PRO bass head](/shop/amps-effects/ampeg-svt-3pro-bass-head/) is a rack-size alternative. For easier lifting, use a smaller Ampeg bass cabinet like the [SVT-210AV](/shop/amps-effects/ampeg-svt-210av-2x10in-bass-cab/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use an Ampeg bass amp for guitar?', a: 'You can, but it will sound plain. Bass amps are voiced for low notes, so most guitarists prefer a guitar amp.' },
      { q: 'Which Ampeg SVT is easiest to carry?', a: 'The [Micro-VR](/shop/amps-effects/ampeg-micro-vr-bass-amp-head/) is a small head with the classic look. Ampeg bass amps in the Venture range are made to be light as well.' },
      { q: 'Is there an Ampeg pedal for overdrive?', a: 'Yes. The [Scrambler](/shop/amps-effects/ampeg-scrambler-bass-overdrive-pedal/) is the Ampeg Scrambler bass overdrive pedal. There are chorus, compressor and preamp pedals too.' },
      { q: 'Can I pay over time?', a: 'Pay in 4 is available on products from $400 AUD with no interest, subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  magnatone: {
    title: 'Magnatone Amps: Combos, Heads & Cabs',
    description: 'Shop Magnatone amps, from the Starlite and Kingston to the Twilighter, Panoramic and Slash models. Genuine Australian stock, AUD prices inc. GST.',
    h1: 'Magnatone Amps: Combos, Heads & Cabinets',
    intro: 'Compare Magnatone amps by size, sound and power, from small studio combos to stereo models with vibrato, plus matching heads and cabinets.',
    sections: [
      {
        heading: 'Which Magnatone amps suit home and studio?',
        paragraphs: [
          'Low power is an advantage here. A small valve amp reaches its best tone at a level you can live with, and it is easier to record. Eight to fifteen watts is still loud in a house, so think about your walls and neighbours. If you need clean sound with a drummer, choose something bigger.',
          'The [Magnatone Starlite](/shop/amps-effects/magnatone-starlite-1x8-combo/) is the smallest combo, with one 8-inch speaker. The [Magnatone Starlite Reverb](/shop/amps-effects/magnatone-starlite-reverb-10-8w-1x10in-combo-black/) adds reverb and comes with a 10-inch speaker too. The [Magnatone Kingston](/shop/amps-effects/magnatone-kingston-12w-1x12in-combo-brown/) has 12 watts and a 12-inch speaker, and the [Magnatone Varsity Reverb](/shop/amps-effects/magnatone-varsity-reverb-1x12-combo-green/) is a step up again.',
        ],
      },
      {
        heading: 'Which model is right for the stage?',
        paragraphs: [
          'Think about clean volume and weight. A larger combo with two speakers fills a room, but you have to carry it. A head and separate cabinet splits the load. Stereo models spread the sound across two sides, which is lovely on stage, though a sound engineer needs two microphones to capture it.',
          'The [Magnatone Twilighter](/shop/amps-effects/magnatone-twilighter-1x12-combo-brown/) is a 1x12 combo, and it also comes as a [2x12 stereo version](/shop/amps-effects/magnatone-twilighter-2x12-stereo-combo-brown/). The [Magnatone Super Fifteen](/shop/amps-effects/magnatone-super-fifteen-1x12-combo-black/) is a simpler choice. For harder rock, the [SL-100](/shop/amps-effects/magnatone-slash-collection-sl-100-guitar-amp-head-black-croc/) is a Magnatone Slash head.',
        ],
      },
    ],
    faq: [
      { q: 'Are Magnatone amps valve amps?', a: 'The guitar amps on this page use valves. Let them warm up before you play, and always connect a speaker first.' },
      { q: 'Can I buy an extra cabinet?', a: 'Yes. Several Magnatone guitar amps have matching extension cabinets, such as the [Traditional 2x12](/shop/amps-effects/magnatone-traditional-2x12-ext-cabinet/). Check the impedance before you connect one.' },
      { q: 'How can I pay for a larger order?', a: 'You can pay by card on orders from $1,999, as well as by bank transfer, PayID or crypto. See [financing](/financing/) for Pay in 4.' },
      { q: 'Do you sell Magnatone amps in Australia with a warranty?', a: 'Yes. We supply Magnatone amps Australia-wide with an official local warranty. [Contact us](/contact/) if you want help choosing.' },
    ],
  },

  stagg: {
    title: 'Stagg SH Cymbals, Stands & Drum Gear',
    description: 'Shop Stagg SH cymbals, Sensa and Genghis models, silent practice sets, stands, pedals and sticks. Genuine Australian stock with prices in AUD inc. GST.',
    h1: 'Stagg SH Cymbals, Drum Hardware & Sticks',
    intro: 'Fill out a kit with Stagg SH cymbals, a practice set for quiet nights, or the stands, pedals and thrones that hold it all together.',
    sections: [
      {
        heading: 'Are Stagg SH cymbals right for your kit?',
        paragraphs: [
          'Choose cymbals by how loud you play and where. Thin models respond quickly and fade fast, so they suit small rooms and recording. Medium models last longer and stand up better in a band. Buy the hi-hats and ride first, because you play them most, then add a crash and effects cymbals later.',
          'The [SH 14in hi-hats](/shop/drums-percussion/stagg-sh-series-14in-medium-hi-hat/) and [SH 20in ride](/shop/drums-percussion/stagg-sh-series-20in-medium-ride/) make a solid base. A larger Stagg ride cymbal, such as the [22in SH](/shop/drums-percussion/stagg-sh-series-22in-medium-ride/), gives a wider sound. If you want a Stagg crash cymbal with a quick response, look at the [SH 19in thin crash](/shop/drums-percussion/stagg-sh-series-19in-thin-crash/). The [18in China](/shop/drums-percussion/stagg-sh-series-18in-china-cymbal/) adds a trashy accent.',
        ],
      },
      {
        heading: 'Is a Stagg cymbal pack better value than singles?',
        paragraphs: [
          'A pack is the simplest way to start, because the sizes are chosen to work together and you order once. Single cymbals make more sense when you already own part of a set, or want one particular sound. Compare the pack price with the total for the same pieces before you decide.',
          'The [copper steel pack](/shop/drums-percussion/stagg-copper-steel-cymbal-pack/) suits a first kit, and the [B8 bronze pack](/shop/drums-percussion/stagg-b8-bronze-cymbal-pack/) is a step up. The [SH regular pack](/shop/drums-percussion/stagg-sh-series-regular-cymbal-pack-w-bag/) comes with a bag. Practising in a flat? The [silent practice set](/shop/drums-percussion/stagg-silent-practice-cymbal-set/) is made for low-volume playing.',
        ],
      },
    ],
    faq: [
      { q: 'Do Stagg SH cymbals come with stands?', a: 'No. Order stands separately, such as the double-braced [boom stand](/shop/drums-percussion/stagg-lbd-52-double-braced-boom-cymbal-stand/) or [straight stand](/shop/drums-percussion/stagg-lyd-52-double-braced-straight-cymbal-stand/).' },
      { q: 'Which Stagg hi hat cymbals are available?', a: 'There are 14in pairs in the SH, [Sensa](/shop/drums-percussion/stagg-14in-sensa-exo-medium-hihats/) and [Genghis](/shop/drums-percussion/stagg-genghis-14in-medium-hi-hats/) ranges. Stagg SH hi hats cost the least of the three.' },
      { q: 'Is there a Stagg drum throne?', a: 'Yes. The [DT-52R](/shop/drums-percussion/stagg-dt-52r-double-braced-drum-throne/) is a double-braced throne that matches the 52 series stands.' },
      { q: 'Does Stagg make in-ear monitors?', a: 'Yes. The [SPM-235](/shop/dj-live-sound/stagg-spm-235-in-ear-monitors/) and four-driver [SPM-435](/shop/dj-live-sound/stagg-spm-435-tr-4-driver-sound-isolating-earphones-transparent/) block outside sound, which is useful on stage.' },
    ],
  },

  titan: {
    title: 'Titan Audio Leads: XLR, Jack, RCA & 3.5mm',
    description: 'Shop Titan audio leads for microphones, guitars, mixers and cameras, from 0.5m to 30m. XLR, jack, RCA and 3.5mm. Genuine stock, AUD inc. GST.',
    h1: 'Titan Audio Leads & Adaptor Cables',
    intro: 'Connect microphones, instruments, mixers and players with Titan audio leads, sold in short patch lengths and long stage runs.',
    sections: [
      {
        heading: 'Which audio leads do you need?',
        paragraphs: [
          'Look at the socket on each piece of gear, then match the plugs. Next, check whether both ends are balanced. Balanced leads use XLR or TRS plugs and reject noise over long runs. Unbalanced leads use TS or RCA plugs and are best kept short. Measure the route and add a little slack.',
          'For a microphone, choose an XLR to XLR microphone cable such as the [3m Titan lead](/shop/cables-connectors/titan-mic-cable-xlr-male-to-female-3m/) or the [10m version](/shop/cables-connectors/titan-mic-cable-xlr-male-to-female-10m/). For a mixer to powered speakers, a [TRS to XLR male lead](/shop/cables-connectors/titan-balanced-1-4-stereo-jack-to-xlr-male-cable-3m/) is a common choice. Guitars need a TS lead, which is an unbalanced audio cable, so start with the [3m instrument lead](/shop/cables-connectors/titan-1-4-ts-male-to-male-guitar-instrument-cable-3m/).',
        ],
      },
      {
        heading: 'How do you connect a phone or laptop to a mixer?',
        paragraphs: [
          'Most headphone outputs use a small 3.5mm stereo socket, while mixers have separate left and right inputs. You need a Y lead that splits the stereo signal into two plugs. Pick RCA, 6.35mm jack or XLR ends to suit the mixer. Turn the player volume down before you plug in.',
          'An RCA to 3.5 mm audio cable, like the [2m Y lead](/shop/cables-connectors/titan-stereo-3-5mm-male-to-2-rca-male-y-cable-2m/), suits home stereos and DJ mixers. The [dual jack version](/shop/cables-connectors/titan-stereo-mini-male-to-2-mono-1-4-male-y-cable-2m/) suits mixing desks. To join two small sockets, use a coiled [3.5mm audio cable](/shop/cables-connectors/titan-3-pole-trs-3-5mm-male-to-3-pole-trs-3-5mm-male-coiled-stereo-audio-cable/), also called an audio aux cable.',
        ],
      },
    ],
    faq: [
      { q: 'Are long audio leads a problem?', a: 'Balanced leads work well over long distances, and the Titan XLR range reaches [30m](/shop/cables-connectors/titan-mic-cable-xlr-male-to-female-30m/). Keep guitar and RCA leads as short as you can.' },
      { q: 'What is the difference between TRS and TRRS?', a: 'TRS has three contacts for stereo sound. TRRS has four, so it can also carry a microphone. Phones with a headphone socket usually use TRRS.' },
      { q: 'Which lead connects a camera microphone to a phone?', a: 'Use a TRS to TRRS lead such as the [Titan SC7 style cable](/shop/cables-connectors/titan-sc7-for-rode-trs-to-trrs-microphone-cable-3-5mm-male-to-male-right-angle-patch-cable/).' },
      { q: 'Can I use a jack to jack lead for speakers?', a: 'Only for powered speakers. An audio jack to audio jack cable made for signals is not built for the current between an amplifier and a passive speaker.' },
    ],
  },

  apple: {
    title: 'Apple MacBook Air, Pro & Studio Display',
    description: 'Compare Apple MacBook Air, MacBook Pro and MacBook Neo laptops, plus the 27in Studio Display. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'Apple MacBook Air, MacBook Pro & Displays',
    intro: 'Choose an Apple MacBook Air for light travel, a MacBook Pro for heavy edits, or a 5K Studio Display to work on at your desk.',
    sections: [
      {
        heading: 'Is an Apple MacBook Air enough for editing?',
        paragraphs: [
          'For photos, short videos and everyday work, yes. The Air is light and silent because it has no fan. Long exports can slow down once it warms up, so people who edit all day should look at the Pro. Memory cannot be added later, so choose the amount you will need in a few years.',
          'The [Apple MacBook Air 13-inch](/shop/computers/apple-macbook-air-13in-with-m5-chip-10c-cpu-8c-gpu-16gb-512gb-ssd-midnight/) is the easiest to carry. A [MacBook Air 15 inch](/shop/computers/apple-macbook-air-15in-with-m5-chip-10c-cpu-10c-gpu-16gb-512gb-ssd-midnight/) gives you more room for a timeline with the same M5 chip. The [MacBook Neo](/shop/computers/apple-macbook-neo-13in-with-a18-pro-6c-cpu-5c-gpu-8gb-256gb-ssd-indigo/) costs less and suits study, email and web work.',
        ],
      },
      {
        heading: 'When should you pay more for a MacBook Pro?',
        paragraphs: [
          'Pay more when time matters. A Pro has a fan, so it holds its speed through long renders, and it offers more memory and graphics power. It is the better choice for multi-camera 4K, large raw photo batches, 3D and colour work. If your current laptop rarely makes you wait, the Air is enough.',
          'Start with the [14in M5](/shop/computers/apple-macbook-pro-14in-with-m5-10c-cpu-10c-gpu-16gb-1tb-ssd-space-black/). The [14in M5 Pro](/shop/computers/apple-macbook-pro-14in-with-m5-pro-15c-cpu-16c-gpu-24gb-1tb-ssd-space-black/) adds processor and graphics cores, and the [16in M5 Max](/shop/computers/apple-macbook-pro-16in-with-m5-max-18c-cpu-32c-gpu-36gb-2tb-ssd-space-black/) is for the heaviest projects. At a desk, pair any of these MacBooks with the [Studio Display](/shop/computers/apple-27in-5k-studio-display-standard-glass-tilt-adjustable-stand/).',
        ],
      },
    ],
    faq: [
      { q: 'How much storage should an Apple MacBook Air have?', a: 'We suggest 512GB for general use and 1TB if you keep photos or video on it. You can also add an external drive for footage.' },
      { q: 'What sets the MacBook Pro price?', a: 'Screen size, chip, memory and storage. Compare those four things in the product name before you compare prices.' },
      { q: 'Which Mac laptop is best for a student?', a: 'The Neo covers essays and browsing. For film, music or design courses, the 13in Air with 16GB is a safer choice.' },
      { q: 'Can I pay for a laptop in instalments?', a: 'Yes. Pay in 4 is interest-free and subject to eligibility checks. See [financing](/financing/).' },
    ],
  },

  fujifilm: {
    title: 'Fujifilm Camera & Lens Range: X & GFX',
    description: 'Find a Fujifilm camera for travel, video or studio work, from the X100VI and X-T5 to GFX medium format, plus XF and GF lenses. AUD inc. GST.',
    h1: 'Fujifilm Cameras & Lenses',
    intro: 'Pick a Fujifilm camera from the compact X Series or the medium format GFX system, then add the lens that suits what you shoot.',
    sections: [
      {
        heading: 'Which Fujifilm camera should you buy?',
        paragraphs: [
          'Start with size and how you like to work. A fixed lens camera is simple and easy to carry. An interchangeable lens body can grow with you. If you shoot a lot of video, look for good stabilisation and a comfortable grip. For large prints and studio work, a medium format sensor records more detail.',
          'The [Fujifilm X100VI](/shop/photography/fujifilm-x100vi-mirrorless-camera/) has a fixed lens and suits street and travel. The [Fujifilm X-E5](/shop/photography/fujifilm-x-e5-mirrorless-camera/) has a similar shape but takes other lenses. Choose the [Fujifilm X-T5](/shop/photography/fujifilm-x-t5-mirrorless-camera-black/) for still photos with classic dials, or the smaller [Fujifilm X-T50](/shop/photography/fujifilm-x-t50-mirrorless-camera-body-only/). The [Fujifilm X-S20](/shop/photography/fujifilm-x-s20-body-only-black/) is a light choice for video, and the [Fujifilm X-H2S](/shop/photography/fujifilm-x-h2s/) is built for speed.',
        ],
      },
      {
        heading: 'Which Fujifilm lenses fit your body?',
        paragraphs: [
          'The letters tell you. XF and XC lenses fit X Series cameras, and GF lenses fit GFX cameras. They are different mounts, so you cannot swap them between the two systems. Start with one zoom that covers most days, then add a fast prime for low light or a long lens for sport and wildlife.',
          'Among Fujifilm X mount lenses, the [XF 16-80mm](/shop/photography/fujifilm-xf-16-80mm-f-4-r-ois-wr-lens/) is a flexible first zoom and the [XF 33mm f/1.4](/shop/photography/fujifilm-xf-33mm-f-1-4-r-lm-wr-lens/) gives a natural view. On a Fujifilm GFX body such as the [GFX 100S II](/shop/photography/fujifilm-gfx-100s-ii-medium-format-mirrorless-camera/), the [GF 80mm f/1.7](/shop/photography/fujifilm-gf-80mm-f-1-7-r-wr-lens/) is a good length for portraits.',
        ],
      },
    ],
    faq: [
      { q: 'Which Fujifilm camera is best for a beginner?', a: 'The [X-M5](/shop/photography/fujifilm-x-m5-mirrorless-camera-with-xc-15-45mm-f-3-5-5-6-lens-silver/) with the 15-45mm lens is compact and ready to use from the box.' },
      { q: 'Does body only include a lens?', a: 'No. You get the camera without a lens. Choose a kit if you do not own an X mount lens yet.' },
      { q: 'Can you change the lens on the X100VI?', a: 'No. The lens is fixed. Look at the X-E5 if you want a similar style with lens choice.' },
      { q: 'Does Fujifilm make a cinema camera?', a: 'Yes. The [GFX ETERNA 55](/shop/video/fujifilm-gfx-eterna-55-cinema-camera/) is a dedicated large-format cinema camera.' },
    ],
  },

  guild: {
    title: 'Guild Guitars: Acoustic, Bass & USA Made',
    description: 'Shop Guild guitars, from travel and dreadnought acoustics to 12-string, baritone, Starfire bass and USA models. Genuine Australian stock, AUD inc. GST.',
    h1: 'Guild Guitars: Acoustics, Electrics & Basses',
    intro: 'Compare Guild guitars by body shape and price, from a small travel model and everyday dreadnoughts to jumbos made in the USA.',
    sections: [
      {
        heading: 'Which Guild guitars suit your playing?',
        paragraphs: [
          'Body shape changes both sound and comfort. A dreadnought is loud and full, which suits strumming and singing. An orchestra body is slimmer at the waist and more even, so it suits fingerpicking. A jumbo is the biggest and has strong bass. Smaller parlour and travel models are the easiest to hold.',
          'In Guild model names, D means dreadnought, OM means orchestra and F means jumbo. Compare the [D-340](/shop/guitars-basses/guild-d-340-acoustic-guitar-natural/) with the [OM-340](/shop/guitars-basses/guild-om-340-acoustic-guitar-natural/), which cost the same. The [F-250E](/shop/guitars-basses/guild-f-250e-deluxe-jumbo-acoustic-guitar-antique-burst/) is a jumbo with a pickup. For trips, the mahogany [Guild travel guitar](/shop/guitars-basses/guild-travel-mh-mini-acoustic-guitar-w-bag-mahogany/) comes with a bag.',
        ],
      },
      {
        heading: 'Are USA-made Guild acoustic guitars worth the extra?',
        paragraphs: [
          'That depends on how much you play. The USA models cost several times more than the entry range, so they make sense for performers, recording players and people buying one guitar to keep. If you are still learning, a lower-priced model and regular setups will help you more than a bigger budget.',
          'Guild USA guitars in our range start with the [D-20](/shop/guitars-basses/guild-usa-d-20-acoustic-guitar-mahogany/) in mahogany. The [F-40](/shop/guitars-basses/guild-usa-f-40-traditional-jumbo-acoustic-guitar-natural/) is a jumbo, and the [D-55E](/shop/guitars-basses/guild-usa-d-55e-acoustic-guitar-w-lr-baggs-pickup-natural/) adds an LR Baggs pickup for stage use. All are large purchases, so [ask us](/contact/) if you want to compare them first.',
        ],
      },
    ],
    faq: [
      { q: 'Do Guild guitars come in left-handed versions?', a: 'Yes. The [D-150L](/shop/guitars-basses/guild-d-150l-acoustic-guitar-natural-left-handed/) and [M-120L](/shop/guitars-basses/guild-m-120l-acoustic-guitar-left-handed-natural/) are left-handed.' },
      { q: 'What does E or CE mean in the name?', a: 'E means the guitar has a pickup, so you can plug it in. C means a cutaway, which makes the high frets easier to reach.' },
      { q: 'Is there a Guild Starfire bass?', a: 'Yes. The [Starfire Deluxe Bass](/shop/guitars-basses/guild-starfire-deluxe-bass-sweet-tea/) is available in two colours.' },
      { q: 'Can I order Guild guitars Australia-wide?', a: 'Yes. We deliver across the country, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  kawai: {
    title: 'Kawai Piano Range: Digital, Upright & Grand',
    description: 'Find a Kawai piano for home, school or stage, from the ES120 digital to K Series uprights, GL grands and Shigeru Kawai. Genuine stock, AUD inc. GST.',
    h1: 'Kawai Pianos: Digital, Upright & Grand',
    intro: 'Choose a Kawai piano by space, budget and how you practise, with portable digitals, cabinet models, acoustic uprights and full-size grands.',
    sections: [
      {
        heading: 'Which Kawai piano is right for your home?',
        paragraphs: [
          'Think about noise first. A digital piano has a volume control and a headphone socket, so you can play at any hour, and it never needs tuning. An acoustic piano has real strings and hammers, which many players prefer, but it is heavier, louder and needs a technician. Then measure your space and doorways.',
          'The portable [ES120](/shop/keys-synths/kawai-es120b-digital-piano-black/) is the simplest start, and the ES120 Kawai [kit](/shop/keys-synths/kawai-es120sb-kit-digital-piano-set-inc-stand-pedal-black/) adds a stand and pedal. The [Kawai CX202](/shop/keys-synths/kawai-cx202-digital-piano-w-matching-bench-ebony-satin-cx202es/) is a cabinet model with a matching bench. For serious practice, the [Kawai CA901](/shop/keys-synths/kawai-ca901-mb-concert-artist-digital-piano-w-matching-bench-modern-black/) sits at the top of our Concert Artist range.',
        ],
      },
      {
        heading: 'Should you choose an upright or a grand?',
        paragraphs: [
          'An upright stands against a wall and costs less, so it suits most homes and teaching rooms. A grand needs far more floor space, and its lid spreads sound into the room. Longer strings give a fuller bass, which is why height matters in an upright and length matters in a grand.',
          'The 122cm [Kawai K300](/shop/keys-synths/kawai-k300-jep-122cm-upright-piano-ebony-polish-k-300jep/) is a well-sized Kawai upright piano, and the [Kawai K500](/shop/keys-synths/kawai-k500-jep-130cm-upright-piano-ebony-polish-k-500jep/) is 130cm tall. The [GL10](/shop/keys-synths/kawai-gl10-153cm-grand-piano-polished-ebony-gl-10ep/) is a 153cm Kawai baby grand piano. A larger Kawai grand piano, such as the [GX3](/shop/keys-synths/kawai-gx3-188cm-grand-piano-polished-ebony/), suits bigger rooms.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Kawai piano need tuning?', a: 'Acoustic models do. Many technicians suggest once or twice a year. A Kawai digital piano does not need tuning.' },
      { q: 'How is a grand piano delivered?', a: 'It needs planning. [Contact us](/contact/) before you order with your address, floor level and any stairs, so we can confirm access and cost.' },
      { q: 'What is the Kawai VPC1?', a: 'The [VPC1](/shop/keys-synths/kawai-vpc1-virtual-piano-88-note-usb-midi-controller-keyboard/) is an 88-note controller for piano software. It has no sounds of its own, so you need a computer.' },
      { q: 'What is Shigeru Kawai?', a: 'It is Kawai’s premium line of grand pianos, starting here with the [SK2L](/shop/keys-synths/kawai-shigeru-kawai-sk2l-grand-piano-ebony-polish/).' },
    ],
  },

  peavey: {
    title: 'Peavey Amp Range: Guitar, Bass & Keys',
    description: 'Find a Peavey amp for guitar, bass, keys or pedal steel, from the Bandit and Classic to the 6505, plus Raptor guitars. Genuine stock, AUD inc. GST.',
    h1: 'Peavey Amps, Cabinets & Guitars',
    intro: 'Match a Peavey amp to your sound, whether you want warm tweed cleans, tight high gain or a simple combo for bass practice.',
    sections: [
      {
        heading: 'Which Peavey amp should you choose?',
        paragraphs: [
          'Decide where you will play before you look at power. A small combo is plenty for a bedroom. A 1x12 combo covers most rehearsals and small gigs. Valve amps cost more and need new valves in time, but many players like how they respond. Solid-state amps need less care and weigh less for their power.',
          'The [Peavey Bandit 1x12](/shop/amps-effects/peavey-bandit-1x12in-guitar-amp-combo/) is a practical solid-state combo. For vintage cleans, compare the [Classic 30](/shop/amps-effects/peavey-classic-30-1x12-guitar-amp-combo-tweed/) with the louder [Peavey Classic 50](/shop/amps-effects/peavey-classic-50-2x12in-guitar-amp-combo/). For metal, look at the [Peavey 6505 II](/shop/amps-effects/peavey-6505-ii-tube-head-guitar-amplifier/) or the [Peavey Invective 120](/shop/amps-effects/peavey-invective-120-guitar-amp-head/).',
        ],
      },
      {
        heading: 'Do you need a head or a combo?',
        paragraphs: [
          'A combo has the amp and speaker in one box, so it is quick to set up. A head is only the amplifier and must be connected to a speaker cabinet. Heads let you change cabinets and split the weight. Always match the impedance, shown in ohms, and use a proper speaker lead between the two.',
          'The [Classic 20 MH](/shop/amps-effects/peavey-classic-20-mh-guitar-amp-head-tweed/) is a small tweed head, and the [6505 MH](/shop/amps-effects/peavey-6505mh-mini-20w-guitar-amp-head/) gives a similar size with more gain. Both pair well with a [1x12 cabinet](/shop/amps-effects/peavey-112-6-1x12in-greenback-guitar-cab/). If you searched for the Peavey Classic 20 mini head, the MH is the one you want.',
        ],
      },
    ],
    faq: [
      { q: 'Is there a Peavey amp for bass?', a: 'Yes. The [MAX 100](/shop/amps-effects/peavey-max-100-1x10in-bass-combo/) is a compact Peavey bass amp, and the [MAX 300](/shop/amps-effects/peavey-max-300-2x10in-bass-amp-combo/) is a 2x10 combo for bands.' },
      { q: 'Which Peavey bass head is available?', a: 'The [F-1200B](/shop/amps-effects/peavey-super-festival-series-f-1200b-bass-amp-head/) from the Super Festival series, with a matching [6x10 cabinet](/shop/amps-effects/peavey-super-festival-series-6x10in-bass-cab/).' },
      { q: 'Do you sell Peavey guitars?', a: 'Yes. The [Peavey Raptor Plus](/shop/guitars-basses/peavey-raptor-plus-sss-electric-guitar-sunburst/) is a starter electric with three single-coil pickups.' },
      { q: 'Can I play Peavey Bandit 112 tones without the amp?', a: 'The [Bandit Supreme preamp pedal](/shop/amps-effects/peavey-bandit-supreme-teal-stripe-preamp-pedal/) is based on that amp family and fits on a pedalboard.' },
    ],
  },

  suhr: {
    title: 'Suhr Amps, Riot Pedals & Reactive Load',
    description: 'Shop Suhr amps, speaker cabinets, Riot and Shiba pedals and the Reactive Load. Genuine Australian stock with local warranty and prices in AUD inc. GST.',
    h1: 'Suhr Amps, Cabinets & Pedals',
    intro: 'Explore Suhr amps from 15 to 100 watts, matching speaker cabinets, drive and delay pedals, and load boxes for quiet recording.',
    sections: [
      {
        heading: 'Which Suhr amps suit home, studio or stage?',
        paragraphs: [
          'Lower power is easier to live with. A 15 to 20 watt valve head can still be loud, but it reaches its best tone at a level you can manage in a studio or small venue. Fifty to 100 watts stays cleaner on a big stage. Think about your loudest regular gig, not your biggest one.',
          'The [Suhr Badger 18](/shop/amps-effects/suhr-badger-18w-guitar-amp-head-series-2/) and [Suhr Hombre](/shop/amps-effects/suhr-hombre-20w-tube-amp-head/) heads suit smaller rooms, and the Hombre also comes as a [1x12 combo](/shop/amps-effects/suhr-hombre-1x12in-20w-tube-amp-combo/). The [Suhr Bella](/shop/amps-effects/suhr-bella-22-44w-guitar-amp-head-black-tolex/) switches between 22 and 44 watts. For big stages, compare the [PT-100](/shop/amps-effects/suhr-pt-100-pete-thorn-100w-guitar-amplifier-head-pt100/) and [SL68](/shop/amps-effects/suhr-sl68-mk2-100w-handwired-guitar-amp-head/).',
        ],
      },
      {
        heading: 'Which Suhr guitar pedals should you start with?',
        paragraphs: [
          'Start with the sound you are missing. Overdrive adds light breakup and works well into a clean amp. Distortion is thicker and suits rock and heavy rhythm. A boost lifts solos without changing your tone much. Buy one drive first, learn its controls, and then decide whether you need a second.',
          'The [Suhr Riot](/shop/amps-effects/suhr-riot-distortion/) is the distortion, with a [mini version](/shop/amps-effects/suhr-riot-mini-distortion-pedal/) for tight boards. The [Shiba Drive](/shop/amps-effects/suhr-shiba-drive-reloaded-overdrive-pedal/) is the overdrive, and the [Suhr Koko Boost](/shop/amps-effects/suhr-koko-boost-reloaded-pedal/) lifts leads. The [Suhr Eclipse](/shop/amps-effects/suhr-eclipse-dual-overdrive-distortion-pedal/) puts two channels in one box, and the [Suhr Discovery analog delay](/shop/amps-effects/suhr-discovery-analog-delay-pedal/) adds repeats.',
        ],
      },
    ],
    faq: [
      { q: 'Can you record Suhr amps silently?', a: 'Yes, with a load box. The [Suhr Reactive Load box](/shop/amps-effects/suhr-reactive-load-load-box-di-for-guitar-amplifiers/) takes the place of the speaker and sends a signal to your interface.' },
      { q: 'Can I run a valve amp without a speaker?', a: 'Not safely. A valve amp needs a speaker or a suitable load connected, or it can be damaged.' },
      { q: 'What does the Reactive Load IR add?', a: 'The [IR version](/shop/amps-effects/suhr-reactive-load-ir-amp-load-box-w-impulse-responses/) has speaker cabinet simulations built in, so you can go straight to a mixer.' },
      { q: 'Do you stock Suhr guitars?', a: 'Not in this range at the moment. [Contact us](/contact/) if you are looking for a certain model.' },
    ],
  },

  celestron: {
    title: 'Celestron Telescopes & Binoculars',
    description: 'Compare Celestron telescopes and binoculars, from StarSense Explorer and NexStar SE to CPC and Origin. Genuine Australian stock, prices in AUD inc. GST.',
    h1: 'Celestron Telescopes & Binoculars',
    intro: 'See the Moon, planets and deep sky with Celestron telescopes, or pick binoculars for birds, travel and wide views of the stars.',
    sections: [
      {
        heading: 'Which Celestron telescopes are best for beginners?',
        paragraphs: [
          'Choose one that helps you find things, because an empty patch of sky is why many people give up. Phone-guided models show you where to push the tube. Computerised models move by themselves. After that, look at aperture, the width of the main lens or mirror. More aperture shows fainter objects but adds size and weight.',
          'Celestron StarSense Explorer telescopes use your phone to guide you, and the [130mm tabletop](/shop/outdoor-optics/celestron-starsense-explorer-130mm-tabletop-dobsonian-telescope/) is a compact start. The [Celestron NexStar 4SE](/shop/outdoor-optics/celestron-nexstar-4se-telescope/) finds objects for you once it is aligned. The [Celestron 8SE telescope](/shop/outdoor-optics/celestron-nexstar-8se-telescope/) gathers more light, and the [Celestron Evolution 8 telescope](/shop/outdoor-optics/celestron-nexstar-evolution-8-telescope/) is the next step up.',
        ],
      },
      {
        heading: 'What do the numbers on Celestron binoculars mean?',
        paragraphs: [
          'The first number is magnification and the second is the front lens width in millimetres. An 8x42 pair makes things look eight times closer. Lower magnification is steadier in the hand and shows a wider area. Bigger lenses gather more light at dusk, but they weigh more and tire your arms.',
          'For birds and hiking, the [TrailSeeker ED 8x42](/shop/outdoor-optics/celestron-trailseeker-ed-8x42mm-roof-binoculars/) is easy to hold. Celestron SkyMaster binoculars are made for the night sky, such as the [20x80](/shop/outdoor-optics/celestron-skymaster-20x80mm-porro-binoculars/). The [25x100](/shop/outdoor-optics/celestron-skymaster-25x100mm-porro-binoculars/) is large enough that you should plan on a tripod.',
        ],
      },
    ],
    faq: [
      { q: 'Is it safe to look at the Sun with Celestron telescopes?', a: 'Never without a certified solar filter fitted over the front. Looking at the Sun through a telescope or binoculars can blind you instantly.' },
      { q: 'What is the Celestron Origin?', a: 'The [Origin Mark II](/shop/outdoor-optics/celestron-origin-mark-ii-intelligent-home-observatory/) is an all-in-one system for photographing the night sky. You view the images on a screen instead of through an eyepiece.' },
      { q: 'Can I take photos through a telescope?', a: 'Yes. The Moon is easy with a phone holder. Long exposures of faint objects need a tracking mount such as the [CGEM II](/shop/outdoor-optics/celestron-cgem-ii-eq-mount-and-tripod/).' },
      { q: 'Do you deliver Celestron telescopes Australia-wide?', a: 'Yes. Orders over $500 AUD ship free within the country. See [shipping](/shipping/).' },
    ],
  },

  cordoba: {
    title: 'Cordoba Guitars: Classical & Nylon String',
    description: 'Shop Cordoba guitars in full and small sizes, from the C1M student classical to flamenco, Fusion and Stage models. Genuine stock, AUD inc. GST.',
    h1: 'Cordoba Guitars: Classical, Flamenco & Stage',
    intro: 'Find your nylon-string sound with Cordoba guitars, from small student classicals to flamenco models and slim electrics for the stage.',
    sections: [
      {
        heading: 'Which Cordoba guitars suit a new player?',
        paragraphs: [
          'Size matters more than price for a beginner. A child needs a guitar they can reach around, so quarter, half and three-quarter sizes exist for a reason. Teenagers and adults usually take a full size. Nylon strings are softer on the fingers than steel, which makes the first few months easier.',
          'The [Cordoba C1M](/shop/guitars-basses/cordoba-c1m-classical-guitar-matte-finish/) is the full-size starter, and it also comes in [3/4](/shop/guitars-basses/cordoba-c1m-3-4-size-classical-guitar-matte-finish/), [1/2](/shop/guitars-basses/cordoba-c1m-1-2-size-classical-guitar-matte-finish/) and [1/4](/shop/guitars-basses/cordoba-c1m-1-4-size-classical-guitar-matte-finish/) sizes. The Cordoba C5 classical guitar is a good next step, with a [cedar top](/shop/guitars-basses/cordoba-c5-cd-classical-guitar-cedar-top/) for warmth or a [spruce top](/shop/guitars-basses/cordoba-c5-sp-classical-guitar-spruce-top/) for a brighter sound.',
        ],
      },
      {
        heading: 'What changes on the more expensive models?',
        paragraphs: [
          'You get better timber, more solid wood and more handwork. A solid top vibrates more freely than a laminated one, and its sound tends to open up with playing. Some models also change the neck. Crossover guitars have a narrower neck, which feels familiar if you come from steel-string or electric.',
          'The [Cordoba C9](/shop/guitars-basses/cordoba-c9-cd-all-solid-classical-guitar-cedar-mahogany/) is all solid. The [Cordoba C10](/shop/guitars-basses/cordoba-c10-crossover-classical-guitar-w-polyfoam-case/) crossover comes with a case. To plug in, compare the [Cordoba C5-CE](/shop/guitars-basses/cordoba-c5-ce-classical-guitar-w-cutaway-pickup/), the [Cordoba Fusion 12](/shop/guitars-basses/cordoba-fusion-12-rose-ii-classical-guitar-w-bag/) and the thin-bodied [Cordoba Stage guitar](/shop/guitars-basses/cordoba-stage-thinline-electric-classical-w-bag-traditional-cedar/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I put steel strings on Cordoba guitars?', a: 'No. A Cordoba nylon string guitar is not braced for steel strings, and the extra tension can damage it.' },
      { q: 'Is there a left-handed Cordoba classical guitar?', a: 'Yes. The [C5 left-handed](/shop/guitars-basses/cordoba-c5-cd-left-handed-classical-guitar/) is one, and there is a version with a pickup.' },
      { q: 'How is a flamenco guitar different?', a: 'It is usually lighter, with lower strings and a quick, percussive sound. The [F7](/shop/guitars-basses/cordoba-f7-flamenco-guitar-w-bag/) is the entry model here.' },
      { q: 'Do these guitars come with a case?', a: 'Some include a bag or case. Look for “w/Bag” or “w/Case” in the product name.' },
    ],
  },

  'k-and-m': {
    title: 'K&M Mic Stand, Speaker & Instrument Stands',
    description: 'Choose a K&M mic stand, speaker stand, music stand or holder for brass and woodwind. Genuine Australian stock with prices in AUD inc. GST.',
    h1: 'K&M Mic Stands, Speaker & Instrument Stands',
    intro: 'Support microphones, monitors and instruments safely, whether you need one K&M mic stand for vocals or holders for a whole horn section.',
    sections: [
      {
        heading: 'Which K&M mic stand do you need?',
        paragraphs: [
          'Match the stand to the source. A straight stand with a round base takes up little floor space, so it suits singers on small stages. A tripod with a boom arm reaches over guitars, keyboards and drums. A low stand sits in front of kick drums and guitar amps. Heavy microphones need a heavier base.',
          'The [260 straight stand](/shop/streaming-podcasting/k-and-m-260-straight-microphone-stand-black/) suits vocals, and the [26085](/shop/streaming-podcasting/k-and-m-26085-one-hand-adjustable-microphone-stand-with-cast-iron-base-1m-to-1-7/) adjusts with one hand. For a boom, look at the [252](/shop/streaming-podcasting/k-and-m-252-microphone-stand-with-boom-arm-black/) or the heavy-duty [210/2](/shop/music-audio/k-and-m-210-2-heavy-duty-microphone-boom-stand-black/). The low [259/1](/shop/streaming-podcasting/k-and-m-259-1-extra-low-microphone-stand-with-boom-arm-black/) is for amps and drums, and the [21021](/shop/streaming-podcasting/k-and-m-overhead-boom-mic-stand-black-km-21021/) is a tall K&M overhead mic stand.',
        ],
      },
      {
        heading: 'Which K&M stand fits your instrument?',
        paragraphs: [
          'Instrument stands are shaped for one family, so check the name before you order. The pegs and cradles are sized for the bell or body, and a loose fit can let the instrument fall. Folding models are better if you travel. Wider bases are steadier on busy stages and in school band rooms.',
          'Brass players can choose a [trumpet stand](/shop/brass-woodwind/k-and-m-five-legged-trumpet-stand-km-15213/), [trombone stand](/shop/brass-woodwind/k-and-m-trombone-stand-km-14985/) or [K&M flugelhorn stand](/shop/brass-woodwind/k-and-m-flugelhorn-stand-km15240/). There is also an [alto and tenor sax stand](/shop/brass-woodwind/k-and-m-alto-tenor-sax-stand-km-14300/), a [clarinet stand](/shop/brass-woodwind/k-and-m-clarinet-stand-km-15228/) and a [flute stand](/shop/brass-woodwind/k-and-m-flute-stand-km-15232/). For sheet music, the [Baseline music stand](/shop/brass-woodwind/k-and-m-baseline-music-stand-black-km-100-1-black/) comes in several colours.',
        ],
      },
    ],
    faq: [
      { q: 'Does a K&M mic stand include a microphone clip?', a: 'Do not count on it. Most microphones come with their own clip or shock mount, so check yours, along with the thread size, before you order.' },
      { q: 'What does K&M stand for?', a: 'König & Meyer, a German maker. You may see the same product listed as a K&M microphone stand or a Konig and Meyer microphone stand.' },
      { q: 'Is there a K&M keyboard stand?', a: 'Yes. The [18990](/shop/keys-synths/k-and-m-keyboard-stand-black-km-18990/) is a black K&M keyboard stand, and the [14065 bench](/shop/keys-synths/k-and-m-keyboard-bench-black-km-14065/) goes with it.' },
      { q: 'Which stand holds a PA speaker?', a: 'The [K&M 21435 speaker stand](/shop/music-audio/k-and-m-21435-adjustable-speaker-stand-black/) is adjustable. Check your speaker’s weight and pole socket first.' },
      { q: 'Are K&M mic stands suitable for schools?', a: 'Yes. Choose models with few loose parts and a wide base. [Ask us](/contact/) for help with a larger order.' },
    ],
  },

  moment: {
    title: 'Moment Lens, Case & Filter Range for Phones',
    description: 'Shop every Moment lens we stock, plus cases, phone cages, MagSafe mounts and variable ND filters. Genuine Australian stock, prices in AUD inc. GST.',
    h1: 'Moment Lenses, Cases & Filters',
    intro: 'Add a Moment lens to your phone for wider, closer or more cinematic shots, then steady it with a cage, tripod mount or filter.',
    sections: [
      {
        heading: 'Which Moment lens should you buy first?',
        paragraphs: [
          'Think about the shot you cannot get now. A wide lens fits more into the frame in small rooms and landscapes. A tele lens brings faces and details closer. A macro lens focuses on tiny subjects from very near. An anamorphic lens gives video a wide cinema shape with streaky flares.',
          'The [Wide 16mm](/shop/mobile/moment-t-series-lens-ii-wide-16mm-mobile-lens-ii/) is a useful all-rounder, and the [Tele 58mm](/shop/mobile/moment-t-series-lens-ii-tele-58mm-mobile-lens-ii/) suits portraits. For close-ups, pick the [Macro 10x](/shop/mobile/moment-t-series-macro-10x-lens-ii/) or the [75mm Macro](/shop/mobile/moment-t-series-75mm-macro-mobile-lens-ii/), which lets you stand further back. The [1.55x Anamorphic](/shop/mobile/moment-t-series-1-55x-anamorphic-lens/) is for filmmakers.',
        ],
      },
      {
        heading: 'How do Moment lenses attach to a phone?',
        paragraphs: [
          'The lens twists into a mount, and that mount is part of a compatible case, cage or universal clip. There are two families, called T-Series and M-Series, and their mounts are different. Choose one family and keep to it. Then check that the case is made for your exact phone model.',
          'A Moment lens T Series setup can start with a [Moment camera case](/shop/mobile/moment-camera-case-with-magsafe-iphone-17-pro-tan/) for your iPhone. If there is no case for your phone, try the [universal lens mount](/shop/mobile/moment-t-series-universal-lens-mount/). The [Moment Mobile Filmmaker Cage](/shop/mobile/moment-mobile-filmmaker-cage-with-magsafe/) adds places for a light and microphone, and the [Moment SuperCage](/shop/mobile/moment-supercage-mobile-cage-with-integrated-usb-c-hub/) has a USB-C hub built in.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Moment lens for iPhone work with any case?', a: 'No. It needs a case or mount with the matching Moment fitting. A normal case will not hold it.' },
      { q: 'Can I use an M-Series Moment lens on a T-Series mount?', a: 'No. The two mounts are different, so match the letter on the lens to the letter on the mount.' },
      { q: 'Which Moment camera filters fit normal cameras?', a: 'The variable ND filters come in 67mm to 82mm threads for camera lenses, such as the [77mm 2-5 stop](/shop/mobile/moment-77mm-variable-nd-filter-2-5-stop/).' },
      { q: 'Do I need a filter to film outdoors?', a: 'It helps. An ND filter cuts bright light so movement looks smoother. The [iPhone 17 Pro VND](/shop/mobile/moment-vnd-2-7-stop-quick-lock-filter-iphone-17-pro/) clips on quickly.' },
      { q: 'Will a Moment iPhone lens fit an older phone?', a: 'Only if a matching case or mount exists. [Contact us](/contact/) with your phone model and we will check.' },
    ],
  },

  msi: {
    title: 'MSI Monitor Range: Gaming, Office & OLED',
    description: 'Find an MSI monitor for gaming, office or travel, from 24in FHD to 49in curved QD-OLED. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'MSI Monitors for Gaming & Work',
    intro: 'Pick an MSI monitor by size, sharpness and speed, with simple office screens, fast gaming panels and curved ultrawides.',
    sections: [
      {
        heading: 'Which MSI monitor is right for you?',
        paragraphs: [
          'Begin with the main job. For documents and calls, a 24 or 27 inch office screen is enough. For games, refresh rate matters, as more hertz looks smoother if your computer can keep up. For photo and video work, choose higher resolution. Check that your graphics card supports the screen before you buy.',
          'In MSI names, PRO models are for work, and MAG and MPG models are for gaming. The [PRO MP273Q](/shop/computers/msi-pro-mp273q-e7-27in-wqhd-hdr-ips-monitor/) is a sharp MSI 27 inch monitor for a desk. The [PRO MP273U](/shop/computers/msi-pro-mp273u-27in-uhd-60hz-ips-monitor/) is an MSI 4K monitor for finer text. For esports, the [MSI MAG 255XF](/shop/computers/msi-mag-255xf-24-5in-fhd-300hz-0-5ms-ips-gaming-monitor/) runs at 300Hz.',
        ],
      },
      {
        heading: 'Is a curved or OLED screen worth it?',
        paragraphs: [
          'A curve brings the edges of a wide screen closer to your eyes, so it helps most at 32 inches and above. OLED gives true blacks and very fast response, which looks great in games and films. It costs more, and still images left on for long periods can mark the panel over time.',
          'For office work, the [MSI PRO MP341CQ](/shop/computers/msi-pro-mp341cq-34in-100hz-uwqhd-va-curved-business-monitor-black/) is an MSI 34 inch curved monitor with room for two documents. Gamers can compare the [MAG 321CQF](/shop/computers/msi-mag-321cqf-e18-31-5in-qhd-180hz-curved-gaming-monitor/) with the [MPG 321URX QD-OLED](/shop/computers/msi-mpg-321urx-qd-oled-32in-240hz-uhd-qd-oled-gaming-monitor/). The [49in MPG 491CQP](/shop/computers/msi-mpg-491cqp-qd-oled-49in-144hz-dqhd-curved-qd-oled-gaming-monitor/) is the widest here.',
        ],
      },
    ],
    faq: [
      { q: 'Is there an MSI portable monitor?', a: 'Yes. The [PRO MP165](/shop/computers/msi-pro-mp165-e6-15-6in-fhd-ips-portable-monitor/) is a 15.6 inch screen that fits in a laptop bag.' },
      { q: 'Does an MSI curved monitor suit office work?', a: 'Yes. A wide curve can replace two screens. For design work with straight lines, many people prefer a flat panel.' },
      { q: 'What refresh rate should an MSI gaming monitor have?', a: 'For most games, 144Hz to 180Hz is smooth. Go higher only for competitive play and a strong graphics card.' },
      { q: 'Are MSI monitors covered by a local warranty?', a: 'Yes. We supply genuine Australian stock with an official local warranty. See [returns](/returns/) for more.' },
    ],
  },

  aoc: {
    title: 'AOC Monitor Range: Gaming, 4K & Curved',
    description: 'Compare every AOC monitor we stock, from 22in office screens to OLED, Mini LED and 49in AGON gaming. Genuine Australian stock, AUD inc. GST.',
    h1: 'AOC Monitors for Gaming & Office',
    intro: 'Find an AOC monitor that fits your desk and budget, whether you want a plain second screen or a very fast gaming display.',
    sections: [
      {
        heading: 'Which AOC monitor should you choose?',
        paragraphs: [
          'Choose the size first, then the resolution to match. Full HD looks fine at 24 inches but can seem soft at 27. QHD is a good middle point for a 27 inch screen. 4K is the sharpest and suits photo work and small text. Faster refresh rates matter for games and very little for email.',
          'The [24B3HA3](/shop/computers/aoc-24b3ha3-23-8in-fhd-120hz-1ms-ips-monitor/) is a simple AOC 24 inch monitor for work or study. The [Q27B36X](/shop/computers/aoc-q27b36x-27in-2k-144hz-1ms-ips-monitor/) is an AOC 27 inch monitor with QHD detail. If you want an AOC 4K monitor for the office, look at the [U27B35](/shop/computers/aoc-u27b35-27in-4k-uhd-60hz-4ms-ips-business-monitor/).',
        ],
      },
      {
        heading: 'What makes a good AOC gaming monitor?',
        paragraphs: [
          'Look for a high refresh rate, a quick response time and adaptive sync, which stops the picture tearing. Then be honest about your computer. A mid-range graphics card runs QHD games well at 144Hz to 180Hz. Running 4K at high speed needs a much stronger card. Panel type changes contrast and viewing angles too.',
          'The [Q27G40E](/shop/computers/aoc-q27g40e-27in-qhd-180hz-0-5ms-ips-gaming-monitor/) is a value QHD choice. The [AOC Q27G40XMN](/shop/computers/aoc-q27g40xmn-27in-2k-mini-led-qhd-180hz-1ms-fast-va-gaming-monitor/) uses a Mini LED backlight for brighter highlights. The [Q27G4ZD](/shop/computers/aoc-q27g4zd-26-5in-2k-oled-280hz-0-03ms-gaming-monitor/) is an AOC OLED monitor, and the [AOC U27G4](/shop/computers/aoc-u27g4-27in-uhd-160h-0-5ms-fhd-320hz-0-3ms-dual-refresh-rate-gaming-monitor/) switches between 4K and faster Full HD.',
        ],
      },
    ],
    faq: [
      { q: 'Is there an AOC portable monitor?', a: 'Yes. The [16T20](/shop/computers/aoc-16t20-15-6in-fhd-60hz-20ms-ips-monitor/) is a 15.6 inch second screen for a laptop.' },
      { q: 'Which AOC curved monitor is best for multitasking?', a: 'A 34 inch ultrawide such as the [CU34B3E](/shop/computers/aoc-cu34b3e-34in-3k-wqhd-120hz-1ms-adaptive-sync-curved-va-monitor/) fits two windows side by side.' },
      { q: 'Can I use an AOC monitor with a Mac?', a: 'Yes, if the ports match. Check the inputs on the screen, as you may need a USB-C adaptor.' },
      { q: 'Are AOC monitors good for photo editing?', a: 'An IPS model with QHD or 4K resolution is a sensible start. Calibrate the screen if colour accuracy matters.' },
    ],
  },

  benq: {
    title: 'BenQ Monitor Range: Design, Mac & Gaming',
    description: 'Choose a BenQ monitor for design, photo, Mac or esports, plus 65in to 86in touch displays. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'BenQ Monitors for Design, Mac & Gaming',
    intro: 'Choose a BenQ monitor made for your work, with separate ranges for designers, photographers, Mac users and competitive players.',
    sections: [
      {
        heading: 'Which BenQ monitor suits creative work?',
        paragraphs: [
          'BenQ splits its creative screens by job. PD models are for design, with modes for graphics and video. SW models are for photographers who print and need to match colour closely. MA models are made to sit beside a MacBook with a similar look. Pick the group first, then the size and resolution.',
          'For design, the [PD2706U](/shop/computers/benq-pd2706u-designvue-27in-4k-monitor/) is a BenQ 27 inch monitor with 4K detail, and the [BenQ PD3225U](/shop/computers/benq-pd3225u-31-5in-4k-ips-designer-monitor/) gives you a larger canvas. Photographers can compare the [SW242Q](/shop/computers/benq-sw242q-24in-2k-qhd-60hz-5ms-ips-adobergb-photography-monitor-with-usb-c/) and [SW272U](/shop/computers/benq-sw272u-27in-4k-ips-professional-photovue-monitor/). If you want a BenQ Mac monitor, the [BenQ MA320U](/shop/computers/benq-ma320u-32in-4k-uhd-60hz-5ms-led-mac-monitor-with-type-c-90w/) charges a laptop at up to 90W over USB-C.',
        ],
      },
      {
        heading: 'Should gamers pick ZOWIE or MOBIUZ?',
        paragraphs: [
          'They aim at different players. ZOWIE screens are for competitive shooters, so they put speed and clear motion ahead of colour. MOBIUZ screens suit people who play many types of games and want a richer picture. If you also edit photos or watch films on the same screen, MOBIUZ is the better fit.',
          'In the BenQ ZOWIE range, the [XL2546X](/shop/computers/benq-zowie-xl2546x-24-1in-fhd-280hz-dyac2-fast-tn-gaming-monitor-for-esports/) runs at 280Hz and the [XL2586X](/shop/computers/benq-zowie-xl2586x-24-1in-fhd-600hz-dyac-fast-tn-gaming-monitor-for-esports/) at 600Hz. In BenQ MOBIUZ, the [EX271Q](/shop/computers/benq-mobiuz-ex271q-27in-2k-180hz-1ms-ips-gaming-monitor/) is a balanced QHD model, and the [EX321UX](/shop/computers/benq-mobiuz-ex321ux-32in-4k-mini-led-144hz-1ms-ips-gaming-monitor/) is a BenQ 4K monitor with Mini LED.',
        ],
      },
    ],
    faq: [
      { q: 'Do I need to calibrate a BenQ monitor?', a: 'Many creative models are checked at the factory. If you print or grade for clients, calibrate every month or so, because all screens drift.' },
      { q: 'Which BenQ gaming monitor is the lowest price?', a: 'The [EX251](/shop/computers/benq-mobiuz-ex251-24-5in-fhd-220hz-1ms-ips-gaming-monitor/) is the starting point, with a 220Hz Full HD panel.' },
      { q: 'What is the BenQ piano light?', a: 'The [PianoLight](/shop/keys-synths/benq-pianolight/) is a lamp designed to light the keys and sheet music evenly.' },
      { q: 'Do BenQ monitors come in classroom sizes?', a: 'Yes. [Board Pro touch displays](/shop/computers/benq-rm6504-rm04-65in-4k-uhd-450-nits-android-board-pro/) run from 65 to 86 inches. [Contact us](/contact/) about delivery and mounting.' },
    ],
  },

  gator: {
    title: 'Gator Case Range: Guitar, DJ & Pedalboard',
    description: 'Find a Gator case for guitars, DJ controllers or pedalboards, plus studio racks, desks and monitor stands. Genuine Australian stock, AUD inc. GST.',
    h1: 'Gator Cases, Pedalboards & Studio Furniture',
    intro: 'Protect your gear with a Gator case or padded bag, then set up your pedals, racks and studio desk around it.',
    sections: [
      {
        heading: 'Which Gator case protects a guitar best?',
        paragraphs: [
          'It depends on how the guitar travels. A gig bag is light and fine for lessons and car trips where you carry it yourself. A moulded or wood case protects against knocks in a van. For flights, choose a stronger case with locking latches. Always match the case to the body shape, not only the brand.',
          'For short trips, a [Gator gig bag](/shop/guitars-basses/gator-gbe-mini-acou-economy-guitar-gig-bag/) covers mini acoustics. The [GC-DREAD](/shop/guitars-basses/gator-gc-dread-deluxe-molded-acoustic-guitar-case/) is a moulded Gator acoustic guitar case for dreadnoughts. For nylon strings, there is a Gator case classical guitar players can choose in [wood](/shop/guitars-basses/gator-gw-classic-deluxe-wood-classical-guitar-case/) or [moulded plastic](/shop/guitars-basses/gator-gc-classic-deluxe-moulded-classical-guitar-case/). The [ATA dreadnought case](/shop/guitars-basses/gator-gtsa-gtrdread-ata-dreadnaught-guitar-case-w-tsa-latches/) has TSA latches.',
        ],
      },
      {
        heading: 'Which size do you need for DJ gear or pedals?',
        paragraphs: [
          'Measure the widest, deepest and tallest points, including knobs and plugs, and compare them with the inside size of the case. Names such as small, medium and large differ between makers. A snug fit is good, because gear that slides around gets damaged. Leave room for cables and a power supply if you carry them.',
          'DJ controller cases run from [small](/shop/dj-live-sound/gator-g-ctrl-dj-sm-control-series-dj-case-for-small-dj-controllers/) to [extra large](/shop/dj-live-sound/gator-g-ctrl-dj-xl-control-series-dj-case-for-x-large-dj-controllers/). If you searched for a Gator case pedal board set, the [Vertex Travel Lite](/shop/amps-effects/gator-vertex-travel-lite-17in-x-10in-pedalboard-with-gig-bag/) and [Vertex Tour Elite](/shop/amps-effects/gator-vertex-tour-elite-31in-x-13in-pedalboard-and-riser-with-gig-bag/) both come with a gig bag. Helix owners can use the [wheeled road case](/shop/cases-bags/gator-gtourhelixfloor-road-case-w-wheels/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I check in a guitar with a Gator case?', a: 'Choose a flight-style case, loosen the strings slightly and pad the headstock. Ask your airline about size limits first.' },
      { q: 'Do Gator guitar cases fit small guitars?', a: 'Some do. There is a case for the [Taylor GS Mini](/shop/guitars-basses/gator-gc-gsmini-guitar-case-to-suit-taylor-gs-mini/) and one for [3/4 size acoustics](/shop/guitars-basses/gator-gwe-acou-3-4-3-4-size-acoustic-guitar-case/).' },
      { q: 'Does Gator make studio furniture?', a: 'Yes. As well as Gator bags and cases, there are [studio desks](/shop/music-audio/gator-elite-series-furniture-studio-desk-brown/), [racks](/shop/music-audio/gator-frameworks-12u-studio-rack-black/) and [monitor stands](/shop/music-audio/gator-desktop-studio-monitor-stand-pair-gfwspkstmndsk/).' },
      { q: 'Where can I buy Gator cases in Australia?', a: 'You can order Gator cases Australia-wide here. See [shipping](/shipping/) for costs and delivery areas.' },
    ],
  },

  kupo: {
    title: 'Kupo C Stand, Grip & Lighting Support',
    description: 'Shop the Kupo C stand range, grip heads, flags, apple boxes, boom arms and heavy-duty stands. Genuine Australian stock, prices in AUD inc. GST.',
    h1: 'Kupo C Stands, Grip Heads & Flags',
    intro: 'Rig lights and flags safely with a Kupo C stand, then add the heads, clamps, boxes and carts that keep a set moving.',
    sections: [
      {
        heading: 'Which Kupo C stand should you buy?',
        paragraphs: [
          'There are two choices: height and base. A 40 inch stand is the standard on most sets because it goes high enough for key lights and flags. A 30 inch stand fits in tighter rooms and low angles. A sliding leg helps on stairs and uneven ground, while a quick-release base packs flatter in a van.',
          'The [CL-40MK kit](/shop/lighting-studio/kupo-cl-40mk-40in-master-c-stand-with-sliding-leg-kit-and-2-5in-grip-head-3-13m/) is a Kupo Master C stand with a sliding leg, and it includes a grip head. The [40 inch quick-release model](/shop/lighting-studio/kupo-40-inch-master-c-stand-with-quick-release-base-black/) is easier to pack. For lower setups, choose the [30 inch kit](/shop/lighting-studio/kupo-cl-30mk-30in-silver-c-stand-kit-with-sliding-leg-and-quick-release-includin/).',
        ],
      },
      {
        heading: 'What else do you need to rig safely?',
        paragraphs: [
          'Put the tallest leg under the load and hang a sandbag on it. Tighten the grip head so that the weight pulls it tighter, not looser. Keep arms above eye level or mark the ends with tape. Outdoors, wind turns a flag into a sail, so use heavier stands and more people.',
          'Add a spare [Kupo grip head](/shop/lighting-studio/kupo-kcp-200b-2-1-2in-grip-head-with-big-handle-black-powder-coated-finish/), or use a [Kupo Convi clamp](/shop/lighting-studio/kupo-kcp-710b-convi-clamp-with-adjustable-handle-black-finish/) to fix gear to a pipe. A [Kupo flag kit](/shop/lighting-studio/kupo-kt-1824k-18in-x-24in-open-end-flag-kit/) shapes light, and a [Kupo butterfly frame](/shop/lighting-studio/kupo-kh-12-3-6-x-3-6m-butterfly-frame/) holds larger fabric. For heavier fixtures, look at the [Combo HD stand](/shop/lighting-studio/kupo-226m-340cm-master-combo-hd-stand-silver/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a Kupo C stand come with an arm?', a: 'Kits do, and stand-only models do not. Read the product name, as kits mention the grip head.' },
      { q: 'What is a Kupo apple box used for?', a: 'It raises people, props and stands. The [4-in-1 nesting set](/shop/lighting-studio/kupo-4-in-1-nesting-apple-box-set/) gives you four heights that store inside each other.' },
      { q: 'Which Kupo boom arm holds a light overhead?', a: 'The [junior boom arm](/shop/lighting-studio/kupo-kcp-648-junior-boom-arm/) is the stronger choice. The [handheld boom](/shop/lighting-studio/kupo-aluminum-baby-handheld-boom-arm-3-8-to-10-black/) is for small lights. A Kupo junior boom arm needs a heavy stand and a counterweight.' },
      { q: 'Can I roll a stand around the studio?', a: 'Yes. The [Kupo roller stand](/shop/lighting-studio/kupo-320m-baby-roller-stand-2-7m/) has wheels. Lower the load before you move it and lock the wheels afterwards.' },
    ],
  },

  'line-6': {
    title: 'Line 6 Helix Pedal, POD, HX & Amp Range',
    description: 'Pick a Line 6 Helix pedal, HX Stomp, POD Go or Catalyst amp, plus Powercab speakers and bags. Genuine Australian stock, prices in AUD inc. GST.',
    h1: 'Line 6 Helix Pedals, HX, POD & Catalyst',
    intro: 'Build your whole guitar sound around a Line 6 Helix pedal, or add a small HX or POD unit to the amp and pedals you already own.',
    sections: [
      {
        heading: 'Which Line 6 Helix pedal should you choose?',
        paragraphs: [
          'Count the footswitches you need and decide what the unit will replace. If it will be your whole rig, choose a full floor unit with plenty of switches and connections. If it will sit beside your favourite pedals, a compact model is easier to fit. Smaller units run fewer sounds at the same time.',
          'The [Line 6 Helix floorboard](/shop/amps-effects/line-6-helix-floorboard-effects-unit/) is the full-size choice, and the [Helix LT](/shop/amps-effects/line-6-helix-lt-streamlined-hx-guitar-effects-processor/) is a simpler version for less. The [Line 6 HX Stomp](/shop/amps-effects/line-6-hx-stomp-multi-effects-processor/) fits on a pedalboard, while the [Line 6 HX Stomp XL](/shop/amps-effects/line-6-hx-stomp-xl-multi-effects-processor/) adds more switches. The newer [Line 6 Helix Stadium Floor](/shop/amps-effects/line-6-helix-stadium-floor-effects-unit/) sits above them.',
        ],
      },
      {
        heading: 'Is a POD or a Line 6 amp better for home practice?',
        paragraphs: [
          'A modelling amp is the simplest option, because you plug in and play. A POD is smaller and works well with headphones, but you need headphones, powered speakers or an amp to hear it. Both let you try many amp sounds at low volume. Choose the POD if you travel or record often.',
          'The [Line 6 POD Express](/shop/amps-effects/line-6-pod-express-guitar-multi-effects-pedal/) is the smallest, and the [POD Go](/shop/amps-effects/line-6-pod-go-multi-effects-amp-modeller/) is a full floor unit. For a Line 6 amp, begin with the [Spider V 20](/shop/amps-effects/line-6-spider-v-20-mkii-1x8in-guitar-amp/) at home. The [Catalyst CX 100](/shop/amps-effects/line-6-catalyst-cx-100-guitar-amp/) is louder and suits rehearsals.',
        ],
      },
    ],
    faq: [
      { q: 'Can a Line 6 Helix pedal replace my amp?', a: 'Yes, if you send it to a PA, an interface or a powered cabinet such as the [Powercab 112](/shop/amps-effects/line-6-powercab-112-1x12-active-speaker-system/).' },
      { q: 'Does the Line 6 DL4 come in a new version?', a: 'Yes. The [DL4 MkII](/shop/amps-effects/line-6-dl4-mkii-delay-modeler-pedal/) is the current delay and looper pedal.' },
      { q: 'Which bag fits my unit?', a: 'Match the name. There is a [Helix backpack](/shop/amps-effects/line-6-helix-backpack-bag-for-helix-floorboard/), a [Line 6 Helix Stadium backpack](/shop/amps-effects/line-6-helix-stadium-backpack/) and a [POD Go bag](/shop/amps-effects/line-6-pod-go-carry-bag/).' },
      { q: 'Is there a cover for the Line 6 Catalyst 100?', a: 'Yes. The [Catalyst 100 cover](/shop/amps-effects/line-6-catalyst-100-amp-cover/) is made for that amp. Check with us if yours is the newer CX model.' },
      { q: 'Does the Line 6 Helix work for bass?', a: 'Yes. It includes bass sounds. The [POD Express Bass](/shop/amps-effects/line-6-pod-express-bass-multi-effects-pedal/) is a smaller option.' },
    ],
  },

  maton: {
    title: 'Maton Guitars: Mini, 808, Messiah & More',
    description: 'Shop Maton guitars made in Melbourne, including the Mini, SRS Road Series, Troubadour, 808 and Messiah. Genuine stock, local warranty, AUD inc. GST.',
    h1: 'Maton Guitars: Acoustic & Acoustic Electric',
    intro: 'Compare Maton guitars built in Melbourne, from the small Mini to stage-ready 808 models and the top-level Messiah.',
    sections: [
      {
        heading: 'Which Maton guitars should you compare first?',
        paragraphs: [
          'Start with body size, because it changes how the guitar feels as well as how it sounds. The Mini is small and easy to travel with. The 808 shape is compact and balanced, so it suits fingerpicking and singing. Dreadnoughts are bigger and louder for strumming. If you perform, choose one with a pickup.',
          'The [EM-6](/shop/guitars-basses/maton-em-6-mini-acoustic-electric-guitar-w-case-natural-satin/) is the classic Mini Maton with a pickup. The [Maton SRS70C](/shop/guitars-basses/maton-srs70c-road-series-acoustic-electric-guitar-w-case-natural-satin/) is a dreadnought with a cutaway for gigs, and the [SRS808](/shop/guitars-basses/maton-srs808-road-series-acoustic-electric-guitar-w-case-natural-satin/) is the smaller body in the same series. For an unplugged Maton acoustic guitar, see the [Maton S70](/shop/guitars-basses/maton-s70-acoustic-guitar-w-case-natural/).',
        ],
      },
      {
        heading: 'What do you get as the price goes up?',
        paragraphs: [
          'Higher models use more select timbers, more detail and often a gloss finish. The change in sound is real but gradual, so play what you can before spending more. A working musician may prefer a satin Road Series guitar for the stage. A player buying one guitar for life may want to look higher.',
          'The [Maton Troubadour](/shop/guitars-basses/maton-troubadour-traditional-acoustic-guitar/) is made in three body shapes. The [Maton EBG808 Nashville](/shop/guitars-basses/maton-ebg808-nashville-acoustic-electric-guitar-vintage-amber-satin/) and the [Tommy Emmanuel model](/shop/guitars-basses/maton-ebg808te-tommy-emmanuel-acoustic-electric-guitar-w-case-natural-satin/) both have pickups for stage use. At the top, the [Maton Messiah](/shop/guitars-basses/maton-em100c-messiah-acoustic-electric-guitar-w-case-natural-gloss/) comes in dreadnought and 808 shapes.',
        ],
      },
    ],
    faq: [
      { q: 'Are Maton guitars made in Australia?', a: 'Yes. Maton builds guitars in Melbourne and has done so since 1946.' },
      { q: 'Is there a Maton 12 string?', a: 'Yes. The [EM-12 Mini](/shop/guitars-basses/maton-em-12-mini-maton-12-string-acoustic-guitar/) is the small one, and the [SRS70C-12](/shop/guitars-basses/maton-srs70c-12-road-series-acoustic-electric-guitar-w-case-natural-satin/) is full size.' },
      { q: 'Do they come with a Maton guitar case?', a: 'Most do. Look for “w/Case” in the name. A [Mini case](/shop/guitars-basses/maton-mini-guitar-case/) is also sold separately.' },
      { q: 'Can left-handed players buy Maton guitars?', a: 'Yes. The [SRS60C](/shop/guitars-basses/maton-srs60c-lh-road-series-acoustic-electric-guitar-w-case-natural-satin-left-h/) and [EBW808](/shop/guitars-basses/maton-ebw808-lh-acoustic-electric-guitar-w-case-blackwood-left-handed/) have left-handed versions.' },
      { q: 'Do you deliver Maton guitars Australia-wide?', a: 'Yes. Orders over $500 AUD ship free within the country. See [shipping](/shipping/).' },
    ],
  },

  neumann: {
    title: 'Neumann Microphone, Monitor & Headphones',
    description: 'Find a Neumann microphone for studio or stage, from the TLM 102 and TLM 103 to the U87 Ai, plus KH monitors and headphones. AUD inc. GST.',
    h1: 'Neumann Microphones, Monitors & Headphones',
    intro: 'Record voices and instruments with a Neumann microphone, then hear every detail through matching KH monitors or NDH headphones.',
    sections: [
      {
        heading: 'Which Neumann microphone should you choose?',
        paragraphs: [
          'Think about what you record most and how good your room is. A large-diaphragm model flatters voices and is the usual first choice. A small-diaphragm model captures acoustic guitars, cymbals and pianos with more precise detail. Studio condensers also pick up your room, so treat echoes before you spend more on the microphone.',
          'The [Neumann mic TLM 102](/shop/music-audio/neumann-tlm102-studio-condenser-mic-nickel/) is the starting point for vocals. The [Neumann TLM 103](/shop/music-audio/neumann-tlm103-studio-condenser-mic-nickel/) is a step up for voice-over and singing. The [Neumann U87 Ai](/shop/music-audio/neumann-u87ai-nickel-condenser-microphone-studio-set-includes-suspension-mount/) adds three pickup patterns, so it can handle more jobs. For acoustic instruments, look at the [Neumann KM 184 mic](/shop/music-audio/neumann-km184-small-diaphragm-condenser-microphone/).',
        ],
      },
      {
        heading: 'Can you use Neumann microphones on stage?',
        paragraphs: [
          'Yes, if you choose a stage model. The KMS series is made to be held by hand and to reject other sounds around the singer. Studio models such as the TLM and U series are not suited to loud stages, because they pick up drums and monitors and are more easily damaged.',
          'The [KMS 104](/shop/music-audio/neumann-kms104bk-stage-condenser-microphone-black/) has a cardioid pattern, which is forgiving if you move around. The [Neumann KMS 105 microphone](/shop/music-audio/neumann-kms105bk-stage-condenser-microphone-black/) has a tighter supercardioid pattern, which helps when stage monitors are loud. Both need 48V phantom power from the mixer.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Neumann microphone need phantom power?', a: 'Most do. TLM, KM, KMS and U87 Ai models use 48V from your interface or mixer. Valve models have their own power supply.' },
      { q: 'Which Neumann monitors suit a small room?', a: 'The [KH 80 DSP](/shop/music-audio/neumann-kh80-dsp-4in-active-studio-monitors-single/) is compact. The [Neumann KH 150](/shop/music-audio/neumann-kh150-6-5in-2-way-dsp-powered-nearfield-monitor-white-single/) is larger. Both are sold singly, so order two for stereo.' },
      { q: 'Are Neumann headphones open or closed?', a: 'Both exist. The [NDH 20](/shop/music-audio/neumann-ndh20-black-edition-closed-back-studio-headphones/) is closed for recording, and the [NDH 30](/shop/music-audio/neumann-ndh30-studio-headphones/) is open for mixing.' },
      { q: 'Is there a Neumann audio interface?', a: 'Yes. The [MT 48](/shop/music-audio/neumann-mt48-audio-interface/) connects microphones and monitors to your computer.' },
      { q: 'What is the difference between a mono set and a studio set?', a: 'The set decides which mount or box you get, not the sound. Read the product name, and [ask us](/contact/) if it is unclear.' },
    ],
  },

  engl: {
    title: 'ENGL Amps, Cabinets & Preamp Pedals',
    description: 'Shop ENGL amps, from 20 watt heads to the Powerball, Savage and Invader, plus cabinets, pedals and footswitches. Genuine stock, AUD inc. GST.',
    h1: 'ENGL Amps, Cabinets & Pedals',
    intro: 'Get tight, clear high gain from ENGL amps, with small heads for home and studio, 100 watt heads for the stage and cabinets to match.',
    sections: [
      {
        heading: 'Which ENGL amps should you compare first?',
        paragraphs: [
          'Decide how loud you need to be. A 20 or 25 watt head is easier to push at home and in the studio, and it can still keep up with a drummer in a small room. A 100 watt head has more headroom, so low tunings stay firm on a large stage. Then compare channels and footswitch options.',
          'The [ENGL Fireball 25](/shop/amps-effects/engl-e633-fireball-25-guitar-amp-head/) is a compact choice for metal, and the [Ironball](/shop/amps-effects/engl-e606-ironball-20w-guitar-amp-head-w-reverb-powersoak/) has reverb and a power soak for quieter playing. The [ENGL Artist Edition 50](/shop/amps-effects/engl-e653-artist-edition-50-guitar-amp-head/) sits in the middle. For full power, look at the [Powerball II](/shop/amps-effects/engl-e645ii-powerball-ii-100w-guitar-amp-head/) or the [Savage 120](/shop/amps-effects/engl-e610ii-savage-120-mark-ii-guitar-amp-head/).',
        ],
      },
      {
        heading: 'Do you need a cabinet or a cab simulator?',
        paragraphs: [
          'Use a cabinet if you play with a band and want to feel the speakers. Use a cab simulator if you record, play through a PA or practise with headphones. Some players own both. With a real cabinet, match the ohms on the amp and use a speaker lead, not a guitar lead.',
          'An ENGL 2x12 cab, such as the [vertical Pro](/shop/amps-effects/engl-e212vb-2x12in-vertical-pro-guitar-cab/), is easier to move than an [ENGL 4x12 cab](/shop/amps-effects/engl-e412vgb-4x12in-straight-guitar-cab/) and still sounds full. The [ENGL Cabloader](/shop/amps-effects/engl-cabloader-impulse-response-cabinet-simulator/) is the simulator option for recording.',
        ],
      },
    ],
    faq: [
      { q: 'Are ENGL amps only for metal?', a: 'No. They are known for high gain, but many have good clean and crunch channels. The [Ritchie Blackmore model](/shop/amps-effects/engl-e650-ritchie-blackmore-signature-guitar-amp-head/) is built around classic rock.' },
      { q: 'Can I run an ENGL amp head without a cabinet?', a: 'Not unless it has a suitable built-in load or you add one. Running a valve head with nothing connected can damage it.' },
      { q: 'Is there an ENGL distortion pedal?', a: 'Yes. The [Powerball pedal](/shop/amps-effects/engl-ep645-powerball-preamp-distortion-pedal/) and [Fireball IR pedal](/shop/amps-effects/engl-ep635-fireball-ir-pedal/) bring those sounds to a pedalboard.' },
      { q: 'Which footswitch works with ENGL amplifiers?', a: 'It depends on the model. The [Z4](/shop/amps-effects/engl-z4-dual-button-footswitch/) is a simple two-button switch, and the [Z9](/shop/amps-effects/engl-z9-midi-s-a-c-footswitch/) does more. [Ask us](/contact/) before you order.' },
    ],
  },

  laney: {
    title: 'Laney Amps: Cub, Lionheart & Digbeth',
    description: 'Compare Laney amps for guitar, bass, acoustic and drums, plus FRFR cabinets and Black Country Customs pedals. Genuine stock, AUD inc. GST.',
    h1: 'Laney Amps, Cabinets & Pedals',
    intro: 'Choose from Laney amps for bedroom, studio and stage, including valve combos, bass heads and full-range cabinets for modellers.',
    sections: [
      {
        heading: 'Which Laney amps suit home and small gigs?',
        paragraphs: [
          'A valve combo of around 10 to 15 watts is a flexible place to start. It breaks up at a level you can use in a small room, and it can handle rehearsals and pub gigs. For bedroom practice only, a small battery or Bluetooth amp is cheaper, quieter and easier to move around the house.',
          'The [Laney Cub Super 12](/shop/amps-effects/laney-cub-super12-class-ab-1x12in-guitar-amp/) is a 1x12 valve combo, and the [Laney Cub Supertop](/shop/amps-effects/laney-cub-supertop-15w-guitar-amp-head/) is a 15 watt head. The [Laney Lionheart](/shop/amps-effects/laney-l20t-112-lionheart-1x12in-guitar-amp-combo/) 20 watt combo is the step up for warm cleans. For travel and practice, the [Laney Prism Mini](/shop/amps-effects/laney-prism-mini-portable-stereo-multi-fx-guitar-amp-and-bluetooth-speaker/) adds effects and Bluetooth.',
        ],
      },
      {
        heading: 'What is an FRFR cabinet and who needs one?',
        paragraphs: [
          'FRFR stands for full range, flat response. It plays back your modeller or profiler without adding much of its own colour, so the amp sound you programmed is what you hear. If you use a normal guitar amp and pedals, you do not need one. If your amp lives in a floor unit, it makes sense.',
          'The [LFR-112](/shop/amps-effects/laney-lfr-112-1x12in-fr-fr-guitar-cab/) is the smaller Laney FRFR cabinet. The [Laney LFR-212](/shop/amps-effects/laney-lfr-212-800w-2x12-fr-fr-guitar-cab/) moves more air for louder bands, and the [LFR-412](/shop/amps-effects/laney-lfr-412-4x12in-fr-fr-guitar-cab/) is the full stack version.',
        ],
      },
    ],
    faq: [
      { q: 'Which Laney bass amp should I choose?', a: 'The [Laney Digbeth 2x10 combo](/shop/amps-effects/laney-db200-210-digbeth-200w-2x10in-bass-combo/) is an all-in-one. The [DB500H](/shop/amps-effects/laney-db500h-digbeth-500w-bass-amp-head/) head suits larger stages with a separate cabinet.' },
      { q: 'What is the Laney Ironheart Foundry?', a: 'It is a series of compact 60 watt heads for heavier styles. The [Leadtop](/shop/amps-effects/laney-irf-leadtop-ironheart-foundry-series-60w-guitar-head/) costs less, and the [Dualtop](/shop/amps-effects/laney-irf-dualtop-ironheart-foundry-series-2-ch-60w-guitar-head/) has two channels.' },
      { q: 'Does Laney make amps for drummers?', a: 'Yes. The [DrumHub 80](/shop/amps-effects/laney-dh80-drumhub-80w-1x10in-drum-monitor-amplifier/) is a monitor amp for electronic kits.' },
      { q: 'Do you ship Laney amps Australia-wide?', a: 'Yes. Orders over $500 AUD ship free within the country. See [shipping](/shipping/).' },
    ],
  },

  schagerl: {
    title: 'Schagerl Instruments: Trumpet, Sax & Brass',
    description: 'Explore Schagerl instruments for students and performers, with trumpets, saxophones, trombones, horns and tubas. Genuine Australian stock, AUD inc. GST.',
    h1: 'Schagerl Instruments: Brass & Saxophones',
    intro: 'Compare Schagerl instruments for school bands, jazz players and professionals, from advanced student models to a Meister trumpet.',
    sections: [
      {
        heading: 'Which Schagerl instruments suit a student?',
        paragraphs: [
          'Look for a model named for students, with a case included and a size the player can hold comfortably. Ask the teacher or band director what the school uses, because they may prefer a certain key or mouthpiece. Avoid buying a professional model early, as it can be harder to play and costs more to repair.',
          'The advanced student range includes a [Schagerl trumpet](/shop/brass-woodwind/schagerl-sltr355-advanced-student-trumpet/), an [alto sax](/shop/brass-woodwind/schagerl-slas355-advanced-student-eb-alto-sax/) and a [tenor sax](/shop/brass-woodwind/schagerl-slts355-advanced-student-tenor-saxophone/). If you want a trombone, Schagerl offers the [355 student model](/shop/brass-woodwind/schagerl-sltb355-advanced-student-trombone/) and a [valve version](/shop/brass-woodwind/schagerl-slvtb700-valve-trombone/). Young horn players can look at the compact [children’s horn](/shop/brass-woodwind/schagerl-bb-compact-children-s-horn-slfh701/).',
        ],
      },
      {
        heading: 'When should you move up to a better model?',
        paragraphs: [
          'Move up when the instrument is holding you back, not because of a birthday. Signs include notes that will not sit in tune, keys or valves that feel slow, or a tone that will not grow. Take your own mouthpiece when you compare models, and play the same few passages on each one.',
          'The Schagerl James Morrison trumpet comes in a [Jazz M1](/shop/brass-woodwind/schagerl-in-james-morrisonin-jazz-m1-trumpet-sljm-1/) and a [Klassic M2](/shop/brass-woodwind/schagerl-in-james-morrisonin-klassic-m2-trumpet-sljm-2/) version. For sax players, the Model 66 [Schagerl alto saxophone](/shop/brass-woodwind/schagerl-model-66-alto-saxophone-un-lacquered-sla66u/) is unlacquered, and the [Superior straight soprano](/shop/brass-woodwind/schagerl-sls-1l-superior-straight-soprano-saxophone-lacquer/) is the first Schagerl soprano saxophone in the range.',
        ],
      },
    ],
    faq: [
      { q: 'Is a Schagerl saxophone available in tenor?', a: 'Yes. Choices run from the student 355 to the [Superior vintage lacquer tenor](/shop/brass-woodwind/schagerl-superior-vintage-lacquer-tenor-saxophone-slt-1vb/).' },
      { q: 'Which Schagerl flugelhorn do you sell?', a: 'The [SLFL850](/shop/brass-woodwind/schagerl-slfl850-intermediate-bb-flugelhorn/) is an intermediate Bb model.' },
      { q: 'Is there a four-valve Schagerl euphonium?', a: 'Yes. The [SLEP900S](/shop/brass-woodwind/schagerl-slep900s-4-valve-bb-euphonium-silver-plate/) has four valves, which helps with low notes and tuning.' },
      { q: 'Do Schagerl instruments come with a mouthpiece?', a: 'Many student models do, but check the listing before you order. A separate [Schagerl mouthpiece](/shop/brass-woodwind/schagerl-apredato-james-morrison-mouthpiece-silver-plate/) is also available for trumpet.' },
    ],
  },

  'universal-audio': {
    title: 'Universal Audio Interface & UAFX Range',
    description: 'Choose a Universal Audio interface, from Volt to Apollo X, plus UAFX pedals, OX and studio microphones. Genuine Australian stock, AUD inc. GST.',
    h1: 'Universal Audio Interfaces, Pedals & Mics',
    intro: 'Start recording with a Universal Audio interface, then add UAFX pedals, a modelling microphone or an OX load box for your amp.',
    sections: [
      {
        heading: 'Which Universal Audio interface do you need?',
        paragraphs: [
          'Count the microphones and instruments you record at once. One person usually needs two inputs. A band or drum kit needs eight or more. Next, check your computer, because some models connect by USB and others by Thunderbolt. Last, decide whether you want built-in processing for UAD effects while you record.',
          'The [Universal Audio Volt 2](/shop/music-audio/universal-audio-ua-volt-2-gen-2-2-in-4-out-usb-w-2-mic-preamps-mac-win/) is a simple USB choice for singers and podcasters. The [Volt 4](/shop/music-audio/universal-audio-ua-volt-4-gen-2-12-in-6-out-usb-w-2-mic-preamps-and-2-line-input/) adds line inputs. The [Apollo Solo](/shop/music-audio/universal-audio-apollo-solo-thunderbolt-3-interface-heritage-edition/) brings UAD processing in a small box, and the [Apollo X8](/shop/music-audio/universal-audio-ua-apollo-x8-gen-2-stu-rack-tb3-mac-win/) is a studio rack unit.',
        ],
      },
      {
        heading: 'What is the difference between Volt and Apollo?',
        paragraphs: [
          'Both record your sound into a computer. Universal Audio Volt models are simpler and cost less, and they rely on your computer to run effects. Universal Audio Apollo models have their own processors, so you can record through UAD preamps and compressors with very little delay. Choose Apollo if you will use those effects often.',
          'If you are not sure yet, a Volt is a low-risk start. If you already own UAD plug-ins, the [Universal Audio Apollo Twin X DUO Gen 2](/shop/music-audio/universal-audio-ua-apollo-twin-x-duo-gen-2-stu-desktop-tb3-mac-win/) fits on a desk. A [Satellite](/shop/music-audio/universal-audio-thunderbolt-satellite-quad-uad-2-dsp-accelerator-thunderbolt/) adds more processing later.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Universal Audio interface work with Windows?', a: 'Volt models do. For Apollo, check the connection first. The [Apollo Solo USB](/shop/music-audio/universal-audio-apollo-solo-usb-interface-for-windows-heritage-edition/) is made for Windows.' },
      { q: 'What does the Universal Audio OX do?', a: 'The [OX](/shop/amps-effects/universal-audio-ox-amp-top-box-reactive-load-box-attenuator/) takes the place of your speaker, so you can play a valve amp quietly and record it direct.' },
      { q: 'Which Universal Audio pedals are good for reverb?', a: 'The [Golden Reverberator](/shop/amps-effects/universal-audio-uafx-golden-reverberator-pedal/) covers several types. The [Heavenly Plate](/shop/amps-effects/universal-audio-uafx-heavenly-plate-reverb-pedal/) does one sound and takes up less space.' },
      { q: 'Do you stock the Universal Audio Volt 876?', a: 'It is not listed at the moment. [Contact us](/contact/) and we will check supply.' },
    ],
  },

  'bad-cat-amplifiers': {
    title: 'Bad Cat Amplifiers: Heads, Combos & Cabs',
    description: 'Shop Bad Cat amplifiers, including the Cub, Hot Cat, Lynx, Jet Black and Era 30, with matching cabinets. Genuine Australian stock, AUD inc. GST.',
    h1: 'Bad Cat Amplifiers, Combos & Cabinets',
    intro: 'Compare Bad Cat amplifiers by gain, power and build, from the Player Series to hand-wired heads with matching cabinets.',
    sections: [
      {
        heading: 'Which Bad Cat amplifiers suit your style?',
        paragraphs: [
          'Choose by the amount of gain you need. A lower-gain amp responds to your touch and takes pedals well, so it suits blues, country and indie. A mid-gain amp covers classic rock without pedals. High-gain models are for modern rock and metal. Power matters less than you might think, because all of these can be loud.',
          'The [Bad Cat Cub head](/shop/amps-effects/bad-cat-player-series-ii-cub-head-30w/) is the touch-sensitive one, and the [Jet Black combo](/shop/amps-effects/bad-cat-jet-black-38w-1x12-guitar-combo/) sits near it at 38 watts. The [Hot Cat](/shop/amps-effects/bad-cat-player-series-ii-hot-cat-head-45w/) adds gain for rock. The [Lynx](/shop/amps-effects/bad-cat-player-series-ii-lynx-head-50w/) has the most gain, while the small [Ocelot](/shop/amps-effects/bad-cat-ocelot-20w-lunchbox-amp-head/) gives you 20 watts in a lunchbox size.',
        ],
      },
      {
        heading: 'What do Player Series, Mod Shop and hand-wired mean?',
        paragraphs: [
          'They are different build levels, and price follows the build. Player Series models are the starting point. Mod Shop models are special versions of known designs. Hand-wired amps take longer to make, because a person connects the parts one by one. All of them are valve amps, so allow for new valves in time.',
          'In the Mod Shop range, compare the [Bad Cat Cub 15](/shop/amps-effects/bad-cat-cub-15-mod-shop-guitar-amp-head/), the Bad Cat [Hot Cat 50 Mod Shop](/shop/amps-effects/bad-cat-mod-shop-hot-cat-50-guitar-amp-head/) and the Bad Cat Mod Shop [Black Cat 30](/shop/amps-effects/bad-cat-mod-shop-mark-samson-edition-black-cat-30-guitar-amp-head/). The [Bad Cat Cub V](/shop/amps-effects/bad-cat-cub-v-el84-hand-wired-guitar-amp-head/) is hand-wired and comes with EL84 or EL34 valves. The [Bad Cat Era 30](/shop/amps-effects/bad-cat-era-30-guitar-amp-head-black/) sits at the top.',
        ],
      },
    ],
    faq: [
      { q: 'Should I buy a head or a combo?', a: 'A combo is one box and quick to set up. A head lets you choose the cabinet. A [1x12 cabinet](/shop/amps-effects/bad-cat-1x12-black-cat-extension-cabinet/) is easier to carry than a [2x12](/shop/amps-effects/bad-cat-2x12-lynx-extension-cabinet-closed-back/).' },
      { q: 'Can Bad Cat amplifiers be used at home?', a: 'Yes, with care. Keep the volume low, or use a load box that suits the amp’s power and ohms.' },
      { q: 'What is the difference between EL84 and EL34 valves?', a: 'EL84 valves are often described as chimey and quick to break up. EL34 valves give a thicker midrange with more push.' },
      { q: 'Is there a Bad Cat pedal?', a: 'Yes. The [Double Drive](/shop/amps-effects/bad-cat-double-drive-overdrive-pedal/) is an overdrive that works with any amp.' },
    ],
  },

  pdp: {
    title: 'PDP Drum Kit Range: Concept & Centerstage',
    description: 'Find a PDP drum kit for a beginner or gigging player, from Centerstage and New Yorker to Concept Maple, plus hardware. AUD inc. GST.',
    h1: 'PDP Drum Kits, Snares & Hardware',
    intro: 'Pick a PDP drum kit that fits your room and your playing, with complete starter sets and maple shell packs for the stage.',
    sections: [
      {
        heading: 'Which PDP drum kit is best for a beginner?',
        paragraphs: [
          'Buy a complete set with hardware and cymbals, so you can play on the first day. Check the bass drum size too. A 20 inch bass drum suits smaller rooms and younger players. A 22 inch gives a deeper, louder sound. You will also need a throne, sticks and some ear protection.',
          'The [Centerstage 20in](/shop/drums-percussion/pdp-centerstage-20in-5pc-drum-kit-w-hw-cymbals-black-sparkle/) and [Centerstage 22in](/shop/drums-percussion/pdp-centerstage-22in-5pc-drum-kit-w-hw-cymbals-iridescent-black-sparkle/) both include hardware and cymbals. The [PDP Mainstage](/shop/drums-percussion/pdp-mainstage-5pc-drum-kit-w-hw-cymbals-pale-rose/) is the next PDP 5 piece drum kit up. For small stages and flats, the [PDP New Yorker](/shop/drums-percussion/pdp-new-yorker-4pc-compact-drum-kit-shell-pack-black-onyx-sparkle/) is a compact four-piece shell pack.',
        ],
      },
      {
        heading: 'Is the Concept Maple worth the upgrade?',
        paragraphs: [
          'It is worth it if you record, gig often or want drums to keep for years. Maple has a warm, even tone, and better shells are easier to tune. If you are still learning, new heads and a good tuning will improve a starter set for much less money.',
          'PDP Concept Maple drums come as a [3-piece](/shop/drums-percussion/pdp-concept-maple-3-piece-drum-kit-shell-pack-w-hw815-pack-satin-black/), a [5-piece](/shop/drums-percussion/pdp-concept-maple-5-piece-drum-kit-shell-pack-w-hw815-pack-satin-charcoal-burst/) and a PDP 7 piece drum kit [version](/shop/drums-percussion/pdp-concept-maple-7-piece-drum-kit-shell-pack-w-hw815-pack-satin-black/), each with a hardware pack. The PDP Concept Maple drum kit does not include cymbals. PDP Concept drums also come in a [Classic](/shop/drums-percussion/pdp-concept-classic-3-piece-drum-kit-shell-pack-ebony-stain/) style with wood hoops.',
        ],
      },
    ],
    faq: [
      { q: 'What does shell pack mean?', a: 'It means the drums only. You add cymbals, stands, a pedal and sometimes the snare. Read the name for “w/HW” or “w/Cymbals”.' },
      { q: 'Is there a PDP drum throne?', a: 'Yes. The [700 Series throne](/shop/drums-percussion/pdp-700-series-12in-round-top-lightweight-throne/) is light and easy to carry.' },
      { q: 'Which PDP drum pedal do you sell?', a: 'The [800 Series single pedal](/shop/drums-percussion/pdp-800-series-single-pedal-double-chain/) has a double chain for a solid feel.' },
      { q: 'Are PDP maple drums loud?', a: 'Any acoustic kit is loud. Use low-volume heads, mutes or a treated room if you have neighbours close by.' },
      { q: 'How is a PDP drum kit delivered?', a: 'Kits arrive in several boxes and need to be put together. Orders over $500 AUD ship free in Australia. See [shipping](/shipping/).' },
    ],
  },

  benro: {
    title: 'Benro Tripod, Video Head & Monopod Range',
    description: 'Find a Benro tripod for travel, video or landscapes, plus fluid heads, monopods and the Polaris smart head. Genuine stock, AUD inc. GST.',
    h1: 'Benro Tripods, Heads & Monopods',
    intro: 'Keep your camera steady with a Benro tripod, whether you hike with a small body or film all day with a full video setup.',
    sections: [
      {
        heading: 'Which Benro tripod should you buy?',
        paragraphs: [
          'Start with the weight of your heaviest camera and lens, then choose legs and a head rated above it. If you walk a lot, carbon fibre saves weight and settles quickly. Aluminium costs less and is fine near the car. For video, pick a kit with a fluid head, because a ball head cannot pan smoothly.',
          'The [T980](/shop/video/benro-t980-photo-and-video-hybrid-tripod-with-fluid-head/) is a low-cost start for photos and video. The [Benro Tortoise](/shop/photography/benro-tortoise-columnless-carbon-fiber-two-series-tripod-with-gx30-ball-head/) is a columnless Benro carbon fiber tripod with a ball head. The [Benro Mammoth](/shop/photography/benro-mammoth-carbon-fiber-tripod/) is made for heavier loads. As a Benro travel tripod, the [Theta Max](/shop/photography/benro-theta-max-self-leveling-carbon-fiber-heavy-duty-travel-tripod-67in/) levels itself.',
        ],
      },
      {
        heading: 'What should you look for in a Benro video tripod?',
        paragraphs: [
          'Look for a levelling bowl, so you can level the head without moving the legs. Check that the head’s counterbalance suits your camera weight, or the camera will tip when you let go. Twin-leg tripods are stiffer than single-tube ones, which helps with long lenses. Set the drag light, then add more as needed.',
          'The [KH25P](/shop/video/benro-kh25p-video-head-and-tripod-kit-1-56m-max/) is a simple kit for small cameras, and the [BV6 Pro](/shop/video/benro-bv6-pro-video-tripod-kit/) suits larger rigs. If you already own legs, the [S4 Pro](/shop/video/benro-s4pro-fluid-video-head/) or [S8 Pro](/shop/video/benro-s8pro-fluid-video-head/) Benro video head can be bought alone.',
        ],
      },
    ],
    faq: [
      { q: 'Is a Benro monopod enough for video?', a: 'It helps with events and sport. A model with a [three-leg base](/shop/video/benro-a48fd-series-4-aluminium-monopod-with-3-leg-locking/) is steadier, but it is not a full replacement for Benro tripods.' },
      { q: 'What does the Benro Polaris do?', a: 'It is a motorised head you control from your phone. The [Timelapse edition](/shop/photography/benro-polaris-timelapse-edition-2-axis-smart-tripod-head/) has two axes, and the [Astro edition](/shop/photography/benro-polaris-astro-edition-3-axis-smart-tripod-head/) has three for tracking stars.' },
      { q: 'Who needs a Benro geared head?', a: 'Architecture and product photographers. The [GD3WH](/shop/photography/benro-gd3wh-3-way-geared-head/) moves in small, exact steps.' },
      { q: 'Can I use a Benro tripod with a phone?', a: 'Yes, with a phone clamp. The [PocketPod](/shop/video/benro-pp1-pocketpod-tabletop-tripod-with-smartphone-adapter/) comes with a smartphone adaptor.' },
    ],
  },

  'earthquaker-devices': {
    title: 'EarthQuaker Devices Pedals in Australia',
    description: 'Shop EarthQuaker Devices pedals, from Plumes overdrive to Afterneath reverb and Rainbow Machine. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'EarthQuaker Devices Pedals',
    intro: 'Browse EarthQuaker Devices for everyday drives, unusual fuzz and reverbs that turn one note into a whole soundscape.',
    sections: [
      {
        heading: 'Which EarthQuaker Devices pedal should you try first?',
        paragraphs: [
          'Start with the one you will use in most songs. For many players that is an overdrive, since it works for rhythm and lead. If you already have a drive you like, a delay and reverb pedal gives you the biggest change next. Leave the stranger pitch and fuzz pedals until you know what your music needs.',
          'The [EarthQuaker Devices Plumes](/shop/amps-effects/earthquaker-devices-plumes-overdrive-pedal/) is an overdrive with three voices. For drive with a rawer edge, try the [Special Cranker](/shop/amps-effects/earthquaker-devices-special-cranker-analog-overdrive-preamp-pedal/). The [EarthQuaker Devices Dispatch Master](/shop/amps-effects/earthquaker-devices-dispatch-master-v3-digital-delay-pedal/) puts delay and reverb together. The [Hoof](/shop/amps-effects/earthquaker-devices-hoof-v2-hybrid-fuzz-pedal/) is a thick fuzz.',
        ],
      },
      {
        heading: 'Which pedals are best for ambient sounds?',
        paragraphs: [
          'Look for reverbs and delays with long tails and controls you can move while you play. Put them after your drives, so the repeats stay clear. If your amp has an effects loop, try them there. Stereo outputs help if you use two amps or record into an interface, but they are not essential.',
          'The [Afterneath](/shop/amps-effects/earthquaker-devices-afterneath-v3-otherworldly-reverberator-pedal/) makes scattered, cave-like echoes. The [Astral Destiny](/shop/amps-effects/earthquaker-devices-astral-destiny-modulated-octave-reverb-pedal/) adds octaves to the reverb. The [Avalanche Run](/shop/amps-effects/earthquaker-devices-avalanche-run-v2-stereo-reverb-and-delay-pedal-w-tap-tempo/) is a stereo delay and reverb with tap tempo.',
        ],
      },
    ],
    faq: [
      { q: 'What does the EarthQuaker Devices Rainbow Machine do?', a: 'The [Rainbow Machine](/shop/amps-effects/earthquaker-devices-rainbow-machine-v2-polyphonic-pitch-mesmerizer-pedal/) shifts pitch and layers the result, from light chorus to very odd sounds.' },
      { q: 'Is there a pedal for bass players?', a: 'Yes. The EarthQuaker Devices Blumes [bass overdrive pedal](/shop/amps-effects/earthquaker-devices-blumes-bass-overdrive-pedal/) keeps more low end than a guitar drive.' },
      { q: 'What power supply do these pedals need?', a: 'Most use a standard 9V centre-negative supply. Check the current draw on the listing or manual, as larger digital pedals need more.' },
      { q: 'Can I use these pedals with a synth?', a: 'Often, yes. Lower the synth output first. There is also an [Afterneath Eurorack module](/shop/keys-synths/earthquaker-devices-afterneath-eurorack-module/).' },
      { q: 'Do you ship across the country?', a: 'Yes. EarthQuaker Devices Australia stock ships with a local warranty. See [shipping](/shipping/).' },
    ],
  },

  evans: {
    title: 'Evans Drum Heads: G1, G2, EC2 & EMAD',
    description: 'Shop Evans drum heads for toms, snare and bass drum, including coated G1, G2 and EC2 plus EMAD kicks. Genuine Australian stock, AUD inc. GST.',
    h1: 'Evans Drum Heads for Toms, Snare & Kick',
    intro: 'Freshen up your kit with Evans drum heads, chosen by drum size, thickness and the amount of ring you want to hear.',
    sections: [
      {
        heading: 'Which Evans drum heads should you choose for toms?',
        paragraphs: [
          'Thickness is the main choice. A single-ply head rings longer and responds to a light touch, so it suits jazz and lighter playing. A two-ply head is stronger, with a shorter and deeper note, so it suits rock. Coated heads sound warmer than clear ones and are the usual choice for brushes.',
          'The [Evans G1](/shop/drums-percussion/evans-g1-coated-12in-drum-head/) is the single-ply option, and the [Evans G2](/shop/drums-percussion/evans-g2-coated-12in-drum-head/) is two-ply. The [Evans EC2](/shop/drums-percussion/evans-ec2-coated-12in-drum-head/) has a ring around the edge to control overtones, which helps with tuning. All three come as Evans coated drum heads, in sizes from 8 to 16 inches.',
        ],
      },
      {
        heading: 'What about the snare and bass drum?',
        paragraphs: [
          'A snare has two different heads. The top one is hit and often coated. The bottom one is very thin and sits against the wires, so never swap them. On a bass drum, a head with built-in damping gives a short, punchy sound without a pillow. The front head changes how long the drum rings.',
          'For snare, compare the [HD Dry](/shop/drums-percussion/evans-genera-hd-dry-coated-14in-snare-drum-head/) with the [Reverse Dot](/shop/drums-percussion/evans-reverse-dot-14in-snare-drum-head/), and use the [Hazy 300](/shop/drums-percussion/evans-hazy-300-14in-snare-side-drum-head/) underneath. For kick, the [Evans EMAD bass drum head](/shop/drums-percussion/evans-emad-22in-clear-bass-drum-head/) comes with foam rings so you can adjust the damping.',
        ],
      },
    ],
    faq: [
      { q: 'How do I measure for new drum skins?', a: 'Measure straight across the shell, without the hoops. Most toms are 10 to 16 inches, and most snares are 14 inches.' },
      { q: 'How often should Evans drum skins be changed?', a: 'Change them when they are dented, will not stay in tune or sound dull. Players who gig weekly may need new tom heads every few months.' },
      { q: 'Do I need to buy two Evans bass drum heads?', a: 'Only if both are worn. The batter side wears first. A [resonant head](/shop/drums-percussion/evans-22in-emad-resonant-bass-drum-head/) on the front lasts much longer.' },
      { q: 'Is there an Evans EMAD for a 20 inch drum?', a: 'Yes. The [20in EMAD](/shop/drums-percussion/evans-emad-20in-clear-bass-drum-head-bd20emad/) is made for smaller kicks.' },
      { q: 'Can I buy Evans drum heads Australia-wide?', a: 'Yes. We ship Evans drum heads Australia-wide, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  jupiter: {
    title: 'Jupiter Saxophone, Flute & Brass Range',
    description: 'Find a Jupiter saxophone, clarinet, flute, trumpet or horn for school, band or stage. Genuine Australian stock, local warranty, AUD inc. GST.',
    h1: 'Jupiter Saxophones, Woodwind & Brass',
    intro: 'Choose a Jupiter saxophone for school or stage, or fill out the band with flutes, clarinets, trumpets, horns and tubas.',
    sections: [
      {
        heading: 'Which Jupiter saxophone is right for you?',
        paragraphs: [
          'Most beginners start on alto, because it is lighter and the notes sit closer together. Tenor is larger, with a deeper sound, and suits older students. Soprano is small but harder to keep in tune. Baritone is heavy and usually bought by schools. Ask the teacher before you choose, as bands need a balance.',
          'The [JAS700Q](/shop/brass-woodwind/jupiter-jas700q-alto-saxophone-700-series-w-backpack-case/) is a Jupiter alto saxophone for students, with a backpack case. Tenor players can begin with the [JTS500](/shop/brass-woodwind/jupiter-500-series-jts500a-tenor-saxophone/). The [Jupiter 1100 alto sax](/shop/brass-woodwind/jupiter-1100-performance-series-jas1100q-alto-saxophone/) is the step up for ensembles. For low parts, there is the Jupiter [JBS1000 baritone saxophone](/shop/brass-woodwind/jupiter-1000-series-jbs1000-baritone-saxophone/).',
        ],
      },
      {
        heading: 'What do the 500, 700, 1000 and 1100 series mean?',
        paragraphs: [
          'The number shows the level. The 500 and 700 series are for students, built to be reliable and easy to play. The 1000 series suits players who are moving on. The 1100 Performance Series is for advanced players. Letters after the number describe the finish, key system or case, so read the full name.',
          'In the student range, look at the [Jupiter 700 flute](/shop/brass-woodwind/jupiter-jfl700ec-flute-700-series-w-split-e-and-silver-lip-riser/), [Jupiter 700 clarinet](/shop/brass-woodwind/jupiter-jcl700na-clarinet-700-series-stackable-case/) and [Jupiter 700 trumpet](/shop/brass-woodwind/jupiter-700-series-jtr700a-trumpet-includes-abs-case/). Brass players can add a [Jupiter trombone](/shop/brass-woodwind/jupiter-700-series-jtb730a-tenor-trombone/) or the 1100 series [Jupiter flugelhorn](/shop/brass-woodwind/jupiter-1100-performance-series-jfh1100rq-flugelhorn/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a Jupiter saxophone come with a case?', a: 'Yes, most models do. Several include a backpack case, which makes the trip to school easier.' },
      { q: 'What else does a new player need?', a: 'Reeds for sax and clarinet, a cleaning cloth, cork grease and a stand. Ask the teacher which reed strength to buy.' },
      { q: 'Is a Jupiter clarinet good for beginners?', a: 'Yes. The 700 series is made for students. The [JCL750](/shop/brass-woodwind/jupiter-jcl750sq-700-series-bb-clarinet-w-soft-case/) is the dearer model in that series.' },
      { q: 'Can schools order several instruments?', a: 'Yes. [Contact us](/contact/) with your list and we will prepare a quote.' },
    ],
  },

  angelbird: {
    title: 'Angelbird CFexpress, SD Cards & SSDs',
    description: 'Shop Angelbird CFexpress Type A and Type B cards, V60 and V90 SD cards, SSDs and card readers. Genuine Australian stock, AUD inc. GST.',
    h1: 'Angelbird CFexpress, SD Cards & SSDs',
    intro: 'Find Angelbird CFexpress and SD cards that fit your camera, plus portable drives and readers for moving footage quickly.',
    sections: [
      {
        heading: 'Which Angelbird CFexpress card fits your camera?',
        paragraphs: [
          'There are two common sizes, and they are not interchangeable. Type A is smaller and is used in many Sony cameras. Type B is larger and is used in cameras from several other brands. Check the slot in your camera manual first. Then check which speed and capacity the maker lists for the video mode you want.',
          'For smaller slots, the [Angelbird CFexpress Type A](/shop/computers/angelbird-256gb-av-pro-cfexpress-4-0-type-a-memory-card/) starts at a few hundred gigabytes and goes up to [1600GB](/shop/computers/angelbird-1600gb-av-pro-mk3-cfexpress-v4-type-a-memory-card/). The [Angelbird CFexpress Type B](/shop/computers/angelbird-512gb-av-pro-se-cfexpress-v4-type-b-memory-card/) comes in sizes from 256GB to [2TB](/shop/computers/angelbird-2tb-av-pro-se-cfexpress-v4-type-b-memory-card/).',
        ],
      },
      {
        heading: 'Should you buy a V60 or V90 SD card?',
        paragraphs: [
          'The number is the lowest speed the card should hold while recording. V60 means 60 megabytes per second, and V90 means 90. V60 covers most 4K video and photo work. V90 is for high-bitrate video, such as All-Intra modes. Your camera also needs a UHS-II slot to use the full speed.',
          'The [Angelbird 128GB V60](/shop/computers/angelbird-av-pro-sd-mk2-128gb-v60-1-pack/) is a sensible first Angelbird SD card. The [Angelbird V90](/shop/computers/angelbird-av-pro-sd-mk2-128gb-v90-1-pack/) costs more and suits demanding video. Two medium cards are safer than one very large card.',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a special reader for Angelbird CFexpress cards?', a: 'Yes. A normal SD reader will not fit them. The [Angelbird card reader](/shop/computers/angelbird-pkt-cfexpress-2-0-type-a-card-reader/) is for Type A cards.' },
      { q: 'What is the Angelbird AtomX SSDmini for?', a: 'The [AtomX SSDmini](/shop/computers/angelbird-atomx-ssdmini-1tb/) is a drive for compatible Atomos recorders. Check the recorder’s media list first.' },
      { q: 'Do you sell an Angelbird CFast card?', a: 'Yes. The [512GB CFast 2.0 card](/shop/computers/angelbird-512gb-av-pro-cf-cfast-2-0-memory-card/) is for cameras with a CFast slot. It does not fit a CFexpress slot.' },
      { q: 'Is there a portable Angelbird drive for backups?', a: 'Yes. The [Angelbird SSD2GO](/shop/computers/angelbird-ssd2go-pkt-2tb-mk3/) is a small external SSD. Keep a second copy somewhere else as well.' },
    ],
  },

  sandisk: {
    title: 'SanDisk Extreme PRO Cards & SSDs',
    description: 'Compare SanDisk Extreme PRO SD, microSD, CFexpress and CFast cards, plus portable SSDs for photo and video. Genuine stock, AUD inc. GST.',
    h1: 'SanDisk Extreme PRO Cards & Portable SSDs',
    intro: 'Choose a SanDisk Extreme PRO card for your camera, drone or phone, then add a portable SSD to back up your work.',
    sections: [
      {
        heading: 'Which SanDisk Extreme PRO card do you need?',
        paragraphs: [
          'Match the card to the slot first. Most mirrorless cameras take SD, drones and action cameras take microSD, and some professional cameras take CFexpress or CFast. Next, look at the video speed class. V30 is enough for most 4K recording. Higher-bitrate modes need V60 or V90. Your camera manual lists the minimum.',
          'A [256GB UHS-I card](/shop/computers/sandisk-256gb-extreme-pro-uhs-i-sdxc-memory-card/) is a good everyday SanDisk SD card. For heavier video, look at the [V60 version](/shop/computers/sandisk-extreme-pro-sdxc-256gb-280-150mb-s-v60-memory-card/) or the faster [300MB/s card](/shop/computers/sandisk-extreme-pro-sdxc-128gb-300-300mb-s-memory-card/). For CFexpress slots, there is a [512GB Type B](/shop/computers/sandisk-512gb-extreme-pro-cfexpress-card-type-b/).',
        ],
      },
      {
        heading: 'What is the difference between Extreme and Extreme PRO?',
        paragraphs: [
          'Extreme PRO is the faster line, so it clears burst photos sooner and copies files more quickly. Extreme costs less and is still fine for general photos and most 4K video. The gap only matters if your camera and reader can use the extra speed. For a drone or action camera, either can work well.',
          'The [SanDisk Extreme microSD card](/shop/computers/sandisk-extreme-microsdxc-512gb-190mb-s-memory-card/) gives you 512GB for drones and action cameras. The [Extreme PRO microSD](/shop/computers/sandisk-extreme-pro-microsdxc-512gb-200mb-s-memory-card/) is the quicker choice. microSD Express is a different standard, so buy it only if your device asks for it.',
        ],
      },
    ],
    faq: [
      { q: 'How large should a SanDisk memory card be?', a: 'For photos, 128GB or 256GB is comfortable. For 4K video, start at 256GB. Several cards are safer than one, because a single fault will not lose the whole job.' },
      { q: 'Is a SanDisk Extreme Portable SSD good for editing?', a: 'Yes, for many projects. The [2TB model](/shop/computers/sandisk-2tb-extreme-portable-ssd-v2/) is quick enough for most 4K footage over a suitable USB port.' },
      { q: 'Which SanDisk card reader works with CFexpress?', a: 'The [Extreme PRO USB-C reader](/shop/computers/sandisk-extreme-pro-usb-c-cfexpress-type-b-card-reader/) is for Type B cards.' },
      { q: 'Are these SanDisk Extreme PRO cards genuine?', a: 'Yes. All cards are genuine Australian stock with a local manufacturer warranty. See our [returns and warranty page](/returns/).' },
    ],
  },

  strymon: {
    title: 'Strymon Pedals: Reverb, Delay & Drive',
    description: 'Shop Strymon pedals, including BigSky, TimeLine, Flint, Deco and Iridium, plus Zuma and Ojai power supplies. Genuine stock, AUD inc. GST.',
    h1: 'Strymon Pedals & Power Supplies',
    intro: 'Explore Strymon pedals for detailed reverbs, delays, modulation and drive, with clean power supplies to run your whole board.',
    sections: [
      {
        heading: 'Which Strymon pedals should you start with?',
        paragraphs: [
          'Pick the effect you use most, then decide between a small pedal and a large one. Small pedals focus on a few sounds and have most controls on top. Large pedals have many machines, saved presets and MIDI, which suits players who change sounds between songs. If you use one or two reverbs, a small pedal is easier.',
          'The [Cloudburst](/shop/amps-effects/strymon-cloudburst-ambient-reverb-pedal/) is a compact Strymon reverb pedal. The [BigSky](/shop/amps-effects/strymon-bigsky-multidimensional-reverb-pedal/) has many reverb types, and the [Strymon BigSky MX](/shop/amps-effects/strymon-bigsky-mx-multi-reverb-effect-pedal/) is the larger, newer version. The [Strymon Flint](/shop/amps-effects/strymon-flint-mkii-reverb-and-tremolo-pedal/) pairs reverb with tremolo for vintage amp sounds.',
        ],
      },
      {
        heading: 'What about delay, tape and amp sounds?',
        paragraphs: [
          'For delay, think about the character you want. Tape and bucket brigade sounds are warm and fade softly, while digital repeats stay clear. An amp and cabinet pedal is a different tool. It replaces the amp at the end of your board, so you can play through headphones, a PA or a recording interface.',
          'The [Strymon TimeLine pedal](/shop/amps-effects/strymon-timeline-multidimensional-digital-delay-pedal/) covers many delay types, and the [El Capistan](/shop/amps-effects/strymon-el-capistan-mkii-dtape-echo-delay-pedal/) focuses on tape echo. The [Strymon Deco](/shop/amps-effects/strymon-deco-mkii-tape-saturation-and-doubletracker-pedal/) adds tape saturation and doubling. For direct playing, choose the [Iridium](/shop/amps-effects/strymon-iridium-amp-modeller-and-cab-i-r-pedal/).',
        ],
      },
    ],
    faq: [
      { q: 'Which Strymon power supply do I need?', a: 'Add up the current each pedal draws. The [Ojai](/shop/amps-effects/strymon-ojai-compact-hi-current-dc-pedal-power-supply/) suits small boards, and the [Zuma](/shop/amps-effects/strymon-zuma-hi-current-dc-pedal-power-supply/) has more outputs.' },
      { q: 'What is the Strymon NightSky?', a: 'The [NightSky](/shop/amps-effects/strymon-nightsky-time-warped-reverberator-pedal/) is a reverb for building your own sounds, with hands-on controls and a sequencer.' },
      { q: 'Can Strymon pedals run in stereo?', a: 'Many can, but the setup varies. Some small models need a special cable or switch setting, so check the manual.' },
      { q: 'Do Strymon pedals work with keyboards and synths?', a: 'Yes, many players use them that way. Check the input setting so a strong signal does not overload the pedal.' },
    ],
  },

  tenba: {
    title: 'Tenba Camera Bag, Backpack & Roller Range',
    description: 'Find a Tenba camera bag for travel, video or studio work, including Axis, Fulton, Cineluxe and Roadie. Genuine Australian stock, AUD inc. GST.',
    h1: 'Tenba Camera Bags, Backpacks & Rollers',
    intro: 'Protect your kit with a Tenba camera bag, from a light daily backpack to rollers and air cases for location work.',
    sections: [
      {
        heading: 'Which Tenba camera bag suits how you work?',
        paragraphs: [
          'Think about how far you carry it. A backpack spreads the weight for long walks. A shoulder bag gives faster access when you film events. A roller saves your back in airports and car parks but is awkward on sand or stairs. Lay out your usual kit and measure it before you pick a size.',
          'The [Tenba Fulton v2 16L backpack](/shop/cases-bags/tenba-fulton-v2-16l-all-weather-backpack-black-black-camo/) is a light choice for one body and a few lenses. The [Tenba Axis v2](/shop/cases-bags/tenba-axis-v2-backpack-black-20l/) is a more technical pack with room to attach extra gear. The Tenba Axis v2 [24L backpack](/shop/cases-bags/tenba-axis-v2-backpack-black-24l/) and [32L](/shop/cases-bags/tenba-axis-v2-32l-backpack-black/) versions hold larger kits.',
        ],
      },
      {
        heading: 'What should video crews and travellers look for?',
        paragraphs: [
          'A video camera with a handle and microphone needs height, so check the inside depth and not only the litres. For flights, compare the outside size and packed weight with your airline’s limits, because they differ. For monitors and computers, use a case made for that shape, so the screen is supported on all sides.',
          'The [Tenba Cineluxe](/shop/cases-bags/tenba-cineluxe-v2-shoulder-bag-21-black-32l/) range is made for video cameras, with shoulder bags, backpacks and rollers. The [Tenba Roadie](/shop/cases-bags/tenba-roadie-roller-21/) rollers suit photographers who travel. For a studio display, there is a [Tenba air case](/shop/cases-bags/tenba-air-case-w-wheels-for-eizo-coloredge-or-flexscan-27in-rs-e27/) with wheels.',
        ],
      },
    ],
    faq: [
      { q: 'Can I take a Tenba backpack on a plane?', a: 'Often, yes, but the rules depend on the airline and the bag. Check the size and weight of the full bag before you leave.' },
      { q: 'Does a Tenba camera bag hold a laptop?', a: 'Many do. The sleeve size changes by model, so compare it with your laptop’s real measurements, not only the screen size.' },
      { q: 'How do I keep cables tidy?', a: 'Use a small organiser. The [Tool Box 8](/shop/cases-bags/tenba-tools-series-tool-box-8-black/) and [Cable Duo 8](/shop/cases-bags/tenba-tools-series-duo-8-cable-pouch-black/) fit inside larger bags.' },
      { q: 'Where can I buy Tenba Australia-wide?', a: 'You can order here. We send Tenba Australia-wide, with free freight on orders over $500 AUD. See [shipping](/shipping/).' },
    ],
  },

  pgytech: {
    title: 'PGYTECH Camera Bag & Backpack Range',
    description: 'Choose a PGYTECH camera bag, from small slings to OneMo and OnePro backpacks, plus phone grips and holders. Genuine stock, AUD inc. GST.',
    h1: 'PGYTECH Camera Bags & Phone Accessories',
    intro: 'Pick a PGYTECH camera bag for daily carry, hiking or drone flights, then add a grip or holder for shooting on your phone.',
    sections: [
      {
        heading: 'Which PGYTECH camera bag should you choose?',
        paragraphs: [
          'Start with what you carry most days. A sling holds a small camera and one or two lenses, and you can swing it to the front. A backpack around 20 to 25 litres fits a camera, a few lenses and a jacket. Go to 30 litres or more for a drone or long lens.',
          'The [OneGo Pocket](/shop/cases-bags/pgytech-onego-pocket-sling/) is the smallest PGYTECH sling here, and the [OneMo Sling 11L](/shop/cases-bags/pgytech-onemo-sling-11l/) holds more. The [PGYTECH OneGo Lite](/shop/cases-bags/pgytech-onego-lite-backpack-16l/) is a simple 16 litre pack. The [PGYTECH OneMo 2](/shop/cases-bags/pgytech-onemo-2-backpack-25l/) is a larger all-rounder and also comes in [35 litres](/shop/cases-bags/pgytech-onemo-2-backpack-35l-space-black/).',
        ],
      },
      {
        heading: 'Which backpack is best for travel and hiking?',
        paragraphs: [
          'For hiking, look for a light pack with a waist strap and side pockets for water or a tripod. For city travel, a roller saves your shoulders. Side access matters more than extra pockets, because you can reach the camera without taking everything out. Try the packed weight at home before a long day.',
          'The [PGYTECH OnePro](/shop/cases-bags/pgytech-onepro-ultralight-backpack-20l-space-black/) Ultralight is made to save weight, with a [30 litre version](/shop/cases-bags/pgytech-onepro-ultralight-backpack-30l-space-black/) for longer trips. The [roller backpack](/shop/cases-bags/pgytech-roller-camera-backpack-black/) suits airports. If you film with a Ronin 4D, there is a [made-to-fit backpack](/shop/cases-bags/pgytech-dji-ronin-4d-backpack/).',
        ],
      },
    ],
    faq: [
      { q: 'Will a PGYTECH backpack fit a drone?', a: 'Many will hold a small folding drone and controller beside a camera. Measure the folded drone and compare it with the inside size on the listing.' },
      { q: 'Is a PGYTECH camera bag waterproof?', a: 'Do not treat any fabric bag as fully waterproof. Use a rain cover in heavy rain, and dry the bag before you store your camera.' },
      { q: 'What does the MagCam grip do?', a: 'The [MagCam 2](/shop/mobile/pgytech-magcam-2-phone-grip/) gives your phone a camera-style handle, so it is easier to hold steady with one hand.' },
      { q: 'Do you have a holder for filming on a phone?', a: 'Yes. The [full wrap holder](/shop/mobile/pgytech-full-wrap-phone-holder/) and [MagFlex stand](/shop/mobile/pgytech-magflex-phone-photography-stand-classic-black/) are both low-cost choices.' },
    ],
  },

  'vic-firth': {
    title: 'Vic Firth Drumsticks, Brushes & Mallets',
    description: 'Shop Vic Firth drumsticks in 7A, 5A, 5B and 2B, plus brushes, rutes, mallets and isolation headphones. Genuine stock, AUD inc. GST.',
    h1: 'Vic Firth Drumsticks, Brushes & Mallets',
    intro: 'Find Vic Firth drumsticks that feel right in your hands, along with brushes, rutes and mallets for quieter or orchestral playing.',
    sections: [
      {
        heading: 'Which Vic Firth drumsticks are the right size?',
        paragraphs: [
          'The number and letter tell you the feel. A 7A is thin and light, a 5A is medium, a 5B is thicker and a 2B is heavy. Most beginners do well with a 5A. Go lighter for jazz, small hands or quiet rooms. Go heavier for rock, marching practice or a louder sound.',
          'The [Vic Firth 5A drumsticks](/shop/drums-percussion/vic-firth-5a-wood-tip-drumsticks/) are the safe starting point. The [7A](/shop/drums-percussion/vic-firth-7a-wood-tip-drumsticks/) is lighter, and the [5B](/shop/drums-percussion/vic-firth-5b-wood-tip-drumsticks/) has more weight. The Vic Firth 5A also comes as an [Extreme](/shop/drums-percussion/vic-firth-5a-extreme-nylon-tip-drumsticks/) model with a nylon tip. For children, there are [Kidsticks](/shop/drums-percussion/vic-firth-kidsticks-kid-size-drum-sticks-blue/).',
        ],
      },
      {
        heading: 'When should you use brushes, rutes or mallets?',
        paragraphs: [
          'Use brushes for jazz, ballads and very quiet rooms. Use rutes when sticks are too loud but brushes are too soft, such as acoustic gigs and churches. Mallets are for cymbal swells, timpani and tuned percussion. Match mallet hardness to the instrument, since a hard mallet can damage soft wooden bars.',
          'For Vic Firth brushes, compare the [Heritage](/shop/drums-percussion/vic-firth-heritage-wire-brushes/) with the [Steve Gadd](/shop/drums-percussion/vic-firth-steve-gadd-wire-brushes/) model. The [Rute-X](/shop/drums-percussion/vic-firth-rute-x-sticks-medium/) comes in several weights. Vic Firth mallets include the [T1 for timpani](/shop/drums-percussion/vic-firth-t1-general-timpani-mallets/) and the [M124 for marimba](/shop/drums-percussion/vic-firth-m124-medium-marimba-mallet/).',
        ],
      },
    ],
    faq: [
      { q: 'Should I choose a wood or nylon tip?', a: 'A wood tip sounds warmer. A nylon tip is brighter on cymbals and does not chip, so many people like it on electronic kits.' },
      { q: 'How long do Vic Firth drumsticks last?', a: 'It depends on how hard you play and how many rimshots you use. Replace a stick when it splits, frays badly or loses its tip.' },
      { q: 'Are Vic Firth isolation headphones good for practice?', a: 'They lower the sound of the kit while you play along to music. The [Bluetooth model](/shop/music-audio/vic-firth-bluetooth-isolation-headphones/) is the one in this range of Vic Firth headphones.' },
      { q: 'Are Vic Firth sticks 5A size good for electronic drums?', a: 'Yes. Choose nylon tips, because rough wood can mark mesh heads.' },
      { q: 'Do Vic Firth drum sticks come in pairs?', a: 'Yes, sticks are sold as a pair. Buy a spare set, as one always breaks at the wrong time.' },
    ],
  },

  atomos: {
    title: 'Atomos Camera Monitor & Recorder Range',
    description: 'Compare every Atomos camera monitor and recorder, from Shinobi and Ninja to Shogun and Sumo, plus cables and power. AUD inc. GST.',
    h1: 'Atomos Camera Monitors & Recorders',
    intro: 'Choose an Atomos camera monitor to check focus and exposure, or a recorder that also saves high-quality video to a separate drive.',
    sections: [
      {
        heading: 'Which Atomos camera monitor do you need?',
        paragraphs: [
          'First decide whether you need to record. A Shinobi shows the picture and helps you judge focus and exposure, but the camera does the recording. A Ninja or Shogun also records to its own media. Then pick a size. Five inches suits gimbals and handheld work, while seven inches is easier to share.',
          'The [Atomos Shinobi GO](/shop/video/atomos-shinobi-go-5-2in-touchscreen-hdr-video-photo-monitor/) is the lower-cost start, and the [Atomos Shinobi II monitor](/shop/video/atomos-shinobi-ii-5-2in-hdmi-hdr-monitor/) sits above it. The [Atomos Shinobi 7](/shop/video/atomos-shinobi-7-ii-4k-hdmi-hdr-monitor-with-camera-control/) gives you a larger screen. To record as well, look at the [Ninja](/shop/video/atomos-ninja-5-2in-4k-hdmi-recording-monitor/).',
        ],
      },
      {
        heading: 'When is an external recorder worth it?',
        paragraphs: [
          'It is worth it when your camera has a better picture over HDMI or SDI than it can save inside. It also helps on long jobs, because the files go to a larger drive in an editing-friendly format. If your camera already records what you need, a monitor alone is lighter, cheaper and uses less power.',
          'The [Atomos Ninja RAW](/shop/video/atomos-ninja-raw-5-2in-hdmi-monitor-recorder/) is aimed at cameras that send RAW over HDMI. The [Atomos Ninja TX GO](/shop/video/atomos-ninja-tx-go-5-2in-hdmi-wi-fi-enabled-camera-monitor-recorder/) adds Wi-Fi. For a set or studio, the [Atomos Shogun](/shop/video/atomos-7in-shogun-ultra-monitor-recorder/) is a 7 inch unit, and the [Atomos Sumo](/shop/video/atomos-sumo-19in-se-hdr-monitor-recorder-and-switcher/) is 19 inches.',
        ],
      },
    ],
    faq: [
      { q: 'Does an Atomos camera monitor come with a battery?', a: 'Often it does not. Check the box contents on the listing. The [universal power kit](/shop/video/atomos-universal-power-kit/) is one way to run it.' },
      { q: 'What is the Atomos battery eliminator for?', a: 'It powers the screen from the wall, so you can film for hours. The [stand version](/shop/video/atomos-battery-eliminator-stand-for-ninja-series-monitors/) also holds a Ninja on a desk.' },
      { q: 'What does the Atomos Ninja Phone do?', a: 'The [Ninja Phone](/shop/video/atomos-ninja-phone-video-co-processor/) lets a compatible phone act as a monitor and recorder for an HDMI camera. Check your phone model first.' },
      { q: 'Which HDMI cable should I buy?', a: 'Check the camera’s port, as it may be full size, mini or micro. A [coiled cable](/shop/cables-connectors/atomos-atomflex-hdmi-type-a-male-to-hdmi-type-a-male-coiled-cable-40-to-80cm/) keeps a small rig tidy.' },
    ],
  },

  wampler: {
    title: 'Wampler Pedals: Drive, Comp & Delay',
    description: 'Shop Wampler pedals, including Tumnus, Pantheon, Belle, Ego compressor, Terraform and Catacombs. Genuine Australian stock, AUD inc. GST.',
    h1: 'Wampler Pedals for Guitar',
    intro: 'Build your tone with Wampler pedals, from gentle overdrives and compressors to high-gain distortion, delay and modulation.',
    sections: [
      {
        heading: 'Which Wampler pedals are best for overdrive?',
        paragraphs: [
          'Choose by how much you want the pedal to change your amp. A transparent drive keeps your tone and adds a little push. A mid-focused drive helps solos cut through. An amp-style drive makes a clean amp sound like a cranked one. If your amp is already breaking up, start with a low-gain pedal.',
          'The [Wampler Tumnus pedal](/shop/amps-effects/wampler-tumnus-overdrive-pedal/) is a small boost and drive, and the [Tumnus Deluxe](/shop/amps-effects/wampler-tumnus-deluxe-overdrive-pedal/) adds tone controls. The [Wampler Pantheon](/shop/amps-effects/wampler-pantheon-overdrive-pedal/) suits blues, and the [Wampler Belle](/shop/amps-effects/wampler-belle-overdrive-pedal/) is another low-gain choice. The Wampler [Plexi Drive Mini overdrive pedal](/shop/amps-effects/wampler-plexi-drive-mini-overdrive-pedal/) gives a British amp sound.',
        ],
      },
      {
        heading: 'What else belongs on the board?',
        paragraphs: [
          'A compressor near the start evens out your picking and adds sustain, which helps country and funk players. Distortion and drive come next. Modulation, delay and reverb usually go last, so the repeats stay clear. This order is only a guide. Try changes at home, because small swaps can make a big difference.',
          'The [Ego](/shop/amps-effects/wampler-ego-compressor-pedal/) is the main Wampler compressor pedal, with a [mini version](/shop/amps-effects/wampler-mini-ego-compressor-pedal/) for small boards. The [Wampler Terraform](/shop/amps-effects/wampler-terraform-modulation-pedal/) covers modulation. The [Wampler Catacombs](/shop/amps-effects/wampler-catacombs-delay-reverb-effects-pedal/) joins delay and reverb in one pedal.',
        ],
      },
    ],
    faq: [
      { q: 'Which Wampler distortion pedal suits heavy music?', a: 'The [Dracarys](/shop/amps-effects/wampler-dracarys-distortion-pedal/) is the high-gain option. The [Sovereign](/shop/amps-effects/wampler-sovereign-distortion-pedal/) covers a wider range from crunch to lead.' },
      { q: 'What is the Wampler Dual Fusion?', a: 'The [Dual Fusion](/shop/amps-effects/wampler-dual-fusion-overdrive-pedal/) puts two overdrives in one box. You can use each one alone or stack them.' },
      { q: 'What power do Wampler pedals use?', a: 'Most run on a 9V centre-negative supply. Digital models such as delays need more current, so check the listing or manual.' },
      { q: 'Can I use Wampler pedals with a bass?', a: 'Many work, but some drives reduce low end. Ask us if you need help choosing one that keeps your bass full. [Contact us](/contact/).' },
    ],
  },

  dell: {
    title: 'Dell Monitor Range: 22 to 49 Inch Screens',
    description: 'Find a Dell monitor for office, editing or multitasking, from 22 inch Full HD to 4K and curved UltraSharp, plus laptops. AUD inc. GST.',
    h1: 'Dell Monitors & Laptops',
    intro: 'Compare each Dell monitor by size, resolution and ports, from simple office screens to 4K and ultrawide UltraSharp displays.',
    sections: [
      {
        heading: 'Which Dell monitor should you buy?',
        paragraphs: [
          'Match the size to the resolution. Full HD looks fine up to about 24 inches. At 27 inches, QHD is sharper and gives you more room. At 32 inches, 4K is a good fit for photo and video work. Then check the ports, because one USB-C cable can carry picture, data and power.',
          'The [E2225H](/shop/computers/dell-e2225h-21-5in-fhd-va-monitor/) is a basic Dell 22 monitor for email and web. The [P2425H](/shop/computers/dell-p2425h-23-8in-100hz-fhd-monitor/) is a solid Dell 24 monitor for the office. If you want a Dell 27 inch monitor with QHD, look at the [U2724D](/shop/computers/dell-ultrasharp-u2724d-27in-qhd-ips-120hz-monitor/). The [Dell U3225QE](/shop/computers/dell-ultrasharp-u3225qe-32in-4k-uhd-120hz-dci-p3-99-ips-monitor-with-thunderbolt/) is the 4K choice.',
        ],
      },
      {
        heading: 'What do the E, P and UltraSharp names mean?',
        paragraphs: [
          'They are three levels. E Series screens are the simplest and cheapest. P Series screens are made for work, with better stands and more ports. Dell UltraSharp models start with U and have the strongest colour and connections. For photo or video editing, start with UltraSharp and plan to calibrate the screen.',
          'A Dell UltraSharp monitor can also replace two smaller screens. The [U3425WE](/shop/computers/dell-ultrasharp-u3425we-34in-120hz-wqhd-curved-monitor-with-hub/) is a Dell 34 inch monitor with a curve, and the [U4924DW](/shop/computers/dell-ultrasharp-u4924dw-49in-qhd-ips-curved-usb-c-hub-monitor/) is 49 inches wide. A Dell curved monitor needs a deep desk, so measure first.',
        ],
      },
    ],
    faq: [
      { q: 'Can I connect a Dell monitor to a MacBook?', a: 'Yes. A USB-C or Thunderbolt model is simplest. Check that the screen supplies enough power for your laptop.' },
      { q: 'Is a Dell computer monitor good for photo editing?', a: 'An UltraSharp model is the better pick, as it covers more colour. Compare the colour figures on each listing before you decide.' },
      { q: 'Do you have a Dell touch screen monitor?', a: 'Yes. The [P Series 23.8 inch touch model](/shop/computers/dell-p-series-23-8in-fhd-touch-ips-120hz-monitor/) lets you tap and scroll on the screen. It is a display only, so you still need a computer to run it.' },
      { q: 'Do you sell Dell laptops too?', a: 'Yes. Compare the [Inspiron 14](/shop/computers/dell-inspiron-14-5440-laptop-with-i5-1334u-16gb-1tb-ssd/) for everyday work with the lighter [XPS 13](/shop/computers/dell-xps-13-9350-laptop-with-u7-258v-32gb-1tb-ssd/).' },
    ],
  },

  'jim-dunlop': {
    title: 'Jim Dunlop Crybaby Wah, Fuzz & MXR',
    description: 'Shop the Jim Dunlop Crybaby wah range, from Classic and Mini to signature models, plus Fuzz Face, MXR and Echoplex pedals. AUD inc. GST.',
    h1: 'Jim Dunlop Crybaby Wah & Effects Pedals',
    intro: 'Find a Jim Dunlop Crybaby wah for guitar or bass, then add a Fuzz Face, an MXR pedal or an Echoplex delay to your board.',
    sections: [
      {
        heading: 'Which Jim Dunlop Crybaby wah should you choose?',
        paragraphs: [
          'Decide how much control you want. A simple wah has one voice and a switch under the toe, so you step on it and play. A 535Q or 95Q lets you change the range and the width of the sweep. Signature models are set up to suit one player, which saves time if you like that sound.',
          'The [Cry Baby Classic](/shop/amps-effects/jim-dunlop-gcb95fl-cry-baby-classic-wah/) is a traditional choice. The [95Q](/shop/amps-effects/jim-dunlop-cry-baby-95q-wah-gcb95q/) turns on when you press the pedal and off when you let go. Signature versions include [Slash](/shop/amps-effects/jim-dunlop-sw95-slash-signature-cry-baby-wah-pedal/), [Dimebag](/shop/amps-effects/jim-dunlop-dunlop-dimebag-crybaby-from-hell-wah-pedal/) and [Jimi Hendrix](/shop/amps-effects/jim-dunlop-jh1b-jimi-hendrix-signature-wah/).',
        ],
      },
      {
        heading: 'Is a mini wah as good as a full-size one?',
        paragraphs: [
          'It can sound just as good, but it feels different. The shorter pedal has less travel, so small foot movements make a bigger change. That suits crowded boards and players who leave the wah in one spot. If you make long, slow sweeps, or wear big boots, a full-size pedal is easier to control.',
          'The [535Q Mini](/shop/amps-effects/jim-dunlop-cbm535q-crybaby-mini-wah-pedal/) is a Dunlop mini wah pedal with extra controls. The [Crybaby Junior](/shop/amps-effects/jim-dunlop-dunlop-cbj95-crybaby-junior-wah-pedal/) sits between mini and full size. Bass players should pick a [Jim Dunlop bass wah](/shop/amps-effects/jim-dunlop-gcb105q-cry-baby-bass-wah-gcb105q/), as it keeps the low notes.',
        ],
      },
    ],
    faq: [
      { q: 'Where does a Jim Dunlop Crybaby wah pedal go in the chain?', a: 'Most people put it first, before drive. Place it after distortion if you want a stronger, more synth-like sweep.' },
      { q: 'What is the difference between the Jim Dunlop Fuzz Face models?', a: 'The [germanium version](/shop/amps-effects/jim-dunlop-dunlop-fuzz-face-mini-germanium-distortion-fuzz-pedal/) is softer and warmer. The [silicon version](/shop/amps-effects/jim-dunlop-dunlop-fuzz-face-mini-silicon-distortion-fuzz-pedal/) is brighter with more bite.' },
      { q: 'Do you sell Jim Dunlop MXR pedals?', a: 'Yes. MXR is part of the Dunlop family. The [Smart Gate](/shop/amps-effects/jim-dunlop-mxr-m135-smart-gate-effect-pedal/) cuts noise, and the [Micro Amp Plus](/shop/amps-effects/jim-dunlop-mxr-micro-amp-plus-boost-pedal/) is a clean boost.' },
      { q: 'Which Jim Dunlop guitar strings are listed?', a: 'We list Jim Dunlop classical guitar strings in [tie-end](/shop/guitars-basses/jim-dunlop-dunlop-dcv100-performance-classical-guitar-strings/) and [ball-end](/shop/guitars-basses/jim-dunlop-dunlop-dcv100b-performance-classical-guitar-strings-ball-end/) sets. Both are nylon-string sets, not for steel-string guitars.' },
    ],
  },

  'prograde-digital': {
    title: 'ProGrade Digital Memory Cards & Readers',
    description: 'Shop ProGrade Digital SD, microSD and CFexpress cards, from V60 to Iridium, plus fast card readers. Genuine Australian stock, AUD inc. GST.',
    h1: 'ProGrade Digital Memory Cards & Readers',
    intro: 'Pick a ProGrade Digital card that fits your camera and keeps up with your video settings, then add a reader for quicker copying.',
    sections: [
      {
        heading: 'Which ProGrade Digital card do you need?',
        paragraphs: [
          'Look at the slot in your camera first, then the video mode you use most. SD is the most common slot. V60 cards suit most 4K work, and V90 cards suit high-bitrate video. If your camera takes CFexpress, check whether it needs Type A or Type B, because they are different sizes.',
          'The [V60 128GB](/shop/computers/prograde-digital-128gb-v60-uhs-ii-sdxc-memory-card/) is a good everyday ProGrade Digital SD card. The Iridium line is the faster one, and the [Iridium 256GB](/shop/computers/prograde-digital-256gb-uhs-ii-v90-sdxc-iridium-memory-card/) is a ProGrade Digital V90 SD card. Both also come in two-packs, such as the [V60 pair](/shop/computers/prograde-digital-128gb-v60-uhs-ii-sdxc-memory-card-2-pack/).',
        ],
      },
      {
        heading: 'What do Gold, Cobalt and Iridium mean?',
        paragraphs: [
          'They are names for different speed levels. Gold is the value choice for photos and most video. Cobalt and Iridium cards are built to hold higher write speeds for longer, which matters for RAW video and long bursts. Compare the minimum sustained write speed with what your camera asks for, not only the top speed.',
          'For ProGrade Digital CFexpress Type B, compare the [512GB Gold](/shop/computers/prograde-digital-512gb-cfexpress-4-0-type-b-gold-memory-card/) with the [400GB Iridium](/shop/computers/prograde-digital-400gb-cfexpress-4-0-type-b-iridium-memory-card/). For ProGrade Digital CFexpress Type A, start with the [160GB Cobalt](/shop/computers/prograde-digital-160gb-cfexpress-type-a-cobalt-memory-card/) or the [480GB Gold](/shop/computers/prograde-digital-480gb-cfexpress-2-0-type-a-gold-memory-card/).',
        ],
      },
    ],
    faq: [
      { q: 'Which ProGrade Digital card reader should I buy?', a: 'Match it to your cards. The [dual-slot SD reader](/shop/computers/prograde-digital-dual-slot-uhs-ii-sdxc-usb-3-2-gen-2-type-c-card-reader/) copies two SD cards. There are separate readers for [Type A](/shop/computers/prograde-digital-cfexpress-type-a-usb-4-0-single-slot-card-reader/) and [Type B](/shop/computers/prograde-digital-cfexpress-type-b-usb-4-0-single-slot-card-reader/).' },
      { q: 'Can I use a CFexpress 4.0 card in an older camera?', a: 'In most cases, yes, but it will run at the speed of the camera. Check your camera maker’s approved card list before you buy.' },
      { q: 'Is one large card better than two small ones?', a: 'Two are safer. If one card is lost or fails, you still have half the job. Two-packs also cost less than buying the same cards one by one.' },
      { q: 'Should I format a new card?', a: 'Yes. Format it in the camera you will use, and do it again after every job once your files are safely backed up.' },
    ],
  },

  smallhd: {
    title: 'SmallHD Monitor Range: 5 to 24 Inch',
    description: 'Compare every SmallHD monitor, from Indie 5 and Cine 7 to 4K production displays, with cables, hoods and mounts. AUD inc. GST.',
    h1: 'SmallHD Monitors & Accessories',
    intro: 'Choose a SmallHD monitor for your camera, focus puller or video village, with hoods, cables and power parts to finish the setup.',
    sections: [
      {
        heading: 'Which SmallHD monitor is right for your shoot?',
        paragraphs: [
          'Start with who will look at it. For one operator on a gimbal, five inches is light and enough to check framing. For a focus puller or a shoulder rig, seven inches is easier to read. For a director or client area, go to 13 inches or more. Then compare brightness if you film outside.',
          'The [Indie 5](/shop/video/smallhd-indie-5-touchscreen-on-camera-monitor/) is the lower-cost start. The [SmallHD Cine 5 monitor](/shop/video/smallhd-cine-5-touchscreen-on-camera-monitor/) is brighter, and the [Ultra 5](/shop/video/smallhd-ultra-5-bright-touchscreen-monitor/) is brighter again. For a SmallHD 7 inch monitor, compare the [Indie 7](/shop/video/smallhd-indie-7/) with the [SmallHD Cine 7](/shop/video/smallhd-cine-7-touchscreen-monitor/).',
        ],
      },
      {
        heading: 'How bright does the screen need to be?',
        paragraphs: [
          'Brightness is measured in nits. About 1000 nits is comfortable indoors and in shade. For direct sun, 2000 nits or more makes a clear difference, and a hood helps at any level. Brighter screens use more power, so plan for bigger or extra batteries. Indoors, you can turn the brightness down and save power.',
          'On set, the [SmallHD Cine 13](/shop/video/smallhd-cine-13-uhd-4k-high-bright-monitor/) and [SmallHD Cine 24](/shop/video/smallhd-cine-24in-4k-high-bright-pro-monitor/) are high-bright displays for group viewing. If you want a SmallHD 4K monitor that is easier to carry, look at the [Ultra 10](/shop/video/smallhd-ultra-10-4k-portable-production-monitor/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a SmallHD camera monitor record video?', a: 'Most are made for viewing, not recording. Check the listing, and use the camera or a separate recorder to capture the picture.' },
      { q: 'Can I control my camera from a SmallHD monitor?', a: 'Yes, with some cameras. A paid licence or kit may be needed, such as the [Cine 7 with ARRI control](/shop/video/smallhd-cine-7-touchscreen-on-camera-monitor-with-arri-control-kit-l-series/).' },
      { q: 'What cables should I buy?', a: 'Use a short, thin cable for a small rig. There is a [thin SDI cable](/shop/cables-connectors/smallhd-24-inch-thin-sdi-cable/) and a [4K HDMI cable](/shop/cables-connectors/smallhd-4k-hdmi-to-4k-hdmi-cable-90cm/).' },
      { q: 'How do I power the monitor from my camera battery?', a: 'A [D-Tap cable](/shop/cables-connectors/smallhd-d-tap-to-barrel-power-cable/) can take power from a V-Mount battery. Check the plug and voltage for your model first.' },
    ],
  },

  vater: {
    title: 'Vater Drumsticks, Brushes & Rods',
    description: 'Shop Vater drumsticks in 7A, 5A, 5B and 2B, in hickory or sugar maple, plus brushes, rods and signature models. Genuine stock, AUD inc. GST.',
    h1: 'Vater Drumsticks, Brushes & Rods',
    intro: 'Find Vater drumsticks in the size, wood and tip that suit your playing, with brushes and rods for quieter songs.',
    sections: [
      {
        heading: 'Which Vater drumsticks should you start with?',
        paragraphs: [
          'A 5A is the usual starting point, because it is medium in weight and works for most styles. Choose a 7A if you want something lighter for jazz or smaller hands. Choose a 5B or 2B if you play loud music or like more weight. Hold a pair and check that both feel the same.',
          'The [Vater 5A](/shop/drums-percussion/vater-5a-wood-tip-vh5aw/) has a wood tip and also comes in [nylon](/shop/drums-percussion/vater-5a-nylon-tip-vh5an/). The [Vater 7A](/shop/drums-percussion/vater-7a-wood-tip-vh7aw/) is lighter, and the [Vater 5B](/shop/drums-percussion/vater-5b-wood-tip-vh5bw/) is heavier. The [Vater Goodwood 5A](/shop/drums-percussion/vater-goodwood-5a-wood-tip-gw5aw/) is the lowest-priced pair, which suits practice and schools.',
        ],
      },
      {
        heading: 'What is the difference between hickory and maple?',
        paragraphs: [
          'Hickory is the common choice. It is strong, absorbs shock and has some weight behind it. Maple is lighter for the same thickness, so you can hold a bigger stick without extra weight. That suits lighter touch and faster playing. Maple also wears sooner if you hit hard rimshots, so keep spares.',
          'The Sugar Maple range includes a [5A](/shop/drums-percussion/vater-sugar-maple-classics-5a-wood-vsmc5aw/), a [Big Band](/shop/drums-percussion/vater-sugar-maple-classics-big-band-wood-vsmcbbw/) and a [Phat Ride](/shop/drums-percussion/vater-sugar-maple-phat-ride-vsmptrw/). [Vater Fusion drumsticks](/shop/drums-percussion/vater-fusion-wood-tip-vhfw/) sit between common sizes, and there are signature sticks from [Stewart Copeland](/shop/drums-percussion/vater-stewart-copeland-standard-vhscstd/) and Chad Smith.',
        ],
      },
    ],
    faq: [
      { q: 'What are Extended Play sticks?', a: 'They have a protective layer where the stick meets the rim and cymbal edge. The [Extended Play 5A](/shop/drums-percussion/vater-extended-play-5a-wood-tip-vep5aw/) is made to last longer with hard hitters.' },
      { q: 'Which Vater brushes should I choose?', a: 'The [retractable wire brush](/shop/drums-percussion/vater-brush-retractable-vwtr/) folds away safely. Vater cajon brushes, like the [Cajon Brush](/shop/drums-percussion/vater-cajon-brush-vcs/), are shaped for playing a cajon.' },
      { q: 'What is the Vater Acoustick for?', a: 'The [Acoustick](/shop/drums-percussion/vater-acoustick-vmas/) is quieter than a normal stick, so it suits acoustic sets and small rooms.' },
      { q: 'Can I order Vater drumsticks Australia-wide?', a: 'Yes. We ship Vater drumsticks Australia-wide, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  zo: {
    title: 'ZO Plastic Instruments & Academy Range',
    description: 'Explore ZO plastic instruments, from trumpets and trombones to tubas, plus ZO Academy flutes, clarinets and saxophones. AUD inc. GST.',
    h1: 'ZO Plastic Instruments & Academy Range',
    intro: 'Bright, light and easy to carry, ZO plastic instruments suit beginners, marching bands and anyone who plays outdoors.',
    sections: [
      {
        heading: 'Are ZO plastic instruments good for beginners?',
        paragraphs: [
          'Yes, for many players. Plastic brass is lighter than metal, so it is easier for a child to hold up. It also copes better with small bumps. The mouthpiece technique is the same, so the skill carries over. Ask the teacher first, because some schools and exams prefer a normal metal instrument.',
          'The [ZO plastic trumpet](/shop/brass-woodwind/zo-plastic-trumpet-blue-blast/) and the [ZO plastic trombone](/shop/brass-woodwind/zo-plastic-trombone-racing-red/) come in several bright colours. There is also a [cornet](/shop/brass-woodwind/zo-plastic-cornet-racing-red/), and a small [piccolo trumpet](/shop/brass-woodwind/zo-plastic-piccolo-trumpet-empire-black/) for experienced players. Choose a colour the child likes, since that helps with practice at home.',
        ],
      },
      {
        heading: 'When is a metal or hybrid model better?',
        paragraphs: [
          'Choose metal if the player is joining a formal band, sitting exams or wants a richer tone. Plastic has a softer sound and a different feel at the valves or slide. A hybrid mixes materials to save weight in larger instruments. For big brass, that weight saving is a real help over a long parade.',
          'The [ZO plastic tuba](/shop/brass-woodwind/zo-plastic-tuba-empire-black/) is far easier to carry than a brass one, and there is a [hybrid piston tuba](/shop/brass-woodwind/zo-hybrid-piston-tuba-empire-black/) too. ZO Academy models are the traditional choice, with a [trumpet](/shop/brass-woodwind/zo-academy-bb-trumpet-lacquer-finish-zoactpt/), a [flute](/shop/brass-woodwind/zo-academy-flute-w-split-e-mechanism-silver-plate-finish-zoacfl/) and an [alto sax](/shop/brass-woodwind/zo-academy-alto-saxophone-w-high-f-lacquer-finish-zoacas/).',
        ],
      },
    ],
    faq: [
      { q: 'How do I clean ZO plastic instruments?', a: 'Use lukewarm water and a soft brush, then let every part dry. Avoid hot water, because it can bend plastic parts.' },
      { q: 'Can I use my own mouthpiece?', a: 'Often, yes, if it has a standard shank. A metal mouthpiece can change the feel and balance, so test it gently.' },
      { q: 'Is there a ZO plastic flugelhorn?', a: 'Yes. The [flugelhorn](/shop/brass-woodwind/zo-plastic-flugelhorn-blue-blast/) comes in three colours and has a rounder sound than the trumpet.' },
      { q: 'Do you supply schools?', a: 'Yes. [Contact us](/contact/) with the instruments and numbers you need, and we will prepare a quote for your music program.' },
    ],
  },

  beyerdynamic: {
    title: 'Beyerdynamic Headphones & Microphones',
    description: 'Compare Beyerdynamic headphones for studio, mixing and stage, including DT 770, DT 990 and DT 1770 PRO, plus microphones. AUD inc. GST.',
    h1: 'Beyerdynamic Headphones & Microphones',
    intro: 'Choose Beyerdynamic headphones for recording, mixing or long editing days, with studio microphones and spare parts to match.',
    sections: [
      {
        heading: 'Which Beyerdynamic headphones should you buy?',
        paragraphs: [
          'Decide between closed and open first. Closed headphones keep sound in, so they are right for recording with a microphone nearby. Open headphones let sound out and feel wider, so they are better for mixing in a quiet room. Do not use open models next to a live mic, as the sound will leak.',
          'The [Beyerdynamic DT 770](/shop/music-audio/beyerdynamic-dt770-pro-isolating-monitor-headphones-closed-80ohm/) is the closed choice for tracking. The [Beyerdynamic DT 990](/shop/music-audio/beyerdynamic-dt990-pro-250ohm-studio-headphones-open/) is open and good for mixing. The [Beyerdynamic DT 880 PRO](/shop/music-audio/beyerdynamic-dt880-pro-reference-studio-headphones-semi-open/) sits between them. For a top closed pair, see the [Beyerdynamic DT 1770 PRO](/shop/music-audio/beyerdynamic-dt1770-pro-mkii-closed-studio-reference-headphones/).',
        ],
      },
      {
        heading: 'What does the ohm number mean?',
        paragraphs: [
          'It tells you how hard the headphones are to drive. Low numbers, around 32 to 48 ohms, get loud enough from a laptop or phone. An 80 ohm pair works with most audio interfaces. A 250 ohm pair needs a proper headphone amp or a strong interface. A higher number does not mean better sound by itself.',
          'The DT 770 comes in [32 ohm](/shop/music-audio/beyerdynamic-dt770-pro-isolating-monitor-headphones-closed-32ohm/) and [250 ohm](/shop/music-audio/beyerdynamic-dt770-pro-isolating-monitor-headphones-closed-250ohm/) versions too. The newer X models, such as the [DT 770 PRO X](/shop/music-audio/beyerdynamic-dt-770-pro-x-closed-back-studio-headphones-48ohm/), are 48 ohms. [Beyerdynamic DT 900 PRO X headphones](/shop/music-audio/beyerdynamic-dt-900-pro-x-open-studio-grade-pro-headphones/) are open and easy to drive.',
        ],
      },
    ],
    faq: [
      { q: 'Are Beyerdynamic headphones comfortable for long sessions?', a: 'Many people wear the DT models for hours, because the pads are soft and sit around the ear. Take short breaks, and replace the pads when they go flat.' },
      { q: 'Which model is best on a small budget?', a: 'The [Beyerdynamic DT 270 PRO](/shop/music-audio/beyerdynamic-dt-270-pro-closed-back-over-ear-headphones/) is a closed pair at a lower price.' },
      { q: 'Is there a Beyerdynamic microphone for home recording?', a: 'Yes. The [FOX](/shop/streaming-podcasting/beyerdynamic-fox-usb-microphone/) plugs in by USB. The [M 90 PRO X](/shop/music-audio/beyerdynamic-m90-pro-x-cardioid-condenser-microphone/) is a condenser that needs an interface.' },
      { q: 'Can I buy spare parts?', a: 'Yes, for some models. There are [ear cushions](/shop/radio-security/beyer-dynamic-edt-250v-ear-cushions-pair/) and a [hard case](/shop/radio-security/beyerdynamic-hardcase-pro-for-dt-1770-1990-pro-and-select-headphones-headsets/). Check the model number first.' },
    ],
  },

  focusrite: {
    title: 'Focusrite Audio Interface & Preamp Range',
    description: 'Find a Focusrite audio interface for home or studio, from Scarlett Solo and 2i2 to Clarett and ISA, plus Vocaster for podcasts. AUD inc. GST.',
    h1: 'Focusrite Audio Interfaces & Preamps',
    intro: 'Plug in and record with a Focusrite audio interface, whether you sing alone, host a podcast or track a full band.',
    sections: [
      {
        heading: 'Which Focusrite audio interface do you need?',
        paragraphs: [
          'Count how many microphones you will use at the same time. One singer who also plays guitar can use a small two-input model. Two people talking or a stereo pair need two mic inputs. For drums, you will want eight. Buy a little more than you need now, because it is hard to add inputs later.',
          'The [Focusrite Scarlett Solo audio interface](/shop/music-audio/focusrite-scarlett-solo-4th-gen-usb-audio-interface/) has one mic input and one for guitar. The [Focusrite Scarlett 2i2](/shop/music-audio/focusrite-scarlett-2i2-4th-gen-usb-audio-interface/) has two mic inputs. The [Focusrite Scarlett 4i4](/shop/music-audio/focusrite-scarlett-4i4-4th-gen-usb-audio-interface/) adds line connections, and the [Focusrite Scarlett 18i20](/shop/music-audio/focusrite-scarlett-18i20-4th-gen-audio-interface/) is the rack unit for bands.',
        ],
      },
      {
        heading: 'What about Vocaster, Clarett and ISA?',
        paragraphs: [
          'Focusrite Scarlett suits most home studios. Vocaster is made for speech, with simple controls for podcasts. Clarett is a step up in sound for music studios. ISA preamps are for engineers who want a certain character and strong headroom. Start with what you record, not the price, because a good room and mic placement matter more.',
          'The [Vocaster One](/shop/music-audio/focusrite-vocaster-one-podcast-interface/) is for one host, and the [Vocaster Two](/shop/music-audio/focusrite-vocaster-two-podcast-interface/) has room for a guest. The [Focusrite Clarett 4Pre](/shop/music-audio/focusrite-clarett-4pre-usb-interface/) suits small studios. The [ISA One](/shop/music-audio/focusrite-isa-one-microphone-preamp/) is a single preamp, and the [Focusrite ISA C8X](/shop/music-audio/focusrite-isa-c8x-usb-c-audio-interface-w-2-built-in-isa-preamps/) is a USB-C interface with two ISA preamps built in.',
        ],
      },
    ],
    faq: [
      { q: 'Is there a Focusrite audio interface bundle with a mic?', a: 'Yes. The [Scarlett 2i2 Studio](/shop/music-audio/focusrite-scarlett-2i2-studio-4th-gen-usb-audio-interface-bundle/) and [Solo Studio](/shop/music-audio/focusrite-scarlett-solo-studio-4th-gen-usb-audio-interface-bundle/) bundles include a microphone and headphones.' },
      { q: 'Can I add more mic inputs later?', a: 'Yes, if your interface has an ADAT input. The [Scarlett OctoPre](/shop/music-audio/focusrite-scarlett-octopre-8ch-microphone-preamp-w-adat/) adds eight channels.' },
      { q: 'Does it work with a Mac and a PC?', a: 'Yes, the USB models work with both. Check the current system requirements on the Focusrite site if your computer is older.' },
      { q: 'Do I need phantom power?', a: 'Only for condenser microphones and some active ones. The Scarlett mic inputs can switch 48V on and off.' },
    ],
  },

  'on-stage': {
    title: 'On-Stage Stands, Benches & Pedalboards',
    description: 'Shop On-Stage stands for keyboards, amps and studio monitors, plus benches, pedalboards and mic boom arms. Genuine stock, AUD inc. GST.',
    h1: 'On-Stage Stands, Benches & Pedalboards',
    intro: 'Set up your stage or studio with On-Stage stands for keyboards, amps and speakers, and a bench that sits at the right height.',
    sections: [
      {
        heading: 'Which On-Stage stands suit your keyboard?',
        paragraphs: [
          'Weigh the keyboard and measure its width first. A Z-style stand is steady and leaves room for your knees and pedals. An A-frame folds neatly and can hold more than one keyboard. A wide platform stand spreads the load of a heavy digital piano. Always stay under the weight limit printed on the listing.',
          'The [Pro Z-Style](/shop/keys-synths/onstage-pro-z-style-keyboard-stand/) is a solid OnStage Z stand, and it is an adjustable keyboard stand too. If you need a 2 tier keyboard stand, compare the [2-tier Z](/shop/keys-synths/onstage-2-tier-z-style-keyboard-stand/) with the [A-frame](/shop/keys-synths/onstage-osks7902-2-tier-a-frame-keyboard-stand/). The [KS7903](/shop/keys-synths/onstage-osks7903-3-tier-a-frame-keyboard-stand/) is the 3 tier keyboard stand.',
        ],
      },
      {
        heading: 'Why use an amp or studio monitor stand?',
        paragraphs: [
          'Lifting an amp off the floor makes it clearer, because the speaker points at you and not at your knees. It also cuts some of the boom you get from a hollow stage. In a studio, stands put your monitors at ear height and away from the desk, so you hear fewer false bass notes.',
          'The On-Stage [RS7000 tilt back amp stand](/shop/amps-effects/onstage-rs7000-tiltback-amp-stand/) angles a combo towards you. The [RS4000](/shop/amps-effects/onstage-rs4000-small-tiltback-amp-stand-for-small-practice-amps/) is made for small practice amps. For speakers, choose the [studio monitor stands](/shop/music-audio/onstage-studio-monitor-stands-pair/) or the pair with a [hex base](/shop/music-audio/onstage-ossms6600p-studio-monitor-stands-w-hex-base/).',
        ],
      },
    ],
    faq: [
      { q: 'Which On-Stage piano bench is best for two people?', a: 'The [duet bench](/shop/keys-synths/onstage-kb8904b-duet-keyboard-piano-bench-w-storage-black/) is wide enough for a teacher and student, with storage for music.' },
      { q: 'What height should a keyboard sit at?', a: 'Your forearms should be level with the floor when you play. Set the bench first, then the stand.' },
      { q: 'Do On-Stage stands fold for travel?', a: 'Most do. Check the folded size and weight on the listing if you carry gear in a small car.' },
      { q: 'Does the pedalboard include pedals?', a: 'No. The [small board](/shop/amps-effects/onstage-osgpb2000-small-pedal-board-w-bag-pedals-not-included/) comes with a bag, but pedals and power are separate.' },
    ],
  },

  aguilar: {
    title: 'Aguilar Bass Amp, Cabinet & Pedal Range',
    description: 'Find an Aguilar bass amp, from Tone Hammer and AG heads to combos, plus SL and DB cabinets and bass pedals. Genuine stock, AUD inc. GST.',
    h1: 'Aguilar Bass Amps, Cabinets & Pedals',
    intro: 'Build a rig around an Aguilar bass amp, with light heads for travel, strong cabinets for the stage and pedals made for bass.',
    sections: [
      {
        heading: 'Which Aguilar bass amp suits your sound?',
        paragraphs: [
          'Listen for how much colour you want. One line leans warm, with a drive control for grit. The other stays cleaner, with a clear top end. Then choose power. Around 500 watts is enough for most band work, while 700 watts gives more headroom for loud drummers, big stages and low strings.',
          'The [Aguilar Tone Hammer 500](/shop/amps-effects/aguilar-th-500v2-tone-hammer-500w-bass-head-v2/) is the warmer head, and the [AG 500](/shop/amps-effects/aguilar-ag-500v2-500w-bass-head-v2/) is the cleaner one. The Aguilar Tone Hammer also comes as a [700 watt head](/shop/amps-effects/aguilar-th-700v2-tone-hammer-700w-bass-head-v2/). The [DB 751](/shop/amps-effects/aguilar-db-751-750w-bass-amp-head/) is the large, heavier option for a fixed rig.',
        ],
      },
      {
        heading: 'How do you choose a bass cabinet?',
        paragraphs: [
          'Think about how you travel and how loud you play. A single 1x12 is easy to carry and fine for small gigs. A 2x10 has more punch. A 4x10 is for bigger rooms and usually needs two people to lift. Match the ohms with your head, and never go below its minimum rating.',
          'The SL range is made to be light, with a [1x12](/shop/amps-effects/aguilar-sl112-1x12-bass-speaker-cabinet/) and a [2x10](/shop/amps-effects/aguilar-super-light-sl210-2x10-bass-cabinet-8ohm/). The [DB 410](/shop/amps-effects/aguilar-db-410-4x10in-bass-cabinet-8-ohm/) is the Aguilar 4x10 bass cabinet for larger stages. If you want one box, the [TH210C](/shop/amps-effects/aguilar-th210c-tonehammer-2x10-bass-combo/) is an Aguilar bass combo.',
        ],
      },
    ],
    faq: [
      { q: 'Can I practise quietly with an Aguilar bass amp sound?', a: 'Yes. The [Aguilar amPlug](/shop/amps-effects/aguilar-amplug-tonehammer-headphone-bass-amp/) plugs into your bass and lets you play through headphones.' },
      { q: 'What does the Aguilar AGRO do?', a: 'The [AGRO](/shop/amps-effects/aguilar-agro-overdrive-pedal-v2/) is a bass overdrive that adds grit while keeping the low end.' },
      { q: 'Can I connect two Aguilar bass cabinet models to one head?', a: 'Yes, if the total load stays at or above the head’s minimum. Two 8 ohm cabinets make a 4 ohm load.' },
      { q: 'Which pedal evens out my playing?', a: 'A compressor. The [TLC](/shop/amps-effects/aguilar-tlc-compressor-pedal-v2/) is made for bass and helps notes sit at the same level.' },
    ],
  },

  'altamira-guitars': {
    title: 'Altamira Guitars: Classical & Gypsy Jazz',
    description: 'Explore Altamira guitars for classical, flamenco and gypsy jazz, from small student sizes to concert models. Genuine stock, AUD inc. GST.',
    h1: 'Altamira Guitars: Classical, Flamenco & Jazz',
    intro: 'Compare Altamira guitars for a first lesson, a flamenco class or the concert stage, in full size and smaller student sizes.',
    sections: [
      {
        heading: 'Which Altamira guitars are best for students?',
        paragraphs: [
          'Get the size right before anything else. A child of about five to seven often uses a half size, and a three-quarter size suits many up to about eleven. Taller children and adults use full size. A solid cedar top is a real benefit, because it sounds warmer and gets better as it is played.',
          'The [Basico](/shop/guitars-basses/altamira-guitars-basico-classical-nylon-string-guitar-solid-cedar-top/) and [N100](/shop/guitars-basses/altamira-guitars-n100-classical-nylon-string-guitar-solid-cedar-top/) are the starting points. The N100 also comes as a [3/4 classical guitar](/shop/guitars-basses/altamira-guitars-n100-3-4-size-classical-nylon-string-guitar/), in [half size](/shop/guitars-basses/altamira-guitars-n100-1-2-size-classical-nylon-string-guitar/) and as a [left-handed model](/shop/guitars-basses/altamira-guitars-n100-classical-nylon-string-guitar-left-handed/).',
        ],
      },
      {
        heading: 'What changes as you move up the range?',
        paragraphs: [
          'Better models use more solid wood, which gives a fuller sound and more control over loud and soft notes. The finish and neck work also improve. A flamenco guitar is lighter and brighter, with a quicker attack than a classical one. Gypsy jazz models are different again, with steel strings and a strong midrange.',
          'The [N500](/shop/guitars-basses/altamira-guitars-n500-all-solid-classical-nylon-string-guitar-cedar-ovangkol/) is all solid wood, and the [N600](/shop/guitars-basses/altamira-guitars-n600-classical-guitar-solid-cedar-rosewood/) pairs cedar with rosewood. For flamenco, see the [N300F](/shop/guitars-basses/altamira-guitars-n300f-flamenco-guitar-spruce-cypress/). Among gypsy jazz guitars, the [Model M](/shop/guitars-basses/altamira-guitars-model-m-solid-top-gypsy-jazz-guitar-w-padded-bag-spruce-maple/) is the first Altamira gypsy jazz guitar to consider.',
        ],
      },
    ],
    faq: [
      { q: 'Can I plug an Altamira classical guitar in?', a: 'Yes, if it has a pickup. The [N100CE](/shop/guitars-basses/altamira-n100ce-classical-guitar-w-cutaway-pickup/) has a cutaway and pickup for stage use.' },
      { q: 'Do you have Altamira guitars for sale with a case?', a: 'Some include one, such as the [L’Orfeo](/shop/guitars-basses/altamira-guitars-l-orfeo-cr-concert-level-classical-guitar-w-case-solid-cedar-ro/). A [light case](/shop/guitars-basses/altamira-guitars-standard-light-case-for-classical-guitar/) is also sold alone.' },
      { q: 'How do I look after a solid top?', a: 'Keep the guitar in its closed case with a humidity pack, away from hot cars, heaters and direct sun.' },
      { q: 'Do you ship Altamira Guitars Australia-wide?', a: 'Yes. We send these classical guitars Australia-wide, with free freight over $500 AUD. See [shipping](/shipping/).' },
    ],
  },

  'fryette-amplification': {
    title: 'Fryette Amplification: Amps & Power Station',
    description: 'Shop Fryette Amplification, including Power Station attenuators, Deliverance heads, power amps and FatBottom cabinets. AUD inc. GST.',
    h1: 'Fryette Amplification: Amps, Cabs & Power Station',
    intro: 'Fryette Amplification makes high-gain valve amps, matching cabinets and the Power Station, which helps you control the volume of a loud amp.',
    sections: [
      {
        heading: 'What is the Fryette Amplification Power Station?',
        paragraphs: [
          'It sits between your amp and your speaker cabinet. It takes the full power of your amp as a load, then uses its own valve power amp to drive the cabinet. That means you can turn a loud amp down, or make a small amp louder, while keeping most of the feel you like.',
          'The [PS-2A](/shop/amps-effects/fryette-amplification-power-station-v2a-50w-integrated-reactance-amplifier-ps-2a/) is the 50 watt model. The [PS-100](/shop/amps-effects/fryette-amplification-power-station-ps-100-integrated-reactance-amplifier-ps100/) has more power for loud stages. Unlike a basic guitar amp attenuator, both can add volume as well as reduce it. If you only record, the [Power Load IR](/shop/amps-effects/fryette-amplification-power-load-ir/) is the Fryette load box to look at.',
        ],
      },
      {
        heading: 'Which amp head and cabinet should you compare?',
        paragraphs: [
          'Pick the head by how you play. A tight, dry amp rewards accurate picking and suits heavy rhythm parts. An amp with more channels suits players who move between clean and lead. For the cabinet, two speakers are easier to carry, and four give more low end and spread. Always match the ohms.',
          'The [Deliverance Sixty](/shop/amps-effects/fryette-deliverance-sixty-ii-guitar-amp-head/) and [One Twenty](/shop/amps-effects/fryette-deliverance-one-twenty-ii-guitar-amp-head/) are the direct, fast amps. The [Pittbull Ultra-Lead](/shop/amps-effects/fryette-amplification-pittbull-ultra-lead-ii-120w-guitar-amp/) is the larger high-gain head. For a 2x12 guitar speaker cabinet, try the [FatBottom 2x12](/shop/amps-effects/fryette-amplification-fatbottom-2x12in-speaker-cab-p50e-loaded/). The 4x12 guitar speaker cabinet is the [FatBottom 4x12](/shop/amps-effects/fryette-amplification-fatbottom-4x12in-straight-speaker-cab-f70g-loaded/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I use the Power Station with any valve amp?', a: 'It works with most guitar valve amps when the power and ohm settings suit. Check the limits in the manual before you connect it.' },
      { q: 'Does a guitar amp load box replace a cabinet?', a: 'For recording and silent practice, yes. On stage you still need a cabinet, a PA or monitors so people can hear you.' },
      { q: 'Is there a Fryette Amplification power amp for a rack?', a: 'Yes. The [LX II](/shop/amps-effects/fryette-amplification-lx-ii-stereo-50w-valve-power-amp-gl240s-240vau/) is a stereo 50 watt valve power amp, listed as a 240V Australian model.' },
      { q: 'Can I fit a Power Station in a rack?', a: 'Yes, with the right kit. There is a [basic kit](/shop/amps-effects/fryette-amplification-basic-power-station-rackmount-kit/) and a [deluxe kit](/shop/amps-effects/fryette-amplification-deluxe-power-station-rackmount-kit/).' },
    ],
  },

  tanglewood: {
    title: 'Tanglewood Guitar Range: Acoustic & Electro',
    description: 'Find a Tanglewood guitar for a beginner or gigging player, from Strada and Crossroads to Union and Discovery. Genuine stock, AUD inc. GST.',
    h1: 'Tanglewood Guitars: Acoustic & Electro-Acoustic',
    intro: 'Choose a Tanglewood guitar by body size and sound, with small travel models, full dreadnoughts and versions you can plug in.',
    sections: [
      {
        heading: 'Which Tanglewood guitar is best for a beginner?',
        paragraphs: [
          'Choose the body size that feels comfortable when you sit down. A dreadnought is loud and full, but it is deep and wide. A folk or parlour body is smaller and easier to hold, so it suits children, small adults and finger picking. Sound matters, but a guitar that hurts your shoulder will stay in its case.',
          'The [Strada folk](/shop/guitars-basses/tanglewood-strada-folk-acoustic-guitar-spruce-mahogany-ts3/) and [Strada dreadnought](/shop/guitars-basses/tanglewood-strada-dreadnought-acoustic-guitar-spruce-mahogany-ts5/) are the lowest-priced pair. A [Tanglewood Crossroads guitar](/shop/guitars-basses/tanglewood-tc3-crossroads-orchestra-acoustic-guitar/) costs a little more, and the [Crossroads parlour](/shop/guitars-basses/tanglewood-crossroads-parlour-acoustic-guitar-tc8/) is a neat small size.',
        ],
      },
      {
        heading: 'Do you need a pickup?',
        paragraphs: [
          'You need one if you plan to play through a PA or amp, or record without a microphone. If you only play at home, put the money towards a better guitar. A cutaway is a separate choice. It makes the high frets easier to reach, but it does not affect whether the guitar can plug in.',
          'The [Roadster II](/shop/guitars-basses/tanglewood-tr3-roadster-ii-acoustic-electric-guitar/) is a Tanglewood acoustic electric guitar at a lower price. The [Union solid top parlour](/shop/guitars-basses/tanglewood-twupe-union-solid-top-parlour-acoustic-electric-guitar/) has a pickup and a small body. For a plain Tanglewood acoustic guitar, look at the [Discovery Exotic](/shop/guitars-basses/tanglewood-tdbtfeb-discovery-exotic-dreadnought-acoustic-guitar-spruce-ebony/).',
        ],
      },
    ],
    faq: [
      { q: 'Is there a left-handed Tanglewood guitar?', a: 'Yes. The [Crossroads orchestra model](/shop/guitars-basses/tanglewood-tc3-lh-crossroads-orchestra-acoustic-guitar-left-handed/) comes left-handed.' },
      { q: 'Which one is good for travel?', a: 'The [TC2 Crossroads Traveller](/shop/guitars-basses/tanglewood-tc2-crossroads-traveller-acoustic-guitar/) is small enough for holidays and school camps, and it also comes with a [pickup](/shop/guitars-basses/tanglewood-tc2-e-crossroads-traveller-acoustic-electric-guitar/).' },
      { q: 'What is a Tanglewood 6 string banjo?', a: 'The [Union banjo](/shop/guitars-basses/tanglewood-twb18-m6-union-banjo-6-string/) is tuned like a guitar, so guitar players can use the chords they already know and still get that bright banjo sound.' },
      { q: 'Can I buy Tanglewood guitars Australia-wide?', a: 'Yes. We ship Tanglewood guitars Australia-wide, with free freight over $500 AUD. See [shipping](/shipping/).' },
    ],
  },

  accsoon: {
    title: 'Accsoon CineView Wireless Video & Monitors',
    description: 'Compare Accsoon CineView wireless video kits and monitors, plus SeeMo adapters, iPad cages and CoMo headsets. Genuine stock, AUD inc. GST.',
    h1: 'Accsoon CineView Wireless Video & SeeMo',
    intro: 'Send a live picture from your camera with Accsoon CineView, or turn an iPhone or iPad into a monitor with SeeMo.',
    sections: [
      {
        heading: 'Which Accsoon CineView kit should you choose?',
        paragraphs: [
          'Check your camera’s output first. If it only has HDMI, an HDMI kit is simpler and costs less. If it has SDI, or you hire different cameras, choose a kit with both. Then decide who needs to see the picture. A phone or tablet may be enough for one person, while a crew needs receivers and monitors.',
          'The [Accsoon CineView HE](/shop/video/accsoon-cineview-he-hdmi-wireless-video-transmitter/) is the HDMI option. The [CineView SE](/shop/video/accsoon-cineview-se-multi-spectrum-sdi-hdmi-wireless-video-transmission-system/) has SDI and HDMI. The [Accsoon CineView Master 4K](/shop/video/accsoon-cineview-master-4k60-sdi-hdmi-wireless-video-transmitter-receiver-kit/) is the one for 4K signals. The small [Accsoon CineView Nano](/shop/video/accsoon-cineview-nano-wireless-video-transmitter/) sends to a phone or tablet.',
        ],
      },
      {
        heading: 'Can a phone or tablet replace a camera monitor?',
        paragraphs: [
          'Often, yes. An adapter connects the camera to your iPhone or iPad, so you can see the picture on a large, sharp screen you already own. It works well for interviews and studio work. For bright sun or rough handling, a real camera monitor is stronger, brighter and easier to mount.',
          'The [Accsoon SeeMo 4K](/shop/cables-connectors/accsoon-seemo-4k-hdmi-smartphone-adapter-for-iphone/) connects HDMI cameras to an iPhone, and the [SeeMo Pro](/shop/mobile/accsoon-seemo-pro-sdi-hdmi-to-usb-c-video-capture-adapter-for-iphone-and-ipad/) takes SDI too. If you want a real monitor with wireless built in, look at the [Accsoon M7 Pro](/shop/video/accsoon-cineview-m7-pro-7in-4k-recording-monitor-with-wireless-transmitter-recei/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I add another receiver to an Accsoon CineView set?', a: 'Usually, yes. Buy a receiver from the same family, such as the [SE receiver](/shop/video/accsoon-cineview-se-sdi-hdmi-wireless-video-receiver/), and check how many your transmitter supports.' },
      { q: 'What is the Accsoon CoMo?', a: 'The [CoMo](/shop/radio-security/accsoon-como-wireless-intercom-headset-kit-1-host-2-remotes/) is a wireless headset kit, so a small crew can talk hands-free.' },
      { q: 'How do I mount an iPad on set?', a: 'Use a cage. The [Accsoon PowerCage Mini](/shop/mobile/accsoon-powercage-mini/) is for the smaller iPad, and the [PowerCage II](/shop/mobile/accsoon-powercage-ii-for-ipad/) is for larger ones. Check the iPad model first.' },
      { q: 'Will walls reduce the range?', a: 'Yes. Walls, people and busy Wi-Fi all shorten it. Keep a clear line of sight and test on location.' },
    ],
  },

  celestion: {
    title: 'Celestion Speakers for Guitar Amps',
    description: 'Shop Celestion speakers for guitar amps and cabs, including Vintage 30, Greenback, Creamback and Alnico Blue. Genuine stock, AUD inc. GST.',
    h1: 'Celestion Speakers for Guitar Amps & Cabs',
    intro: 'Replace a worn speaker or change your tone with Celestion speakers, listed by model, power and ohms.',
    sections: [
      {
        heading: 'Which Celestion speakers suit your style?',
        paragraphs: [
          'Think about what you want to change. If your amp sounds dull, a speaker with more upper midrange will help. If it sounds harsh, a warmer one will smooth it out. Lower-power speakers start to break up sooner, which suits blues and classic rock. Higher-power ones stay tight for heavy music and loud, clean playing.',
          'The [Celestion Vintage 30](/shop/amps-effects/celestion-classic-vintage-30-12in-60w-speaker-8ohm/) has strong mids for rock and metal. The [Celestion Greenback](/shop/amps-effects/celestion-classic-greenback-12in-25w-speaker-8ohm/) is warm and breaks up early. The [Celestion Creamback 12](/shop/amps-effects/celestion-classic-creamback-12in-65w-speaker-8ohm/) inch model keeps some of that warmth with more power. The [Celestion Classic Lead 80](/shop/amps-effects/celestion-classic-lead-80-12in-80w-speaker-8ohm/) stays tighter.',
        ],
      },
      {
        heading: 'How do you match ohms and watts?',
        paragraphs: [
          'The total ohms of your speakers must match the setting on your amp. A single 8 ohm speaker is an 8 ohm load. Two 16 ohm speakers in parallel also make 8 ohms. For watts, the speakers together should handle more than the amp puts out. If you are unsure, ask a technician before you wire it.',
          'Most models here come in 8 and 16 ohm versions, such as the [G12T-75](/shop/amps-effects/celestion-classic-g12t-75-12in-75w-speaker-16ohm/) and the [Seventy 80](/shop/amps-effects/celestion-original-seventy-80-12in-80w-speaker-16ohm/). Check the listing twice, because the wrong ohms is the most common ordering mistake. The [Copperback](/shop/amps-effects/celestion-copperback-12in-neodymium-guitar-speaker-8ohm/) uses a neodymium magnet to save weight.',
        ],
      },
    ],
    faq: [
      { q: 'Is the Celestion V30 the same as the Vintage 30?', a: 'Yes. V30 is just the short name players use. Choose the ohms to suit your cabinet.' },
      { q: 'What is special about the Celestion Alnico Blue?', a: 'The [Alnico Blue](/shop/amps-effects/celestion-alnico-blue-12in-15w-speaker-8ohm/) is a 15 watt speaker known for chime. The [Celestion Alnico Gold](/shop/amps-effects/celestion-alnico-gold-12in-50w-speaker-8ohm/) handles 50 watts.' },
      { q: 'Do new Celestion speakers need time to break in?', a: 'Many players find they loosen up after some hours of normal playing. A new speaker can sound a little stiff at first.' },
      { q: 'Can I mix two different speakers in one cabinet?', a: 'Yes, if both have the same ohms. Stay within the lower power rating of the two.' },
    ],
  },

  lexar: {
    title: 'Lexar SD Cards, CFexpress & Portable SSDs',
    description: 'Shop Lexar SD cards for photo and video, plus CFexpress Type A and B, card readers and portable SSDs. Genuine stock, AUD inc. GST.',
    h1: 'Lexar SD Cards, CFexpress & SSDs',
    intro: 'Compare Lexar SD cards by speed and size, then add a reader or a portable SSD to keep your files moving.',
    sections: [
      {
        heading: 'Which Lexar SD cards are best for video?',
        paragraphs: [
          'Check the video speed class your camera asks for. The 1667x cards are a good fit for most 4K recording and photo work. The 2000x cards are faster and suit high-bitrate video and long bursts. Both use UHS-II, so you need a UHS-II camera slot and reader to get the full speed.',
          'A [1667x 256GB](/shop/computers/lexar-professional-1667x-sdxc-uhs-ii-sd-card-256gb/) is a sensible Lexar 256GB SD card for most people. The [2000x 128GB](/shop/computers/lexar-128gb-professional-2000x-uhs-ii-sdxc-memory-card/) is the quicker choice. For long recordings, the [Lexar Professional 1800x SD card](/shop/computers/lexar-professional-1800x-sdxc-uhs-ii-sd-card-1tb/) holds 1TB.',
        ],
      },
      {
        heading: 'Do you need CFexpress or a portable SSD?',
        paragraphs: [
          'They do different jobs. CFexpress is a camera card for high-end stills and video, and it only fits cameras with that slot. A portable SSD is for storing and editing files after the shoot. Some cameras and phones can record straight to an SSD, but check that yours can, and use a secure cable.',
          '[Lexar CFexpress Type A](/shop/computers/lexar-256gb-professional-gold-cfexpress-4-0-type-a-memory-card/) and [Lexar CFexpress Type B](/shop/computers/lexar-256gb-professional-gold-cfexpress-4-0-type-b-memory-card/) are different sizes, so check your slot. The [Armor 700](/shop/computers/lexar-armor-700-usb-3-2-gen-2x2-portable-ssd-1tb/) is a tough Lexar portable SSD, and the [SL500](/shop/computers/lexar-sl500-portable-ssd-1tb/) is slim.',
        ],
      },
    ],
    faq: [
      { q: 'What is the Lexar Professional Go portable SSD for?', a: 'The [Professional Go](/shop/computers/lexar-professional-go-sl400-ssd-black-with-hub-2tb/) is a tiny drive with a hub, made for recording video from a compatible phone.' },
      { q: 'Which Lexar card reader should I get?', a: 'The [3-in-1 reader](/shop/computers/lexar-professional-multi-card-3-in-1-usb-3-0-reader/) suits common cards. For CFexpress, use the [Type B reader](/shop/computers/lexar-professional-workflow-cfexpress-4-0-type-b-card-reader/).' },
      { q: 'Will Lexar SD cards work in an older camera?', a: 'Usually, at the camera’s slower speed. Very old cameras may not accept SDXC cards of 64GB or more.' },
      { q: 'How do I keep my files safe?', a: 'Copy each card to two drives before you format it. Replace a card if your camera ever shows an error.' },
    ],
  },

  mono: {
    title: 'Mono Guitar Case, Gig Bag & Pedalboard Range',
    description: 'Find a Mono guitar case for acoustic, classical or parlour guitars, plus pedalboards, power supplies and stealth bags. AUD inc. GST.',
    h1: 'Mono Guitar Cases, Pedalboards & Bags',
    intro: 'Carry your instrument with a Mono guitar case, and keep your pedals tidy with a matching board, bag and power supply.',
    sections: [
      {
        heading: 'Which Mono guitar case fits your guitar?',
        paragraphs: [
          'Go by body shape, not brand. Dreadnoughts are wide and deep, while parlour and classical bodies are smaller, so a wrong bag will let the guitar move. Measure the body length, the widest point and the depth. Then decide how much padding you need. Walking to a lesson is easier on a guitar than touring.',
          'The [Mono M80 dreadnought sleeve](/shop/guitars-basses/mono-m80-dreadnought-acoustic-sleeve-2-0-electric-black/) is slim and light for daily use. For more structure, there is a [parlour case](/shop/guitars-basses/mono-m80-acoustic-parlour-guitar-case-black/) and a [classical and OM case](/shop/guitars-basses/mono-m80-classical-om-acoustic-guitar-case-black/). The [Vertigo Ultra](/shop/guitars-basses/mono-m80-vertigo-ultra-acoustic-guitar-bag-black/) is the higher-level Mono M80 acoustic guitar case.',
        ],
      },
      {
        heading: 'What size pedalboard do you need?',
        paragraphs: [
          'Lay your pedals on the floor in the order you use them, with gaps for cables. Measure that space, then add room for one more pedal. A small board suits four or five compact pedals. Medium and large boards suit bigger rigs. Check that your power supply fits under the board before you buy both.',
          'A Mono pedalboard can come as a set with a bag, such as the [small PFX](/shop/amps-effects/mono-pfx-small-pedalboard-w-club-2-0-case-black/), [medium PFX](/shop/amps-effects/mono-pfx-medium-pedalboard-w-tour-2-0-case-black/) or [large PFX](/shop/amps-effects/mono-pfx-large-pedalboard-w-pro-2-0-case-black/). The [Pedalboard Lite](/shop/amps-effects/mono-pedalboard-lite-black/) is the compact choice. Power supplies come in [small](/shop/amps-effects/mono-small-pedalboard-power-supply/) to large.',
        ],
      },
    ],
    faq: [
      { q: 'Is a Mono guitar gig bag as safe as a hard case?', a: 'It gives good protection for daily travel and is easier to carry. For checked flights or a packed truck, a hard case is safer.' },
      { q: 'Is there a Mono M80 dual guitar case?', a: 'Yes. The [dual bag](/shop/guitars-basses/mono-m80-dual-acoustic-and-electric-guitar-gig-bag/) carries one acoustic and one electric guitar.' },
      { q: 'Do Mono cases have room for accessories?', a: 'Most have a pocket for leads and strings. The [Tick](/shop/guitars-basses/mono-m80-tick-v2-accessory-case-black/) is a small add-on case for extra items.' },
      { q: 'Does a Mono guitar case suit rain?', a: 'It will handle a short walk in light rain. Dry it fully afterwards, and do not leave your guitar in a wet bag.' },
    ],
  },

  philips: {
    title: 'Philips Monitor Range: Office & Evnia Gaming',
    description: 'Compare every Philips monitor we sell, from 24 inch office screens to 4K, ultrawide and Evnia gaming displays. Genuine stock, AUD inc. GST.',
    h1: 'Philips Monitors for Work & Gaming',
    intro: 'Pick a Philips monitor for the office, a portable second screen, or an Evnia display for faster games.',
    sections: [
      {
        heading: 'Which Philips monitor should you choose?',
        paragraphs: [
          'Start with the desk and the job. A 24 inch Full HD screen is fine for email and web work. At 27 inches, QHD or 4K keeps text sharper. If you work with many windows, a curved ultrawide can replace two screens. Then check the ports, because USB-C can charge a laptop with one cable.',
          'The [24E1N1200A](/shop/computers/philips-24e1n1200a-23-8in-fhd-1ms-100hz-ips-monitor/) is a simple Philips computer monitor. For a sharper Philips 27 inch monitor, compare the [QHD model](/shop/computers/philips-27b2u4601-27in-qhd-120hz-4ms-ips-monitor-with-type-c/) with the [4K model](/shop/computers/philips-27b1u3900-27in-4k-uhd-60hz-4ms-ips-monitor-with-type-c-90w/). The [34 inch curved model](/shop/computers/philips-34b2u5600c-34in-uwqhd-4ms-100hz-va-curved-monitor/) suits busy desks.',
        ],
      },
      {
        heading: 'Is Philips Evnia worth it for gaming?',
        paragraphs: [
          'It is if your computer or console can send more than 60 frames per second. A higher refresh rate makes motion smoother. A curved screen fills more of your view, which suits racing and flight games. OLED gives deep blacks, but avoid leaving a still picture on it for many hours at a time.',
          'The [Philips Evnia 32M2C3500L](/shop/computers/philips-evnia-32m2c3500l-31-5in-180hz-qhd-ips-curved-gaming-monitor/) is a curved QHD screen at 180Hz. The [Philips Evnia 34](/shop/computers/philips-evnia-34in-uwqhd-0-5ms-180hz-fast-va-curved-gaming-monitor/) inch model is ultrawide. The [49 inch OLED](/shop/computers/philips-evnia-49m2c8900-48-9in-240hz-super-ultra-wide-oled-gaming-monitor/) is the largest, so measure your desk first.',
        ],
      },
    ],
    faq: [
      { q: 'Do you sell portable Philips monitors?', a: 'Yes. The [16B1P3300](/shop/computers/philips-16b1p3300-15-6in-fhd-w-led-usb-c-ips-portable-monitor/) is a 15.6 inch USB-C screen that travels with a laptop.' },
      { q: 'Can one USB-C cable run a Philips monitor and charge my laptop?', a: 'Yes, on models with power delivery. Check that the watts listed match what your laptop charger supplies.' },
      { q: 'Is a Philips PC monitor good for photo editing?', a: 'A 4K IPS model is a good start. Calibrate it with a colour tool if you print or work for clients.' },
      { q: 'Is there a touch screen model?', a: 'Yes. The [242B9T](/shop/computers/philips-b-line-242b9t-23-8in-fhd-touch-ips-monitor/) is a 23.8 inch touch monitor for counters and shared desks.' },
    ],
  },

  mammoth: {
    title: 'Mammoth Acoustic Guitar Cases & Gig Bags',
    description: 'Shop Mammoth acoustic guitar cases and gig bags, plus keyboard stands, benches and speaker cables. Genuine Australian stock, AUD inc. GST.',
    h1: 'Mammoth Acoustic Guitar Cases, Bags & Stands',
    intro: 'Protect your instrument with Mammoth acoustic guitar cases and padded bags, and pick up the stands and cables you need for a gig.',
    sections: [
      {
        heading: 'How do you choose between acoustic guitar cases and bags?',
        paragraphs: [
          'Choose a hard case if the guitar travels in a van, sits under other gear or is stored for long periods. Choose a gig bag if you walk or take public transport, because it is lighter and has shoulder straps. Thick padding is worth paying for. Check the body shape too, since a loose fit lets the guitar knock around.',
          'The Woody range has a hard acoustic guitar case for a [dreadnought](/shop/guitars-basses/mammoth-woodyw-dreadnaught-acoustic-guitar-case/), a [jumbo](/shop/guitars-basses/mammoth-woodyj-jumbo-acoustic-guitar-case/) and an [OM body](/shop/guitars-basses/mammoth-woodyom-om-acoustic-guitar-case/). There is also a [12 string acoustic guitar case](/shop/guitars-basses/mammoth-woody12-12-string-acoustic-guitar-case/). The [Royal W](/shop/guitars-basses/mammoth-royal-w-premium-heavy-duty-acoustic-guitar-gigbag/) is the premium padded bag.',
        ],
      },
      {
        heading: 'Which bag or case suits a classical guitar?',
        paragraphs: [
          'A classical guitar has a wider neck and a shorter body than a dreadnought, so buy a bag made for that shape. Students often carry a guitar to school each week, and a padded bag with straps is enough for that. If the guitar is valuable or goes in a car boot often, a hard case is better.',
          'The [Woody C](/shop/guitars-basses/mammoth-woodyc-classical-guitar-case/) is the hard classical guitar case. For a classical guitar gig bag, compare the simple [MAM10C](/shop/guitars-basses/mammoth-mam10c-classical-guitar-gig-bag/) with the thicker [Royal C](/shop/guitars-basses/mammoth-royal-c-premium-heavy-duty-classical-guitar-gigbag/). Smaller students can use the [3/4 size bag](/shop/guitars-basses/mammoth-3-4-size-heavy-duty-classical-nylon-string-acoustic-bag/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I take acoustic guitar cases on a plane?', a: 'Rules differ by airline. Some allow a small guitar in the cabin, and others do not. Loosen the strings a little before you check a guitar in.' },
      { q: 'Which Mammoth keyboard stand is stronger?', a: 'Both are an X style keyboard stand. The [Key Two](/shop/keys-synths/mammoth-key-two-double-braced-x-frame-keyboard-stand/) is double braced, so it is steadier than the [Key One](/shop/keys-synths/mammoth-key-one-single-braced-x-frame-keyboard-stand/).' },
      { q: 'Can I use a guitar lead as a speaker cable?', a: 'No. Use a real guitar cabinet speaker cable between the head and cabinet, such as the [3ft jack cable](/shop/cables-connectors/mammoth-mam-spk-jj3-speaker-cable-3ft-jack-to-jack/). A guitar lead can overheat.' },
      { q: 'Do you have longer speaker cables?', a: 'Yes. Jack and Speakon versions go up to [50ft](/shop/cables-connectors/mammoth-mam-spkn-nn50-speaker-cable-50ft-speakon-to-speakon/).' },
    ],
  },

  adam: {
    title: 'ADAM Audio Studio Monitors & Subwoofers',
    description: 'Compare ADAM Audio studio monitors, from T5V and D3V to the A and S Series, plus subwoofers and headphones. AUD inc. GST.',
    h1: 'ADAM Audio Studio Monitors & Subwoofers',
    intro: 'Hear more detail in your mix with ADAM Audio, from compact desktop speakers to large three-way studio monitors for treated rooms.',
    sections: [
      {
        heading: 'Which ADAM Audio studio monitors suit your room?',
        paragraphs: [
          'Match the speaker to the size of the room. Four or five inch woofers suit a bedroom or small office. Seven inch models work in a medium room with some space behind you. Eight inches and larger need a bigger, treated room, or the bass will sound uneven. Leave some budget for stands and simple acoustic panels.',
          'The [ADAM Audio T5V](/shop/music-audio/adam-audio-t5v-2-way-studio-monitor-single/) is a popular size for home studios, and the [ADAM Audio T7V](/shop/music-audio/adam-audio-t7v-2-way-studio-monitor-single/) reaches lower. For a very small desk, look at the [D3V](/shop/music-audio/adam-audio-d3v-active-desktop-monitor-system-black/) system. The [A4V](/shop/music-audio/adam-audio-a-series-a4v-4in-nearfield-active-studio-monitor-single/) and [A7V](/shop/music-audio/adam-audio-a-series-a7v-7in-nearfield-active-studio-monitor-single/) are the next step up.',
        ],
      },
      {
        heading: 'Do you need a subwoofer?',
        paragraphs: [
          'Not always. In a small, untreated room a sub can cause more problems than it solves. It helps if you mix bass-heavy music or film sound, or if your monitors are small and the room is treated. Set the level low, so you notice it only when you turn it off. Then check mixes on other speakers.',
          'The [ADAM Audio T10S](/shop/music-audio/adam-audio-t10s-active-10in-studio-subwoofer/) matches the T Series. The [Sub8 Pro](/shop/music-audio/adam-audio-sub8-pro-studio-subwoofer/) and [Sub10 Pro](/shop/music-audio/adam-audio-sub10-pro-studio-subwoofer/) suit larger setups, and the [Sub15](/shop/music-audio/adam-audio-sub15-15-5in-active-studio-subwoofer/) is for big rooms.',
        ],
      },
    ],
    faq: [
      { q: 'Are these speakers sold as a pair?', a: 'Most are sold one at a time, and the name says “single”. Order two for stereo. The D3V is a complete system.' },
      { q: 'How far apart should studio monitors be?', a: 'Place them the same distance from each other as from your head, with the tweeters at ear height.' },
      { q: 'Is there an ADAM Audio A4V in white?', a: 'Yes. The [limited edition A4V](/shop/music-audio/adam-audio-limited-edition-a4v-white-4in-studio-monitor-single/) comes in white.' },
      { q: 'Do you sell ADAM Audio studio headphones?', a: 'Yes. The [SP-5](/shop/music-audio/adam-audio-sp5-studio-pro-headphones-sp-5/) is useful for checking a mix late at night or away from the studio.' },
    ],
  },

  hercules: {
    title: 'Hercules Music Stand & Instrument Stands',
    description: 'Find a Hercules music stand, keyboard stand or stand for sax, trumpet, flute, clarinet and tuba. Genuine Australian stock, AUD inc. GST.',
    h1: 'Hercules Music Stand, Keyboard & Instrument Range',
    intro: 'Choose a Hercules music stand for rehearsals, or a stand that holds your saxophone, trumpet or keyboard safely between songs.',
    sections: [
      {
        heading: 'Which Hercules music stand should you buy?',
        paragraphs: [
          'Think about how often you carry it. A folding stand with a bag is best for students and players who move between venues. A stronger folding stand suits people who use thick folders. Set the desk so your eyes look slightly down, not at the floor, because that keeps your neck and breathing relaxed.',
          'The [three-section stand](/shop/brass-woodwind/hercules-three-section-music-stand-with-bag/) comes with a bag, so it is easy to take to lessons. The [BS301B](/shop/brass-woodwind/hercules-bs301b-folding-music-stand/) is a sturdier folding model. If you play outside, clip your pages down. Wind can tip any light stand, so place it with care and keep the legs wide.',
        ],
      },
      {
        heading: 'How do you pick an instrument stand?',
        paragraphs: [
          'Choose one made for your exact instrument, because the bell and body need the right support. If you play more than one instrument in a show, a multi stand saves floor space. In-bell stands fold small and travel inside the instrument. Always test the balance slowly before you let go of an expensive instrument.',
          'The [alto or tenor stand](/shop/brass-woodwind/hercules-alto-or-tenor-sax-stand/) works as an alto saxophone stand and also holds a tenor. The [Hercules TravLite trumpet stand](/shop/brass-woodwind/hercules-travlite-in-bell-trumpet-cornet-stand/) and [Hercules TravLite trombone stand](/shop/brass-woodwind/hercules-travlite-in-bell-trombone-stand/) fit in the bell. Need a clarinet stand that holds more? Try the [combination stand](/shop/brass-woodwind/hercules-combination-stand-2-clarinets-flutes-and-piccolo/).',
        ],
      },
    ],
    faq: [
      { q: 'Which Hercules keyboard stand is most stable?', a: 'The [Z-style KS400B](/shop/keys-synths/hercules-ks400b-z-style-autolock-keyboard-stand/) gives good support and leg room. For lighter keyboards, the [Hercules EZ-LOK keyboard stand](/shop/keys-synths/hercules-ks110b-ez-lok-single-x-keyboard-stand/) folds flat.' },
      { q: 'Is there a Hercules 2 tier keyboard stand?', a: 'Yes. The [KS410B](/shop/keys-synths/hercules-ks410b-z-style-autolock-keyboard-stand-2-tier/) holds two keyboards.' },
      { q: 'Do you have stands for large brass?', a: 'Yes. There is a [tuba and euphonium stand](/shop/brass-woodwind/hercules-tuba-euphonium-baritone-horn-alto-horn-stand/) and a [sousaphone stand](/shop/brass-woodwind/hercules-sousaphone-stand/).' },
      { q: 'Can a Hercules music stand hold a tablet?', a: 'It can hold a tablet on the desk, but it may slide. A tablet clamp is safer for concerts.' },
    ],
  },

  warwick: {
    title: 'Warwick Bass Amps, Gnome Cabs & RockBoard',
    description: 'Shop Warwick bass amps, Gnome cabinets, RockBoard pedalboards and a fretless RockBass Streamer. Genuine Australian stock, AUD inc. GST.',
    h1: 'Warwick Bass Amps, Cabinets & RockBoard',
    intro: 'Put together a light Warwick bass rig with a Gnome head and cabinet, and carry your pedals on a RockBoard.',
    sections: [
      {
        heading: 'Which Warwick bass amp should you choose?',
        paragraphs: [
          'Pick the power by where you play. Around 200 watts is enough for home, recording and small rehearsals. For band gigs with a drummer, 300 watts is more comfortable. For larger stages, 600 watts gives you clean headroom. Models with USB can also connect to a computer, which is handy for recording practice and lessons.',
          'The [Warwick Gnome](/shop/amps-effects/warwick-gnome-200w-mini-bass-amp-head/) is a 200 watt head small enough for a gig bag pocket. The [Gnome i](/shop/amps-effects/warwick-gnome-i-200w-mini-bass-amp-head-w-usb/) adds USB. The [Gnome i Pro V2](/shop/amps-effects/warwick-gnome-i-pro-v2-300w-mini-bass-amp-head-w-usb/) has 300 watts, and the [600 watt model](/shop/amps-effects/warwick-gnome-600w-mini-bass-amp-head-w-usb/) is the strongest Warwick Gnome bass amp here.',
        ],
      },
      {
        heading: 'What cabinet and pedalboard should go with it?',
        paragraphs: [
          'A small head still needs a cabinet that moves enough air. One 10 inch speaker is fine for home. A 2x10 or 1x15 is better with a band. Check the ohms, because most small heads give full power only at 4 ohms. For pedals, measure your layout first and leave space for a power supply.',
          'A [1x10 Warwick Gnome cabinet](/shop/amps-effects/warwick-amplification-1x10in-gnome-cabinet-8ohm/) is easy to carry, and the [2x10](/shop/amps-effects/warwick-amplification-2x10in-gnome-cabinet-4ohm/) suits rehearsals and gigs. For pedals, the [Warwick RockBoard Tres 3.1](/shop/amps-effects/warwick-rockboard-tres-3-1-pedalboard-w-bag/) is a mid-size board with a bag, and the [Duo 2.1](/shop/amps-effects/warwick-rockboard-duo-2-1-pedalboard-w-bag/) is smaller.',
        ],
      },
    ],
    faq: [
      { q: 'Do you sell a Warwick bass guitar?', a: 'Yes. The [RockBass Streamer NT](/shop/guitars-basses/warwick-rockbass-streamer-nt-fretless-4-string-natural-transparent-high-polish/) is a fretless four-string.' },
      { q: 'Is a fretless Warwick bass hard to play?', a: 'It takes more practice, because you must place your fingers exactly to stay in tune. Players with some experience usually adapt faster.' },
      { q: 'Should I get a RockBoard pedalboard with a bag or a flight case?', a: 'A bag is lighter for local gigs. A [flight case](/shop/cases-bags/warwick-rockboard-duo-2-2-pedalboard-w-flight-case/) is safer for touring and shared vans.' },
      { q: 'Can I add a second cabinet?', a: 'Yes, if the total ohms stay at or above the head’s minimum. Two 8 ohm cabinets equal 4 ohms.' },
    ],
  },

  'jo-ral': {
    title: 'Jo-Ral Mutes for Trumpet, Trombone & Horn',
    description: 'Shop Jo-Ral mutes for trumpet, trombone, bass trombone and French horn: straight, cup, bubble, bucket and practice. AUD inc. GST.',
    h1: 'Jo-Ral Mutes for Brass Players',
    intro: 'Jo-Ral mutes cover the sounds most brass parts ask for. Find your instrument first, then the type of mute written on the page.',
    sections: [
      {
        heading: 'Which Jo-Ral mutes should you buy first?',
        paragraphs: [
          'Start with a straight mute, because it is the one most often asked for in band and orchestra music. Add a cup mute next for a softer, rounder sound. If you play in a big band, a bubble mute and a bucket mute come after that. Buy the size made for your instrument.',
          'A [Jo-Ral straight mute](/shop/brass-woodwind/jo-ral-trumpet-straight-mute-aluminium-jrtpt1a/) in aluminium is the usual first trumpet straight mute. The [Jo-Ral cup mute](/shop/brass-woodwind/jo-ral-tri-trumpet-aluminium-cup-mute-jrtpt3a/) is a good second. For a first trombone mute, look at the [aluminium tenor straight](/shop/brass-woodwind/jo-ral-tenor-trombone-straight-mute-all-aluminium-jrtrb1a/).',
        ],
      },
      {
        heading: 'How does the metal change the sound?',
        paragraphs: [
          'All-aluminium mutes sound bright and clear, so they carry well across a band. A copper bottom makes the tone a little darker and warmer. A brass bottom sits between the two. The difference is small next to the type of mute, so choose the type first and the metal second.',
          'Compare the [copper bottom](/shop/brass-woodwind/jo-ral-trumpet-straight-mute-copper-bottom-jrtpt1c/) and [brass bottom](/shop/brass-woodwind/jo-ral-brass-bottom-trumpet-straight-mute-tpt-1b/) trumpet models. Jo-Ral trombone mutes offer the same choice, such as the [copper bottom tenor](/shop/brass-woodwind/jo-ral-tenor-trombone-straight-mute-copper-bottom-jrtrb1c/).',
        ],
      },
    ],
    faq: [
      { q: 'Which Jo-Ral mutes suit bass trombone?', a: 'Choose the ones made for the larger bell. There is a [straight](/shop/brass-woodwind/jo-ral-bass-trombone-mute-aluminium-straight-jrtrb4a/), a [cup](/shop/brass-woodwind/jo-ral-bass-trombone-cup-mute-jrtrbb7/) and a [bucket](/shop/brass-woodwind/jo-ral-bass-trombone-bucket-mute-jrtrb9/).' },
      { q: 'What does a Jo-Ral bubble mute do?', a: 'It gives a thin, buzzy sound, and you can move your hand over the end for a “wah” effect. The [trumpet bubble mute](/shop/brass-woodwind/jo-ral-trumpet-bubble-mute-jrtpt2a/) is popular in jazz.' },
      { q: 'Is a Jo-Ral bucket mute very quiet?', a: 'It softens the edge of the sound more than the volume. For home practice, use the [practice mute](/shop/brass-woodwind/jo-ral-practice-trumpet-mute-jrtpt1p/) instead.' },
      { q: 'Do Jo-Ral trumpet mutes fit a piccolo trumpet?', a: 'Not well. The bell is smaller, so use the [piccolo straight mute](/shop/brass-woodwind/jo-ral-piccolo-trumpet-straight-mute-aluminum-copper-jrtpt5c/). Check that any mute sits firmly in the bell before a concert.' },
    ],
  },

  saramonic: {
    title: 'Saramonic Wireless Microphone & Intercom Kits',
    description: 'Choose a Saramonic wireless microphone for interviews and video, or a WiTalk headset intercom for your crew. Genuine stock, AUD inc. GST.',
    h1: 'Saramonic Wireless Microphones & Intercoms',
    intro: 'Pick a Saramonic wireless microphone for clear speech on video, or WiTalk headsets so your crew can talk hands-free.',
    sections: [
      {
        heading: 'Which Saramonic wireless microphone do you need?',
        paragraphs: [
          'Count the people who will speak, then check what you record on. Two transmitters suit most interviews and wedding vows. Four suit a panel. A clip-on kit that works at 2.4 GHz is simple to set up, while a UHF kit can be a better choice in rooms full of Wi-Fi.',
          'The [Saramonic Ultra](/shop/music-audio/saramonic-ultra-2-person-digital-wireless-omnidirectional-lavalier-microphone-sy/) covers two people. The [Saramonic Blink 500 T4](/shop/music-audio/saramonic-blink-500-t4-4-person-wireless-microphone-system-2-4-ghz/) covers four. For a UHF Saramonic camera mic, see the [UwMic9S kit](/shop/mobile/saramonic-uwmic9s-kit1-camera-mount-wireless-omni-lavalier-microphone-system-514/).',
        ],
      },
      {
        heading: 'How do Saramonic comms headsets work?',
        paragraphs: [
          'One headset is the master and the others connect to it, so there is no belt pack to wear. Everyone can talk at the same time, as on a phone call. That suits camera crews, stage teams and drone crews. Count your crew first, then add one spare headset if your budget allows.',
          'Saramonic headsets come in sets, from the [three-person WiTalk9](/shop/radio-security/saramonic-witalk9-3s-3-person-full-duplex-wireless-intercom-system-with-single-e/) to the [nine-person WiTalk9X](/shop/radio-security/saramonic-witalk9x-9s-9-person-1-9-ghz-wireless-single-ear-headset-intercom-syst/). In loud places, choose a [dual-ear set](/shop/radio-security/saramonic-witalk9x-3d-three-person-modular-1-9-ghz-wireless-dual-ear-headset-int/).',
        ],
      },
    ],
    faq: [
      { q: 'Will a Saramonic wireless microphone work with my phone?', a: 'Many do, with the right cable or receiver. Check the plug on your phone and the outputs in the listing before you order a Saramonic wireless mic.' },
      { q: 'Is there a Saramonic microphone for a computer?', a: 'Yes. The [SR-MV2000](/shop/streaming-podcasting/saramonic-sr-mv2000-large-diaphragm-cardioid-usb-microphone-for-computers-and-us/) plugs in by USB and suits podcasts and calls.' },
      { q: 'Can I add headsets to a WiTalk set later?', a: 'The WiTalk9X range is sold in parts, so you can add a [remote headset](/shop/radio-security/saramonic-witalk9x-srh-single-ear-remote-headset/). Check the limit for your master headset first.' },
      { q: 'Can I wear one under a helmet?', a: 'Look at the [helmet-style headset](/shop/radio-security/saramonic-witalk9x-hrh-helmet-style-dual-ear-remote-headset/), and check that it fits your helmet safely. Do not change the helmet itself, and ask your safety officer if you are on a work site.' },
    ],
  },

  westcott: {
    title: 'FJ Westcott Strobes, Softboxes & LEDs',
    description: 'Shop FJ Westcott strobes, speedlights and triggers, Rapid Box softboxes, LED lights and backdrops for studio and location. AUD inc. GST.',
    h1: 'FJ Westcott Lighting & Studio Gear',
    intro: 'FJ Westcott makes portable flash, soft light and backdrops. Start with the light, then choose the softbox that shapes it.',
    sections: [
      {
        heading: 'Which FJ Westcott light should you choose?',
        paragraphs: [
          'Choose by power and by how you travel. A speedlight sits on the camera and suits events. A 100Ws light is still small but gives more power for portraits. A 400Ws strobe can light groups and compete with the sun. If you film video as well, choose an LED light instead of flash.',
          'The [FJ80 II](/shop/photography/westcott-fj80-ii-s-touchscreen-speedlight-for-sony-cameras-80ws/) is a speedlight for Sony. The [FJ100](/shop/photography/westcott-fj100-m-100ws-multi-brand-touchscreen-speedlight/) works with several camera brands. For studio work, see the [two-light FJ400 SE kit](/shop/photography/westcott-fj400-se-2-light-studio-strobe-kit-with-fj-x3-m-multi-brand-wireless-tr/). For video, there is the [L120-B LED](/shop/lighting-studio/westcott-l120-b-bi-color-led-monolight/).',
        ],
      },
      {
        heading: 'What size softbox works best for portraits?',
        paragraphs: [
          'For one person, about 90 cm is a useful size. It gives soft light on the face and still fits in a small room. Go bigger for full-length shots or two people. Use a narrow strip box for edge light behind the subject. Place the box close, because a closer light looks softer.',
          'The [Westcott Rapid Box Octa M](/shop/lighting-studio/westcott-rapid-box-switch-octa-m-softbox-36in/) is the 36-inch size. A [Westcott beauty dish](/shop/lighting-studio/westcott-beauty-dish-switch-by-manny-ortiz-white-interior-36/) gives a crisper look. The [1 x 2 strip](/shop/lighting-studio/westcott-rapid-box-switch-strip-softbox-1-x-2/) is good for edges.',
        ],
      },
    ],
    faq: [
      { q: 'Which trigger do I need for FJ Westcott flash?', a: 'Match it to your camera. The [FJ-X3 S](/shop/photography/westcott-fj-x3-s-wireless-flash-trigger-for-sony-cameras/) is for Sony, and the FJ-X3 M in the kits works with several brands.' },
      { q: 'What is a Westcott Scrim Jim Cine kit for?', a: 'It is a frame with fabric that softens, bounces or blocks light. The [1.8 x 1.8 m kit](/shop/lighting-studio/westcott-scrim-jim-cine-kit-1-8-x-1-8m/) is useful outdoors.' },
      { q: 'Are Westcott X-Drop backdrops easy to carry?', a: 'Yes. They fold down and use a light stand frame. See the [green screen kit](/shop/lighting-studio/westcott-x-drop-kit-1-5-x-2-1m-green-screen/).' },
      { q: 'Will other softboxes fit?', a: 'Check the mount first. The [ClickBox Octa](/shop/lighting-studio/westcott-clickbox-octa-softbox-42in-bowens-mount/) uses the common Bowens mount, so it fits many lights from other makers.' },
    ],
  },

  dixon: {
    title: 'Dixon Drums: Kits, Snares & Bass Drums',
    description: 'Shop Dixon drums, from Spark starter kits with cymbals to compact Little Roomer kits and Artisan snares. Genuine Australian stock, AUD inc. GST.',
    h1: 'Dixon Drums, Kits & Snares',
    intro: 'Dixon drums range from complete starter kits to snares made from Australian timber. Begin with your space and your level.',
    sections: [
      {
        heading: 'Which Dixon drums suit a beginner?',
        paragraphs: [
          'Look for a kit that includes hardware and cymbals, so you can play on the first day. A 22-inch bass drum is the normal size for rock and pop. An 18-inch bass drum takes less space and suits younger players or small rooms. You will still need sticks, so check what is included.',
          'The [Dixon Spark drum kit](/shop/drums-percussion/dixon-spark-5pc-22in-drum-kit-w-hardware-and-cymbals-misty-black-sparkle/) has five pieces and a 22-inch bass drum. The [four-piece Spark](/shop/drums-percussion/dixon-spark-4pc-18in-drum-kit-w-hardware-and-cymbals-ocean-blue-sparkle/) has the 18-inch size. Both come with hardware and cymbals.',
        ],
      },
      {
        heading: 'Is a Dixon Little Roomer drum kit right for you?',
        paragraphs: [
          'It is a good match if you carry your drums often or play in small venues. The drums are shallow, so they take less room on stage and in the car. They also have a shorter, tighter sound. If you need deep, loud drums for big stages, choose a kit with full-size shells.',
          'See the Dixon Little Roomer in [satin natural](/shop/drums-percussion/dixon-little-roomer-series-5-pce-drum-kit-satin-natural-finish/) or [olive green](/shop/drums-percussion/dixon-little-roomer-series-5-pce-drum-kit-olive-green-finish/). You can also buy the [Dixon Little Roomer bass drum](/shop/drums-percussion/dixon-little-roomer-series-20-x-7in-bass-drum-black-coal-satin-finish/) by itself.',
        ],
      },
    ],
    faq: [
      { q: 'Which Dixon Artisan snare uses Australian timber?', a: 'There are rose gum models, such as the [14 x 5.5 in satin](/shop/drums-percussion/dixon-artisan-series-australian-14-x-5-5in-rose-gum-snare-drum-satin-natural/). The Cornerstone series has a [red gum snare](/shop/drums-percussion/dixon-cornerstone-american-red-gum-14-x-6-5in-snare-drum-gloss-natural/).' },
      { q: 'Is there a lower-cost Dixon Classic snare drum?', a: 'Yes. The [steel 14 x 5.5](/shop/drums-percussion/dixon-classic-series-14x5-5-steel-snare-drum-chrome/) and the [black wood 14 x 5](/shop/drums-percussion/dixon-classic-series-14-x-5in-wood-snare-drum-black/) are both good second snares.' },
      { q: 'Do you sell Dixon drums for marching?', a: 'Yes. There are marching bass drums in [18 inch](/shop/drums-percussion/dixon-marching-18-x-14-bass-drum-black/) and [24 inch](/shop/drums-percussion/dixon-marching-24-x-14in-bass-drum-black/).' },
      { q: 'How deep is the bass drum on the Dixon drums Little Roomer kits?', a: 'The separate Little Roomer bass drum is 20 inches wide and 7 inches deep. Measure your car and stage space, then compare it with a normal kit.' },
    ],
  },

  gibraltar: {
    title: 'Gibraltar Hardware: Pedals, Thrones & Stands',
    description: 'Shop Gibraltar hardware for drummers: bass drum pedals, double pedals, thrones, snare stands and cymbal stands. AUD inc. GST.',
    h1: 'Gibraltar Hardware for Drummers',
    intro: 'Gibraltar hardware holds your kit together, from the throne you sit on to the pedal under your foot. Buy for how often you move it.',
    sections: [
      {
        heading: 'Which Gibraltar hardware should you buy first?',
        paragraphs: [
          'Put your money into the throne and the pedal first, because you feel them in every song. A steady seat helps your back and your timing. A smooth pedal helps your foot. After that, replace any stand that slips or wobbles. Single-braced stands are lighter, and double-braced stands are steadier.',
          'A [Gibraltar drum throne](/shop/drums-percussion/gibraltar-9608-drum-throne/) such as the 9608 is a solid choice, and there is a [motorcycle-style seat](/shop/drums-percussion/gibraltar-gi6608-motorcycle-drum-throne/) too. A light [Gibraltar cymbal boom stand](/shop/drums-percussion/gibraltar-pro-lite-single-braced-boom-cymbal-stand-gigsb509/) is easier to carry than a [double-braced one](/shop/drums-percussion/gibraltar-gi6709-pro-double-braced-boom-cymbal-stand/).',
        ],
      },
      {
        heading: 'Should you choose chain drive or direct drive?',
        paragraphs: [
          'Chain drive feels familiar and has a little give, so most drummers start there. A double chain is steadier than a single chain. Direct drive uses a solid link, so the beater follows your foot very closely. That suits fast playing, but it can take time to get used to. Try both if you can.',
          'In the Tour Class range, each Gibraltar bass drum pedal comes in [double chain](/shop/drums-percussion/gibraltar-tour-class-single-bass-drum-pedal-double-chain-gigtc6s/) or [direct drive](/shop/drums-percussion/gibraltar-tour-class-single-bass-drum-pedal-direct-drive-gigtc6dd/). For a Gibraltar double kick pedal, start with the [Road Class](/shop/drums-percussion/gibraltar-road-class-double-bass-drum-pedal-single-chain-gigrc5db/).',
        ],
      },
    ],
    faq: [
      { q: 'Is Gibraltar hardware suitable for touring?', a: 'The heavier double-braced stands and the [G-Class double pedal](/shop/drums-percussion/gibraltar-gi9711gdb-g-class-double-bass-drum-pedal/) suit regular shows. For small gigs, lighter stands save your back.' },
      { q: 'Can I add a Gibraltar drum throne backrest?', a: 'Yes. The [universal back rest](/shop/drums-percussion/gibraltar-gubr-universal-back-rest-for-drum-thrones/) is made to fit drum thrones. Check the post size of your throne first.' },
      { q: 'Will a Gibraltar double bass drum pedal fit any kit?', a: 'It fits most bass drums with a normal wooden or metal hoop. Check that you have room beside the hi-hat stand for the second pedal.' },
      { q: 'Is there Gibraltar drum hardware for cajon and bongos?', a: 'Yes. There is a [cajon pedal](/shop/drums-percussion/gibraltar-g3gcp-strap-drive-cajon-pedal/) and a [bongo stand](/shop/drums-percussion/gibraltar-gi7716-bongo-stand/).' },
    ],
  },

  'ik-multimedia': {
    title: 'IK Multimedia iLoud Monitors & iRig',
    description: 'Compare IK Multimedia iLoud studio monitors, from Micro to Precision, plus iRig interfaces for phone, tablet and computer. AUD inc. GST.',
    h1: 'IK Multimedia iLoud Monitors & iRig Interfaces',
    intro: 'The IK Multimedia iLoud range is for listening and mixing in small rooms. The iRig range connects guitars and microphones to your device.',
    sections: [
      {
        heading: 'Which IK Multimedia iLoud monitors fit your room?',
        paragraphs: [
          'Choose by desk space first. The smallest pair suits a bedroom desk or a travel bag. The middle sizes suit a home studio where you mix often. The largest models need more space and a longer listening distance. Buying a speaker that is too big for the room usually makes the bass harder to judge.',
          'The [iLoud Micro Monitor](/shop/music-audio/ik-iloud-micro-monitors-black-ultra-compact-studio-monitors-pair/) pair is the smallest, and the [Micro Pro](/shop/music-audio/ik-multimedia-iloud-micro-monitor-pro-pair/) is the next step. The [IK Multimedia iLoud MTM MkII](/shop/music-audio/ik-multimedia-iloud-mtm-mkii-pair/) suits a bigger desk. The [Precision 6](/shop/music-audio/ik-iloud-precision-6-mkii-handcrafted-6-5in-digitally-controlled-studio-monitor/) is for a treated studio.',
        ],
      },
      {
        heading: 'Which iRig works with your phone or computer?',
        paragraphs: [
          'Check the plug on your device and what you want to record. Some models are for guitar and bass only, while others also take a microphone. Newer devices use USB-C, and older iPhones use Lightning. Also check whether the box includes the cable you need, because this changes from model to model.',
          'The [IK Multimedia iRig USB audio interface](/shop/music-audio/ik-multimedia-irig-usb-guitar-interface-for-mac-pc-usb-c/) is a simple USB-C choice for guitar. The [iRig HD 2 audio interface](/shop/music-audio/ik-multimedia-irig-hd2/) also has an output for an amp. For a microphone as well, use the [iRig Pro I/O](/shop/music-audio/ik-multimedia-irig-pro-i-o-mobile-interface/).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need an iLoud Sub with small monitors?', a: 'Not at first. An [iLoud Sub](/shop/music-audio/ik-iloud-sub-compact-studio-subwoofer/) helps if you mix bass-heavy music and your room can handle it. Learn your main speakers before you add one.' },
      { q: 'Are IK Multimedia iLoud speakers sold in pairs?', a: 'The iLoud Micro Monitors and MTM listings are pairs. The Precision listings may be single speakers, so read the title before you order.' },
      { q: 'What does ARC do?', a: 'It measures your room and corrects the sound. [ARC Studio](/shop/music-audio/ik-arc-studio-standalone-professional-acoustic-correction-solution/) is a separate box that works with other monitors as well.' },
      { q: 'Which iRig is best for streaming?', a: 'The [iRig Stream](/shop/music-audio/ik-multimedia-irig-stream-audio-interface/) takes stereo sound from a mixer or keyboard into your phone or computer.' },
    ],
  },

  'jackson-audio': {
    title: 'Jackson Audio Pedals: Drive, Fuzz & Boost',
    description: 'Shop Jackson Audio pedals: Bloom, Broken Arrow, Prism, Asabi, Modular Fuzz and signature overdrives. Genuine Australian stock, AUD inc. GST.',
    h1: 'Jackson Audio Pedals & Power',
    intro: 'Jackson Audio pedals often do two or three jobs in one box. Start with the sound you are missing, then check your board space.',
    sections: [
      {
        heading: 'Which Jackson Audio pedals should you start with?',
        paragraphs: [
          'If your clean sound feels thin, begin with a preamp or boost. If your notes feel uneven, begin with a compressor. If you want more gain for solos, choose an overdrive. Many of these pedals can stay on all the time, so pick the one that improves the sound you use most.',
          'The [Jackson Audio Prism](/shop/amps-effects/jackson-audio-prism-black-preamp-pedal/) is a preamp that can also boost. The [Jackson Audio Bloom](/shop/amps-effects/jackson-audio-bloom-v2-black-comp-eq-boost-pedal/) joins compression, EQ and boost. A simpler Jackson Audio compressor is the [Blossom](/shop/amps-effects/jackson-audio-blossom-compressor-pedal/).',
        ],
      },
      {
        heading: 'How do the signature overdrives compare?',
        paragraphs: [
          'Each one was made with a different player, so they start from different sounds. Some stay clear and touch-sensitive at low gain. Others stack two drive circuits so you can switch between rhythm and lead. Listen to clips of the artist, then choose the pedal closest to the gain you really use.',
          'The [Jackson Audio Asabi](/shop/amps-effects/jackson-audio-asabi-mateus-asato-signature-overdrive-distortion-pedal/) is the Mateus Asato model. The [Jackson Audio Optimist](/shop/amps-effects/jackson-audio-the-optimist-cory-wong-signature-dual-overdrive-pedal/) is a dual drive made with Cory Wong. The [Jackson Audio Belle Starr](/shop/amps-effects/jackson-audio-belle-starr-drew-shirley-signature-overdrive-pedal/) is the Drew Shirley model, and the [Golden Boy](/shop/amps-effects/jackson-audio-golden-boy-joey-landreth-signature-overdrive-pedal/) is by Joey Landreth.',
        ],
      },
    ],
    faq: [
      { q: 'How does the Jackson Audio Modular Fuzz work?', a: 'You fit small modules into the [main pedal](/shop/amps-effects/jackson-audio-modular-fuzz-pedal/) to change the fuzz circuit. One example is the [Goat Head module](/shop/keys-synths/jackson-audio-goat-head-module-for-modular-fuzz/).' },
      { q: 'Is the Jackson Audio Broken Arrow for low or high gain?', a: 'It covers light to medium overdrive with plenty of tone control. See the [Broken Arrow](/shop/amps-effects/jackson-audio-broken-arrow-black-overdrive-pedal/).' },
      { q: 'How should I power Jackson Audio pedals?', a: 'Use an isolated supply and check the current each pedal needs. The [Node](/shop/amps-effects/jackson-audio-node-high-current-pedal-power-supply/) is a high-current supply from the same maker.' },
      { q: 'Do you have a smaller overdrive?', a: 'Yes. The [Golden Boy Mini](/shop/amps-effects/jackson-audio-golden-boy-mini-gld-joey-landreth-signature-overdrive-pedal-gold/) takes less space on the board.' },
    ],
  },

  'ld-systems': {
    title: 'LD Systems Speakers & Column PA',
    description: 'Compare LD Systems speakers: MAUI column PA, battery-powered ANNY, stage monitors and in-ear systems. Genuine stock, AUD inc. GST.',
    h1: 'LD Systems Speakers & PA Systems',
    intro: 'LD Systems speakers cover solo gigs, speeches and small bands. Start with the size of your audience and whether you have mains power.',
    sections: [
      {
        heading: 'Which LD Systems speakers suit your event?',
        paragraphs: [
          'For speeches and background music, a small column or battery speaker is enough. For a duo or a small band, choose a column with a separate bass unit. For dancing, you need more bass and more power. Think about the room and the crowd, and allow some spare volume so the system is not working too hard.',
          'The [MAUI 5](/shop/dj-live-sound/ld-systems-maui-5-800w-column-pa-system-with-mixer-black/) is a compact column with a mixer. The [MAUI 11 G3](/shop/audio-visual/ld-systems-maui-11-g3-portable-700w-powered-column-pa-system-black/) is a step up. The [LD Systems MAUI 28 G3](/shop/audio-visual/ld-systems-maui-28-g3-portable-1000w-powered-column-pa-system-black/) is the larger choice for bands.',
        ],
      },
      {
        heading: 'Column or battery speaker: which is easier to use?',
        paragraphs: [
          'A battery speaker is easier when there is no power point, such as a park, a market or a school oval. It is one box with the mixer built in. A column spreads sound evenly across a room and looks neat on stage. Some columns also have a battery, which gives you both.',
          'The [LD Systems ANNY 8](/shop/dj-live-sound/ld-systems-anny8-8in-portable-battery-powered-bluetooth-pa-system-black/) is the small one. The [LD Systems ANNY 10](/shop/dj-live-sound/ld-systems-anny10-10in-portable-battery-powered-bluetooth-pa-system-w-mixer/) is louder. For an LD Systems column with a battery, see the [MAUI 5 GO](/shop/audio-visual/ld-systems-maui-5-go-100-ultraportable-battery-powered-column-pa-system-3200mah-black/).',
        ],
      },
    ],
    faq: [
      { q: 'Are LD Systems speakers active or passive?', a: 'Both are listed. LD Systems active speakers, like the [ICOA 12 powered](/shop/audio-visual/ld-systems-icoa-12-powered-coaxial-pa-loudspeaker-with-bluetooth/), have an amplifier inside. The [passive ICOA 12](/shop/audio-visual/ld-systems-icoa12-12-passive-coaxial-pa-loudspeaker/) needs a separate one.' },
      { q: 'Can I add a wireless microphone to an ANNY?', a: 'Yes. There is a [receiver module](/shop/audio-visual/ld-systems-anny-r-wireless-receiver-module-for-anny-pa-system-b6-655-to-679-mhz/) and a [handheld microphone](/shop/audio-visual/ld-systems-anny-md-wireless-handheld-microphone-for-anny-pa-system-b6-655-to-679-mhz/). Match the frequency band.' },
      { q: 'Which stage monitor should I choose?', a: 'The [10-inch Stinger](/shop/audio-visual/ld-systems-stinger-mon101ag3-10-powered-coaxial-stage-monitor/) suits small stages. The [12-inch](/shop/audio-visual/ld-systems-stinger-mon12ag3-12-powered-coaxial-stage-monitor/) is better for drums and bass.' },
      { q: 'Do you have in-ear monitoring?', a: 'Yes. The [U506 system](/shop/dj-live-sound/ld-systems-u506-in-ear-monitoring-system-with-earphones-655-679-mhz/) includes earphones. Wireless rules can change, so check that the frequency is allowed where you will use it.' },
    ],
  },

  leatherman: {
    title: 'Leatherman Australia: Multi Tools & Knives',
    description: 'Shop Leatherman Australia stock: Wave Plus, Surge, Skeletool, Signal, FREE and Raptor, with sheaths and accessories. AUD inc. GST.',
    h1: 'Leatherman Australia: Multi Tools & Knives',
    intro: 'Find Leatherman Australia stock for work, camping and film sets. Choose by the jobs you do most, then by the weight you will carry.',
    sections: [
      {
        heading: 'Which Leatherman Australia model should you buy?',
        paragraphs: [
          'For most people, a full-size tool with pliers, a blade, scissors and screwdrivers is the best start. If you only need pliers, a blade and a bit driver, a lighter tool is nicer to carry. For heavy work, choose a bigger tool with stronger pliers. List the three tools you use most before you compare.',
          'The [Leatherman Wave Plus](/shop/outdoor-optics/leatherman-wave-plus-multi-tool-420hc-s-s-blades-with-nylon-button-sheath-silver/) is the all-round choice. The [Leatherman Skeletool](/shop/outdoor-optics/leatherman-skeletool-lightweight-multi-tool-with-clip-420hc-s-s-combo-blade-silv/) is lighter. The [Leatherman Surge](/shop/outdoor-optics/leatherman-surge-heavy-duty-multi-tool-420hc-s-s-blades-w-button-nylon-sheath-si/) is for heavier jobs.',
        ],
      },
      {
        heading: 'What suits work, camping or a tight budget?',
        paragraphs: [
          'For work, look for strong pliers and wire cutters. For camping, a saw and a fire starter are useful. On a tight budget, choose a tool with fewer parts from the same maker rather than an unknown brand. A sheath or pocket clip matters too, because a tool left at home does not help.',
          'For work, see the [Leatherman Super Tool 300](/shop/outdoor-optics/leatherman-supertool-300-heavy-duty-multi-tool-420hc-s-s-blades-with-nylon-butto/) or the slimmer [Leatherman Rebar](/shop/outdoor-optics/leatherman-rebar-lightweight-multi-tool-420hc-blades-with-sienna-sheath-burnt-si/). The [Leatherman Signal](/shop/outdoor-optics/leatherman-signal-camping-multi-tool-with-firestarter-whistle-with-nylon-sheath/) is made for camping. The [Leatherman Sidekick](/shop/outdoor-optics/leatherman-sidekick-lightweight-multi-tool-198gm-420hc-s-s-blades-w-nylon-sheath/) costs less.',
        ],
      },
    ],
    faq: [
      { q: 'Does Leatherman Australia stock come with a warranty?', a: 'Yes. We sell genuine Australian stock with the maker’s local warranty. Keep your order email as proof of purchase.' },
      { q: 'Can I carry a Leatherman multitool in public?', a: 'The rules differ between states, and you may need a lawful reason to carry a blade. Check your state police website. Pack it in checked baggage when you fly.' },
      { q: 'Is there a small one for the pocket?', a: 'Yes. The [Leatherman FREE T4](/shop/outdoor-optics/leatherman-free-t4-compact-pocket-multi-tool-420hc-s-s-blade-12-tools-with-pocke/) has a blade and small tools, but no pliers.' },
      { q: 'What is the Leatherman MUT for?', a: 'The [MUT](/shop/outdoor-optics/leatherman-mut-military-utility-tool-heavy-duty-black-oxide-multi-tool-with-moll/) is a heavy-duty tool made for military users. For first aid work, see the [Raptor Response](/shop/outdoor-optics/leatherman-raptor-response-4-built-in-ems-tools-with-clip/).' },
    ],
  },

  akai: {
    title: 'AKAI Professional MPC, MPK & Controllers',
    description: 'Shop AKAI Professional MPK Mini keyboards, MPC samplers, pad controllers and APC units for Ableton. Genuine Australian stock, AUD inc. GST.',
    h1: 'AKAI Professional MPC, MPK & Pad Controllers',
    intro: 'AKAI Professional makes keyboards and pads for producers. First decide if you want to work with a computer or without one.',
    sections: [
      {
        heading: 'Which AKAI Professional gear should you start with?',
        paragraphs: [
          'If you already make music on a computer, a small keyboard with pads is the simplest start. It connects by USB and controls your software. If you want to make beats away from a screen, choose a standalone MPC. It costs more, but it records, sequences and plays sounds by itself.',
          'The [AKAI MPK Mini](/shop/keys-synths/akai-professional-mpk-mini-4-controller-keyboard-black/) is the usual first AKAI MIDI keyboard. For pads only, the [LPD8](/shop/keys-synths/akai-lpd8-mk2-midi-pad-controller/) is a small AKAI MIDI controller, and the [MPD218](/shop/keys-synths/akai-mpd218-midi-pad-controller/) has larger pads.',
        ],
      },
      {
        heading: 'Which AKAI MPC is right for you?',
        paragraphs: [
          'Think about where you will use it. A small model suits quick ideas and travel. A model with a battery and speakers works anywhere. A desktop model has more room for your hands and more connections for studio gear. If you play melodies, choose one with keys, so you do not need a separate keyboard.',
          'The [AKAI MPC Sample](/shop/keys-synths/akai-mpc-sample/) is the lowest-priced AKAI sampler here. The [MPC One G2](/shop/keys-synths/akai-mpc-one-g2/) is a compact desktop unit. The [AKAI MPC Live III](/shop/keys-synths/akai-professional-mpc-live-iii-mpc-live-3/) is made to move around, and the [AKAI MPC XL](/shop/keys-synths/akai-professional-mpc-xl-flagship-standalone-sample-drum-machine/) is the largest.',
        ],
      },
    ],
    faq: [
      { q: 'Which AKAI Professional controller works best with Ableton Live?', a: 'The APC range is made for it. The [APC Mini](/shop/keys-synths/akai-apc-mini-mk2-ableton-live-controller/) launches clips, and the [APC40](/shop/keys-synths/akai-apc40-mkii-ableton-controller/) adds faders and knobs.' },
      { q: 'Is there an MPC with a keyboard?', a: 'Yes. Choose the [MPC Key 37](/shop/keys-synths/akai-mpc-key-37-g2/) for a small space or the [MPC Key 61](/shop/keys-synths/akai-professional-mpc-key-61-standalone-mpc-synth-keyboard/) for playing with two hands.' },
      { q: 'Can I use an MPK Mini without a computer?', a: 'Most need one. The [MPK Mini Play](/shop/keys-synths/akai-mpk-mini-play-3-controller-keyboard-w-built-in-speaker/) has its own sounds and a small speaker.' },
      { q: 'What is the AKAI Force?', a: 'The [Force](/shop/keys-synths/akai-force-standalone-music-production-dj-performance-system/) is a standalone unit built around launching clips, for live sets without a laptop.' },
    ],
  },

  alesis: {
    title: 'Alesis Electronic Drums, Pads & Amps',
    description: 'Compare Alesis electronic drums, from Turbo and Nitro kits to Strata Prime, plus sample pads, drum amps and digital pianos. AUD inc. GST.',
    h1: 'Alesis Electronic Drums, Pads & Pianos',
    intro: 'Alesis electronic drums let you practise at home with headphones. Start with your space, your level and how real you want the kit to feel.',
    sections: [
      {
        heading: 'Which Alesis electronic drums suit you?',
        paragraphs: [
          'For a first kit or a child, a small and low-cost kit is enough to learn on. For regular practice, look for mesh heads, because they feel closer to real drums and are quieter than rubber. For serious players, bigger pads and a better sound module make a clear difference. Measure your space before you choose.',
          'The [Alesis Turbo Max](/shop/drums-percussion/alesis-turbomax-7pc-electronic-drum-kit-w-bluetooth/) is the lowest-priced kit here. The [Alesis Nitro Max drum kit](/shop/drums-percussion/alesis-nitromax-compact-electronic-drum-kit-w-mesh-heads/) has mesh heads. The [Alesis Nitro Pro](/shop/drums-percussion/alesis-nitropro-electronic-drum-kit/) has bigger pads.',
        ],
      },
      {
        heading: 'When is it worth paying for a Strata kit?',
        paragraphs: [
          'It is worth it if you play most days, record your drums or perform with them. You get larger pads, more detailed sounds and a touchscreen. If you only play a few times a month, a mid-price Alesis electronic drum kit will do the job, and you can spend the rest on a good throne and headphones.',
          'The [Alesis Strata Club](/shop/drums-percussion/alesis-strataclub-7pc-electronic-drum-kit-w-touch-screen-module/) is the entry to the range. The [Strata Core](/shop/drums-percussion/alesis-stratacore-premium-9pc-electronic-drum-kit-w-7in-touchscreen/) adds more pieces, and the [Alesis Strata Prime](/shop/drums-percussion/alesis-strata-prime-premium-electronic-drum-kit/) is the top model.',
        ],
      },
    ],
    faq: [
      { q: 'Are Alesis electronic drums quiet enough for a flat?', a: 'They are much quieter than acoustic drums, but the kick pedal can still be felt through the floor. A thick mat under the Alesis drum set helps.' },
      { q: 'Do I need a drum amp?', a: 'Only if you want to play out loud. The [NitroAmp](/shop/dj-live-sound/alesis-nitroamp-70w-compact-mountable-drum-monitor/) suits practice, and the [Alesis Strike Amp 12](/shop/dj-live-sound/alesis-strikeamp-12-mkii-powered-speaker-drum-amp/) suits playing with a band.' },
      { q: 'What can I use the Alesis Sample Pad 4 for?', a: 'It adds extra sounds beside an acoustic kit. The [SamplePad 4](/shop/drums-percussion/alesis-samplepad-4-4-pad-percussion-and-sample-triggering-instrument/) has four pads, and the [SamplePad Pro](/shop/drums-percussion/alesis-samplepad-pro-8-pad-percussion-and-sample-triggering-instrument/) has eight.' },
      { q: 'Do you sell Alesis pianos too?', a: 'Yes. The [Prestige](/shop/keys-synths/alesis-prestige-88-note-digital-piano/) is an 88-note digital piano for home use.' },
    ],
  },

  'allen-and-heath': {
    title: 'Allen and Heath Mixer Range: ZED, CQ & Qu',
    description: 'Find the right Allen and Heath mixer: analogue ZED desks, USB ZEDi models, CQ digital mixers and the Qu-5. Genuine stock, AUD inc. GST.',
    h1: 'Allen and Heath Mixers: ZED, CQ & Qu',
    intro: 'Pick an Allen and Heath mixer by counting your microphones and instruments. Then decide if you want simple knobs or digital control.',
    sections: [
      {
        heading: 'Which Allen and Heath mixer do you need?',
        paragraphs: [
          'Count every microphone and instrument, then add a few spare channels. For a solo act or a podcast, a small analogue mixer is easy to learn. For a full band, a digital mixer saves your settings and includes effects, so you carry less gear. For a school or church, think about who will run it each week.',
          'The [Allen and Heath ZED 10](/shop/dj-live-sound/allen-and-heath-zed10-compact-mixer/) is a compact analogue choice, and the [Allen and Heath ZEDi 10FX](/shop/dj-live-sound/allen-and-heath-zedi10fx-compact-usb-mixer-w-effects-zedi-10fx/) adds effects and USB recording. A bigger Allen and Heath mixing desk is the [ZED-24](/shop/dj-live-sound/allen-and-heath-zed24-mixer/).',
        ],
      },
      {
        heading: 'How do the CQ and Qu digital mixers compare?',
        paragraphs: [
          'The CQ range is small and made for bands who mix themselves, with a touchscreen or a tablet instead of faders. The Qu range has real faders, which most sound engineers prefer when things change quickly. Choose CQ for a small, light setup. Choose Qu if someone will stand at the desk and mix.',
          'The [Allen and Heath CQ12T](/shop/dj-live-sound/allen-and-heath-cq12t-12ch-digital-mixer-w-bt-touchscreen/) and [Allen and Heath CQ18T](/shop/dj-live-sound/allen-and-heath-cq18t-18ch-digital-mixer-w-bt-touchscreen/) have touchscreens. The [Allen and Heath CQ20B](/shop/dj-live-sound/allen-and-heath-cq20b-20ch-digital-rack-mixer-w-wifi-bt/) is controlled from a tablet or computer. The [Allen and Heath Qu5](/shop/dj-live-sound/allen-and-heath-qu5-32ch-96khz-mixer-17-faders-16-12-local-i-o-6fx-rackmountable/) is a full digital console with faders.',
        ],
      },
    ],
    faq: [
      { q: 'Can an Allen and Heath mixer record to a computer?', a: 'ZEDi, CQ and Qu models can record by USB. Check how many tracks each model sends, because small mixers may send only a few.' },
      { q: 'What is the Allen and Heath ME-1 for?', a: 'It is a [personal mixer](/shop/dj-live-sound/allen-and-heath-me-1-personal-mixer-me1/) that lets each player set their own monitor sound. Check that it works with your main desk.' },
      { q: 'Is there an Allen and Heath digital console for a small stage?', a: 'Yes. The CQ models are small enough for a rack or a table, and they include effects.' },
      { q: 'Which model suits radio or streaming?', a: 'The [XB2-14](/shop/dj-live-sound/allen-and-heath-xb2-14-compact-broadcast-mixer/) is a compact broadcast mixer made for studio presenters.' },
    ],
  },

  fulltone: {
    title: 'Fulltone Effects Pedals: OCD, Fuzz & Wah',
    description: 'Shop Fulltone effects pedals: OCD and Full-Drive overdrives, germanium fuzz, Clyde wah, tremolo and univibe. Genuine stock, AUD inc. GST.',
    h1: 'Fulltone Effects Pedals',
    intro: 'Fulltone effects pedals are known for overdrive and vintage-style fuzz. Decide how much gain you need, then choose from there.',
    sections: [
      {
        heading: 'Which Fulltone effects pedals should you try first?',
        paragraphs: [
          'Start with an overdrive, because it is the pedal most players use in every song. If you want one simple sound that pushes your amp, choose a single overdrive. If you want a second level for solos, choose a dual overdrive with a boost switch. Add fuzz or modulation after that.',
          'The [Fulltone OCD V2 pedal](/shop/amps-effects/fulltone-ocd-v2-limited-edition-overdrive-distortion-pedal-gold/) is the well-known one. The [Fulltone Fulldrive 3](/shop/amps-effects/fulltone-fd3-full-drive-3-overdrive-boost-pedal/) adds a separate boost. The [Fulltone PlimSoul overdrive pedal](/shop/amps-effects/fulltone-cs-plimsoul-mkii-custom-shop-overdrive-distortion-pedal/) mixes soft and hard distortion.',
        ],
      },
      {
        heading: 'Which fuzz is right for your guitar?',
        paragraphs: [
          'Germanium fuzz sounds warm and cleans up well when you turn down your guitar. Silicon fuzz is brighter and stays more even when the room gets hot. An octave fuzz adds a higher note for a wild lead sound. Place an old-style fuzz first on your board, straight after the guitar.',
          'The [Fulltone 69 MkII](/shop/amps-effects/fulltone-69-mkii-germanium-fuzz-face-pedal/) is a germanium model, and the [70-BC](/shop/amps-effects/fulltone-70bc-modded-fuzz-face-pedal/) is its brighter partner. The [Fulltone OF-2 Octafuzz](/shop/amps-effects/fulltone-of2-octafuzz-pedal/) adds the octave.',
        ],
      },
    ],
    faq: [
      { q: 'Do you stock Fulltone effects pedals for wah?', a: 'Yes. The [Fulltone Clyde Deluxe](/shop/amps-effects/fulltone-cdw-clyde-deluxe-wah-pedal/) has several voices, and the [WahFull](/shop/amps-effects/fulltone-custom-shop-wahfull-fixed-wah-pedal/) holds the wah in one position.' },
      { q: 'What does the Fulltone MDV do?', a: 'The [MDV MkII](/shop/amps-effects/fulltone-cs-mdv-mkii-custom-shop-modded-mini-univibe-pedal/) gives a slow, swirling univibe sound, like a rotating speaker.' },
      { q: 'Is a Fulltone 2B boost worth having with an overdrive?', a: 'It is useful for solos. Put the [2B](/shop/amps-effects/fulltone-2b-clean-boost-pedal/) after your overdrive to get louder without much more gain. Put it before the overdrive if you want more grit.' },
      { q: 'What power supply do they need?', a: 'It changes between pedals, and some vintage-style fuzz pedals are fussy about polarity. Check the label on the pedal before you plug it in, and use an isolated supply to keep noise down.' },
    ],
  },

  neutrik: {
    title: 'Neutrik Connectors: XLR, speakON & BNC',
    description: 'Shop Neutrik connectors: XLR, speakON, etherCON, BNC and jack plugs, plus adapters, covers and rack panels. Genuine stock, AUD inc. GST.',
    h1: 'Neutrik Connectors & Adapters',
    intro: 'Neutrik connectors are used on stages and in studios to build and repair cables. Match the type, the gender and the cable size.',
    sections: [
      {
        heading: 'Which Neutrik connectors do you need?',
        paragraphs: [
          'Look at the gear at both ends of the cable. Microphones use three-pin XLR. Most PA speakers use speakON. Guitars and keyboards use a quarter-inch jack. Video and wireless aerials often use BNC. Network audio uses RJ45 in a strong metal shell. Then check that your cable is the right thickness for the connector.',
          'For microphones, use the [male NC3MXX](/shop/cables-connectors/neutrik-nc3mxx-male-3-pin-xlr-connector/) and the [female NC3FXX](/shop/cables-connectors/neutrik-nc3fxx-female-3-pin-xlr-connector/). The two-pole [Neutrik speakON connector](/shop/cables-connectors/neutrik-nl2fxx-w-s-two-pole-speakon-connector-brown/) is for speaker cable, and the [NP2X-B](/shop/cables-connectors/neutrik-np2x-b-professional-1-4-phone-plug/) is a jack plug.',
        ],
      },
      {
        heading: 'Should you pay more for gold contacts?',
        paragraphs: [
          'Gold does not tarnish, so it is a good choice for cables that stay plugged in for months or live in damp places. Silver contacts work very well for cables that are plugged in and out often. Both sound the same when they are clean, so choose by use rather than by price.',
          'Neutrik XLR connectors come both ways. The gold versions are the [NC3MXX-B](/shop/cables-connectors/neutrik-nc3mxx-b-3-pole-male-cable-connector-gold-contacts/) and the [NC3FXX-B](/shop/cables-connectors/neutrik-nc3fxx-b-connector-gold-contacts/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Neutrik connectors hard to solder?', a: 'A Neutrik 3 pin XLR is a good first project. Slide the boot on before you solder, heat the cup rather than the solder, and test the cable before you use it.' },
      { q: 'Can I order bulk Neutrik connectors for a venue or school?', a: 'Yes. Send us your list through the [contact page](/contact/) and we will check stock and give you a quote.' },
      { q: 'Which adapter joins two XLR cables the wrong way round?', a: 'Use the [male to male](/shop/cables-connectors/neutrik-na3mm-xlr-male-to-xlr-male-adapter/) or [female to female](/shop/cables-connectors/neutrik-na3ff-xlr-female-to-xlr-female-adapter/) Neutrik XLR adapter.' },
      { q: 'How can I make a network cable longer?', a: 'Join two etherCON cables with the [feed-through coupler](/shop/cables-connectors/neutrik-ne8ff-ethercon-rj45-feed-through-coupler-for-cable-extensions/). Neutrik cables made for touring should have locking shells at both ends.' },
    ],
  },

  'noble-and-cooley': {
    title: 'Noble and Cooley Drums: Snares & Kits',
    description: 'Explore Noble and Cooley drums: solid shell maple, walnut, tulip and beech snares, Alloy Classic and full drum kits. AUD inc. GST.',
    h1: 'Noble and Cooley Drums & Snares',
    intro: 'Noble and Cooley drums are best known for solid shell snares. Choose the wood for the tone, then the depth for the feel.',
    sections: [
      {
        heading: 'What makes Noble and Cooley drums different?',
        paragraphs: [
          'Many of the snares use a shell made from one solid piece of wood that is bent into a circle. Most other drums use thin layers glued together. A solid shell tends to ring clearly and react to light playing. It also costs more to make, which is why these drums sit at the higher end.',
          'The [14 x 6 Classic Maple](/shop/drums-percussion/noble-and-cooley-14x6-classic-maple-snare-natural-gloss-gold-hw/) is a good place to start. If you prefer metal, the [Noble and Cooley Alloy Classic](/shop/drums-percussion/noble-and-cooley-14x6in-alloy-classic-snare-brass-hw-flanged-black-hoops/) has a cast alloy shell.',
        ],
      },
      {
        heading: 'Which wood and depth should you choose?',
        paragraphs: [
          'Maple is balanced and works for most music. Walnut is darker and drier. Beech is strong in the middle, and ash is lively. For depth, five inches is quick and crisp, six is the safe all-round size, and seven gives a fatter sound. A piccolo is thinner and cuts through a loud band.',
          'Compare the [walnut](/shop/drums-percussion/noble-and-cooley-14x6in-classic-walnut-snare-black-fade/), [beech](/shop/drums-percussion/noble-and-cooley-14x7-classic-beech-snare-natural-matte-brass-hw-brass-flanged-h/) and [ash](/shop/drums-percussion/noble-and-cooley-14x7in-classic-ash-snare-black-w-silver-vein/) models. The [Noble and Cooley piccolo snare](/shop/drums-percussion/noble-and-cooley-14x3-7-8-classic-maple-piccolo-snare-natural-gloss-brass-hw-bra/) is just under four inches deep.',
        ],
      },
    ],
    faq: [
      { q: 'Is there a lower-priced Noble and Cooley snare drum?', a: 'Yes. The [CD Maple 14 x 5](/shop/drums-percussion/noble-and-cooley-cd-14x5-maple-snare-trans-blue-gloss-chrome-hw/) costs the least here, and it is still a Noble and Cooley maple snare.' },
      { q: 'Which Noble and Cooley drum kit should I look at?', a: 'The [Union four-piece](/shop/drums-percussion/noble-and-cooley-4pc-union-drum-kit-dark-honey-maple-satin-brass-hw-black-hoops/) is the smaller choice. The [Noble and Cooley Horizon](/shop/drums-percussion/noble-and-cooley-horizon-5pc-drum-kit-blackwash-matte/) is a five-piece kit.' },
      { q: 'Do Noble and Cooley drums come with cymbals and stands?', a: 'Kits at this level normally include the drums only. Ask us before you order if you need a full list of parts.' },
      { q: 'How do I look after a solid shell snare?', a: 'Keep it in a padded case, away from heat and damp. Tune it evenly, and do not leave it in a hot car.' },
    ],
  },

  novation: {
    title: 'Novation Keyboard, Launchpad & Synths',
    description: 'Choose a Novation keyboard for Ableton or FL Studio, from Launchkey Mini to 88 keys, plus Launchpad, Circuit and synths. AUD inc. GST.',
    h1: 'Novation Keyboards, Launchpad & Synths',
    intro: 'The right Novation keyboard depends on your music software and how many keys you need. Pads, grooveboxes and synths are here too.',
    sections: [
      {
        heading: 'Which Novation keyboard should you buy?',
        paragraphs: [
          'Match it to your software first. Launchkey is a strong match for Ableton Live and works with other programs. FLkey is made for FL Studio. Then choose the size. Twenty-five keys fit beside a laptop, 49 keys let you play with two hands, and 61 or more suit piano players.',
          'The [Novation Launchkey Mini MK4](/shop/keys-synths/novation-launchkey-mini-25-mk4-keyboard-controller/) is the smallest. The [Novation Launchkey 37](/shop/keys-synths/novation-launchkey-37-mk4-keyboard-controller/) is a good middle size, and there are [Novation Launchkey 49](/shop/keys-synths/novation-launchkey-49-mk4-keyboard-controller-white/) and [Novation Launchkey 61](/shop/keys-synths/novation-launchkey-61-mk4-keyboard-controller-white/) models. For FL Studio, see the [Novation FLkey 37](/shop/keys-synths/novation-flkey-2-37-keyboard-controller/).',
        ],
      },
      {
        heading: 'Do you need pads, faders or a synth instead?',
        paragraphs: [
          'Pads are best for launching loops and playing drums. Knobs and faders are best for mixing. A groovebox makes music without a computer. A synth gives you its own sound and more to shape by hand. If you already have a keyboard you like, one of these may help you more than a second set of keys.',
          'The [Novation Launchpad Mini](/shop/keys-synths/novation-launchpad-mini-compact-64-pad-grid-controller-for-ableton-mk3/) has 64 pads. The [Novation Launch Control XL](/shop/keys-synths/novation-launch-control-xl-3-control-surface/) is for mixing. The [Novation Circuit Tracks](/shop/keys-synths/novation-circuit-tracks-groovebox-synth/) is a groovebox, and the [Bass Station II](/shop/keys-synths/novation-bass-station-ii-analogue-mono-synth/) is an analogue synth.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Novation keyboard make sound by itself?', a: 'Launchkey, FLkey, Impulse and SL models do not. They control sounds on a computer. The [MiniNova](/shop/keys-synths/novation-mininova-37-key-synthesizer/) and [Summit](/shop/keys-synths/novation-summit-two-part-16-voice-61-key-polyphonic-synthesiser/) are synths with their own sounds.' },
      { q: 'Can I use a Launchkey with hardware synths?', a: 'The larger models have a MIDI output. For more hardware control, look at the [SL MkIII](/shop/keys-synths/novation-sl-mkiii-49-note-keyboard-controller/).' },
      { q: 'Will it work with an iPad?', a: 'Many Novation controllers do, but you may need a USB adapter. Check the model and your iPad port first.' },
      { q: 'Is there an 88-key model?', a: 'Yes. The [Launchkey 88](/shop/keys-synths/novation-launchkey-mk4-88-midi-controller-keyboard/) gives you the full piano range.' },
    ],
  },

  'roc-n-soc': {
    title: 'Roc-N-Soc Drum Thrones & Backrests',
    description: 'Shop Roc-N-Soc drum thrones with round or saddle-shaped seats, Manual Spindle or Nitro Rider bases, and backrest kits. AUD inc. GST.',
    h1: 'Roc-N-Soc Drum Thrones & Backrests',
    intro: 'Roc-N-Soc makes drum thrones for long practice and long shows. Choose the seat shape first, then the base, then the colour.',
    sections: [
      {
        heading: 'Which Roc-N-Soc drum throne should you choose?',
        paragraphs: [
          'Start with the seat. The original seat is shaped like a saddle, with room at the front for your legs to move. The round seat is simple, and you can sit on it from any side. Then choose the base. A screw post stays at one height, while a gas lift moves up and down quickly.',
          'A Roc-N-Soc manual spindle model has the screw post, such as the [original black](/shop/drums-percussion/roc-n-soc-drum-throne-manual-spindle-w-original-black-seat-msok/) or the one with a [Roc-N-Soc round seat](/shop/drums-percussion/roc-n-soc-drum-throne-manual-spindle-w-round-black-seat-msrk/). The Roc-N-Soc Nitro drum throne uses the gas lift, such as the [Nitro Rider in black](/shop/drums-percussion/roc-n-soc-drum-throne-nitro-rider-w-original-black-seat-nrok/).',
        ],
      },
      {
        heading: 'How high should your drum throne be?',
        paragraphs: [
          'Sit with your feet flat on the pedals. Your hips should be a little higher than your knees, and your back should feel straight and relaxed. If your thighs point up, raise the seat. If you have to reach for the pedals, lower it. Set the height first, then move the drums to suit you.',
          'Shorter players can look at the [short base model](/shop/drums-percussion/roc-n-soc-drum-throne-manual-spindle-w-round-black-top-short-base-mssrk/). A comfortable drum throne is one you forget about while you play, so give yourself a week to adjust to a new height.',
        ],
      },
    ],
    faq: [
      { q: 'Can I get a Roc-N-Soc drum throne with back support?', a: 'Yes. Add a [Roc-N-Soc backrest](/shop/drums-percussion/roc-n-soc-drum-throne-backrest-kit-black/) kit. It also comes in [red](/shop/drums-percussion/roc-n-soc-drum-throne-backrest-kit-red/) and [blue](/shop/drums-percussion/roc-n-soc-drum-throne-backrest-kit-blue/).' },
      { q: 'Are gas lift drum thrones strong enough for heavy players?', a: 'Check the weight limit for the model before you buy, or [ask us](/contact/) and we will confirm it with the supplier.' },
      { q: 'Can I order a Roc-N-Soc drum throne Australia-wide?', a: 'Yes. We ship across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
      { q: 'Which colours can I choose?', a: 'Black, blue, red, green and tan are listed for most seats, and the Nitro Rider also comes in [grey](/shop/drums-percussion/roc-n-soc-nitro-rider-throne-w-original-grey-seat-rns-nr-o-g/).' },
    ],
  },

  'solid-state-logic': {
    title: 'Solid State Logic Audio Interface & Mixers',
    description: 'Compare every Solid State Logic audio interface, from SSL 1 to SSL 18, with mixers, 500 series modules and channel strips. AUD inc. GST.',
    h1: 'Solid State Logic Audio Interfaces & Mixers',
    intro: 'Choose a Solid State Logic audio interface by the number of microphones you record at once, then look at mixers and outboard gear.',
    sections: [
      {
        heading: 'Which Solid State Logic audio interface do you need?',
        paragraphs: [
          'Count how many microphones you will record at the same time. One is enough for vocals or guitar. Two lets you record both together, or a stereo pair. For drums or a full band, you need eight inputs or more. Also check the headphone outputs if you record other people.',
          'The [SSL 1](/shop/music-audio/solid-state-logic-ssl-ssl-1-audio-interface/) is the smallest. The [Solid State Logic 2 MkII](/shop/music-audio/solid-state-logic-ssl-ssl-2-mkii-audio-interface/) is the usual home studio choice. The [Solid State Logic 12](/shop/music-audio/solid-state-logic-ssl-ssl-12-usb-audio-interface/) has four microphone inputs, and the [Solid State Logic 18](/shop/music-audio/solid-state-logic-ssl-ssl-18-audio-interface/) has eight.',
        ],
      },
      {
        heading: 'Do you need a mixer or outboard gear?',
        paragraphs: [
          'You do not need either to make a good recording. A mixer helps if you use many synths or like to work with your hands. Outboard gear adds analogue colour and lets you shape the sound on the way in. Buy a good microphone and treat your room first, because both make a bigger difference.',
          'The [SiX](/shop/music-audio/solid-state-logic-ssl-six-ultimate-desktop-mixer/) is a small Solid State Logic mixer for the desk. The [BiG SiX](/shop/music-audio/solid-state-logic-ssl-big-six-advanced-digital-mixing-console/) is a larger Solid State Logic mixing console with USB. For a Solid State Logic channel strip, see the [Revival 4000](/shop/music-audio/solid-state-logic-ssl-revival-4000-channel-strip/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I add inputs to a Solid State Logic audio interface?', a: 'The SSL 12 and SSL 18 have an ADAT input, so you can add a preamp with a digital output later. Check the channel count at your sample rate.' },
      { q: 'Is there a Solid State Logic bus compressor for a rack?', a: 'Yes. The [Bus+](/shop/music-audio/solid-state-logic-ssl-bus-2-ch-bus-compressor-and-dynamic-equaliser/) is a rack unit. The [G-Comp](/shop/music-audio/solid-state-logic-ssl-gcomp-v3-500-series-stereo-bus-compressor-module/) fits a 500 series frame.' },
      { q: 'What do Solid State Logic 500 series modules need?', a: 'They need a powered 500 series rack. You can then add a preamp like the [VHD](/shop/music-audio/solid-state-logic-ssl-vhd-500-series-microphone-preamp/) or the [E-Dyn](/shop/music-audio/solid-state-logic-ssl-e-dyn-v2-500-series-dynamics-module/).' },
      { q: 'Which SSL suits online meetings?', a: 'The [Connex](/shop/music-audio/solid-state-logic-ssl-connex-usb-quad-capsule-array-microphone/) is a USB microphone made for calls and group meetings.' },
    ],
  },

  'tone-king': {
    title: 'Tone King Imperial Amp, Gremlin & Falcon',
    description: 'Compare the Tone King Imperial amp with the Royalist, Falcon Grande and Gremlin, plus cabinets and Ironman attenuators. AUD inc. GST.',
    h1: 'Tone King Imperial Amps, Cabs & Attenuators',
    intro: 'The Tone King Imperial amp is the one most players ask about. The Royalist, Falcon Grande and Gremlin cover other sounds and room sizes.',
    sections: [
      {
        heading: 'Is a Tone King Imperial amp the right choice?',
        paragraphs: [
          'It suits players who want a clear, warm clean channel and a second channel that breaks up in a vintage way. It has enough power for most stages, with built-in control to bring the volume down. If you play only at home, a five-watt amp is cheaper. If you want British-style crunch, look at the Royalist.',
          'The Tone King Imperial combo comes in [black](/shop/amps-effects/tone-king-imperial-mkii-1x12in-guitar-amp-combo-black/), [cream](/shop/amps-effects/tone-king-imperial-mkii-1x12in-guitar-amp-combo-cream/) and [turquoise](/shop/amps-effects/tone-king-imperial-mkii-1x12in-guitar-amp-combo-turquoise/). The [Tone King Imperial head](/shop/amps-effects/tone-king-imperial-mkii-guitar-amp-head-black/) lets you choose your own cabinet. All of these are the Mk2, also searched as the Tone King Imperial Mk2.',
        ],
      },
      {
        heading: 'How do the other Tone King amps compare?',
        paragraphs: [
          'The Gremlin is a five-watt amp for home and recording. The Falcon Grande sits in the middle, with more volume and simple controls. The Royalist is the 40-watt choice for players who like classic British sounds. Think about the loudest place you play, then choose the smallest amp that can handle it.',
          'See the [Tone King Gremlin combo](/shop/amps-effects/tone-king-gremlin-1x12in-guitar-amp-combo-black/), the [Tone King Gremlin head](/shop/amps-effects/tone-king-gremlin-5w-guitar-amp-head-black/), the [Tone King Falcon Grande](/shop/amps-effects/tone-king-falcon-grande-1x12in-guitar-amp-combo-black/) and the [Tone King Royalist](/shop/amps-effects/tone-king-royalist-mkiii-1x12in-guitar-amp-combo/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I play a Tone King Imperial amp quietly at home?', a: 'Yes. Use the built-in attenuation to lower the volume after the amp has done its work, so you keep more of the tone.' },
      { q: 'What does the Ironman II do?', a: 'It goes between an amp and its speaker to lower the volume. Choose the [full-size](/shop/amps-effects/tone-king-ironman-ii-amp-power-attenuator/) or the [Mini](/shop/amps-effects/tone-king-ironman-ii-mini-power-attenuator/), and match the ohms and watts to your amp.' },
      { q: 'Which Tone King Imperial cabinet matches my amp?', a: 'The 1x12 extension cabs come in [black](/shop/amps-effects/tone-king-imperial-1x12in-extension-cab-black/), [cream](/shop/amps-effects/tone-king-imperial-1x12in-extension-cab-cream/), [red](/shop/amps-effects/tone-king-imperial-1x12in-extension-cab-red/) and turquoise.' },
      { q: 'Can I run a valve amp without a speaker?', a: 'No. Always connect a speaker or a suitable load box first, or you can damage the amp.' },
    ],
  },

  asus: {
    title: 'ASUS Monitor & Laptop Range',
    description: 'Find an ASUS monitor for photo, video, gaming or office work, from ProArt to ROG, plus ProArt and ExpertBook laptops. AUD inc. GST.',
    h1: 'ASUS Monitors & Laptops',
    intro: 'Choose an ASUS monitor by the work you do: ProArt for photo and video, ROG and TUF for games, and Eye Care for everyday use.',
    sections: [
      {
        heading: 'Which ASUS monitor is best for editing?',
        paragraphs: [
          'For photo and video, colour accuracy matters more than speed. A 27-inch 4K screen is a good size for most desks and shows fine detail. Go to 32 inches if you grade video or keep many panels open. If your clients need HDR, check the brightness and contrast as well as the resolution.',
          'The [ProArt PA279CRV](/shop/computers/asus-proart-pa279crv-27in-4k-uhd-professional-ips-monitor/) is a good-value 4K ASUS 27 inch monitor. The [PA27JCV](/shop/computers/asus-proart-pa27jcv-27in-5k-60hz-5ms-ips-monitor/) is 5K. For HDR work, look at the 32-inch [ASUS ProArt Display PA32UCDM](/shop/computers/asus-proart-pa32ucdm-31-5in-4k-uhd-240hz-calman-ready-qd-oled-monitor-w-96w-usb/).',
        ],
      },
      {
        heading: 'Which ASUS monitor suits gaming or office work?',
        paragraphs: [
          'For games, look at the refresh rate. 120Hz already feels smooth, and 300Hz or more is for fast competitive games with a strong graphics card. For office work, comfort is more important, so choose a size you can read easily and a stand you can adjust. You do not need a gaming screen for email.',
          'The [ASUS ROG Strix XG27ACDNG](/shop/computers/asus-rog-strix-xg27acdng-26-5in-360hz-qhd-oled-gaming-monitor/) is an OLED screen. The [ASUS TUF Gaming VG27AQM5A](/shop/computers/asus-tuf-gaming-vg27aqm5a-27in-qhd-300hz-0-03ms-ips-gaming-monitor/) costs less. For daily use, the [VY279HGR](/shop/computers/asus-eye-care-vy279hgr-27in-fhd-120hz-ips-gaming-monitor/) is a low-cost ASUS PC monitor.',
        ],
      },
    ],
    faq: [
      { q: 'Is there an ASUS portable monitor for travel?', a: 'Yes. The [ProArt PA148CTV](/shop/computers/asus-proart-pa148ctv-14in-fhd-portable-usb-c-ips-touch-monitor/) is a 14-inch touch screen that connects by USB-C.' },
      { q: 'Which ASUS laptop is best for video editing?', a: 'The [ASUS ProArt P16](/shop/computers/asus-proart-p16-16in-120hz-4k-copilot-laptop-rai-9-hx-370-64gb-2tb-rtx5080-w11p/) is the strongest one here. The [ASUS Vivobook Pro 15](/shop/computers/asus-vivobook-pro-15-6in-oled-r7-5800h-8gb-512gb-ssd-rtx3050-4gb-laptop/) suits lighter edits.' },
      { q: 'What is the ASUS ExpertBook range for?', a: 'It is for business use. The [ExpertBook P5](/shop/computers/asus-expertbook-p5-14in-wqxga-laptop-with-u7-258v-32gb-1tb-ssd-w11p/) is a 14-inch model with 32GB of memory.' },
      { q: 'Do I need to calibrate an ASUS monitor?', a: 'ProArt screens are set at the factory, but colours move with time. For paid work, check your screen with a calibration tool every month or two.' },
    ],
  },

  crafter: {
    title: 'Crafter Guitars: Mino, Grand Mino & More',
    description: 'Shop Crafter guitars in small Mino, mid-size Grand Mino and full-size models, most with a pickup. Genuine Australian stock, AUD inc. GST.',
    h1: 'Crafter Guitars & Acoustic-Electrics',
    intro: 'Crafter guitars come in three main sizes: Mino, Grand Mino and full size. Choose the size first, then the wood you like.',
    sections: [
      {
        heading: 'Which Crafter guitars should you look at first?',
        paragraphs: [
          'Choose by how you play and where you keep the guitar. A small body is easy to hold on the couch and to carry on a trip. A mid-size body gives more sound but is still comfortable. A full-size body is louder and has more bass, so it suits strumming and singing. Try each size before you decide.',
          'The [Crafter Mino](/shop/guitars-basses/crafter-mino-mahogany-mini-acoustic-electric-guitar-w-gigbag-spruce-mahogany/) is the small one, and it comes with a gig bag. The [Crafter Grand Mino](/shop/guitars-basses/crafter-grand-mino-mahogany-mid-body-acoustic-electric-guitar-spruce-mahogany/) is the middle size. The [HD-250](/shop/guitars-basses/crafter-hd-250-dreadnought-acoustic-guitar/) is a full-size Crafter acoustic guitar and the lowest-priced model here.',
        ],
      },
      {
        heading: 'How do the different woods sound?',
        paragraphs: [
          'The wood on the back and sides changes the tone a little. Mahogany is warm and even. Rosewood has deeper lows and brighter highs. Walnut sits between them. Koa and macassar are often chosen for their looks as well as their sound. Body size makes a bigger difference than wood, so choose the size first.',
          'Compare the [Crafter Mino Koa](/shop/guitars-basses/crafter-mino-koa-mini-acoustic-electric-guitar-w-gigbag-spruce-acacia-koa/) with the [Crafter Mino Macassar](/shop/guitars-basses/crafter-mino-macassar-mini-acoustic-electric-guitar-w-gigbag-spruce-macassar-ebo/), or see the Grand Mino in [walnut](/shop/guitars-basses/crafter-grand-mino-walnut-mid-body-acoustic-electric-guitar-spruce-walnut/) and [rosewood](/shop/guitars-basses/crafter-grand-mino-mid-body-acoustic-electric-guitar-spruce-rosewood/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I plug Crafter guitars into an amp?', a: 'Most of them, yes. Models listed as acoustic-electric have a pickup. The HD-250 is acoustic only, so you would need a microphone on stage.' },
      { q: 'Is the Mino a good Crafter travel guitar?', a: 'Yes. It has a small body and comes with a gig bag. Ask your airline about cabin size limits before you book a flight.' },
      { q: 'Which models come with a hard case?', a: 'The [STG G-20ce](/shop/guitars-basses/crafter-stg-g-20ce-acoustic-electric-guitar-w-mammoth-case-solid-engelmann-spruc/) and the [SR G-1000ce](/shop/guitars-basses/crafter-sr-g-1000ce-acoustic-electric-guitar-w-case-spruce-rosewood/) both include a case.' },
      { q: 'Do you deliver Crafter guitars Australia-wide?', a: 'Yes. We ship across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  idx: {
    title: 'IDX Battery Range: V-Mount & B-Mount',
    description: 'Compare every IDX battery for camera and lighting, from 95Wh CUE to 193Wh DUO and B-Mount packs, plus chargers and plates. AUD inc. GST.',
    h1: 'IDX Battery Packs, Chargers & Plates',
    intro: 'Pick an IDX battery by the power your camera draws and how long you need to film. Then add a charger that keeps up with your day.',
    sections: [
      {
        heading: 'Which IDX battery size do you need?',
        paragraphs: [
          'Add up the watts used by your camera, monitor and other gear. Then divide the battery size in watt-hours by that number to get a rough run time in hours. A 98Wh pack on a 30-watt rig lasts about three hours. Allow a little less in cold weather, and carry a spare on long days.',
          'The [CUE-J98](/shop/outdoor-optics/idx-cue-j98-95wh-li-ion-v-mount-battery-with-1x-d-tap/) is the lowest-priced IDX V-Mount battery. The [DUO-C150P](/shop/outdoor-optics/idx-duo-c150p-145wh-high-load-li-ion-v-mount-battery-w-2x-d-tap-and-usb-pd/) adds USB power. The [IDX DUO-C198P](/shop/outdoor-optics/idx-duo-c198p-193wh-high-load-li-ion-v-mount-battery/) is a bigger V-Mount battery for longer shoots.',
        ],
      },
      {
        heading: 'Should you choose a small or full-size battery?',
        paragraphs: [
          'A small battery is best on a gimbal or a handheld rig, where every gram counts. A full-size battery usually costs less for the power you get, and it helps balance a shoulder camera. Check the maximum load as well as the size, because some lights need more power than a small pack can give.',
          'For a mini V-Mount battery, see the [imicro-98P](/shop/video/idx-system-technology-imicro-98p-97wh-high-load-lithium-ion-mini-v-mount-battery/) or the [imicro-150P](/shop/video/idx-system-technology-imicro-150p-145wh-high-load-lithium-ion-mini-v-mount-batte/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I take an IDX battery on a plane?', a: 'Batteries up to 100Wh are normally allowed in the cabin. From 100Wh to 160Wh you usually need airline approval, and larger ones are not allowed. Always ask your airline first.' },
      { q: 'Which IDX battery charger should I buy?', a: 'The [VL-2X](/shop/video/idx-system-technology-vl-2x-2-channel-v-mount-charger-and-power-supply/) charges two packs. For a busy crew, a four-bay V-Mount battery charger like the [VL-4Se](/shop/video/idx-system-technology-vl-4se-endura-4-channel-lithium-ion-battery-charger-v-moun/) saves time.' },
      { q: 'Do I need a V-Mount battery plate?', a: 'Yes, if your camera has no V-Mount. The [P-V2 plate](/shop/video/idx-p-v2-endura-v-mount-plate-w-2-pin-d-tap-dc-out-and-digi-view/) holds the battery and gives you power outputs.' },
      { q: 'Which cameras use B-Mount?', a: 'Some newer cinema cameras and lights that need higher voltage. See the [CINEPOWER 160B](/shop/video/idx-cinepower-hv-160b-28-7v-153wh-b-mount-battery/), and check your camera manual first.' },
    ],
  },

  'm-audio': {
    title: 'M-Audio Interface, Keyboard & Monitors',
    description: 'Find an M-Audio interface, MIDI keyboard or studio monitor for home recording, from M-Track Solo to AIR 192|14. Genuine stock, AUD inc. GST.',
    h1: 'M-Audio Interfaces, Keyboards & Monitors',
    intro: 'An M-Audio interface, a keyboard and a pair of speakers can make a complete home studio. Start with the part you will use every day.',
    sections: [
      {
        heading: 'Which M-Audio interface should you buy?',
        paragraphs: [
          'Count the microphones and instruments you will record at the same time. One microphone input is enough for a singer or a podcaster. Two inputs let you record a voice and a guitar together. If you record a band or use hardware synths, choose a model with more inputs, so you do not need to upgrade in a year.',
          'The [M-Audio M-Track Solo](/shop/music-audio/m-audio-m-track-solo-usb-audio-interface/) is the lowest-priced choice. The [M-Audio M-Track Duo](/shop/music-audio/m-audio-m-track-duo-usb-audio-interface/) has two microphone inputs. The [M-Audio AIR 192-4](/shop/music-audio/m-audio-air-192-4-usb-audio-interface/) is a step up, and the [AIR 192-14](/shop/music-audio/m-audio-air-192-14-usb-audio-interface/) has the most connections.',
        ],
      },
      {
        heading: 'Which M-Audio keyboard suits your music?',
        paragraphs: [
          'For simple note entry, choose a plain keyboard with full-size keys. For beats and live control, choose one with pads and knobs. If you play piano, look for 88 weighted keys, because they feel closer to a real piano. Check your desk width before you buy, since 61 keys is already close to a metre wide.',
          'The [M-Audio Keystation 49 MK3](/shop/keys-synths/m-audio-keystation-49-mk3-usb-controller-keyboard/) is a simple M-Audio MIDI keyboard. The [Oxygen Pro 49](/shop/keys-synths/m-audio-oxygen-pro-49-49-note-usb-controller-keyboard/) adds pads and faders. The [M-Audio Hammer 88](/shop/keys-synths/m-audio-hammer-88-usb-midi-keyboard-controller/) has weighted keys.',
        ],
      },
    ],
    faq: [
      { q: 'Does an M-Audio interface work with Mac and Windows?', a: 'Yes, in most cases. Check the listing for your model, and download the latest driver from M-Audio if you use Windows.' },
      { q: 'Are the M-Audio BX5 monitors sold in pairs?', a: 'The [BX5 D3](/shop/music-audio/m-audio-bx5-d3-5in-studio-monitor-single/) is sold as one speaker, so order two for stereo. The [BX4 D3](/shop/music-audio/m-audio-bx4-d3-4-5in-multimedia-reference-monitors-pair/) is a pair.' },
      { q: 'Is there a kit with everything for vocals?', a: 'Yes. The [AIR 192-4 Vocal Studio Pro](/shop/music-audio/m-audio-air-192-4-usb-vocal-studio-pro-package/) is a package made for recording voice.' },
      { q: 'Which model is best for streaming games?', a: 'The [M-Game Solo](/shop/music-audio/m-audio-m-game-solo-usb-streaming-interface-mixer/) is a mixer and interface made for streamers.' },
    ],
  },

  magewell: {
    title: 'Magewell Capture Card & NDI Converters',
    description: 'Choose a Magewell capture card for HDMI or SDI, or a Pro Convert box for NDI video over your network. Genuine Australian stock, AUD inc. GST.',
    h1: 'Magewell Capture Card & NDI Converter Range',
    intro: 'A Magewell capture card brings a camera into your computer by USB. Pro Convert boxes send video over your network instead.',
    sections: [
      {
        heading: 'Which Magewell capture card do you need?',
        paragraphs: [
          'Look at the output on your camera first. Most small cameras use HDMI, while broadcast cameras use SDI. Then look at the resolution you will really stream or record. HD is enough for most live streams and meetings. Choose 4K only if your camera, computer and software can all handle it from start to finish.',
          'For Magewell HDMI to USB, see the [USB Capture HDMI Gen 2](/shop/streaming-podcasting/magewell-usb-capture-hdmi-gen-2/). For Magewell SDI capture, see the [USB Capture SDI Gen 2](/shop/streaming-podcasting/magewell-usb-capture-sdi-gen-2/). The [USB Capture HDMI 4K Plus](/shop/streaming-podcasting/magewell-usb-capture-hdmi-4k-plus/) is a Magewell 4K capture card that sits outside the computer.',
        ],
      },
      {
        heading: 'When is NDI better than a USB cable?',
        paragraphs: [
          'NDI sends video over your normal network, so one camera can reach many computers. That helps in a church, a school or an office with several rooms. USB is simpler and costs less if the camera is close to the computer. For NDI you need a good wired network, because Wi-Fi can drop frames at busy times.',
          'Magewell Pro Convert boxes work in both directions. A Magewell NDI encoder like the [HDMI Plus](/shop/audio-visual/magewell-pro-convert-hdmi-plus/) puts a camera on the network. For Magewell NDI to HDMI, use the [NDI to HDMI converter](/shop/audio-visual/magewell-pro-convert-for-ndi-to-hdmi/) at the screen.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Magewell capture card need a driver?', a: 'The USB Capture range uses the standard drivers already in Windows, Mac and Linux, so it works like a webcam in most video programs.' },
      { q: 'Can one device capture HDMI and USB together?', a: 'Yes. The [USB Fusion](/shop/streaming-podcasting/magewell-usb-fusion-hdmi-and-usb-video-capture-device/) takes both and lets you combine them in one picture.' },
      { q: 'Which Magewell converter streams without a computer?', a: 'The [Ultra Encode HDMI](/shop/streaming-podcasting/magewell-ultra-encode-hdmi-universal-encoder/) can send a live stream straight from a camera to the internet.' },
      { q: 'Can I mount them in a rack?', a: 'Yes. There is a [1RU rack shelf](/shop/audio-visual/magewell-1ru-rackmount-shelf-for-19-rack-120mm/) for a tidy install.' },
    ],
  },

  'mano-percussion': {
    title: 'Mano Percussion Drum & Handpan Range',
    description: 'Shop the Mano Percussion drum range: steel tongue drums from 4.5 to 14 inch, handpans, a darbuka, guiro and glockenspiel. AUD inc. GST.',
    h1: 'Mano Percussion Drum & Handpan Range',
    intro: 'A Mano Percussion drum is easy to start on, because most are tuned so the notes sound good together. Choose by size and budget.',
    sections: [
      {
        heading: 'Which Mano Percussion drum suits a beginner?',
        paragraphs: [
          'A steel tongue drum is the easiest place to start. You tap the metal tongues with mallets or fingers, and there are no wrong notes to worry about. Small ones have a high, bright sound and suit children. Larger ones sound deeper and ring for longer, which suits relaxing music. Pick a size you can hold in your lap.',
          'The [4.5-inch drum](/shop/drums-percussion/mano-percussion-mpc34bl-4-5in-tongue-drum-blue/) is small and low in price. The [8-inch](/shop/drums-percussion/mano-percussion-mpc38bk-8in-tongue-drum-black/) is a good middle size. The [14-inch](/shop/drums-percussion/mano-percussion-mpc54bk-14in-tongue-drum-black/) has the deepest sound of the tongue drums.',
        ],
      },
      {
        heading: 'How is a handpan different from a tongue drum?',
        paragraphs: [
          'A handpan is larger and is played with your fingers and palms. The sound is softer and has more layers. Some people call it a percussion hang drum. It costs more, and it takes longer to learn a clean touch. A tongue drum is tougher, smaller and cheaper, so it is the safer first choice for most homes.',
          'Handpans include the [9-note gold](/shop/drums-percussion/mano-percussion-mpc69g-9-note-handpan-gold/), the [10-note purple](/shop/drums-percussion/mano-percussion-mpc55p-10-note-22in-handpan-purple/) and the [mandala blue](/shop/drums-percussion/mano-percussion-mpc70mbl-10-note-handpan-mandala-blue/). Each one is a melodic percussion hand drum, so check the scale before you buy a second one to play together.',
        ],
      },
    ],
    faq: [
      { q: 'Can I play a Mano Percussion drum outside?', a: 'Yes, on a dry day. Wipe it after you play and keep it away from salt air and rain, because the steel can rust.' },
      { q: 'Do you sell darbuka drums?', a: 'Yes. The [Mano darbuka](/shop/drums-percussion/mano-percussion-darbuka-w-bag/) comes with a bag.' },
      { q: 'Which hand percussion instruments suit a classroom?', a: 'The [glockenspiel](/shop/drums-percussion/mano-ax25s-glockenspiel-w-nickel-plated-bars/) teaches notes, and the [fish guiro](/shop/drums-percussion/mano-percussion-16in-fish-guiro/) is good for rhythm.' },
      { q: 'Do you ship Mano Percussion Australia-wide?', a: 'Yes. Small items ship well by post. See [shipping](/shipping/) for costs and delivery times to your area.' },
    ],
  },

  'pearl-flutes': {
    title: 'Pearl Flutes: Student to Professional',
    description: 'Compare Pearl flutes for students, improving players and professionals, plus alto and bass flutes and piccolos. Genuine stock, AUD inc. GST.',
    h1: 'Pearl Flutes & Piccolos',
    intro: 'Pearl flutes cover every stage, from a first school flute to handmade models. Begin with your level, then look at the key options.',
    sections: [
      {
        heading: 'Which Pearl flutes are best for students?',
        paragraphs: [
          'For a beginner, choose closed holes and a silver-plated body. It is easier to get a clear sound, and it costs less to repair. A child with short arms may need a curved head joint for the first few years. For a student who already plays well, a better head joint is the upgrade that makes the most difference.',
          'The [P500](/shop/brass-woodwind/pearl-p500-student-flute-silver-plate/) is the lowest-priced model here. The [Pearl Flute 505](/shop/brass-woodwind/pearl-student-flute-p505e1r-p505-e1r/) is a popular step, and it also comes with a [curved head joint](/shop/brass-woodwind/pearl-student-flute-p505eus-with-curved-head-joint-package-p-505eus/). The [Pearl 525 flute](/shop/brass-woodwind/pearl-student-flute-pf525ef-forza-pf-525e-f/) has the Forza head joint.',
        ],
      },
      {
        heading: 'When should you move to a better flute?',
        paragraphs: [
          'Move up when your teacher says the flute is holding you back, often around the middle grades. Open holes help with some modern playing, but they are harder at first. A solid silver head joint gives a richer sound. Always play a few flutes side by side, because the right one depends on how you blow.',
          'The [Pearl 665 flute](/shop/brass-woodwind/pearl-intermediate-flute-pf-665e-quantz-closed-holes-pf-665e/) is an intermediate choice, also sold with [open holes](/shop/brass-woodwind/pearl-intermediate-flute-pf-665re-quantz-open-holes/). The [Pearl Dolce flute](/shop/brass-woodwind/pearl-dolce-handmade-series-695rbef-flute-w-forza-headjoint/) is handmade. The [Pearl 795 flute](/shop/brass-woodwind/pearl-professional-flute-p795rbef-elegante-p795-rbef/) is from the Elegante series.',
        ],
      },
    ],
    faq: [
      { q: 'Do you have a Pearl alto flute?', a: 'Yes, with a [straight](/shop/brass-woodwind/pearl-201s-alto-flute-w-straight-headjoint-pfa201s/) or a [curved](/shop/brass-woodwind/pearl-201u-alto-flute-w-curved-head-pfa201u/) head joint. The curved one is easier to reach.' },
      { q: 'Is there a Pearl bass flute?', a: 'Yes. The [PFB-305](/shop/brass-woodwind/pearl-bass-flute-with-curved-head-silver-plated-pfb305/) has a curved head and a silver-plated finish.' },
      { q: 'What do the letters in Pearl flutes model names mean?', a: 'As a guide, E means a split E key, R means open holes and B means a low B foot. Check the listing or ask us before you order.' },
      { q: 'Can I order Pearl flutes Australia-wide?', a: 'Yes. We ship across Australia. Have a teacher or repairer check any new flute within the first few weeks.' },
    ],
  },

  rockn: {
    title: 'Rockn BNC Connector Cables for SDI Video',
    description: 'Buy Rockn BNC connector cables for 3G and 12G SDI video, from 30cm to 100m, plus a clapboard and boom pole holder. AUD inc. GST.',
    h1: 'Rockn BNC Connector Cables & Set Accessories',
    intro: 'Rockn makes BNC connector cables for cameras, monitors and switchers. Choose the speed your video needs, then the shortest length that works.',
    sections: [
      {
        heading: 'Which Rockn BNC connector cables do you need?',
        paragraphs: [
          'Match the cable to your video signal. 3G-SDI carries full HD at up to 60 frames per second, which covers most live events. 12G-SDI carries 4K at the same frame rates through one cable. A 12G cable also works for HD, so it is the safer choice if you plan to move to 4K later.',
          'For HD, start with the [3G 1m](/shop/cables-connectors/rockn-3g-sdi-bnc-to-bnc-video-cable-1m/) or the [3G 5m](/shop/cables-connectors/rockn-3g-sdi-bnc-to-bnc-video-cable-5m/). For 4K, see the [12G 1m](/shop/cables-connectors/rockn-12g-sdi-bnc-to-bnc-video-cable-1m/) or the [12G 10m](/shop/cables-connectors/rockn-12g-sdi-bnc-to-bnc-video-cable-10m/). The slim [30cm BNC video cable](/shop/cables-connectors/rockn-ultra-slim-3g-sdi-bnc-cable-30cm/) is neat on a camera rig.',
        ],
      },
      {
        heading: 'How long can an SDI cable run?',
        paragraphs: [
          'It depends on the signal and the cable. HD can travel a long way on good cable, while 4K over 12G-SDI drops off much sooner. If you see sparkles or a black screen, the run may be too long. Test the full length with your own camera and monitor before the day of the shoot, and carry a spare.',
          'Long video cables include the [3G 50m](/shop/cables-connectors/rockn-3g-sdi-bnc-to-bnc-video-cable-50m/) and [3G 100m](/shop/cables-connectors/rockn-3g-sdi-bnc-to-bnc-video-cable-100m/). For 4K, there is a [12G 30m](/shop/cables-connectors/rockn-12g-sdi-bnc-to-bnc-video-cable-30m/) and a [12G 50m](/shop/cables-connectors/rockn-12g-sdi-bnc-to-bnc-video-cable-50m/). Check that your gear supports the distance.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use BNC connector cables for antennas?', a: 'These are 75-ohm SDI cables for video. Most wireless microphone antennas need 50-ohm cable, so do not mix them.' },
      { q: 'How do I look after a coaxial cable BNC connector?', a: 'Twist to lock and unlock it, and never pull on the cable. Coil each video cable loosely, because tight bends can damage the core.' },
      { q: 'What can I mount on a camera with hot shoe?', a: 'The [hot shoe adapter](/shop/cables-connectors/rockn-hot-shoe-to-1-4in-20-male-post-adapter/) gives you a 1/4-inch thread for a small light, microphone or monitor.' },
      { q: 'Do you have other Rockn gear for a film set?', a: 'Yes. There is a [colour clapboard](/shop/video/rockn-colour-clapboard-slate-with-pen/) with a pen and a [boom pole holder](/shop/video/rockn-boompole-holder-cradle-mount-support/).' },
    ],
  },

  'worlds-best-cables': {
    title: 'Worlds Best Cables: Balanced XLR Leads',
    description: 'Shop Worlds Best Cables balanced XLR leads with Canare L-4E6S or Pro Quad cable and Amphenol plugs, from 15cm to 30.5m. AUD inc. GST.',
    h1: 'Worlds Best Cables Balanced XLR Leads',
    intro: 'Worlds Best Cables makes balanced XLR leads in many lengths. Choose the length first, then the type of cable inside.',
    sections: [
      {
        heading: 'Which Worlds Best Cables XLR lead should you choose?',
        paragraphs: [
          'Measure the path the cable will take, not the straight line, and add a little slack. Very short leads are for racks, patch bays and camera rigs. Three metres suits a desk or a home studio. Six metres or more suits a stage. A lead that is far too long gets tangled and is more likely to be stepped on.',
          'For a rack, see the [Pro Quad 30cm](/shop/cables-connectors/worlds-best-cables-pro-quad-balanced-xlr-cable-with-amphenol-xlr-connectors-30cm/). For a desk, there is the [Canare 3m](/shop/cables-connectors/worlds-best-cables-canare-l-4e6s-balanced-xlr-cable-with-amphenol-xlr-connectors-3m/). For a stage, look at the [Pro Quad 9.1m](/shop/cables-connectors/worlds-best-cables-pro-quad-balanced-xlr-cable-with-amphenol-xlr-connectors-9-1m/).',
        ],
      },
      {
        heading: 'What is the difference between Canare and Pro Quad?',
        paragraphs: [
          'Both use four wires inside instead of two. This design, called star quad, helps to reject hum from power cables and lights. Canare L-4E6S is a well-known Japanese cable used in studios and broadcast. Pro Quad is the other choice in the same range. In normal use, both do the same job, so choose by length and price.',
          'A Canare XLR cable comes in lengths like [1.2m](/shop/cables-connectors/worlds-best-cables-canare-l-4e6s-balanced-xlr-cable-with-amphenol-xlr-connector-1-2m/) and [6.1m](/shop/cables-connectors/worlds-best-cables-canare-l-4e6s-balanced-xlr-cable-with-amphenol-xlr-connectors-6-1m/). The longest Canare cable here is [15.2m](/shop/cables-connectors/worlds-best-cables-canare-l-4e6s-balanced-xlr-cable-with-amphenol-xlr-connectors-15-2m/). Pro Quad goes up to [30.5m](/shop/cables-connectors/worlds-best-cables-pro-quad-balanced-xlr-cable-with-amphenol-xlr-connectorss-30-5m/).',
        ],
      },
    ],
    faq: [
      { q: 'Can Worlds Best Cables leads carry phantom power?', a: 'Yes. A balanced XLR cable carries 48V phantom power to a condenser microphone. Turn the power off before you plug or unplug it.' },
      { q: 'Can I use them for studio monitors?', a: 'Yes, if your interface and your speakers both have XLR sockets. Buy two leads of the same length for a tidy setup.' },
      { q: 'Are these leads right for DMX lights?', a: 'No. DMX needs 110-ohm cable. A microphone lead may work over a short distance, but it can cause flicker.' },
      { q: 'Do you ship Canare cable Australia-wide?', a: 'Yes. We ship across Australia, and you can mix several lengths in one order. See [shipping](/shipping/).' },
    ],
  },

  yanagisawa: {
    title: 'Yanagisawa Saxophone Range: Alto to Baritone',
    description: 'Compare the Yanagisawa saxophone range in alto, tenor, soprano and baritone, in brass, bronze and silver. Genuine stock, AUD inc. GST.',
    h1: 'Yanagisawa Saxophones',
    intro: 'A Yanagisawa saxophone is a long-term choice for serious players. Start with the voice you play, then compare the series and the metal.',
    sections: [
      {
        heading: 'Which Yanagisawa saxophone series should you choose?',
        paragraphs: [
          'The number in the name tells you the series. WO1 and WO2 are the standard professional models. WO10 and WO20 are the Elite models, with a heavier build and extra details. An odd-looking name with a 3 in front means some parts are solid silver. Start with a WO1, then ask if the others give you something you can hear.',
          'The [Yanagisawa AWO1](/shop/brass-woodwind/yanagisawa-awo1-professional-alto-sax-a-wo1/) is the starting point for alto. The [Yanagisawa AWO10](/shop/brass-woodwind/yanagisawa-awo10-professional-alto-sax-a-wo10/) is the Elite version. For a Yanagisawa tenor sax, compare the [TWO1](/shop/brass-woodwind/yanagisawa-two1-professional-tenor-sax-t-wo1/) with the [TWO10](/shop/brass-woodwind/yanagisawa-two10-professional-tenor-saxophone-t-w010/).',
        ],
      },
      {
        heading: 'How do brass, bronze and silver compare?',
        paragraphs: [
          'Brass is bright and quick to respond, so it suits most styles. Bronze has more copper, and many players hear a warmer, darker sound. Silver feels heavier and can sound broad and rich. Your mouthpiece and reed change the sound more than the metal does, so test every horn with the setup you use now.',
          'In bronze, there is the [AWO2](/shop/brass-woodwind/yanagisawa-awo2-bronze-professional-alto-sax-a-wo2/) Yanagisawa alto saxophone and the [TWO2](/shop/brass-woodwind/yanagisawa-two2-bronze-professional-tenor-sax-t-wo2/). In silver, see the [AWO37](/shop/brass-woodwind/yanagisawa-awo37-solid-silver-alto-sax-a-wo37/) and the [TWO37](/shop/brass-woodwind/yanagisawa-two37-professional-tenor-sax/) Yanagisawa tenor saxophone.',
        ],
      },
    ],
    faq: [
      { q: 'Is a Yanagisawa saxophone good for a beginner?', a: 'It will play very well, but most beginners start on a student model. A Yanagisawa makes sense when you play often and plan to keep it for years.' },
      { q: 'Do you have a Yanagisawa soprano saxophone?', a: 'Yes. The [SWO1](/shop/brass-woodwind/yanagisawa-swo1-professional-soprano-sax-swo1/) is straight, and the [SCWO10](/shop/brass-woodwind/yanagisawa-scwo10-professional-soprano-sax-scwo10/) is curved.' },
      { q: 'Which Yanagisawa baritone saxophone can I order?', a: 'The [BWO1](/shop/brass-woodwind/yanagisawa-bwo1-professional-baritone-sax-bwo1/) is brass and the [BWO2](/shop/brass-woodwind/yanagisawa-bwo2-bronze-baritone-sax/) is bronze.' },
      { q: 'How often does it need a service?', a: 'Have it checked about once a year, or sooner if low notes become hard to play. Wipe it dry after each session.' },
    ],
  },

  bushnell: {
    title: 'Bushnell Australia: Binoculars & Trail Cams',
    description: 'Shop Bushnell Australia stock: binoculars, trail cameras, spotting scopes and night vision for wildlife and travel. AUD inc. GST.',
    h1: 'Bushnell Australia: Optics & Trail Cameras',
    intro: 'Find Bushnell Australia stock for bird watching, property checks and long-distance viewing. Choose by what you want to see and from how far.',
    sections: [
      {
        heading: 'Which Bushnell Australia product suits you?',
        paragraphs: [
          'For walks and travel, choose light binoculars that are easy to hold still. For birds in low light, a wider front lens helps. For animals far away, use a spotting scope on a tripod. To see what visits your property while you are not there, choose a trail camera. Think about weight, because heavy gear is often left at home.',
          'The [Bushnell 10x25 H2O](/shop/outdoor-optics/bushnell-h2o-10x25-waterproof-binoculars/) pair is small and waterproof. The [Prime 8x42](/shop/outdoor-optics/bushnell-prime-8x42-black-roof-prism-binoculars/) is a good all-round pair. The [Forge 8x42](/shop/outdoor-optics/bushnell-forge-8x42-terrain-roof-prism-binoculars/) is a higher-level choice of Bushnell binoculars.',
        ],
      },
      {
        heading: 'How do you choose a trail camera?',
        paragraphs: [
          'First decide how you want to get your photos. A normal trail camera saves them to a card that you collect. A cellular model sends them to your phone, but it needs mobile coverage and a data plan. Next, look at the flash. A no-glow flash is harder for people and animals to notice at night.',
          'The [Prime L20](/shop/radio-security/bushnell-prime-l20-low-glow-20mp-trail-camera/) is a simple Bushnell trail camera. The [Core DS-4K](/shop/radio-security/bushnell-core-ds-4k-no-glow-trail-camera/) has a no-glow flash. The [CelluCORE Live](/shop/radio-security/bushnell-cellucore-live-cellular-trail-camera/) is a cellular model, so confirm that it works on your Australian network before you buy.',
        ],
      },
    ],
    faq: [
      { q: 'Which Bushnell spotting scope should I start with?', a: 'The [Bushnell Prime spotting scope](/shop/outdoor-optics/bushnell-prime-16-48x50-straight-spotting-scope/) is compact. The [Bushnell Forge spotting scope](/shop/outdoor-optics/bushnell-forge-20-60x80-angled-spotting-scope/) has a bigger lens for low light.' },
      { q: 'What is the Bushnell Equinox Z2 used for?', a: 'The [Equinox Z2](/shop/outdoor-optics/bushnell-equinox-z2-6x50-night-vision/) is a digital night vision viewer for watching animals after dark.' },
      { q: 'Are the Bushnell Match Pro ED binoculars easy to hold?', a: 'The [15x56 pair](/shop/outdoor-optics/bushnell-match-pro-ed-15x56-binoculars/) is strong and heavy, so use a tripod for long viewing.' },
      { q: 'Does Bushnell Australia stock include a warranty?', a: 'Yes. We sell genuine Australian stock with the maker’s local warranty. Keep your order email as proof of purchase.' },
    ],
  },

  'elgato-systems': {
    title: 'Elgato Streaming Kit: Decks, Mics & Cams',
    description: 'Build your Elgato streaming kit with Stream Deck, Wave microphones, Facecam, capture cards and prompters. Genuine stock, AUD inc. GST.',
    h1: 'Elgato Streaming Kit & Creator Gear',
    intro: 'You can build an Elgato streaming kit one piece at a time. Start with sound, then add a camera, controls and lighting for your background.',
    sections: [
      {
        heading: 'What should your first Elgato streaming kit include?',
        paragraphs: [
          'Start with a good microphone, because people leave a stream with bad sound sooner than one with a plain picture. Next, get a webcam or use a camera you already own with a capture card. After that, add a Stream Deck so you can change scenes with one press. A prompter or green screen can come later.',
          'The [Elgato Wave 3 condenser microphone](/shop/streaming-podcasting/elgato-wave-3-premium-usb-condenser-microphone/) plugs in by USB. The [Facecam 4K](/shop/streaming-podcasting/elgato-facecam-4k-studio-webcam/) is a webcam for sharp video. The [Stream Deck Neo](/shop/streaming-podcasting/elgato-stream-deck-neo/) is a simple first controller.',
        ],
      },
      {
        heading: 'Which Stream Deck is right for you?',
        paragraphs: [
          'Count the actions you use in a normal session, such as scenes, mute, music and chat. Six to eight keys are enough for calls and simple streams. Fifteen keys suit most regular streamers. Thirty-two keys are for people who run many apps or shows. Folders let you store more actions, so you do not need a key for everything.',
          'The [Mini](/shop/streaming-podcasting/elgato-stream-deck-mini/) has six keys. The [Stream Deck +](/shop/streaming-podcasting/elgato-stream-deck-plus/) adds dials, and the [XL](/shop/streaming-podcasting/elgato-stream-deck-xl-customisable-control-platform/) is the large desktop model. To build into a desk, look at the Elgato Stream Deck [15 keys module](/shop/streaming-podcasting/elgato-stream-deck-module-15-keys/) or the Elgato Stream Deck [32 keys module](/shop/streaming-podcasting/elgato-stream-deck-module-32-keys/).',
        ],
      },
    ],
    faq: [
      { q: 'Which Elgato USB capture card should I buy?', a: 'For a camera, use the [Cam Link 4K](/shop/streaming-podcasting/elgato-cam-link-4k/). For a game console, use the [Game Capture 4K X](/shop/streaming-podcasting/elgato-game-capture-4k-x/). The [4K Pro](/shop/streaming-podcasting/elgato-game-capture-4k-pro/) fits inside a desktop computer.' },
      { q: 'Is the Elgato Wave Mic Arm LP better than a tall arm?', a: 'The [LP](/shop/streaming-podcasting/elgato-wave-mic-arm-lp/) sits low, so it stays out of your camera view. The [Pro arm](/shop/streaming-podcasting/elgato-wave-mic-arm-pro-black/) suits heavier microphones.' },
      { q: 'Do I need Elgato chroma key gear in my streaming kit?', a: 'Only if you want to replace your background. The [Green Screen XL](/shop/streaming-podcasting/elgato-green-screen-xl/) gives you a wide, even colour behind you.' },
      { q: 'Can I add a prompter to an Elgato streaming kit?', a: 'Yes. The [Prompter](/shop/streaming-podcasting/elgato-prompter-with-built-in-screen/) shows your script or chat in front of the lens, so you keep eye contact.' },
    ],
  },

  ludwig: {
    title: 'Ludwig Drum Kit, Snare & Hardware Range',
    description: 'Choose a Ludwig drum kit or snare, from Breakbeats and Classic Maple to Black Beauty and Supraphonic. Genuine stock, AUD inc. GST.',
    h1: 'Ludwig Drum Kits, Snares & Hardware',
    intro: 'Pick a Ludwig drum kit for the size of your shows, or add one of the well-known metal snares to a kit you already own.',
    sections: [
      {
        heading: 'Which Ludwig drum kit should you choose?',
        paragraphs: [
          'Think about where you play. A compact kit is easy to carry and fits on a small stage. A kit with a 20-inch bass drum suits jazz, soul and light rock. A 22-inch bass drum is the common choice for rock and studio work. A shell pack does not include cymbals or stands, so plan for those too.',
          'The [Ludwig Breakbeats](/shop/drums-percussion/ludwig-breakbeats-4pc-shell-pack-silver-sparkle/) is the compact choice. For Ludwig Classic Maple drums, see the [Downbeat with a 20-inch bass drum](/shop/drums-percussion/ludwig-classic-maple-downbeat-20in-3pc-shell-pack-white-abalone/) or the [Mod with a 22-inch bass drum](/shop/drums-percussion/ludwig-classic-maple-mod-22in-4pc-shell-pack-red-sparkle/).',
        ],
      },
      {
        heading: 'Which Ludwig snare is best for you?',
        paragraphs: [
          'Metal snares are bright, clear and easy to hear in a band. An aluminium shell is dry and works in almost any style. A brass shell is fuller and warmer. For size, five inches deep is quick and crisp, six and a half is the all-round choice, and eight gives a big, low sound for ballads and heavy rock.',
          'The [Ludwig Supraphonic snare](/shop/drums-percussion/ludwig-supraphonic-14in-x-5in-snare-drum-lm400/) is the studio classic. The [Ludwig Black Beauty snare drum](/shop/drums-percussion/ludwig-black-beauty-14in-x-6-5in-snare-drum-lb417/) has a black brass shell. The [Ludwig Black Beauty 14x8](/shop/drums-percussion/ludwig-black-beauty-14x8in-snare-drum-smooth-shell-lb408/) is the deep one, and the [Supralite](/shop/drums-percussion/ludwig-supralite-steel-14x5-5in-snare-drum-w-p88i-throw-off/) costs the least.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Ludwig drum kit come with cymbals?', a: 'No. The kits here are shell packs, which means drums only. You need stands, pedals, cymbals and a throne as well.' },
      { q: 'Which Ludwig bass drum pedal do you sell?', a: 'The [Atlas Standard](/shop/drums-percussion/ludwig-atlas-standard-bass-drum-pedal/) pedal. There is a matching [snare stand](/shop/drums-percussion/ludwig-atlas-standard-snare-stand/) and [boom stand](/shop/drums-percussion/ludwig-atlas-standard-boom-cymbal-stand/).' },
      { q: 'What do tube lugs change on a snare?', a: 'Mostly the look. They give the [Black Beauty](/shop/drums-percussion/ludwig-black-beauty-14in-x-6-5in-snare-drum-tube-lugs-lb417t/) a vintage style, with a small change in feel.' },
      { q: 'Can I order Ludwig drums Australia-wide?', a: 'Yes. We ship Ludwig drums Australia-wide. Large boxes can take longer, so see [shipping](/shipping/) first.' },
    ],
  },

  'synergy-amps': {
    title: 'Synergy Amps: Modules, Heads & Cabs',
    description: 'Shop Synergy Amps heads, SYN preamps and valve modules based on Friedman, Diezel, Bogner, ENGL and Fryette. AUD inc. GST.',
    h1: 'Synergy Amps, Preamps & Modules',
    intro: 'Synergy Amps let you change the sound of one rig by swapping a small valve module. Choose the base unit first, then your modules.',
    sections: [
      {
        heading: 'How do Synergy Amps work?',
        paragraphs: [
          'You buy a base unit, then slide in a preamp module. Each module has its own valves and two channels, and it copies the feel of a known amp. When you want a new sound, you swap the module and keep the rest of your gear. Modules are sold separately, so add at least one to your first order.',
          'The [Synergy Amps SYN-20IR](/shop/amps-effects/synergy-amps-syn-20ir-all-tube-20w-amp-head-for-synergy-modules/) is a 20-watt valve head. The [SYN-50](/shop/amps-effects/synergy-syn-50-amplifier-head-modules-not-included/) is the bigger Synergy amp head for louder stages. Both need a module to make a full sound.',
        ],
      },
      {
        heading: 'Which base unit suits your setup?',
        paragraphs: [
          'If you do not own an amp, choose a head and a cabinet. If you already have an amp you like, a tabletop preamp can feed its effects return. If you use a rack, choose the rack unit, which holds two modules at once. Think about how many sounds you need in one set before you decide.',
          'The [Synergy Amps SYN-1](/shop/amps-effects/synergy-syn-1-table-top-pre-amp-modules-not-included/) sits on a desk or pedalboard and takes one module. The [Synergy Amps SYN-2](/shop/amps-effects/synergy-syn-2-rackmount-pre-amp-modules-not-included/) holds two, so it suits a Synergy rack amp setup. Cabinets come as [1x12](/shop/amps-effects/synergy-1x12in-extension-cabinet/) or [2x12](/shop/amps-effects/synergy-2x12in-extension-cabinet/).',
        ],
      },
    ],
    faq: [
      { q: 'Which Synergy amp modules suit heavy music?', a: 'Look at the [Diezel VH4](/shop/amps-effects/synergy-diezel-vh4-2ch-tube-pre-amp-module/), the [Peavey 6505](/shop/amps-effects/synergy-peavey-6505-2ch-tube-preamp-module/) or the [Bogner Uberschall](/shop/amps-effects/synergy-bogner-uberschall-2ch-tube-pre-amp-module/).' },
      { q: 'Which module is best for clean and light drive?', a: 'The [B-MAN](/shop/amps-effects/synergy-bman-2ch-tube-pre-amp-module/) and the [Morgan AC](/shop/amps-effects/synergy-morgan-ac-2ch-tube-pre-amp-module/) start cleaner. The [Friedman BE-BB](/shop/amps-effects/synergy-friedman-be-bb-2ch-tube-pre-amp-module/) covers classic rock.' },
      { q: 'Can I switch channels with my feet?', a: 'Yes. The [SYN-R5](/shop/amps-effects/synergy-syn-r5-5-button-midi-footswitch/) is a five-button MIDI footswitch made for the range, so your hands stay on the guitar.' },
      { q: 'Can I order Synergy Amps Australia-wide?', a: 'Yes. We ship heads, cabinets and modules across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  'western-digital': {
    title: 'WD External Hard Drive, SSD & NAS Range',
    description: 'Choose a WD external hard drive for backups and media, from 1TB Elements to 24TB My Book, plus SSDs and Red Pro drives. AUD inc. GST.',
    h1: 'WD External Hard Drive & SSD Range',
    intro: 'The right WD external hard drive depends on how much you store and whether you carry it. Compare portable, desktop, SSD and NAS drives here.',
    sections: [
      {
        heading: 'Which WD external hard drive should you buy?',
        paragraphs: [
          'If you carry your files, choose a portable drive that takes power from the USB cable. If the drive stays on a desk, a larger desktop model gives you more space for each dollar, but it needs its own power plug. Work out how much you have today, then buy at least double, because photos and video grow quickly.',
          'A [WD Elements hard drive](/shop/computers/western-digital-wd-elements-se-2tb-portable-hard-drive-black/) is the simple portable choice. The [WD My Passport Ultra hard drive](/shop/computers/western-digital-wd-my-passport-ultra-4tb-usb-c-portable-hard-drive-silver/) uses USB-C. For a desk, see the [My Book 22TB](/shop/computers/western-digital-wd-my-book-22tb-usb-3-2-external-desktop-hard-drive-black/).',
        ],
      },
      {
        heading: 'Should you choose a hard drive or an SSD?',
        paragraphs: [
          'A hard drive is best for storing a lot at a low price. An SSD has no moving parts, so it is faster and handles bumps better. Edit from an SSD, then move finished jobs to a hard drive. Do not keep your only copy on one drive of any type, because every drive can fail in the end.',
          'The [My Passport 2TB SSD](/shop/computers/western-digital-wd-my-passport-2tb-usb-c-portable-ssd-gray/) is a Western Digital external SSD for travel. The [WD_BLACK P50](/shop/computers/western-digital-wd-black-p50-1tb-ssd-game-drive/) is made for games. The [WD Red NAS drive](/shop/computers/western-digital-wd-wd221kfgx-22tb-red-pro-3-5in-7200rpm-sata3-nas-hard-drive/) is a 22TB Red Pro for network storage.',
        ],
      },
    ],
    faq: [
      { q: 'Will a Western Digital external hard drive work on Mac and Windows?', a: 'Yes, but you may need to format it first. exFAT works on both. Formatting deletes everything on the drive, so do it before you copy any files.' },
      { q: 'How many photos fit on a Western Digital Passport 4TB?', a: 'At about 30MB for each RAW photo, the [4TB drive](/shop/computers/western-digital-wd-my-passport-4tb-usb-3-0-portable-hard-drive-black/) holds around 130,000 files. The Western Digital [My Passport 5TB](/shop/computers/western-digital-wd-my-passport-5tb-usb-3-0-portable-hard-drive-red/) holds more.' },
      { q: 'What does My Book Duo do?', a: 'It has two drives inside. The [16TB model](/shop/computers/western-digital-wd-my-book-duo-16tb-external-desktop-hard-drive/) can copy your files to both, which halves the space but protects you if one fails.' },
      { q: 'Is one WD external hard drive enough for backup?', a: 'No. Keep two copies on different drives, and store one of them in another place.' },
    ],
  },

  'artesia-pro': {
    title: 'Artesia Pro Piano, Keyboard & Drum Range',
    description: 'Compare every Artesia Pro piano, from portable 61-note models to weighted 88-note pianos, plus drum kits and stands. AUD inc. GST.',
    h1: 'Artesia Pro Pianos, Keyboards & Drum Kits',
    intro: 'An Artesia Pro piano is a lower-cost way to learn at home. Choose the number of keys first, then decide if you need weighted keys.',
    sections: [
      {
        heading: 'Which Artesia Pro piano should you start with?',
        paragraphs: [
          'For a young child or a small room, 61 keys are enough for the first year or two. For normal piano lessons, 88 keys are better, because you will not run out of notes. Weighted keys feel closer to a real piano and help build finger strength. If the piano must be packed away after use, choose a portable model.',
          'The [A-61](/shop/keys-synths/artesia-pro-a-61-bk-61-note-portable-digital-piano-black/) is small and easy to move. The [Artesia Pro Performer](/shop/keys-synths/artesia-pro-performer-bk-portable-digital-piano-black/) is a portable digital piano. The [Vivace Pro](/shop/keys-synths/artesia-vivace-pro-88-note-digital-piano-w-weighted-keys/) has 88 weighted keys for regular lessons.',
        ],
      },
      {
        heading: 'Do you need a portable or a home piano?',
        paragraphs: [
          'A portable piano can go on a stand, a desk or in the car. A home piano has its own cabinet and pedals, so it stays in one place and feels steadier. It also looks more like furniture. If you share a flat or move often, go portable. If it has a permanent spot, choose a cabinet model.',
          'For a home piano, see the [Harmony](/shop/keys-synths/artesia-pro-harmony-bk-digital-piano-matte-black/) or the [DP-3 with a bench](/shop/keys-synths/artesia-pro-dp-3-rw-digital-piano-w-bench-rosewood/). If you want rhythms to play along with, look at the [PE-88 arranger](/shop/keys-synths/artesia-pro-pe-88-bk-portable-arranger-piano/).',
        ],
      },
    ],
    faq: [
      { q: 'Is the Artesia Pro MA88 a full-size piano?', a: 'No. The [MA88](/shop/keys-synths/artesia-pro-ma88-touch-sensitive-61-note-keyboard/) is listed as a 61-note keyboard with touch-sensitive keys, even though its name says 88. It is the lowest-priced Artesia Pro keyboard here.' },
      { q: 'Which stand and bench go with an Artesia Pro piano?', a: 'Match the stand to your model. The [ST-1](/shop/keys-synths/artesia-pro-st-1-furniture-style-piano-stand-black/) is a furniture-style stand, and the [B12 bench](/shop/keys-synths/artesia-pro-b12bk-piano-bench-black/) comes in several colours.' },
      { q: 'Is the Artesia Pro A30 or the Artesia Pro A50 better for a beginner?', a: 'Both are Legacy electronic drum kits. The [A30](/shop/drums-percussion/artesia-pro-legacy-a30-electronic-drum-kit/) costs less, and the [A50](/shop/drums-percussion/artesia-pro-legacy-a50-electronic-drum-kit/) is the next model up.' },
      { q: 'Can I practise with headphones?', a: 'Yes. Digital pianos and electronic drums have a headphone socket. Check the plug size on your headphones, as you may need an adapter.' },
    ],
  },

  'cole-clark': {
    title: 'Cole Clark Guitars: Angel, Fat Lady & Studio',
    description: 'Shop Cole Clark guitars in Fat Lady, Angel, Studio and Thinline shapes, in blackwood, bunya and Queensland maple. AUD inc. GST.',
    h1: 'Cole Clark Guitars',
    intro: 'Cole Clark guitars are known for Australian timbers and a natural plugged-in sound. Choose the body shape first, then the series.',
    sections: [
      {
        heading: 'Which Cole Clark guitars suit your playing?',
        paragraphs: [
          'The Fat Lady is a dreadnought, so it is full and loud. It suits strumming and singing. The Angel is a grand auditorium shape with a smaller waist, so it is comfortable to sit with and clear for fingerpicking. A parlour guitar is smaller again. If you play on stage, choose a model with a pickup already fitted.',
          'The [Cole Clark Fat Lady 2](/shop/guitars-basses/cole-clark-ccfl2ec-bb-dreadnaught-acoustic-electric-guitar-w-case-bunya-blackwoo/) and the [Cole Clark Angel 2](/shop/guitars-basses/cole-clark-ccan2ec-bb-acoustic-electric-guitar-w-case-bunya-blackwood/) both pair bunya with blackwood and include a case. The [Studio Parlour](/shop/guitars-basses/cole-clark-sp1e-bm-studio-parlour-24-75in-scale-acoustic-bunya-qld-maple/) is the small one.',
        ],
      },
      {
        heading: 'How do the Studio, 2 and 3 series compare?',
        paragraphs: [
          'The Studio models cost the least and are a good first step. The 2 series is where most working players look, and these models come with a case. The 3 series costs more, with finer timber and extra detail. Play a Studio and a 2 series side by side if you can, then buy your favourite.',
          'The [Studio dreadnought in mahogany](/shop/guitars-basses/cole-clark-ccsfl1-mmah-studio-dreadnought-acoustic-guitar-mahogany/) is a simple Cole Clark acoustic guitar without a pickup. The [Cole Clark AN2EC in blackwood](/shop/guitars-basses/cole-clark-ccan2ec-blbl-acoustic-electric-guitar-w-case-blackwood/) is a 2 series model. The [Cole Clark Fat Lady 3](/shop/guitars-basses/cole-clark-ccfl3ec-blbl-acoustic-electric-guitar-w-case-blackwood/) is the higher grade.',
        ],
      },
    ],
    faq: [
      { q: 'Which Cole Clark dreadnought costs the least?', a: 'The Studio dreadnought in mahogany. For one with a pickup, see the [blackwood Studio](/shop/guitars-basses/cole-clark-ccsfl1ec-blbl-studio-dreadnought-acoustic-electric-guitar-blackwood/).' },
      { q: 'Do Cole Clark guitars come in left-handed?', a: 'Yes. There is a [left-handed Studio GA](/shop/guitars-basses/cole-clark-ccsan1ec-lh-blbl-studio-ga-acoustic-electric-guitar-blackwood-left-ha/) in blackwood.' },
      { q: 'Is there a 12-string model?', a: 'Yes. The [CCFL2E-12](/shop/guitars-basses/cole-clark-ccfl2e-12-blbl-12-string-acoustic-electric-w-case-blackwood/) is a 12-string with a pickup and a case, for a fuller, ringing sound.' },
      { q: 'Can I order Cole Clark guitars Australia-wide?', a: 'Yes. We ship across Australia. Keep any wooden guitar at a steady humidity, and never leave it in a hot car.' },
    ],
  },

  genelec: {
    title: 'Genelec Speakers: Studio Monitors & Subs',
    description: 'Compare Genelec speakers for studio and home, from the 8010A to SAM monitors and The Ones, plus matching subwoofers. AUD inc. GST.',
    h1: 'Genelec Speakers, Monitors & Subwoofers',
    intro: 'Genelec speakers are active, so the amplifier is built in. Choose by room size and listening distance, then decide if you want room correction.',
    sections: [
      {
        heading: 'Which Genelec speakers fit your room?',
        paragraphs: [
          'Measure how far you sit from the speakers. Under one metre, a three or four-inch model is enough. From one to one and a half metres, a five-inch model gives more bass and volume. For bigger rooms, go to six and a half inches or more. A large speaker in a tiny room often sounds worse, not better.',
          'The [Genelec 8010A](/shop/music-audio/genelec-8010a-3in-active-studio-monitor-single/) is the smallest. The [Genelec 8020D](/shop/music-audio/genelec-8020d-4in-active-studio-monitor-single/) suits a desk, and the [Genelec 8030C](/shop/music-audio/genelec-8030c-5in-active-studio-monitor-single/) is a common home studio size. Each one is sold as a single speaker, so order two for stereo.',
        ],
      },
      {
        heading: 'What do the SAM models add?',
        paragraphs: [
          'SAM models can measure your room and adjust themselves. You use a kit with a microphone, and the software sets the level, timing and tone for your seat. This helps in rooms that are not perfect. It does not replace basic room treatment, so still use some panels and keep the speakers away from corners.',
          'The [Genelec 8320A](/shop/music-audio/genelec-8320a-sam-4in-active-studio-monitor-single/) is the smallest SAM model. The [Genelec 8331A](/shop/music-audio/genelec-8331a-sam-3-way-active-monitor-single/) and [Genelec 8341A](/shop/music-audio/genelec-8341a-sam-3-way-active-monitor-single/) are three-way designs. You also need the [GLM kit](/shop/music-audio/genelec-glm3-software-reference-mic-kit/) to measure the room.',
        ],
      },
    ],
    faq: [
      { q: 'Are Genelec speakers sold in pairs?', a: 'No. The Genelec studio monitors here are listed as single speakers. Add two to your cart for a stereo pair.' },
      { q: 'Which Genelec subwoofer matches small monitors?', a: 'The [Genelec 7040A](/shop/music-audio/genelec-7040a-smart-active-6-5in-subwoofer/) is made for small systems. The [7350A](/shop/music-audio/genelec-7350a-sam-8in-studio-subwoofer/) works with SAM monitors.' },
      { q: 'Do I need a separate amplifier?', a: 'No. Every model has its own amplifier. You only need a balanced cable from your interface to each speaker, and a power point.' },
      { q: 'Can I use Genelec speakers for hi-fi or TV?', a: 'Yes. You need a source with a volume control, such as an interface or preamp. The [9320A controller](/shop/keys-synths/genelec-9320a-sam-reference-controller/) can manage SAM systems.' },
    ],
  },

  'lewitt-audio': {
    title: 'Lewitt Audio Microphones & Interfaces',
    description: 'Shop Lewitt Audio condenser, tube, drum and vocal microphones, plus CONNECT USB-C interfaces for home studios. AUD inc. GST.',
    h1: 'Lewitt Audio Microphones & Interfaces',
    intro: 'Lewitt Audio makes microphones for vocals, instruments and drums, and simple interfaces to record them. Start with what you record most.',
    sections: [
      {
        heading: 'Which Lewitt Audio microphone should you choose?',
        paragraphs: [
          'For vocals and voice at home, start with one condenser microphone and a pop filter. If you record many different things, choose a model with several pickup patterns, so it can work close, from both sides or for a whole room. If you want a warmer sound and have the budget, look at a tube model.',
          'The [Lewitt Audio LCT 240 PRO](/shop/music-audio/lewitt-lct-240-pro-cardioid-condenser-mic-black/) is the lowest-priced one, and there is a [set with a shock mount and filter](/shop/music-audio/lewitt-audio-lct-240-pro-vocal-set-inc-shockmount-filter/). The [LCT 440 PURE](/shop/music-audio/lewitt-lct-440-pure-large-diaphragm-condenser-mic/) is a large diaphragm condenser microphone. The [LCT 441 FLEX](/shop/music-audio/lewitt-lct-441-flex-multi-pattern-condenser-mic/) adds more patterns.',
        ],
      },
      {
        heading: 'What do you need to record drums?',
        paragraphs: [
          'You can get a good drum sound with four microphones: one for the kick, one for the snare and two above the kit. A full pack adds one for each tom, so you have more control later. You also need an interface or mixer with enough inputs. Count the microphones first, then check that your interface can take them all.',
          'The [Beatkit](/shop/music-audio/lewitt-beatkit-4pc-drum-microphone-pack/) has four microphones, and the [Beatkit Pro](/shop/music-audio/lewitt-beatkit-pro-7pc-drum-microphone-pack/) has seven. The [DTP 640 REX](/shop/music-audio/lewitt-dtp-640-rex-dual-condenser-dynamic-kick-mic/) is a kick drum microphone. For cymbals, see the [LCT 140 AIR pair](/shop/music-audio/lewitt-lct140-air-small-diaphragm-condenser-microphones-matched-pair/).',
        ],
      },
    ],
    faq: [
      { q: 'Which Lewitt Audio interface is right for me?', a: 'The [Lewitt CONNECT 2 audio interface](/shop/music-audio/lewitt-audio-connect2-audio-interface/) suits one person at a desk. The [Lewitt CONNECT 6 audio interface](/shop/music-audio/lewitt-audio-connect-6-dual-usb-c-audio-interface/) suits two people or two computers.' },
      { q: 'Do these microphones need phantom power?', a: 'Most condenser models need 48V, which nearly every interface has. Tube models use their own power supply.' },
      { q: 'Is there one for live singing?', a: 'Yes. The [MTP W950](/shop/music-audio/lewitt-mtp-w950-handheld-condenser-microphone/) is a handheld condenser for the stage.' },
      { q: 'What is special about the Lewitt RAY?', a: 'The [RAY](/shop/music-audio/lewitt-ray-intelligent-condenser-microphone/) senses how far away you are and adjusts the level, which helps if you move while you speak.' },
    ],
  },

  lg: {
    title: 'LG Monitor Range: 4K, Curved & Gaming',
    description: 'Find an LG monitor for work, editing or games: UltraFine 4K, UltraGear, curved ultrawide and business screens. Genuine stock, AUD inc. GST.',
    h1: 'LG Monitors & Laptops',
    intro: 'Choose an LG monitor by what you do most: detailed editing, fast games or long days with documents. Then pick the size for your desk.',
    sections: [
      {
        heading: 'Which LG monitor should you choose for work?',
        paragraphs: [
          'For documents and email, a 24-inch Full HD screen is enough, and it keeps the cost low. For photos, video and big spreadsheets, a 27 or 32-inch screen with more detail is easier on your eyes. If you use a laptop, look for USB-C, because one cable can carry the picture and charge the laptop at the same time.',
          'The [24BA650](/shop/computers/lg-24ba650-b-24in-fhd-100hz-ips-business-monitor-with-type-c-65w/) is an LG computer monitor with USB-C. The [27QN600](/shop/computers/lg-27qn600-b-27in-wqhd-ips-monitor/) is an LG 27 inch monitor with a sharper picture. The [LG UltraFine 32UR500K](/shop/computers/lg-ultrafine-32ur500k-b-32in-4k-uhd-60hz-4ms-va-monitor/) is a low-cost LG 4K monitor.',
        ],
      },
      {
        heading: 'Is a curved or gaming screen worth it?',
        paragraphs: [
          'A curve helps on very wide screens, because the edges stay at a similar distance from your eyes. On a normal 24 or 27-inch screen, it makes little difference. For games, a higher refresh rate gives smoother movement, but your graphics card must keep up. OLED gives the deepest blacks, and it suits dark rooms best.',
          'The [34WR50QK](/shop/computers/lg-34wr50qk-b-34in-ultra-wide-qhd-100hz-curved-monitor/) is an LG curved monitor for work. For an LG UltraGear gaming monitor, see the [31.5-inch QHD](/shop/computers/lg-ultragear-31-5in-qhd-1ms-180hz-ips-gaming-monitor/). The [LG UltraGear OLED](/shop/computers/lg-ultragear-27gs93qe-b-27in-oled-qhd-240hz-0-003ms-gaming-monitor/) runs at 240Hz.',
        ],
      },
    ],
    faq: [
      { q: 'Which LG 32 inch monitor is best for video editing?', a: 'Choose a 4K IPS model for steady colour, such as the [32SR83U](/shop/computers/lg-myview-32sr83u-w-31-5in-4k-ips-smart-monitor-with-webos/). Check the colour with a calibration tool for paid work.' },
      { q: 'Can an LG monitor work without a computer?', a: 'The MyView smart models can. The [32SQ730S](/shop/computers/lg-myview-32sq730s-w-31-5in-4k-uhd-smart-monitor-with-webos-and-65w-usb-c-dockin/) runs webOS apps by itself.' },
      { q: 'How big is the largest LG UltraWide here?', a: 'For office work, the [38WR85QC](/shop/computers/lg-38wr85qc-w-38in-qhd-144hz-ultra-wide-curved-monitor-with-usb-c/) is 38 inches wide across the diagonal. Measure your desk depth first.' },
      { q: 'Do you sell LG laptops?', a: 'Yes. The [LG gram](/shop/computers/lg-gram-15-6in-fhd-laptop-with-u7-155h-16gb-512gb-ssd/) is a 15.6-inch laptop for work and travel.' },
    ],
  },

  vortex: {
    title: 'Vortex Optics: Binoculars & Scopes',
    description: 'Shop Vortex Optics binoculars, spotting scopes and laser rangefinders, from Crossfire and Viper to Razor. Genuine stock, AUD inc. GST.',
    h1: 'Vortex Optics Binoculars, Scopes & Rangefinders',
    intro: 'Vortex Optics makes viewing gear for wildlife, travel and sport. Choose the type of optic first, then the series that fits your budget.',
    sections: [
      {
        heading: 'Which Vortex Optics binoculars should you choose?',
        paragraphs: [
          'An 8x42 pair is the easiest to hold still, and it gives a wide, bright view. A 10x42 pair shows more detail, but small hand movements are easier to see. For long distances, 12x or more needs a tripod or a rest. A 32mm lens is lighter to carry, while 50mm lets in more light at dawn and dusk.',
          'The [Vortex Viper HD 8x42 binoculars](/shop/outdoor-optics/vortex-viper-hd-8x42-binoculars-42mm-8x-roof-prism/) are a safe first choice. The [Vortex Viper HD 10x42](/shop/outdoor-optics/vortex-viper-hd-10x42-binoculars-42mm-10x-roof-prism/) brings you closer. The [Vortex Razor HD 10x50](/shop/outdoor-optics/vortex-razor-hd-10x50-binoculars-50mm-10x-roof-prism/) suits low light.',
        ],
      },
      {
        heading: 'When do you need a spotting scope?',
        paragraphs: [
          'Use a spotting scope when binoculars are not strong enough, such as for shorebirds, distant animals or targets at a range. You need a steady tripod too. An angled eyepiece is easier for groups of different heights. A straight one is quicker to point. A bigger front lens is brighter, but it is also heavier to carry.',
          'The [Crossfire 12-36x50](/shop/outdoor-optics/vortex-crossfire-12-36x50-angled-spotting-scope/) is a small Vortex Optics spotting scope with an angled view. The [Diamondback 16-48x65](/shop/outdoor-optics/vortex-16-48x65-diamondback-straight-spotting-scope/) is a middle choice. The [Vortex Razor spotting scope](/shop/outdoor-optics/vortex-razor-27-60x85-straight-spotting-scope/) with the 85mm lens is the top model here.',
        ],
      },
    ],
    faq: [
      { q: 'Which Vortex rangefinder is made for golf?', a: 'The [Anarch](/shop/outdoor-optics/vortex-anarch-ois-golf-laser-rangefinder/) is the golf model. The [Viper HD 3000](/shop/outdoor-optics/vortex-7x25-viper-hd-3000-laser-rangefinder/) is made for general outdoor use.' },
      { q: 'Can binoculars measure distance too?', a: 'Yes. The [Ranger HD 3000](/shop/outdoor-optics/vortex-ranger-hd-3000-10x42-laser-rangefinding-binocular/) joins 10x42 binoculars and a laser rangefinder in one unit.' },
      { q: 'Do you ship Vortex Optics Australia-wide?', a: 'Yes. We ship across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
      { q: 'Can I look at the sun with them?', a: 'No. Never point any binoculars, scope or rangefinder at the sun. It can damage your eyes for life in a moment.' },
    ],
  },

  owon: {
    title: 'OWON Oscilloscope Range: Bench & Handheld',
    description: 'Compare every OWON oscilloscope we stock: handheld, bench, touchscreen and USB models from 25MHz to 200MHz. AUD inc. GST, Australian stock.',
    h1: 'OWON Oscilloscope Range',
    intro: 'An OWON oscilloscope lets you see an electrical signal on a screen. Choose between a bench, handheld or USB model first, then check the speed.',
    sections: [
      {
        heading: 'Which OWON oscilloscope should you choose?',
        paragraphs: [
          'Think about where you will use it. A bench model has a large screen and suits a workshop or classroom. A handheld model runs on a battery, so it suits repairs in the field. A USB model has no screen of its own and uses your computer instead, which saves space and money.',
          'For the bench, see the [SDS deep-memory model](/shop/audio-visual/owon-deep-memory-digital-storage-oscilloscope/). For field work, the [HDS2102S](/shop/audio-visual/owon-hds2102s-handheld-oscilloscope/) is an OWON handheld oscilloscope with a multimeter built in. The [VDS 25MHz model](/shop/audio-visual/owon-vds-series-pc-usb-oscilloscope-25-mhz-2-channels-multi-channel/) is a low-cost OWON USB oscilloscope.',
        ],
      },
      {
        heading: 'How much bandwidth do you need?',
        paragraphs: [
          'A common guide is to choose a bandwidth about five times higher than the fastest signal you want to measure. For audio and simple hobby projects, 25MHz is plenty. For most digital circuits, 100MHz is a good choice. Choose 200MHz for faster signals. You should also check the sample rate and the number of channels.',
          'An OWON digital storage oscilloscope with a touchscreen comes in [70MHz](/shop/audio-visual/owon-tds-series-touchscreen-digital-storage-oscilloscope-70-mhz-1-gs-s/) and [200MHz](/shop/audio-visual/owon-tds-series-touchscreen-digital-storage-oscilloscope-200-mhz-2-gs-s/) versions. For finer detail, look at the 12-bit [XDS3102A](/shop/audio-visual/owon-xds3102a-n-in-1-12-bit-digital-storage-oscilloscope/).',
        ],
      },
    ],
    faq: [
      { q: 'Is there a four-channel OWON PC oscilloscope?', a: 'Yes. The [VDS3104](/shop/audio-visual/owon-100-mhz-1-gs-s-pc-usb-oscilloscope-4-channels-multi-channel/) shows four signals at once on your computer.' },
      { q: 'What is the OWON HDS320S?', a: 'The [HDS320S](/shop/audio-visual/owon-hds320s-digital-oscilloscope/) is a handheld digital oscilloscope with a multimeter, so you carry one tool instead of two.' },
      { q: 'Can I measure mains power with an OWON oscilloscope?', a: 'Only with the right probe, the right safety rating and proper training. Mains voltage can kill. If you are not sure, ask a licensed electrician.' },
      { q: 'Do you ship OWON Australia-wide?', a: 'Yes. We send orders across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/) for delivery times and costs.' },
    ],
  },

  valencia: {
    title: 'Valencia Guitars: Classical Sizes 1/4 to 4/4',
    description: 'Shop Valencia guitars for children and adults in 1/4, 1/2, 3/4 and full size, with left-handed and hybrid options. AUD inc. GST.',
    h1: 'Valencia Guitars for Students',
    intro: 'Valencia guitars are low-cost classical guitars with soft nylon strings. Get the size right first, because it matters most for a new player.',
    sections: [
      {
        heading: 'Which size of Valencia guitars suits your child?',
        paragraphs: [
          'Go by height and arm length as well as age. As a rough guide, a 1/4 size suits ages four to six, a 1/2 size suits six to eight, and a 3/4 size suits eight to eleven. Older children and adults use full size, which is written as 4/4. If you are between sizes, choose the smaller one.',
          'The [1/4 size](/shop/guitars-basses/valencia-vc101-1-4-size-classical-guitar/) and [1/2 size](/shop/guitars-basses/valencia-vc102-1-2-size-classical-guitar/) are for young beginners. The [VC103](/shop/guitars-basses/valencia-vc103-3-4-size-classical-guitar/) is a 3/4 classical guitar. The [VC204](/shop/guitars-basses/valencia-vc204-4-4-classical-nylon-string-guitar/) is a full-size classical nylon string guitar for teenagers and adults.',
        ],
      },
      {
        heading: 'What do the different series offer?',
        paragraphs: [
          'The 100 series costs the least and is made for first lessons. The 200 series adds more sizes, colours and left-handed models. Hybrid models have a slimmer neck, which helps small hands reach the strings. The 300 and 400 series are the next steps up. For school, a plain 100 or 200 series model is usually enough.',
          'For a slimmer neck, see the [VC204H hybrid](/shop/guitars-basses/valencia-vc204h-hybrid-4-4-classical-guitar-natural/). For a better full-size model, compare the [VC304](/shop/guitars-basses/valencia-vc304-4-4-classical-guitar-natural/) with the [VC404](/shop/guitars-basses/valencia-vc404-4-4-classical-guitar-natural/). Each one is a Valencia nylon guitar, so do not fit steel strings, because they can damage the neck.',
        ],
      },
    ],
    faq: [
      { q: 'Do Valencia guitars come in left-handed?', a: 'Yes. Left-handed models include the [3/4 size](/shop/guitars-basses/valencia-vc103l-3-4-size-classical-guitar-left-handed/) and the [full size](/shop/guitars-basses/valencia-vc204l-4-4-classical-guitar-natural-left-handed/).' },
      { q: 'Can I plug in a Valencia classical guitar?', a: 'The [VC304CE](/shop/guitars-basses/valencia-vc304ce-classical-guitar-w-cutaway-and-pickup-natural/) has a pickup and a cutaway. The other models are acoustic only.' },
      { q: 'Is a Valencia acoustic guitar good for pop songs?', a: 'Yes, for learning chords. Nylon strings are gentle on the fingers but sound softer than steel, so loud strumming is less bright.' },
      { q: 'How often should I tune it?', a: 'Every time you play. New nylon strings stretch for the first week or two, so they go flat quickly at first.' },
    ],
  },

  avmatrix: {
    title: 'AV Matrix Switcher & SDI Converter Range',
    description: 'Find an AV Matrix switcher for live events and streaming, plus SDI and HDMI converters, splitters and encoders. AUD inc. GST, local stock.',
    h1: 'AV Matrix Switcher, Converter & Encoder Range',
    intro: 'An AV Matrix switcher lets one person change between cameras live. Add converters and splitters to connect the rest of your gear.',
    sections: [
      {
        heading: 'Which AV Matrix switcher suits your event?',
        paragraphs: [
          'Count your cameras and computers, then look at the plugs they use. Six inputs are enough for most churches, schools and small shows. If you travel, choose a portable model with a screen built in, because you will not need a separate monitor. If you stream, choose one with USB, so your computer sees it like a webcam.',
          'The [VS0601](/shop/audio-visual/av-matrix-vs0601-mini-6-channel-sdi-hdmi-multi-format-av-switcher/) is a small six-channel model. The [VS0601U](/shop/audio-visual/av-matrix-vs0601u-mini-6-channel-sdi-hdmi-multi-format-streaming-switcher/) adds streaming. The [PVS0615U](/shop/audio-visual/av-matrix-pvs0615u-portable-6-channel-switcher-with-usb-streaming-15-6-display/) is a portable AVMATRIX switcher with a 15.6-inch display.',
        ],
      },
      {
        heading: 'When do you need a converter or a splitter?',
        paragraphs: [
          'Use a converter when two devices have different plugs, such as an HDMI laptop and an SDI switcher. SDI cable locks in place and can run much further than HDMI, so it is better for long distances. Use a splitter, also called a distribution amplifier, when one picture must go to several screens at the same time.',
          'The [AVMATRIX SC2030](/shop/audio-visual/av-matrix-sc2030-3g-sdi-hdmi-scaling-cross-converter/) works in both directions, so it is also an HDMI to SDI converter. The [AVMATRIX SD2080](/shop/audio-visual/avmatrix-sd2080-2-x-8-sdi-hdmi-splitter-converter/) feeds up to eight outputs. For 4K signals, see the [SC1221](/shop/audio-visual/avmatrix-sc1221-12g-hdmi2-0-12g-sdi-4k-converter/).',
        ],
      },
    ],
    faq: [
      { q: 'Can an AV Matrix switcher stream by itself?', a: 'Some connect to a computer by USB, and the computer sends the stream. To stream without one, use an encoder like the [SE1217](/shop/audio-visual/av-matrix-se1217-h-265-264-hdmi-streaming-encoder/).' },
      { q: 'What is a matrix switcher?', a: 'It sends any input to any output. The [MSS0811](/shop/audio-visual/av-matrix-mss0811-8x8-sdi-matrix-switcher/) has eight inputs and eight outputs, which helps when several rooms share cameras.' },
      { q: 'Is there an AVMATRIX HDMI to SDI converter for 4K?', a: 'Yes. The SC1221 takes HDMI 2.0 and gives you 12G-SDI. Use good 12G cable with it.' },
      { q: 'Do you sell AVMATRIX cameras?', a: 'Yes. The [Eagle T10](/shop/audio-visual/avmatrix-eagle-t10-10x-zoom-tof-autofocus-live-stream-camera/) is a live stream camera with a 10x zoom.' },
    ],
  },

  birddog: {
    title: 'BirdDog Camera, Controller & NDI Range',
    description: 'Compare every BirdDog camera for streaming and events, from the X1 to 4K Ultra models, plus controllers and NDI players. AUD inc. GST.',
    h1: 'BirdDog Camera & NDI Range',
    intro: 'Each BirdDog camera can turn, tilt and zoom by remote control. Choose by room size and resolution, then add a controller.',
    sections: [
      {
        heading: 'Which BirdDog camera should you choose?',
        paragraphs: [
          'Start with the distance from the camera to the person speaking. A 12x zoom suits small and medium rooms. A 20x or 30x zoom suits a hall, a church or a theatre. Next, decide if you need 4K. HD is enough for most live streams, while 4K helps on large screens and gives you more room to crop.',
          'The [BirdDog X1](/shop/streaming-podcasting/birddog-x1-ptz-camera-with-20x-zoom/) with a 20x zoom is a good first BirdDog PTZ camera, and it also comes with a [30x zoom](/shop/streaming-podcasting/birddog-x1-ptz-camera-with-30x-optical-zoom/). The [BirdDog X1 Ultra](/shop/streaming-podcasting/birddog-x1-ultra-ptz-camera-with-12x-zoom/) has a 12x zoom for closer work.',
        ],
      },
      {
        heading: 'When are the higher models worth it?',
        paragraphs: [
          'Pay more when the camera has to work without a full-time operator, or when picture quality is critical. AI tracking follows a presenter around the stage, which helps small teams. Larger models have better sensors and lenses for dim rooms. For outdoor use, choose a model made for weather, because a normal indoor camera will not last.',
          'The [BirdDog X4 Ultra](/shop/streaming-podcasting/birddog-x4-ultra-4k-ptz-camera-with-ai-tracking/) has 4K and AI tracking. The [BirdDog X5 Ultra](/shop/streaming-podcasting/birddog-x5-ultra-ptz-camera-with-20x-optical-zoom/) is a step above. The [BirdDog O4](/shop/streaming-podcasting/birddog-o4-outdoor-ptz-camera-with-30x-optical-zoom-grey/) is the outdoor model with a 30x zoom.',
        ],
      },
    ],
    faq: [
      { q: 'How do I control a BirdDog camera?', a: 'You can use a web page on your network, or a [BirdDog PTZ controller](/shop/streaming-podcasting/birddog-kbd-ptz-controller-with-integrated-screen/) with a joystick and a screen.' },
      { q: 'What does the BirdDog Play 4K NDI player do?', a: 'The [Play](/shop/audio-visual/birddog-play-4k-ndi-player/) shows an NDI video stream on a normal TV or projector, so you do not need a computer at the screen.' },
      { q: 'Can I buy a camera and controller together?', a: 'Yes. There is a [kit with three X1 cameras](/shop/streaming-podcasting/birddog-kbd-ptz-controller-kit-with-3-x-x1-30x-ptz-cameras/) and one controller.' },
      { q: 'Do you ship BirdDog Australia-wide?', a: 'Yes. We ship across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  eventide: {
    title: 'Eventide Effects Pedals & Power Supplies',
    description: 'Shop Eventide effects pedals for reverb, delay, pitch and modulation, from Blackhole to the H9 and H90. Genuine stock, AUD inc. GST.',
    h1: 'Eventide Effects Pedals',
    intro: 'Eventide effects pedals are known for big, spacious sounds. Choose a single-effect pedal for one job, or a multi-effects pedal for many.',
    sections: [
      {
        heading: 'Which Eventide effects pedals should you start with?',
        paragraphs: [
          'If you know the sound you want, buy a pedal that does that one thing well. It is quicker to learn and costs less. If you play many styles or have a small board, a multi-effects pedal gives you more for the space. Think about how many sounds you use in one set before you decide.',
          'The [Eventide Blackhole reverb pedal](/shop/amps-effects/eventide-blackhole-otherworldly-reverb-pedal/) makes huge, slow reverbs. The [MicroPitch Delay](/shop/amps-effects/eventide-micropitch-delay-pitch-shifter-delay-pedal/) thickens a guitar. The [Rose](/shop/amps-effects/eventide-rose-modulated-delay-pedal/) is a delay with movement, and the [TriceraChorus](/shop/amps-effects/eventide-tricerachorus-tri-chorus-modulation-pedal/) is a rich chorus.',
        ],
      },
      {
        heading: 'How do the Factor, Space and H9 pedals differ?',
        paragraphs: [
          'The Factor pedals are larger, and each one covers a family of effects, such as delay or pitch. Space does the same for reverb. The H9 is smaller and holds many types of effect in one box, with an app to edit them. The H90 goes further, because it can run two effects at the same time.',
          'Compare the [Eventide TimeFactor](/shop/amps-effects/eventide-timefactor-delay-pedal/) for delay with the [Eventide Space](/shop/amps-effects/eventide-space-reverb-pedal/) for reverb. The [Eventide H9 Gen 2](/shop/amps-effects/eventide-h9-gen2-next-generation-harmonizer-multi-effects/) and the [Eventide H9 Max Dark](/shop/amps-effects/eventide-h9-max-dark-multi-fx-pedal/) are compact. The [H90](/shop/amps-effects/eventide-h90-multi-fx-inspiration-engine-pedal/) is the top pedal.',
        ],
      },
    ],
    faq: [
      { q: 'How do I power Eventide effects pedals?', a: 'Digital pedals need more current than a simple overdrive. The [PowerMini](/shop/amps-effects/eventide-powermini-pedalboard-power-supply/) and [PowerMax](/shop/amps-effects/eventide-powermax-v2-pedalboard-power-supply/) are made for this. Always match the voltage and current.' },
      { q: 'Can I use them with keyboards and synths?', a: 'Yes. Many players use reverb and delay on synths. Check that the pedal has a line level setting, and start with the volume low.' },
      { q: 'Do they work in stereo?', a: 'Many do, including the Factor pedals, Space and H9. You need two amps or two interface inputs to hear it.' },
      { q: 'Is there an Eventide pedal for heavy sounds?', a: 'Yes. The [Knife Drop](/shop/amps-effects/eventide-knife-drop-sub-octave-fuzz-analog-synth-pedal/) mixes fuzz with a low octave and a synth filter.' },
    ],
  },

  'revv-amplification': {
    title: 'Revv Amplification: Heads, Cabs & Pedals',
    description: 'Shop Revv Amplification valve heads, combos, cabinets and drive pedals, including the G2, G3 and G4. Genuine stock, AUD inc. GST.',
    h1: 'Revv Amplification Amps & Pedals',
    intro: 'Revv Amplification makes guitar amps and pedals for players who like clear, tight gain. Start with a pedal, or go straight to an amp.',
    sections: [
      {
        heading: 'Which Revv Amplification pedal should you choose?',
        paragraphs: [
          'The colours come from the channels on the larger Revv amps. Green is a mild overdrive for blues and rock. Purple has more gain and stays tight for modern rhythm playing. Red is thicker and heavier. If you already have a drive sound that you like, a boost can push it for solos and costs less.',
          'The [G2 green](/shop/amps-effects/revv-amplification-g2-v2-green-channel-overdrive-pedal/) is the mild one. The [G3 purple](/shop/amps-effects/revv-amplification-g3-v2-purple-channel-overdrive-pedal/) is tight and modern. The [G4 red](/shop/amps-effects/revv-amplification-g4-v2-red-channel-distortion-pedal/) is a distortion pedal for heavy styles. The [Tilt Boost](/shop/amps-effects/revv-tilt-boost-shaun-tubbs-signature-boost-drive-pedal/) lifts a solo.',
        ],
      },
      {
        heading: 'Which Revv amp suits you?',
        paragraphs: [
          'For clean sounds and pedals, look at the D series. For high gain, look at the G series. Power matters too. A head of about 20 watts is loud enough for home, recording and small shows. A head of 40 or 50 watts stays cleaner at high volume, so it suits bigger stages and loud drummers.',
          'The [D20 MK2](/shop/amps-effects/revv-amplification-d20-mk2-amp-head/) is a clean 20-watt guitar amp head. The [G25](/shop/amps-effects/revv-amplification-g25-guitar-amp-head/) is made for gain, and the [G50](/shop/amps-effects/revv-amplification-g50-guitar-amp-head/) has more power. The [D25 combo](/shop/amps-effects/revv-amplification-joey-landreth-edition-d25-1x12-combo-gold/) has a speaker built in.',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a cabinet with a Revv Amplification head?', a: 'Yes. A guitar valve amp head must be connected to a speaker or a suitable load before you switch it on. Without one, you can damage the amp.' },
      { q: 'Which guitar speaker cabinet matches the D20?', a: 'The [1x12 D20 cabinet](/shop/amps-effects/revv-amplification-1x12-d20-mk2-cabinet/) is made to match. For a bigger sound, there is a [2x12 vertical cab](/shop/amps-effects/revv-amplification-2x12-vertical-guitar-cab-rv30-90/).' },
      { q: 'Is the Dirt Dog an overdrive pedal?', a: 'Yes. The [Dirt Dog](/shop/amps-effects/revv-amplification-dirt-dog-joey-landreth-signature-overdrive-pedal/) is the Joey Landreth signature model, made for warm, low-gain sounds and slide guitar.' },
      { q: 'Do you ship Revv Amplification gear Australia-wide?', a: 'Yes. Orders over $500 AUD ship free. Heads and cabinets are heavy, so check the delivery details on our [shipping](/shipping/) page.' },
    ],
  },

  sachtler: {
    title: 'Sachtler Tripod Systems & Fluid Heads',
    description: 'Choose a Sachtler tripod or fluid head for your camera, from the Ace M to aktiv, FSB and Video 18 systems. Genuine stock, AUD inc. GST.',
    h1: 'Sachtler Tripod Systems & Fluid Heads',
    intro: 'A Sachtler tripod keeps moving shots smooth. Weigh your camera with everything on it first, then choose the head and the legs.',
    sections: [
      {
        heading: 'Which Sachtler tripod suits your camera?',
        paragraphs: [
          'Weigh the full camera setup, with the lens, battery, monitor and plate. The head must hold that weight with a little to spare, and it must also be able to balance it. A head that is too strong for a light camera feels stiff. Small cameras suit an Ace head, and larger cinema or broadcast cameras need more.',
          'The [Ace M system](/shop/video/sachtler-75-2-mark-ii-aluminum-tripod-system-with-ace-m-head-and-mid-level-sprea/) is the lowest-priced full kit here. The [Ace XL with flowtech legs](/shop/video/sachtler-flowtech-75-ace-xl/) is quicker to set up. The [Video 18 with flowtech](/shop/video/sachtler-video-18-ft-ms-flowtech-100-tripod-system/) is for heavier cameras.',
        ],
      },
      {
        heading: 'What makes flowtech and aktiv different?',
        paragraphs: [
          'Flowtech legs have their locks at the top, so you can set all three leg sections without bending down. Aktiv heads can be levelled from above with a lever, and they lift off the legs quickly for low shots. Together they save time on fast jobs, such as news, weddings and events. For a studio, normal legs are fine.',
          'The [Sachtler aktiv8 with flowtech 75](/shop/video/sachtler-system-aktiv8-flowtech75-gs/) has a ground spreader, and the [aktiv6 system](/shop/video/sachtler-system-aktiv6-flowtech75-ms/) has a mid-level spreader. The [Sachtler aktiv10 with flowtech 100](/shop/video/sachtler-aktiv10-flowtech-100-ms-tripod-system/) is for bigger setups with a 100mm bowl.',
        ],
      },
    ],
    faq: [
      { q: 'Can I buy the head without the legs?', a: 'Yes. The [Sachtler Ace M](/shop/video/sachtler-ace-m-mk-ii/), [Sachtler FSB 6 Mk II](/shop/video/sachtler-fsb-6-mk-ii/) and [Sachtler FSB 8](/shop/video/sachtler-fsb-8-mk-ii/) are sold as heads. Check that your legs have a 75mm bowl.' },
      { q: 'What do GS and MS mean on a Sachtler tripod?', a: 'GS means a ground spreader, which is steady on flat floors. MS means a mid-level spreader, which is better on grass, steps and rough ground.' },
      { q: 'Is a Sachtler Flowtech 75 good for travel?', a: 'Yes. The legs are carbon fibre and fold flat. Use a padded bag, and take the head off if you check it in on a flight.' },
      { q: 'Do you ship Sachtler Australia-wide?', a: 'Yes. We ship across Australia, and orders over $500 AUD ship free. [Contact us](/contact/) if you need help with payload.' },
    ],
  },

  'tentacle-sync': {
    title: 'Tentacle Sync: Timecode Boxes & Cables',
    description: 'Shop Tentacle Sync timecode boxes, the Track E recorder, Timebar slate and camera cables for faster edits. Genuine stock, AUD inc. GST.',
    h1: 'Tentacle Sync Timecode Gear',
    intro: 'Tentacle Sync boxes give every camera and recorder the same clock. In the edit, your clips line up in seconds, so you save hours of work.',
    sections: [
      {
        heading: 'How does Tentacle Sync work?',
        paragraphs: [
          'You put one small box on each camera and one on your audio recorder. Each box is a timecode generator, and you set them all to the same time with a phone app. The box sends that time to the camera, either to a timecode input or onto an audio track. Your editing software uses it to match clips.',
          'The [Sync E Mk2 single unit](/shop/video/tentacle-sync-sync-e-mk2-timecode-generator-with-bluetooth-5-0-single-unit/) is one box. The [dual set](/shop/video/tentacle-sync-sync-e-mk2-timecode-generator-with-bluetooth-5-0-dual-set/) suits one camera and one recorder. Add one Tentacle Sync E Mk2 for each extra camera on your shoot.',
        ],
      },
      {
        heading: 'Which cable do you need for your camera?',
        paragraphs: [
          'Look at the inputs on your camera first. Many small cameras have only a microphone socket, so the time goes onto an audio track. Cinema cameras often have a real timecode input, which can be BNC, 5-pin LEMO or a multi port. Buy the correct cable for each camera, and take a spare to the shoot.',
          'Tentacle Sync cables include a [3.5mm cable](/shop/cables-connectors/tentacle-sync-tentacle-to-dslr-3-5mm-mini-jack-cable-right-angle-30cm/) for small cameras, a [BNC cable](/shop/cables-connectors/tentacle-sync-tentacle-to-bnc-cable-straight-40cm/), and one for the [Sony FX3 and FX30](/shop/music-audio/tentacle-sync-3-5mm-trs-to-multi-interface-timecode-cable-for-sony-fx3-fx30-20cm/). A [Y cable](/shop/cables-connectors/tentacle-sync-3-5mm-mini-jack-microphone-y-cable-30cm/) lets you keep a microphone connected too.',
        ],
      },
    ],
    faq: [
      { q: 'What is the Tentacle Sync Track E?', a: 'The [Track E](/shop/music-audio/tentacle-sync-track-e-basic-box-pocket-audio-recorder-with-timecode-support-reco/) is a pocket audio recorder with timecode. You can hide it on a speaker and record their voice directly.' },
      { q: 'Do I still need a clapperboard?', a: 'It is a good backup. The [Tentacle Sync Timebar](/shop/video/tentacle-sync-timebar-timecode-slate/) is a slate that shows the running timecode, so you can check sync by eye.' },
      { q: 'Is it a wireless timecode generator?', a: 'You set the boxes together by Bluetooth. After that, each one keeps its own time, so they do not need to stay connected.' },
      { q: 'Which editing programs read Tentacle Sync audio timecode?', a: 'Some editors can read it directly, and others need a helper program first. Test one short clip with your own software before a paid job.' },
    ],
  },

  daddario: {
    title: 'Daddario Strings for Acoustic & Classical',
    description: 'Choose Daddario strings for acoustic, 12-string, classical and acoustic bass guitar, in single sets, 3-packs and 10-packs. AUD inc. GST.',
    h1: 'Daddario Strings for Acoustic & Classical Guitar',
    intro: 'Daddario strings, also written D’Addario, are an easy way to make a guitar sound new again. Match the type to your guitar first, then pick a thickness.',
    sections: [
      {
        heading: 'Which Daddario strings do you need?',
        paragraphs: [
          'Look at your guitar before you buy. A steel-string acoustic needs steel strings, which are usually bronze in colour. A classical guitar needs nylon strings, and steel can damage it. A 12-string guitar needs its own set. If you are not sure, look at the three thinnest strings, because clear ones mean your guitar uses nylon.',
          'For acoustic guitar steel strings, the [EJ16 light set](/shop/guitars-basses/daddario-d-addario-light-acoustic-steel-string-set-12-53-ej16/) is a popular size. For a classical guitar, see the [EJ27N student set](/shop/guitars-basses/daddario-d-addario-classic-nylon-string-set-ej27n/). The [EJ38](/shop/guitars-basses/daddario-d-addario-light-acoustic-steel-12-string-set-10-47-ej38/) is a set of 12 string acoustic guitar strings.',
        ],
      },
      {
        heading: 'What thickness should you choose?',
        paragraphs: [
          'Thin strings are easier to press and bend, so they suit beginners and sore fingers. Thick strings are louder and fuller, but they are harder to play. On acoustic guitar strings, sets that start at 10 are extra light, 11 is custom light, 12 is light and 13 is medium. Change one step at a time, then check the tuning.',
          'Compare the [extra light EJ15](/shop/guitars-basses/daddario-d-addario-extra-light-acoustic-steel-string-set-10-47-ej15/), the [custom light EJ26](/shop/guitars-basses/daddario-d-addario-custom-light-acoustic-steel-string-set-11-52-ej26/) and the [medium EJ17](/shop/guitars-basses/daddario-d-addario-medium-acoustic-steel-string-set-13-56-ej17/). Nylon sets use the word tension instead, such as normal or hard.',
        ],
      },
    ],
    faq: [
      { q: 'Which classical guitar strings are best for most players?', a: 'Normal tension suits most people. The [EJ45](/shop/guitars-basses/daddario-d-addario-normal-pro-arte-classic-nylon-string-set-ej45/) is a common choice for nylon strings. Choose hard tension if you play loudly.' },
      { q: 'How often should I change Daddario strings?', a: 'Every two to three months is a fair guide if you play often. Change them sooner if they look dull, feel rough or will not stay in tune.' },
      { q: 'Is it cheaper to buy Daddario guitar strings in packs?', a: 'It can be. There is a [three-pack of EJ16](/shop/guitars-basses/daddario-d-addario-ej16-3d-acoustic-guitar-strings-12-53-3-pack/) and a [ten-pack](/shop/guitars-basses/daddario-d-addario-regular-light-acoustic-steel-string-set-10-pack-ej16-10p/) for teachers and regular players.' },
      { q: 'Do you have acoustic bass strings?', a: 'Yes. The [EPBB170](/shop/guitars-basses/daddario-d-addario-acoustic-bass-string-set-long-scale-45-100-epbb170/) is a long-scale set for acoustic bass guitar.' },
    ],
  },

  'deity-microphones': {
    title: 'Deity Microphones, Wireless & Timecode',
    description: 'Compare Deity microphones for film and video: shotguns, THEOS wireless, pocket wireless, recorders and timecode. AUD inc. GST.',
    h1: 'Deity Microphones & Timecode Gear',
    intro: 'Deity microphones are made for people who record sound for video. Start with how you work: on camera, on a boom or with a clip-on microphone.',
    sections: [
      {
        heading: 'Which Deity microphones should you choose first?',
        paragraphs: [
          'If you film alone, start with a small microphone on the camera or a clip-on wireless kit. If someone can hold a boom pole, use a shotgun, because it sounds more natural from above the frame. For voice-over at a desk, use a USB microphone. Always wear headphones while you record, so you hear problems early.',
          'The [V-Mic D4 Mini](/shop/mobile/deity-v-mic-d4-mini-for-camera-or-phone-with-aux/) fits a camera or phone. The [S-Mic 3](/shop/music-audio/deity-microphones-s-mic-3-weather-resistant-shotgun-microphone/) is a Deity shotgun microphone for a boom, and the [S-Mic 3S](/shop/music-audio/deity-microphones-s-mic-3s-weather-resistant-short-shotgun-microphone/) is shorter. The [VO-7U](/shop/streaming-podcasting/deity-vo-7u-usb-microphone-tripod-kit-black/) is for a desk.',
        ],
      },
      {
        heading: 'Do you need 2.4GHz or UHF wireless?',
        paragraphs: [
          'A 2.4GHz kit is small, low in cost and easy to use. It works well for interviews and online video at short range. It shares the air with Wi-Fi, so it can struggle in crowded places. UHF is stronger for long distances and busy events, but you must use frequencies that are allowed in Australia.',
          'The [Deity pocket wireless microphone](/shop/music-audio/deity-pocket-wireless-2-4ghz-white/) is the simple 2.4GHz choice. The [THEOS UHF kit](/shop/music-audio/deity-theos-uhf-digital-wireless-kit/) is a Deity Theos wireless microphone system for professional work. For two people, there is a [two-person kit](/shop/music-audio/deity-microphones-theos-digital-2-person-camera-mount-wireless-omni-lavalier-mic/).',
        ],
      },
    ],
    faq: [
      { q: 'What does the Deity TC-1 timecode generator do?', a: 'The [TC-1](/shop/video/deity-microphones-tc-1-wireless-bluetooth-timecode-generator-box/) gives cameras and recorders the same clock, so clips line up in the edit. There is a [three-pack](/shop/video/deity-microphones-tc-1-wireless-bluetooth-timecode-generator-box-3-pack-kit/) too.' },
      { q: 'Is there a Deity timecode slate?', a: 'Yes. The [TC-SL1](/shop/video/deity-microphones-tc-sl1-wireless-bluetooth-timecode-smart-slate/) shows the running time and can sync by Bluetooth.' },
      { q: 'What is the Deity PR4?', a: 'The [PR-4](/shop/music-audio/deity-microphones-pr-4-portable-4-input-6-track-32-bit-float-field-recorder/) is a small field recorder with four inputs. Its 32-bit float files help you save sound that was recorded too loud.' },
      { q: 'Do you ship Deity microphones Australia-wide?', a: 'Yes. We ship across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  digitech: {
    title: 'Digitech Guitar Pedals: Whammy, Drop & DOD',
    description: 'Shop Digitech guitar pedals including Whammy, Drop, Trio, JamMan and FreqOut, plus DOD drive pedals. Genuine stock, AUD inc. GST.',
    h1: 'Digitech Guitar Pedals & DOD Effects',
    intro: 'Digitech guitar pedals are best known for changing pitch. The range also covers loopers, drives and unusual effects under the DOD name.',
    sections: [
      {
        heading: 'Which Digitech guitar pedals should you look at first?',
        paragraphs: [
          'Start with the problem you want to solve. If you want big pitch bends with your foot, look at a Whammy. If you want to play in a lower tuning without changing guitars, look at the Drop. If you practise alone, a looper or band creator is more useful than another drive pedal. Check your board space too.',
          'The [Whammy 5th gen](/shop/amps-effects/digitech-whammy-pitch-shift-pedal-5th-gen/) is the classic Digitech Whammy guitar pedal. The [Drop](/shop/amps-effects/digitech-drop-pitch-shift-pedal-black/) lowers your tuning. The [JamMan Solo HD](/shop/amps-effects/digitech-jamman-solo-hd-looper-pedal/) is a Digitech JamMan looper for practice and solo shows.',
        ],
      },
      {
        heading: 'How do the Whammy models differ?',
        paragraphs: [
          'The standard Whammy bends notes up or down as you move the treadle. The DT adds buttons to raise or lower your tuning. The Ricochet does a similar job in a small box with a footswitch, so it saves space, but you lose the treadle. Bass players should choose the bass version, which is made for low notes.',
          'Compare the [Whammy DT](/shop/amps-effects/digitech-whammy-dt-pitch-shift-pedal/), the [Ricochet](/shop/amps-effects/digitech-whammy-ricochet-pitch-shift-pedal/) and the [Digitech Bass Whammy pedal](/shop/amps-effects/digitech-bass-whammy-pitch-shift-pedal/). There is also a [MonoNeon signature model](/shop/amps-effects/digitech-mononeon-signature-whammy-pedal/). A full Whammy is wide, so measure your board first.',
        ],
      },
    ],
    faq: [
      { q: 'What does the Digitech Trio band creator do?', a: 'The [Trio+](/shop/amps-effects/digitech-trio-band-creator-looper-pedal/) listens to your chords and creates bass and drum parts to match. It is a fun way to practise at home.' },
      { q: 'Can a pedal make my guitar sound like a 12-string?', a: 'Yes. The [Mosaic](/shop/amps-effects/digitech-mosaic-polyphonic-12-string-effect-pedal/) is a Digitech Mosaic 12 string effect pedal. It adds the higher octave notes to each chord.' },
      { q: 'Which DOD overdrive pedal should I try?', a: 'The [250X](/shop/amps-effects/digitech-dod-250x-overdrive-preamp-pedal/) is simple and classic. The [Badder Monkey](/shop/amps-effects/digitech-dod-badder-monkey-overdrive-pedal/) is smoother. The DOD [Gonkulator ring modulator pedal](/shop/amps-effects/digitech-dod-gonkulator-ring-modulator-pedal/) is for strange sounds.' },
      { q: 'How do I power Digitech guitar pedals?', a: 'Read the label on each pedal. Digital models need more current than a small drive pedal, so a weak power supply can cause noise or stop them from working.' },
    ],
  },

  manhasset: {
    title: 'Manhasset Music Stand Range & Carts',
    description: 'Choose a Manhasset music stand for home, school or orchestra: Symphony in many colours, tall, Fourscore and carts. AUD inc. GST.',
    h1: 'Manhasset Music Stand Range',
    intro: 'A Manhasset music stand is made to stay where you put it. Choose the standard Symphony for most players, or a special model for a special job.',
    sections: [
      {
        heading: 'Which Manhasset music stand should you buy?',
        paragraphs: [
          'The Symphony suits most players at home, at school and on stage. It moves up and down with one hand, and there are no knobs to tighten. Choose the tall version if you stand to play and you are above average height. Choose a wider desk if your music covers more than two pages at once.',
          'The [Symphony M4806](/shop/brass-woodwind/manhasset-music-stand-symphony-m4806/) is a standard Manhasset Symphony music stand. The [tall model](/shop/brass-woodwind/manhasset-music-stand-tall-symphony/) goes higher for standing players. The [M5001 with two shelves](/shop/brass-woodwind/manhasset-m5001-orchestral-music-stand-double-shelf/) gives you a place for pencils, reeds and mutes below the music.',
        ],
      },
      {
        heading: 'What do schools and orchestras need?',
        paragraphs: [
          'Count the players, then add a few extra stands for guests and repairs. Buy one model, so that every stand looks the same and stores the same way. A storage cart saves time before and after rehearsals, and it stops stands from being bent in a pile. Measure your doorways and lift before you choose the larger cart.',
          'There is a cart for [13 stands](/shop/brass-woodwind/manhasset-storage-cart-holds-13-manhasset-stands/) and one for [25 stands](/shop/brass-woodwind/manhasset-storage-cart-holds-25-manhasset-stands/). For a conductor or a composer with wide scores, the [Manhasset Fourscore music stand](/shop/brass-woodwind/manhasset-four-score-music-stand/) has a much wider desk than a normal model.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Manhasset music stand fold up?', a: 'No. These are solid stands for home, school and stage. If you carry a stand to lessons every week, a folding stand is lighter.' },
      { q: 'What colours do Manhasset music stands come in?', a: 'Symphony colours here include [red](/shop/brass-woodwind/manhasset-symphony-music-stand-red-gloss/), [blue](/shop/brass-woodwind/manhasset-symphony-music-stand-blue-gloss/), [white](/shop/brass-woodwind/manhasset-symphony-music-stand-white-gloss/), [hot pink](/shop/brass-woodwind/manhasset-symphony-music-stand-hot-pink/) and [gold](/shop/brass-woodwind/manhasset-symphony-music-stand-gold/). Children often like to choose their own.' },
      { q: 'Is the Manhasset 48 the same as the Symphony?', a: 'Yes. Model 48 is the maker’s number for the Symphony stand, and the extra digits usually show the colour.' },
      { q: 'Can I use one as a Manhasset conductor stand?', a: 'Yes. A Symphony works for small groups. For large scores, choose the Fourscore, because it holds more pages side by side.' },
    ],
  },

  takamine: {
    title: 'Takamine Guitars: G Series to Thermal Top',
    description: 'Compare Takamine guitars from the G Series to Legacy, Pro and Thermal Top, with 12-string and mini models. Genuine stock, AUD inc. GST.',
    h1: 'Takamine Guitars',
    intro: 'Takamine guitars are popular with players who perform, because many have a pickup built in. Choose a body shape first, then a series.',
    sections: [
      {
        heading: 'Which Takamine guitars should you compare first?',
        paragraphs: [
          'Start with the G Series, because it covers most budgets. A dreadnought is the large, classic shape, and it is loud and full for strumming. The NEX shape is a little smaller with a narrow waist, so it is comfortable to sit with and clear for fingerpicking. If you will play on stage, choose an acoustic-electric model.',
          'The [G20 dreadnought](/shop/guitars-basses/takamine-g20-series-dreadnought-acoustic-guitar-natural-satin-finish/) is the lowest-priced Takamine acoustic guitar here. The [G11 NEX](/shop/guitars-basses/takamine-g11-series-nex-acoustic-electric-guitar-natural-satin-finish/) has a pickup. The [Takamini](/shop/guitars-basses/takamine-g-mini-series-acoustic-electric-intakaminiin-guitar-natural-satin-finis/) is small enough for travel and younger players.',
        ],
      },
      {
        heading: 'What changes in the higher series?',
        paragraphs: [
          'As you go up, you get better wood, a nicer finish and better electronics. In the Takamine G Series, a higher number usually means a higher model, so a G70 sits above a G50. The Legacy, Pro and Thermal Top models are for serious players. Thermal Top guitars have a heat-treated top, which gives a more played-in sound.',
          'Compare the [G50](/shop/guitars-basses/takamine-g50-series-dreadnought-acoustic-electric-guitar-natural-gloss-finish/) with the [G90](/shop/guitars-basses/takamine-g90-series-dreadnought-acoustic-electric-guitar-natural-gloss-finish-w/). For more, look at the [Pro Series 4](/shop/guitars-basses/takamine-pro-series-4-dreadnought-natural/) or the [Thermal Top NEX](/shop/guitars-basses/takamine-thermal-top-series-nex-acoustic-electric-guitar-transparent-black-burst/).',
        ],
      },
    ],
    faq: [
      { q: 'Is there a Takamine 12 string acoustic guitar?', a: 'Yes. The [G70 jumbo](/shop/guitars-basses/takamine-g70-series-12-string-jumbo-acoustic-electric-guitar-brown-sunburst/) and the [Thermal Top dreadnought](/shop/guitars-basses/takamine-thermal-top-series-12-string-dreadnought-acoustic-electric-guitar-natur/) both have 12 strings and a pickup.' },
      { q: 'Do I need an amp for a Takamine acoustic electric guitar?', a: 'Not at home. It plays like any acoustic. On stage, plug it into an acoustic amp or straight into the sound system.' },
      { q: 'Are Takamine guitars good for beginners?', a: 'Yes. The G20 and G11 are sensible first guitars. Ask for a light string set if steel strings hurt your fingers.' },
      { q: 'Can I order Takamine guitars Australia-wide?', a: 'Yes. We ship across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  tascam: {
    title: 'Tascam Recorder & Mixer Range',
    description: 'Find a Tascam recorder for music, film or interviews, from the DR-05XP to Portacapture X8, plus Model mixers. AUD inc. GST, genuine stock.',
    h1: 'Tascam Recorder & Mixer Range',
    intro: 'A Tascam recorder can capture a band, an interview or a film scene. Choose by the number of microphones you need to record at once.',
    sections: [
      {
        heading: 'Which Tascam recorder should you choose?',
        paragraphs: [
          'For notes, lessons and rehearsals, a small model with two built-in microphones is enough. For your own microphones, choose one with XLR inputs. For film, choose a field recorder that can take timecode and sit under a camera. Models with 32-bit float are more forgiving, because you can lower a sound that was too loud later.',
          'The [Tascam DR-05XP](/shop/music-audio/tascam-dr-05xp-2ch-portable-32-bit-handheld-recorder-w-usb-c/) is the lowest-priced model here. The [Tascam DR-07XP](/shop/music-audio/tascam-dr-07xp-2ch-portable-32-bit-handheld-recorder-w-usb-c-adjustable-mics/) has microphones that you can turn. The [Tascam DR-40XP](/shop/music-audio/tascam-dr-40xp-4ch-32-bit-float-portable-recorder/) records four channels.',
        ],
      },
      {
        heading: 'Do you need a handheld, a field recorder or a mixer?',
        paragraphs: [
          'A handheld fits in a bag and is quick to use. A field recorder has stronger inputs and is made for film crews. A mixer with a recorder inside is best for bands, because you can set the live sound and record each channel at the same time. Count your inputs, then add two more for later.',
          'For handheld work with more inputs, see the [Tascam Portacapture X6](/shop/music-audio/tascam-portacapture-x6-multitrack-recorder/) and the [Tascam Portacapture X8](/shop/music-audio/tascam-portacapture-x8-multi-track-handheld-recorder/). The [FR-AV2](/shop/music-audio/tascam-fr-av2-compact-32-bit-float-field-recorder/) is a Tascam field recorder. The [Tascam Model 24](/shop/music-audio/tascam-model-24-digital-mixer-multitrack-recorder/) suits a full band.',
        ],
      },
    ],
    faq: [
      { q: 'Can a Tascam recorder work as a USB microphone?', a: 'Many can. Models with USB-C can connect to a computer as an audio interface. Check the listing for your model before you buy.' },
      { q: 'Which Tascam mixer is best for a small band?', a: 'The [Model 12](/shop/music-audio/tascam-model-12-digital-mixer-multitrack-recorder/) is a compact choice. For more channels, look at the [Model 16](/shop/dj-live-sound/tascam-model-16-hybrid-mixer-multi-track-recorder/).' },
      { q: 'What is the Tascam Studio Bridge?', a: 'The [Studio Bridge](/shop/music-audio/tascam-studio-bridge-multitrack-recorder-usb-audio-interface/) is a multitrack recorder and USB interface. It lets you record a studio desk without a computer in the room.' },
      { q: 'Is there one for weddings and interviews?', a: 'Yes. The [DR-10L Pro](/shop/music-audio/tascam-dr-10l-pro-field-recorder-and-lavalier-microphone/) is a tiny recorder with a clip-on microphone, so there is no wireless signal to drop out.' },
    ],
  },

  'tether-tools': {
    title: 'Tether Tools: Camera Cables & Mounts',
    description: 'Shop Tether Tools USB-C and HDMI cables, active extensions and monitor mounts for shooting to a computer. Genuine stock, AUD inc. GST.',
    h1: 'Tether Tools Cables & Mounts',
    intro: 'Tether Tools makes long, tough cables that connect a camera to a computer. You see each photo on a big screen a moment after you take it.',
    sections: [
      {
        heading: 'Which Tether Tools cable fits your camera?',
        paragraphs: [
          'Look at the USB socket on your camera first. Most new cameras use USB-C. Many older ones use Micro-B 3.0 or Mini-B. Then look at the computer end, which is usually USB-C now. Choose a tether cable about one or two metres longer than you think you need, so it can lie flat on the floor.',
          'For new cameras, see the 4.6m [USB-C to USB-C cable](/shop/cables-connectors/tether-tools-tetherpro-usb-type-c-male-to-usb-type-c-male-cable-4-6m-orange/) in orange. For older ones, there is a [USB-C to Micro-B](/shop/cables-connectors/tether-tools-tetherpro-usb-type-c-male-to-micro-usb-3-0-type-b-male-cable-4-6m-orange/) or a [USB-C to Mini-B](/shop/cables-connectors/tether-tools-tetherpro-usb-c-to-mini-usb-2-0-type-b-8-pin-cable-4-6m-orange/).',
        ],
      },
      {
        heading: 'What helps when the connection keeps dropping?',
        paragraphs: [
          'Try a shorter cable first, and plug it straight into the computer instead of a hub. Turn off sleep mode on both the camera and the computer. Long runs lose power, so use an active cable or a powered booster if you need more distance. Protect the camera socket too, because a hard pull can break it.',
          'The [TetherBoost Pro](/shop/cables-connectors/tether-tools-tetherboost-pro-usb-c-core-controller-extension-cable-black/) adds power for long runs. The active 5m [USB extension cable](/shop/cables-connectors/tether-tools-tetherpro-usb-3-0-type-a-to-usb-female-active-extension-cable-5m-orange/) makes an older cable longer. For large studios, there is a [9.4m USB-C cable](/shop/cables-connectors/tether-tools-tetherpro-usb-c-straight-to-right-angled-cable-9-4m-high-visibility-orange/).',
        ],
      },
    ],
    faq: [
      { q: 'Why are many Tether Tools cables orange?', a: 'The bright colour is easy to see, so people are less likely to trip. Choose black if the cable may show in a reflection or in your shot.' },
      { q: 'Do you sell HDMI cables for camera monitors?', a: 'Yes. There is an [HDMI to micro HDMI cable](/shop/cables-connectors/tether-tools-tetherpro-hdmi-micro-to-hdmi-2-0-1m-black/), a [mini HDMI cable](/shop/cables-connectors/tether-tools-tetherpro-hdmi-mini-to-hdmi-2-0-1m-black/) and a full-size [HDMI 2.0 cable](/shop/cables-connectors/tether-tools-tetherpro-hdmi-2-0-to-hdmi-2-0-3m-black/) that is 3m long.' },
      { q: 'Which software do I need?', a: 'Popular choices include Capture One and Lightroom Classic. Many camera makers also offer a free program. Check that your camera model is supported.' },
      { q: 'Can I put a monitor on a tripod?', a: 'Yes. The [VESA monitor mount](/shop/audio-visual/tether-tools-rock-solid-vesa-go-monitor-mount-for-tripods/) holds a screen on a tripod. Add weight to the legs, so it does not tip over.' },
    ],
  },

  alphatheta: {
    title: 'AlphaTheta DJ Controllers, Players & Mixers',
    description: 'Shop AlphaTheta DJ gear: DDJ controllers, XDJ all-in-one systems, CDJ players, mixers and headphones. Genuine stock, AUD inc. GST.',
    h1: 'AlphaTheta DJ Gear',
    intro: 'AlphaTheta is the company behind Pioneer DJ, and new gear now carries its own name. Decide if you want to use a laptop, then choose your setup.',
    sections: [
      {
        heading: 'Which AlphaTheta controller should a beginner buy?',
        paragraphs: [
          'Start with a two-channel controller, because two decks are enough to learn mixing. It connects to a laptop or phone, so the cost stays low. Move to four channels when you want to layer more tracks, loops or vocals. Check which DJ software is included or supported, and make sure that your music service works with it.',
          'The [DDJ-FLX2](/shop/dj-live-sound/alphatheta-ddj-flx2-compact-dj-controller/) is the compact AlphaTheta DDJ-FLX2 DJ controller for first-time DJs. The [AlphaTheta DDJ-GRV6](/shop/dj-live-sound/alphatheta-ddj-grv6-4-channel-dj-controller/) has four channels. Both need software on another device, so test your laptop before a party.',
        ],
      },
      {
        heading: 'When should you go without a laptop?',
        paragraphs: [
          'A standalone system plays music from a USB drive, so there is less to go wrong on stage. It also feels closer to the gear in clubs. The cost is higher, and it takes up more space. If you play paid events, it is worth thinking about. If you only play at home, a controller is better value.',
          'The [AlphaTheta XDJ-AN](/shop/dj-live-sound/alphatheta-xdj-an-standalone-dj-controller/) is the smaller standalone model. The [AlphaTheta Omnis Duo](/shop/dj-live-sound/alphatheta-omnis-duo-portable-all-in-one-dj-system/) is portable, for parties away from home. The [AlphaTheta XDJ-AZ DJ system](/shop/dj-live-sound/alphatheta-xdj-az-all-in-one-dj-system/) is the large all-in-one unit.',
        ],
      },
    ],
    faq: [
      { q: 'What is the difference between a CDJ and an XDJ?', a: 'A CDJ is one player, so you need two of them and a mixer. The [AlphaTheta CDJ-3000X](/shop/dj-live-sound/alphatheta-cdj-3000x-flagship-professional-dj-player/) is the club model. An XDJ all-in-one has the decks and mixer together.' },
      { q: 'Which mixer suits smooth, long blends?', a: 'The [AlphaTheta Euphonia rotary mixer](/shop/dj-live-sound/alphatheta-euphonia-professional-rotary-mixer/) uses knobs instead of faders, which many house and disco DJs like.' },
      { q: 'Do the AlphaTheta HDJ F10 wireless DJ headphones include a transmitter?', a: 'This [HDJ-F10 set](/shop/dj-live-sound/alphatheta-hdj-f10-dj-headphones-w-hp-tx01-transmitter/) comes with the HP-TX01 transmitter, so there is no cable between you and the mixer.' },
      { q: 'Does AlphaTheta make gear for producing music?', a: 'Yes. The [SLAB](/shop/keys-synths/alphatheta-slab-music-production-controller/) is a production controller, and the [CHORDCAT](/shop/keys-synths/alphatheta-chordcat-8-track-groovebox/) is a small groovebox with eight tracks.' },
    ],
  },

  ams: {
    title: 'AMS Music Stand, Throne & Percussion',
    description: 'Find an AMS music stand, junior drum throne, amp stand, glockenspiel or small percussion for school and home. AUD inc. GST, local stock.',
    h1: 'AMS Music Stand, Percussion & Accessory Range',
    intro: 'You can choose an AMS music stand to carry or one to leave in place. The range also has low-cost thrones, amp stands and percussion.',
    sections: [
      {
        heading: 'Which AMS music stand should you choose?',
        paragraphs: [
          'If you travel to lessons, choose a folding music stand with a bag, because it is light and fits in a car. If the stand stays at home or in a classroom, choose a heavy-duty one with a solid desk. It holds thick books and is harder to knock over. Always tighten each joint before you load it.',
          'The [Xtreme MS75](/shop/brass-woodwind/ams-xtreme-ms75-music-stand-w-bag/) folds and comes with a bag. The [Xtreme MST5](/shop/brass-woodwind/ams-xtreme-heavy-duty-music-stand-mst5/) is a heavy duty music stand for home, school or a small stage. For a tablet, check that the desk has a lip that is deep enough to hold it safely.',
        ],
      },
      {
        heading: 'What percussion suits a school or a young player?',
        paragraphs: [
          'A glockenspiel teaches notes and simple tunes, and the sound is clear enough for a class to follow. Small items like bells and a vibraslap are easy to play, so every child can join in. Buy the right mallets as well, since hard ones sound bright and can mark softer bars. Store small parts in a labelled box.',
          'The [Mitello 32-note glockenspiel](/shop/drums-percussion/ams-mitello-ed562-32-note-glockenspiel/) also comes as a [kit](/shop/drums-percussion/ams-mitello-ed561-32-note-glockenspiel-kit/). For small sounds, there is an 11-inch [vibraslap](/shop/drums-percussion/ams-powerbeat-11in-vibraslap/), a set of [sleigh bells](/shop/drums-percussion/ams-hand-sleigh-bells-plastic-handle/) and a [10-inch gong](/shop/drums-percussion/ams-10-inch-gong-with-stand-and-beater/) with a stand and beater.',
        ],
      },
    ],
    faq: [
      { q: 'Which drum throne or drum stool fits a child?', a: 'The [DA1210](/shop/drums-percussion/ams-dxp-da1210-junior-drum-throne/) and the [DA1216](/shop/drums-percussion/ams-powerbeat-da1216-junior-size-drum-throne/) are junior sizes. Set the seat so the child’s knees sit a little below the hips.' },
      { q: 'Why use a guitar amp stand?', a: 'It lifts and tilts the speaker toward you, so you hear yourself better at a lower volume. See the [low amp stand](/shop/amps-effects/ams-am209-low-amp-stand-black/) or the [heavy-duty one](/shop/amps-effects/ams-am203-heavy-duty-amp-stand/).' },
      { q: 'Do you have a desktop microphone stand?', a: 'Yes. The [Xtreme MA341](/shop/music-audio/ams-xtreme-ma341-desktop-microphone-stand/) is a small desk mic stand for podcasts, calls and simple recording.' },
      { q: 'Can I buy an AMS music stand for a whole class?', a: 'Yes. [Contact us](/contact/) with the number you need, and we will check stock and delivery for your school.' },
    ],
  },

  kiloview: {
    title: 'Kiloview Encoder, Decoder & NDI Range',
    description: 'Choose a Kiloview encoder, decoder or NDI converter to send HDMI and SDI video over a network. Genuine Australian stock, AUD inc. GST.',
    h1: 'Kiloview Encoder, Decoder & NDI Converter Range',
    intro: 'A Kiloview encoder turns camera video into a network stream. A decoder at the other end turns it back into a picture on a screen.',
    sections: [
      {
        heading: 'Which Kiloview encoder do you need?',
        paragraphs: [
          'First, decide where the video is going. To send a stream over the internet to a website or another site, choose an H.264 or H.265 encoder. To move video around one building with very little delay, choose an NDI converter. Then match the plug on your camera, which will be HDMI or SDI.',
          'The [Kiloview E3](/shop/audio-visual/kiloview-e3-hdmi-sdi-dual-channel-video-encoder/) takes HDMI and SDI, and it is made for streaming. For a local network, the [Kiloview N6](/shop/audio-visual/kiloview-n6-hdmi-to-ndi-ndi-hx-bidirectional-converter/) is a Kiloview NDI encoder for HDMI, and the [Kiloview N5](/shop/audio-visual/kiloview-n5-3g-sdi-to-ndi-ndi-hx-2-3-bidirectional-converter/) does the same for SDI.',
        ],
      },
      {
        heading: 'What do you need at the other end?',
        paragraphs: [
          'If the video goes to a computer, software such as OBS or vMix can often read the stream. If it goes to a TV, a projector or a switcher, you need a decoder. Bi-directional converters can do either job, one at a time. Use wired network cable, because Wi-Fi can drop frames when it is busy.',
          'The [Kiloview D260](/shop/audio-visual/kiloview-d260-hd-ip-to-sdi-hdmi-video-decoder/) is an HD Kiloview decoder with SDI and HDMI outputs. The [Kiloview D350](/shop/audio-visual/kiloview-d350-4k-h-265-h-264-ip-video-decoder/) works in 4K. For 12G-SDI cameras, the [Kiloview N50](/shop/audio-visual/kiloview-n50-12g-sdi-usb-to-ndi-bidirectional-converter/) converts to NDI in either direction.',
        ],
      },
    ],
    faq: [
      { q: 'Can a Kiloview encoder send video to two places?', a: 'Usually, yes. Many models can send more than one stream, such as a live site and a recording. Your upload speed must be able to handle both.' },
      { q: 'What is the Kiloview Cube X1?', a: 'The [Cube X1](/shop/audio-visual/kiloview-cube-x1-ndi-core-switcher/) manages and routes many NDI sources on one network. It helps larger sites, such as campuses and venues.' },
      { q: 'Can I mount several units in a rack?', a: 'Yes. There is a [1RU rackmount](/shop/audio-visual/kiloview-rackmount-for-n3-n30-n4-n40-n5-and-n6-1-ru/) for N-series converters, and a [four-slot chassis](/shop/audio-visual/kiloview-ru01-1u-4ch-redundant-power-rackmount-device/) with backup power for cards.' },
      { q: 'Do I need a special network switch?', a: 'Use a gigabit switch as a minimum. For many cameras or 4K, ask your network person to check the total speed first.' },
    ],
  },

  lowepro: {
    title: 'Lowepro Camera Bags, Slings & Backpacks',
    description: 'Shop Lowepro camera bags: ProTactic and Flipside backpacks, slings, shoulder bags and hiking packs. Genuine stock, AUD inc. GST.',
    h1: 'Lowepro Camera Bags & Backpacks',
    intro: 'Lowepro camera bags cover short walks, city trips and long hikes. List the gear you really carry, then choose the style that suits your day.',
    sections: [
      {
        heading: 'Which Lowepro camera bags suit your gear?',
        paragraphs: [
          'Lay your gear on a table and measure the longest lens with its hood. One camera and two lenses fit in a sling or a shoulder bag. A camera, three lenses, a flash and a laptop need a backpack. Leave a little space, but not too much, because a heavy bag often stays at home.',
          'The [Lowepro Tahoe CS 20](/shop/cases-bags/lowepro-tahoe-cs-20-camera-pouch-black/) is a pouch for a small camera. The [Lowepro Adventura SH 160 III](/shop/cases-bags/lowepro-adventura-sh-160-iii-shoulder-bag-black/) is a shoulder bag. The [Flipside 300](/shop/cases-bags/lowepro-flipside-300-aw-iii-black/) is a Lowepro photo backpack for a small kit, and the [Flipside 400](/shop/cases-bags/lowepro-flipside-400-aw-iii-backpack-black/) holds more.',
        ],
      },
      {
        heading: 'Should you choose a sling or a backpack?',
        paragraphs: [
          'A sling swings to the front, so you can change lenses without taking it off. It is great in a city, but all the weight sits on one shoulder. A backpack spreads the load across both shoulders, so it is better for long days. For travel, look for a pack with room for a jacket and a laptop.',
          'The [ProTactic Lite sling](/shop/cases-bags/lowepro-protactic-lite-slx-110-aw-iii-sling-bag-black-4l/) is a small four-litre bag. The [ProTactic BP 450](/shop/cases-bags/lowepro-protactic-bp-450-aw-iii-backpack-black-28l/) is a tough Lowepro backpack for full kits. For hiking, the [PhotoSport Pro 70L](/shop/cases-bags/lowepro-photosport-pro-iii-70l-backpack-s-m/) carries camping gear too.',
        ],
      },
    ],
    faq: [
      { q: 'What does AW mean on Lowepro camera bags?', a: 'It means All Weather. These bags come with a cover that you pull over the bag in rain. Dry the cover before you pack it away.' },
      { q: 'Is the Lowepro Slingshot SL 250 AW III black model good for travel?', a: 'Yes. The [Slingshot](/shop/cases-bags/lowepro-slingshot-sl-250-aw-iii-black/) gives you fast access in busy places. Keep the zip against your body in crowds.' },
      { q: 'Which Lowepro backpack has wheels?', a: 'The [Pro Trekker RLX 450](/shop/cases-bags/lowepro-pro-trekker-rlx-450-aw-ii-backpack-black/) rolls and can also be worn on your back. Check your airline’s cabin size and weight limits first.' },
      { q: 'Do you ship Lowepro Australia-wide?', a: 'Yes. We ship across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  nord: {
    title: 'Nord Keyboard, Stage Piano & Synth Range',
    description: 'Compare every Nord keyboard we stock: Stage 4, Electro 7, Piano 6, Grand 2, Wave 2, Lead A1 and Organ 3. Genuine stock, AUD inc. GST.',
    h1: 'Nord Keyboard, Piano & Synth Range',
    intro: 'A Nord keyboard is easy to spot by its red case, and quick to use on stage. Choose by the sounds you need most, then by the feel of the keys.',
    sections: [
      {
        heading: 'Which Nord keyboard should you choose?',
        paragraphs: [
          'Think about your main sound. If you play mostly piano, choose the Piano or the Grand. If you play organ and electric piano in a band, choose the Electro. If you need piano, organ and synth parts at the same time, choose the Stage. Each family has a different price, so do not pay for sounds you will not use.',
          'The [Nord Electro 7 61](/shop/keys-synths/nord-electro-7-61-semi-weighted-waterfall-keyboard/) is light and suits organ players. The [Nord Piano 6 with 88 keys](/shop/keys-synths/nord-piano-6-88-grand-weighted-action-piano-88-note/) is for pianists. The [Nord Stage 4 88](/shop/keys-synths/nord-stage-4-88-keyboard-w-weighted-keys/) has piano, organ and synth sections together.',
        ],
      },
      {
        heading: 'Do you need weighted or semi-weighted keys?',
        paragraphs: [
          'Weighted keys feel like a real piano, so they suit piano parts and practice. They are also heavier to carry. Semi-weighted waterfall keys are quick and smooth, which helps with organ slides and synth lines. If you play both styles, try a 73-note weighted model, because it is a fair middle point between feel and weight.',
          'The [Nord Electro 7 HP](/shop/keys-synths/nord-electro-7-73-hp-hammer-action-keyboard/) has 73 hammer-action keys. The [compact Nord Stage 4 keyboard](/shop/keys-synths/nord-stage-4-compact-keyboard-w-semi-weighted-keys/) is semi-weighted. The [Nord Grand 2](/shop/keys-synths/nord-grand-2-88-note-weighted-keyboard/) has 88 weighted keys for players who want the most piano-like feel.',
        ],
      },
    ],
    faq: [
      { q: 'Which Nord keyboard is best for synth sounds?', a: 'The Nord Wave 2 performance synthesizer. The [Wave 2](/shop/keys-synths/nord-wave-2-fm-and-va-61-key-performance-synthesizer/) has 61 keys. The [Lead A1](/shop/keys-synths/nord-lead-a1-49-key-analog-modelling-synthesizer/) is smaller and costs less.' },
      { q: 'Is there a real organ-style model?', a: 'Yes. The [Nord Organ 3](/shop/keys-synths/nord-organ-3-dual-61-key-waterfall-rotary-sim-usb-midi/) has two 61-note keyboards and a rotary speaker effect.' },
      { q: 'What is the Nord Drum 3P modeling percussion synthesizer?', a: 'The [Drum 3P](/shop/keys-synths/nord-drum-3p-drum-synthesiser/) has six pads that you play with sticks. It creates its own drum sounds.' },
      { q: 'Which stand and speakers fit?', a: 'There is a [Nord keyboard stand](/shop/keys-synths/nord-keyboard-stand-ex-keyboard-not-included/) and a pair of [piano monitors](/shop/keys-synths/nord-piano-monitors-speaker-system-pair/). Tell us your model, and we will check the fit.' },
    ],
  },

  palmer: {
    title: 'Palmer Pedalbay Boards, Power & Monicon',
    description: 'Compare Palmer Pedalbay boards from 40cm to 80cm, plus power supplies, Monicon controllers and amp attenuators. AUD inc. GST, Australian stock.',
    h1: 'Palmer Pedalbay Boards and Studio Gear',
    intro: 'The Palmer Pedalbay range covers light guitar pedal boards that come with a soft case. Palmer also makes power supplies, monitor controllers and speaker tools.',
    sections: [
      {
        heading: 'Which Palmer Pedalbay size do you need?',
        paragraphs: [
          'Lay your pedals on the floor in the order you play them, then measure the full width. Add a little room for cables and plugs between them. The number in each name is roughly the width in centimetres, so a 60 board is about 60cm wide. Leave space for one more pedal.',
          'The [Palmer Pedalbay 40](/shop/amps-effects/palmer-pedalbay-40-lightweight-variable-pedalboard-with-protective-softcase-45-c/) suits a small set of pedals. The [Palmer Pedalbay 60](/shop/amps-effects/palmer-pedalbay-60-lightweight-variable-pedalboard-w-protective-softcase-60-cm/) is a good middle size, and the [Palmer Pedalbay 80](/shop/amps-effects/palmer-pedalbay-80-lightweight-variable-pedalboard-w-protective-softcase-80-cm/) holds a larger rig.',
        ],
      },
      {
        heading: 'How do you power the pedals?',
        paragraphs: [
          'Check the voltage, the current and the plug polarity printed on every pedal before you connect it. Add up the current for all of them and choose a supply that gives more than that total. The wrong voltage or polarity can damage a pedal, so never guess. Your pedal manuals list the right numbers.',
          'Palmer pedalboard power supplies include the [PWT 06](/shop/amps-effects/palmer-pwt-06-iec-universal-pedalboard-power-supply-with-usb/) and the larger [PWT 12](/shop/amps-effects/palmer-pwt-12-iec-universal-pedalboard-power-supply-with-usb/). You can also buy a [60cm board with a power bar](/shop/amps-effects/palmer-pedalbay-60-pb-pedalboard-w-wtpb60-powerbar/) as a set.',
        ],
      },
      {
        heading: 'What does a monitor controller do?',
        paragraphs: [
          'It sits between your audio interface and your speakers and gives you one volume knob within reach. A passive controller needs no power and does one simple job. An active controller needs power and usually adds more inputs, speaker outputs or headphone sockets. Pick the one that matches the number of speakers you use.',
          'The Palmer Monicon comes in [small](/shop/music-audio/palmer-monicon-s-g2-passive-monitor-controller-small/), [medium](/shop/music-audio/palmer-monicon-m-g2-passive-monitor-controller-medium/), [large](/shop/music-audio/palmer-monicon-l-g2-active-passive-monitor-controller-large/) and [XL](/shop/music-audio/palmer-monicon-xl-active-studio-monitor-controller/) versions.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Palmer Pedalbay come with a case?', a: 'The standard boards are listed with a protective soft case. Check the product page if you are buying a set with a power bar.' },
      { q: 'Which guitar amp attenuator matches my amp?', a: 'Match the ohms. Use the [8 ohm PDI-06](/shop/amps-effects/palmer-pdi-06-l-08-power-attenuator-8-ohms/) with an 8 ohm output and the [16 ohm PDI-06](/shop/amps-effects/palmer-pdi-06-l16-power-attenuator-16-ohms/) with a 16 ohm output.' },
      { q: 'Can I compare many speakers in a showroom?', a: 'Yes. The [Grand Audition MKII](/shop/music-audio/palmer-grand-audition-mkii-24-channel-loudspeaker-switching-system/) is a 24-channel system for switching between loudspeakers.' },
      { q: 'Do you deliver across Australia?', a: 'Yes. Orders over $500 AUD ship free. See [shipping](/shipping/) for costs and delivery times.' },
    ],
  },

  samsung: {
    title: 'Samsung QET Displays, Monitors & SSDs',
    description: 'Shop Samsung QET 4K business displays in 50, 55 and 75 inch, plus desktop monitors and portable SSDs. Prices in AUD inc. GST, Australian stock.',
    h1: 'Samsung QET Displays, Monitors and Drives',
    intro: 'The Samsung QET series is a line of 4K screens made for business use. We also stock Samsung desktop monitors and fast portable drives for video files.',
    sections: [
      {
        heading: 'Which Samsung QET size suits your room?',
        paragraphs: [
          'Start with how far away people will stand or sit. A 50 inch screen works for a small meeting room or a shop counter. A 55 inch screen suits a medium room. A 75 inch screen is easier to read from the back of a large room. Measure the wall and the doorway before you order.',
          'Compare the [Samsung QET 50](/shop/computers/samsung-qet-50in-led-uhd-pro-display/), the [Samsung QET 55](/shop/computers/samsung-qet-55in-led-uhd-pro-display/) and the [Samsung QET 75](/shop/computers/samsung-qet-75in-led-uhd-pro-display/). All three are listed as UHD, which is another name for 4K.',
        ],
      },
      {
        heading: 'Is a commercial display different from a home TV?',
        paragraphs: [
          'Yes, in the job it is built for. A commercial display is made to show menus, notices or slides for much of the day, and it can usually be managed for business use. A home TV is designed for watching shows. Check the daily running hours and the mounting pattern before you choose.',
          'If you want a digital signage display, tell us what will play the content and how many hours it will run. We can check that the screen suits the job before you buy.',
        ],
      },
      {
        heading: 'Which Samsung monitor or drive is right for your desk?',
        paragraphs: [
          'For office work, a 24 inch monitor with Full HD is clear and saves space. Larger curved monitors wrap the picture around you a little, which some people find comfortable. For video files, choose a portable drive by size first, then by speed. Your computer’s USB port also limits how fast it runs.',
          'See the [24 inch S40GC](/shop/computers/samsung-viewfinity-s40gc-24in-fhd-75hz-ips-business-monitor/), the curved [27 inch S39GD](/shop/computers/samsung-s39gd-27in-curve-fhd-100hz-va-led-monitor/) and the [37 inch 4K S80UD](/shop/computers/samsung-viewfinity-s80ud-37in-uhd-60hz-5ms-va-monitor/). For drives, compare the [T7 Shield 1TB](/shop/computers/samsung-t7-shield-black-portable-ssd-1tb/) with the [T9 2TB](/shop/computers/samsung-2tb-t9-portable-ssd-black/).',
        ],
      },
    ],
    faq: [
      { q: 'Is the Samsung QET range 4K?', a: 'Yes. Each QET screen we list is UHD, which means 3840 x 2160 pixels.' },
      { q: 'Can I edit video from a Samsung portable SSD?', a: 'Yes, many editors do. Use a fast USB port and the right cable, and always keep a second copy of your files.' },
      { q: 'What is the Samsung 990 PRO?', a: 'The [990 PRO 2TB](/shop/computers/samsung-990-pro-2tb-pcie-4-0-m-2-2280-nvme-ssd-mz-v9p2t0bw/) is a drive that fits inside a computer with an M.2 slot. It is not a plug-in USB drive.' },
      { q: 'How are large screens delivered?', a: 'We send them by road with tracking. Read our [shipping](/shipping/) page, or [contact us](/contact/) about access at your building.' },
    ],
  },

  shimoda: {
    title: 'Shimoda Camera Bag Range & Core Units',
    description: 'Find the right Shimoda camera bag: Action X packs, Urban Explore, rollers and core units to fit your camera. AUD inc. GST, Australian stock.',
    h1: 'Shimoda Camera Bag Range',
    intro: 'A Shimoda camera bag is built in two parts: an outer pack for travel and a padded insert, called a core unit, that holds your camera and lenses.',
    sections: [
      {
        heading: 'Which Shimoda camera bag should you choose?',
        paragraphs: [
          'Think about how long you will be out and what you carry. A 25 or 30 litre pack suits a day trip with a small kit. A 40 or 50 litre pack leaves room for clothes and food. A 70 litre pack is for long trips or big lenses. Smaller packs are easier to take on a plane.',
          'The [Shimoda Action X30 V2](/shop/cases-bags/shimoda-action-x30-v2-starter-kit-yellow/) and [Shimoda Action X50 V2](/shop/cases-bags/shimoda-action-x50-v2-starter-kit-yellow/) come as starter kits. For large loads, see the [Shimoda X70 HD](/shop/cases-bags/shimoda-action-x70-hd-starter-kit-army-green/). In the city, the [Shimoda Urban Explore 25](/shop/cases-bags/shimoda-urban-explore-backpack-boa-25l/) is a slimmer choice.',
        ],
      },
      {
        heading: 'What are Shimoda core units?',
        paragraphs: [
          'Shimoda core units are padded boxes with dividers that slide into the pack and hold your gear. You can take one out and leave it at home when you want a normal travel bag. Mirrorless units are shallower, DSLR units are deeper, and DV units are made for video cameras and larger bodies.',
          'Compare the [medium mirrorless unit](/shop/cases-bags/shimoda-mirrorless-core-unit-v2-medium/), the [large DSLR unit](/shop/cases-bags/shimoda-dslr-core-unit-v3-large/) and the [extra large DV unit](/shop/cases-bags/shimoda-dv-core-unit-v2-extra-large/). Check that the size fits your pack before you order.',
        ],
      },
      {
        heading: 'Do you need a starter kit or the pack alone?',
        paragraphs: [
          'Choose a starter kit if this is your first Shimoda backpack, because it includes a core unit as well as the pack. Choose the pack alone if you already own a core unit that fits. Buying the parts separately also lets you pick a deeper or larger insert for your camera.',
          'The [Action X30 V2 backpack](/shop/cases-bags/shimoda-action-x30-v2-backpack-yellow/) is sold on its own. There is also a [women’s X40 V2 starter kit](/shop/cases-bags/shimoda-action-x40-v2-women-s-starter-kit-teal/) with a different strap shape.',
        ],
      },
    ],
    faq: [
      { q: 'Can I take a Shimoda camera bag on a plane?', a: 'Often, but it depends on the airline and the pack size. Check the cabin size and weight limits for your ticket before you pack.' },
      { q: 'Is there a Shimoda roller?', a: 'Yes. The [DV Roller](/shop/cases-bags/shimoda-dv-roller-black/) has wheels, so you can pull a heavy video kit instead of carrying it.' },
      { q: 'Will my camera fit in a core unit?', a: 'Measure your camera with its longest lens attached, then compare that with the inside size of the unit. We can check it for you.' },
      { q: 'Can I return a bag that does not fit?', a: 'Eligible items can come back within 30 days. Read our [returns](/returns/) page for the conditions.' },
    ],
  },

  ufip: {
    title: 'UFIP Cymbals: Bionic, Class & Supernova',
    description: 'Shop UFIP cymbals in Australia: Bionic, Class, Natural and Supernova crashes, rides, hi-hats and packs. Prices in AUD inc. GST, Australian stock.',
    h1: 'UFIP Cymbals from Italy',
    intro: 'UFIP cymbals are made in Italy, in the town of Pistoia. We stock crashes, rides, hi-hats, splashes and a full pack across several series.',
    sections: [
      {
        heading: 'Which UFIP cymbals suit your playing?',
        paragraphs: [
          'Match the weight to how hard you play. Light cymbals open up quickly and suit softer rooms, studio work and jazz. Medium cymbals cover most styles. Heavy cymbals are louder and have a clearer stick sound, so they suit rock and big stages. Pick your hi-hats and ride first, as you play them most.',
          'The UFIP Class Series has lighter choices such as the [17 inch light crash](/shop/drums-percussion/ufip-17in-class-series-crash-light/). The UFIP Bionic Series includes a [20 inch heavy ride](/shop/drums-percussion/ufip-20in-bionic-series-heavy-ride/) for louder music.',
        ],
      },
      {
        heading: 'What size should you buy?',
        paragraphs: [
          'Larger cymbals are lower in pitch, louder and ring for longer. Smaller ones are higher and quicker to fade. A common first set is 14 inch hi-hats, a 16 or 18 inch crash and a 20 inch ride. Add a splash or a china later when you want an extra effect.',
          'Start with the [14 inch Class hi-hats](/shop/drums-percussion/ufip-14in-class-series-light-hi-hats/), then add a UFIP crash such as the [18 inch Bionic](/shop/drums-percussion/ufip-18in-bionic-series-crash/). For a UFIP ride with a wider sound, look at the [22 inch medium ride](/shop/drums-percussion/ufip-22in-bionic-series-medium-ride/).',
        ],
      },
      {
        heading: 'Is a pack better value than single cymbals?',
        paragraphs: [
          'A pack is an easy choice if you are starting from nothing, because the sizes are already chosen to work together. Single cymbals make more sense when you like most of your set and want to replace one part. Compare the total cost of the sizes you would really use.',
          'The [Supernova set](/shop/drums-percussion/ufip-supernova-series-cymbal-pack-14-16-18-20/) is a UFIP cymbal pack with 14, 16, 18 and 20 inch sizes. The UFIP Supernova line also has a [14 inch china](/shop/drums-percussion/ufip-14in-supernova-series-china/).',
        ],
      },
    ],
    faq: [
      { q: 'Where are UFIP cymbals made?', a: 'They are made in Pistoia, Italy, a town with a long history of cymbal and bell making.' },
      { q: 'Do UFIP hi hats come as a pair?', a: 'Yes. Hi-hats are listed as a pair, with a top and a bottom cymbal. Sizes run from 10 to 16 inches.' },
      { q: 'What is in the UFIP Natural Series?', a: 'We list the [16 inch light hi-hats](/shop/drums-percussion/ufip-16in-natural-series-light-hi-hats/), a large pair for a lower, broader sound.' },
      { q: 'How do I stop a cymbal from cracking?', a: 'Use felts and a sleeve on the stand, leave the wing nut a little loose, and strike with a glancing blow instead of hitting straight into the edge.' },
    ],
  },

  audient: {
    title: 'Audient Interface Range: EVO, iD & ORIA',
    description: 'Pick the right Audient interface: EVO 4, EVO 8, iD14, iD44, iD48 and ORIA, plus preamps and controllers. AUD inc. GST, Australian stock.',
    h1: 'Audient Interface and Preamp Range',
    intro: 'An Audient interface connects microphones, instruments and speakers to your computer. The EVO models are simple to set up, and the iD models give you more control.',
    sections: [
      {
        heading: 'Which Audient interface do you need?',
        paragraphs: [
          'Count how many things you will record at the same time. One singer with a guitar needs two inputs. A podcast with four people needs four. A full drum kit needs eight or more. Buy for the most you expect to record at once, because you cannot add microphone inputs to every model later.',
          'The [Audient EVO4](/shop/music-audio/audient-evo4-2ch-audio-interface-w-smart-gain/) has two channels and suits one person. The [Audient EVO 8 audio interface](/shop/music-audio/audient-evo-8-audio-interface-w-smart-gain/) is the next step up. The [Audient iD14 audio interface](/shop/music-audio/audient-id14-10in-6out-audio-interface/) can grow with extra digital inputs.',
        ],
      },
      {
        heading: 'What does Smartgain do on the EVO models?',
        paragraphs: [
          'Smartgain sets the recording level for you. You press the button, then sing or play for a few seconds, and the interface picks a level that should not distort. It is helpful if you are new to recording or work alone. You can still turn the level up or down by hand afterwards.',
          'If you need a microphone as well, the [EVO Start Recording Bundle](/shop/music-audio/audient-evo4-srb-start-recording-bundle-interface-w-mic-headphones/) adds a mic and headphones to the EVO 4.',
        ],
      },
      {
        heading: 'How can you add more microphone inputs?',
        paragraphs: [
          'Many larger interfaces have an optical socket called ADAT. A separate eight-channel preamp can plug into it and add eight more microphone inputs, which is enough for a drum kit. Check that your interface has an ADAT input, and check how many channels it accepts at your chosen sample rate.',
          'The [Audient EVO SP8](/shop/music-audio/audient-evo-sp8-8-channel-smart-preamp-ad-da/) and [Audient ASP800](/shop/music-audio/audient-asp800-8-channel-mic-preamp/) both add eight channels. For a larger desk setup, compare the [iD44](/shop/music-audio/audient-id44-20in-24out-audio-interface/) and the [Audient iD 48](/shop/music-audio/audient-id48-24in-32out-audio-interface/).',
        ],
      },
    ],
    faq: [
      { q: 'Is an Audient interface good for beginners?', a: 'Yes. The EVO 4 and EVO 8 have few buttons and can set the recording level for you.' },
      { q: 'What is the Audient ORIA for?', a: 'The [ORIA](/shop/music-audio/audient-oria-audio-interface-monitor-controller/) is an interface and monitor controller for surround and immersive mixing. The smaller [ORIA MINI](/shop/music-audio/audient-oria-mini-inline-dsp-room-calibration-system/) corrects the sound of your speakers in your room.' },
      { q: 'Is the Audient NERO an audio interface?', a: 'No. The [NERO](/shop/music-audio/audient-nero-desktop-monitor-controller/) controls volume and speaker selection. You still need an interface to record.' },
      { q: 'Do condenser microphones work with these?', a: 'Yes. The microphone inputs supply 48V phantom power, which most condenser microphones need.' },
    ],
  },

  lp: {
    title: 'LP Latin Percussion Instruments Australia',
    description: 'Shop LP Latin Percussion instruments: cabasas, claves, chimes, triangles, guiros and the Vibra-Slap. Prices in AUD inc. GST, Australian stock.',
    h1: 'LP Latin Percussion Instruments',
    intro: 'LP Latin Percussion instruments are the small sounds that bring a song to life. We stock hand percussion, chimes and a table to hold it all.',
    sections: [
      {
        heading: 'Which LP Latin Percussion instruments should you start with?',
        paragraphs: [
          'Start with three sounds that do different jobs. Claves give a sharp click that keeps time. A cabasa gives a soft scraping sound for steady patterns. A triangle gives a bright ring for accents. These three are small, easy to learn, and useful in school bands, churches and home recordings.',
          'Try the [Traditional Clave](/shop/drums-percussion/lp-latin-percussion-lp-traditional-clave-maple-lp262/) in maple, the [mini Afuche Cabasa](/shop/drums-percussion/lp-latin-percussion-lp-afuche-cabasa-mini-black-lp234-bk/) and the [5 inch triangle](/shop/drums-percussion/lp-latin-percussion-lp-5in-triangle-lp311b/).',
        ],
      },
      {
        heading: 'How do you play a cabasa and a guiro?',
        paragraphs: [
          'For a cabasa, rest the beads in one palm and twist the handle with your other hand. Short twists make short sounds. For a guiro, hold it in one hand and scrape along the ridges with a stick. Long scrapes and short taps together make the pattern most people know.',
          'The [standard cabasa](/shop/drums-percussion/lp-latin-percussion-lp-afuche-cabasa-standard-lp234a/) is a larger Latin Percussion cabasa with a fuller sound. The [Super Guiro](/shop/drums-percussion/lp-latin-percussion-lp-super-guiro-lp243/) is the Latin Percussion guiro we list.',
        ],
      },
      {
        heading: 'Which chimes suit your setup?',
        paragraphs: [
          'Bar chimes are thin metal bars hung in a row, and you sweep a finger or stick along them. More bars give a longer sweep. A single row is lighter and cheaper. A double row sounds thicker and lasts longer. Either one needs a stand or a clamp, so check your hardware first.',
          'Compare two sets of Latin Percussion chimes: the [Aspire 24-bar set](/shop/drums-percussion/lp-latin-percussion-lp-aspire-24-bar-chimes-lpa280/) and the [72-bar double row](/shop/drums-percussion/lp-latin-percussion-lp-72-bar-chimes-double-row-lp513/).',
        ],
      },
    ],
    faq: [
      { q: 'What is a Latin Percussion Vibra Slap?', a: 'It is a bent metal rod with a wooden ball and a box of loose pins. Hit the ball and it rattles. See the [standard](/shop/drums-percussion/lp-latin-percussion-lp-vibra-slap-standard-lp208/) and the [Deluxe II](/shop/drums-percussion/lp-latin-percussion-lp-vibra-slap-ii-deluxe-lp209/).' },
      { q: 'Are Latin Percussion claves all wood?', a: 'No. We list wooden pairs and the fibreglass [King Klave](/shop/drums-percussion/lp-latin-percussion-lp-king-klave-lp597/). Each material has its own tone.' },
      { q: 'Is there a Latin Percussion table for small instruments?', a: 'Yes. The [LP760A table](/shop/drums-percussion/lp-latin-percussion-lp-percussion-table-26-75x20-75-in-lp760a/) keeps small items within reach on stage.' },
      { q: 'Are LP Latin Percussion instruments good for schools?', a: 'Yes. Many of them need little practice to use. Small parts can be a choking risk, so supervise young children.' },
    ],
  },

  mackie: {
    title: 'Mackie Speakers: Thump, SRM, SRT & ShowBox',
    description: 'Compare Mackie speakers for bands, DJs and events: Thump, SRM V-Class, SRT, battery Thump GO and ShowBox. AUD inc. GST, Australian stock.',
    h1: 'Mackie Speakers and Mixers',
    intro: 'Mackie speakers are powered, so the amplifier is already inside the box. Choose by the size of your crowd, the kind of sound and whether you have mains power.',
    sections: [
      {
        heading: 'Which Mackie speakers suit your event?',
        paragraphs: [
          'For speech and acoustic music in a small room, a 10 or 12 inch speaker is easy to carry and clear enough. For DJs and bands, a 15 inch speaker gives deeper bass. For dance music, add a subwoofer as well. Two speakers on stands will cover a room more evenly than one.',
          'The Mackie Thump speakers are the lower-cost line. See the [Mackie Thump 212](/shop/audio-visual/mackie-thump212-1400w-12-powered-pa-loudspeaker-system/) and the [Mackie Thump 215](/shop/audio-visual/mackie-thump215-1400w-15-powered-pa-loudspeaker-system/). The [SRM212 V-Class](/shop/audio-visual/mackie-srm212-v-class-12-2000w-high-performance-powered-loudspeaker/) is a step up.',
        ],
      },
      {
        heading: 'Which models run on a battery?',
        paragraphs: [
          'Battery speakers suit markets, buskers, outdoor weddings and school ovals, where there is no power point nearby. Run time depends on how loud you play, so charge fully and test at your real volume first. Many also run from the mains, which is the safer choice for a long event.',
          'The [Mackie Thump GO](/shop/audio-visual/mackie-thump-go-8-portable-battery-powered-loudspeaker/) is a small 8 inch speaker, and the [Thump Sub GO](/shop/audio-visual/mackie-thumpsub-go-8-400w-portable-battery-powered-subwoofer/) is a matching Mackie subwoofer. The [Mackie ShowBox](/shop/audio-visual/mackie-showbox-all-in-one-battery-powered-400w-8-live-performance-rig-with-breakaway-mix-control/) has a mixer that lifts off for solo players.',
        ],
      },
      {
        heading: 'Do you need a separate mixer?',
        paragraphs: [
          'Not always. Many powered speakers have two inputs, which is enough for a microphone and a phone or guitar. You need a mixer when you have more sources, or want to control each one from one place. For podcasts and streaming, a digital mixer that connects to a computer is easier.',
          'Our Mackie mixers for creators are the [Mackie DLZ Creator](/shop/music-audio/mackie-dlz-creator-adaptive-digital-mixer-with-mix-agent-technology/) and the smaller [DLZ Creator XS](/shop/music-audio/mackie-dlz-creator-xs-adaptive-digital-streaming-mixer/).',
        ],
      },
    ],
    faq: [
      { q: 'Are Mackie speakers sold as a pair?', a: 'They are listed one at a time unless the product name says otherwise. Order two for stereo or wider cover.' },
      { q: 'What is the difference between the Thump212 and Thump212XT?', a: 'The [XT version](/shop/audio-visual/mackie-thump212xt-1400w-12-powered-pa-loudspeaker-system-with-dsp-and-bluetooth/) adds sound processing and Bluetooth control.' },
      { q: 'Is there a slim column system?', a: 'Yes. The [SRM-Flex](/shop/audio-visual/mackie-srm-flex-portable-1300w-column-pa-system/) is a portable column PA that packs down for transport.' },
      { q: 'Can I pay over time?', a: 'Yes, on eligible orders. See our [financing](/financing/) page for the options and terms.' },
    ],
  },

  'parallel-audio': {
    title: 'Parallel Audio Portable PA Systems',
    description: 'Compare Parallel Audio Helix portable PA systems with up to four wireless receivers for schools, gyms and events. AUD inc. GST, Australian stock.',
    h1: 'Parallel Audio Helix PA Systems',
    intro: 'Parallel Audio makes the Helix line of portable PA systems. Each one is a speaker, amplifier and mixer in a single box that you can move between rooms.',
    sections: [
      {
        heading: 'Which Parallel Audio Helix system do you need?',
        paragraphs: [
          'Choose by the size of the group. The HX-765 is the compact model for classrooms and small meetings. The HX-158X II is the middle choice. The HX-2510 has a 10 inch speaker and suits halls, assemblies and outdoor groups. If you are between two sizes, the larger one will not have to work as hard.',
          'Compare the base models: [HX-765](/shop/audio-visual/parallel-audio-hx-765-00pc-portable-pa-system/), [HX-158X II](/shop/audio-visual/parallel-audio-hx-158x-ii-0000b-portable-pa-system/) and [HX-2510](/shop/audio-visual/parallel-audio-hx-2510-00000b-10-portable-pa-system/). All are built as a portable PA for one person to set up.',
        ],
      },
      {
        heading: 'What do the letters in each model code mean?',
        paragraphs: [
          'Each letter U stands for one UHF wireless receiver already fitted. A code with one U can work with one wireless microphone, and a code with two can work with two at once. A zero means that slot is empty. Count how many people need to speak at the same time.',
          'A wireless PA system with one receiver is the [HX-765 U0PC](/shop/audio-visual/parallel-audio-hx-765-u0pc-portable-pa-system/). For two, see the [HX-158X II UU00B](/shop/audio-visual/parallel-audio-hx-158x-ii-uu00b-portable-pa-system/). For four, see the [HX-2510 UUUU0B](/shop/audio-visual/parallel-audio-hx-2510-uuuu0b-10-two-way-portable-pa-system/).',
        ],
      },
      {
        heading: 'What makes a good PA system for schools?',
        paragraphs: [
          'Look for simple controls, a built-in battery or mains option that suits your yard, and enough receivers for every speaker. Teachers often need one microphone for class and two for assembly. Also think about who will carry it, where it will be charged and stored, and how many people will use it.',
          'You can add a [passive extension speaker](/shop/audio-visual/parallel-audio-hx-2510-sp-passive-extension-speaker/) to an HX-2510 to reach the back of a hall. Not sure which portable PA system is right? [Contact us](/contact/) with your room size.',
        ],
      },
    ],
    faq: [
      { q: 'Do Parallel Audio systems include a microphone?', a: 'The code tells you which receivers are fitted, not which microphones are in the box. Please check with us before you order.' },
      { q: 'Can I add a wireless receiver later?', a: 'Yes, on compatible Helix systems. The [PA-RX8D module](/shop/audio-visual/parallel-audio-pa-rx8d-irda-uhf-receiver-module/) is the UHF receiver we list for this.' },
      { q: 'Do you sell portable PA systems with wireless microphone support?', a: 'Yes. Any model with a U in its code has a receiver for a matching wireless microphone.' },
      { q: 'Is every PA system for sale here available to schools?', a: 'Yes. Send us your list and delivery address through our [contact](/contact/) page, and we will reply with a quote.' },
    ],
  },

  'polar-pro': {
    title: 'PolarPro Filters, Cases & iPhone Kits',
    description: 'Shop PolarPro LiteChaser iPhone cases, variable ND and mist filters, Helix MagLock and the Recon matte box. AUD inc. GST, Australian stock.',
    h1: 'PolarPro Filters and iPhone Kits',
    intro: 'PolarPro makes filters and camera accessories for phones, drones and cinema cameras. Most of our range is the LiteChaser system for iPhone video.',
    sections: [
      {
        heading: 'Which PolarPro kit fits your iPhone?',
        paragraphs: [
          'Match the kit to your exact phone model, because the case and the filter mount are shaped around its cameras. A Pro and a Pro Max are different sizes, so parts do not swap between them. Check the name in your phone’s settings, then look for the same name in the product title.',
          'For a newer phone, see the PolarPro iPhone 17 kits for the [17 Pro](/shop/mobile/polarpro-litechaser-filmmaker-kit-for-iphone-17-pro/) and the [17 Pro Max](/shop/mobile/polarpro-litechaser-filmmaker-kit-for-iphone-17-pro-max/). The [ProCase for iPhone 16 Pro](/shop/mobile/polarpro-litechaser-procase-for-iphone-16-pro/) is a PolarPro iPhone case that accepts LiteChaser parts.',
        ],
      },
      {
        heading: 'Why use an ND filter on a phone or camera?',
        paragraphs: [
          'An ND filter is like sunglasses for the lens. It cuts the light, so you can use a slower shutter speed in bright sun. That gives movement a natural blur instead of a choppy look. A variable filter turns to get darker or lighter, so one filter covers several stops.',
          'The [3-5 stop filter for iPhone 15](/shop/mobile/polarpro-vnd-3-5-filter-for-iphone-15-series-litechaser-pro-15-cases/) is a PolarPro VND filter for most sunny days. A PolarPro mist filter also softens bright lights, as in the [Pro Mist VND 6-7](/shop/mobile/polarpro-litechaser-pro-mist-vnd-6-7-filter-for-iphone-13-and-14-pro-pro-max/).',
        ],
      },
      {
        heading: 'What does PolarPro offer for larger cameras?',
        paragraphs: [
          'There are two main choices. Helix MagLock filters join with magnets, so they go on and off a lens quickly. The Recon is a matte box, which blocks stray light and holds a filter in front of the lens. A matte box suits a full camera rig, while a round filter packs smaller.',
          'See the [PolarPro Helix ND8 with polariser](/shop/video/polarpro-helix-maglock-burkard-series-nd8-nd-circular-polarizer-filter/) and the [PolarPro Recon Directors Kit](/shop/photography/polarpro-recon-vnd-mattebox-directors-kit/).',
        ],
      },
    ],
    faq: [
      { q: 'Does PolarPro LiteChaser work with any phone case?', a: 'No. The filters attach to matching PolarPro LiteChaser cases or cages. Check the phone models in the product name.' },
      { q: 'Is there a drone filter kit?', a: 'Yes. The [Mavic 3 Directors Kit](/shop/video/polarpro-mavic-3-directors-kit/) is made for the DJI Mavic 3. Check that it matches your version of the drone.' },
      { q: 'Can I add an SSD to my iPhone 16 rig?', a: 'Yes. The [LiteChaser SSD mount](/shop/mobile/polarpro-litechaser-ssd-mount-for-iphone-16/) holds a small drive on the rig.' },
      { q: 'What if I order the wrong phone size?', a: 'Tell us quickly. Eligible unused items can come back within 30 days under our [returns](/returns/) policy.' },
    ],
  },

  promark: {
    title: 'Promark Drumsticks: 5A, 5B, 7A & Rods',
    description: 'Shop Promark drumsticks in 7A, 5A, 5B and 2B, with FireGrain, Rebound and Forward models plus rods and grip wrap. AUD inc. GST, Aussie stock.',
    h1: 'Promark Drumsticks and Rods',
    intro: 'Promark drumsticks come in all the common sizes, with wood or nylon tips. We also stock rods for quiet playing and wrap for a better grip.',
    sections: [
      {
        heading: 'Which size of Promark drumsticks should you buy?',
        paragraphs: [
          'The number and letter tell you how thick the stick is. A 7A is thin and light, which suits jazz, quiet rooms and small hands. A 5A is the middle size and a safe first choice. A 5B is thicker and louder. A 2B is thicker again and suits heavy playing or practice.',
          'New players can start with the [5A wood tip](/shop/drums-percussion/promark-5a-wood-tip-drumsticks/). For lighter playing, try the [Promark 7A](/shop/drums-percussion/promark-7a-wood-tip-natural-drumsticks/). The [Promark 747](/shop/drums-percussion/promark-747-natural-wood-tip-drumsticks/) is another classic model.',
        ],
      },
      {
        heading: 'What is the difference between Rebound, Forward and Classic?',
        paragraphs: [
          'It is where the weight sits. Promark Rebound sticks carry the balance nearer your hand, so they feel quick and bounce back easily. Forward sticks carry more weight toward the tip, so each hit feels stronger. Classic sticks keep the traditional shape. The size name still tells you the thickness in each case.',
          'Compare the [Rebound 5A](/shop/drums-percussion/promark-rebound-5a-firegrain-drumsticks/) with the [Promark Forward 5A](/shop/drums-percussion/promark-forward-5a-firegrain-drumsticks/). For a traditional feel, there is the [Promark Classic 5B](/shop/drums-percussion/promark-classic-5b-firegrain-drumsticks/).',
        ],
      },
      {
        heading: 'Is FireGrain worth it?',
        paragraphs: [
          'It can be, if you break sticks often. Promark FireGrain sticks are treated with heat, which hardens the outside of the wood and gives it a dark, burnt look. The aim is a longer life without extra weight. If you play softly or are just starting, plain sticks will do the job.',
          'Heavy players can look at the [Classic 2B FireGrain](/shop/drums-percussion/promark-classic-2b-firegrain-drumsticks/). Whichever you pick, check your Promark drum sticks for cracks and splinters before a show, and carry a spare pair.',
        ],
      },
    ],
    faq: [
      { q: 'Do Promark drumsticks come as a pair?', a: 'Yes. Each listing is for one pair unless the product name says otherwise.' },
      { q: 'Should I choose a wood or nylon tip?', a: 'Wood sounds warmer on cymbals. Nylon sounds brighter and does not chip. The [5B nylon tip](/shop/drums-percussion/promark-5b-nylon-tip-drumsticks/) is a good example.' },
      { q: 'What are rods used for?', a: 'Rods are bundles of thin sticks. They are quieter than drumsticks, so they suit small rooms. See the [Hot Rods](/shop/drums-percussion/promark-hot-rods/) and [Cool Rods](/shop/drums-percussion/promark-cool-rods/).' },
      { q: 'How do I stop sticks from slipping?', a: 'Wrap the handle with [Stick Rapp](/shop/drums-percussion/promark-stick-rapp-black-srbla/), a grip tape that also comes in white and blue.' },
    ],
  },

  'decimator-design': {
    title: 'Decimator Design Converters & Multiviewers',
    description: 'Compare Decimator Design HDMI and SDI converters and multiviewers, from the MD-HX to 16-channel models. AUD inc. GST, Australian stock.',
    h1: 'Decimator Design Converters',
    intro: 'Decimator Design makes small video boxes that convert between HDMI and SDI or show many cameras on one screen. They are common in live events and studios.',
    sections: [
      {
        heading: 'Which Decimator Design converter do you need?',
        paragraphs: [
          'Write down what comes out of your source and what your screen or switcher accepts. If only the plug is different, a cross converter is enough. If the picture size or frame rate is different too, you need a model with scaling. For 4K at high frame rates, look for 12G in the name.',
          'The [Decimator Design MD-HX](/shop/audio-visual/decimator-md-hx-miniature-hdmi-sdi-cross-converter-with-scaling-frame-rate-conversion/) converts both ways and also scales, which makes it a popular all-rounder. The [MD-CROSS V2](/shop/audio-visual/decimator-md-cross-v2-miniature-hdmi-sdi-cross-converter/) is another option, and the [12G-CROSS](/shop/audio-visual/decimator-12g-cross-4k-hdmi-sdi-cross-converter/) handles 4K.',
        ],
      },
      {
        heading: 'What does an SDI multiviewer do?',
        paragraphs: [
          'An SDI multiviewer takes several camera feeds and shows them all on one screen. The director can see every shot at once without a wall of monitors. Count your cameras, then add a spare input or two for graphics or playback. Also check whether the output is HDMI, SDI or both.',
          'For four cameras, see the [DMON-QUAD](/shop/audio-visual/decimator-dmon-quad-4-channel-3g-sdi-multiviewer/). For six, there is the [DMON-6S](/shop/audio-visual/decimator-dmon-6s-6-channel-multi-viewer-with-hdmi-sdi-outputs/). A larger video multiviewer is the [DMON-16S](/shop/audio-visual/decimator-dmon-16s-16-channel-multi-viewer-with-sdi-hdmi-outputs/).',
        ],
      },
      {
        heading: 'When should you use SDI instead of HDMI?',
        paragraphs: [
          'Use SDI for long cable runs and live events. The plugs lock in place, and the signal travels much further over coax than HDMI does over a normal cable. HDMI is fine for short runs between a camera, a laptop and a screen. Many crews use both and place a converter where they meet.',
          'An SDI to HDMI converter such as the [Decimator 2](/shop/audio-visual/decimator-2-3g-hd-sd-sdi-to-hdmi-converter-with-built-in-ntsc-pal-downscaler-analog-audio-outputs/) feeds a normal screen from a broadcast camera.',
        ],
      },
    ],
    faq: [
      { q: 'Is Decimator Design an Australian company?', a: 'Yes. It is an Australian company that designs video equipment for broadcast and live events.' },
      { q: 'Which model works as an HDMI to SDI converter?', a: 'The MD-HX, MD-CROSS V2 and 12G-CROSS all convert HDMI to SDI, and they also convert in the other direction.' },
      { q: 'Is there an HDMI multiviewer?', a: 'Our multiviewers are built around SDI inputs, and several have an HDMI output. If your cameras only have HDMI, ask us before you order.' },
      { q: 'Can I buy a spare power supply?', a: 'Yes. The [12V supply with a locking plug](/shop/audio-visual/decimator-power-supply-12-vdc-with-locking-coax-connector-for-select-decimator-devices/) fits select Decimator devices. Check your model first.' },
    ],
  },

  dxp: {
    title: 'DXP Drums: Snares, Thrones & Stands',
    description: 'Shop DXP drums and hardware: steel, brass, aluminium and maple snares, drum thrones and a boom stand. Prices in AUD inc. GST, Australian stock.',
    h1: 'DXP Drums and Hardware',
    intro: 'DXP drums and hardware are priced for students and working players. Our range covers snare drums, drum thrones and a cymbal boom stand.',
    sections: [
      {
        heading: 'Which DXP drums do we stock?',
        paragraphs: [
          'We stock DXP snare drums, not full kits. They come in 13 and 14 inch sizes with steel, aluminium, brass or maple shells. A new snare is one of the simplest ways to change the sound of a kit you already own. Pick the shell first, then the depth, then the look.',
          'A simple starting point is the [14 x 5 inch aluminium snare](/shop/drums-percussion/dxp-dxp1450a-14x5in-snare-drum-beaded-aluminium-shell/). For wood, see the [14 x 6.5 inch maple snare](/shop/drums-percussion/dxp-dxp150mn-14x6-5in-snare-drum-natural-maple/). Each snare drum for sale here is listed with its size in the name.',
        ],
      },
      {
        heading: 'How does the shell change the sound?',
        paragraphs: [
          'Steel is bright and loud. Aluminium is bright too, but a little drier. Brass is fuller and richer, and it usually costs more. Maple is warm and softer at the edges. Depth matters as well: a shallow piccolo snare sounds sharp and quick, while a deep snare has more body.',
          'Hear the idea by comparing the [brass 14 x 6.5 inch](/shop/drums-percussion/dxp-dxp1465b-14x6-5in-snare-drum-beaded-brass-shell/) with the [steel 13 inch piccolo](/shop/drums-percussion/dxp-dxp1335s-13x3-5in-piccolo-snare-drum-smooth-steel-shell/), which is much shallower.',
        ],
      },
      {
        heading: 'How do you choose a drum throne?',
        paragraphs: [
          'Sit with your feet flat on the pedals and your thighs sloping down slightly. If a stool cannot reach that height, it is the wrong one. A wider or saddle-shaped seat spreads your weight for long sessions. A backrest helps if your lower back gets tired. Always test that it feels steady.',
          'The [heavy-duty DXP drum stool](/shop/drums-percussion/dxp-da1241-drum-stool-heavy-duty-32cm-diameter/) is the simple round choice. The [saddle-seat DXP drum throne](/shop/drums-percussion/dxp-da1275-professional-insaddle-seatin-drum-throne/) and the [hydraulic throne](/shop/drums-percussion/dxp-da1272-professional-hydraulic-drum-throne/) cost more but suit longer playing.',
        ],
      },
    ],
    faq: [
      { q: 'Do you sell full kits of DXP drums?', a: 'Not at the moment. Our DXP range is snares, drum stools and a stand. [Contact us](/contact/) if you are looking for a kit.' },
      { q: 'Is there a drum throne with backrest?', a: 'Yes. The [DA1280 Pro](/shop/drums-percussion/dxp-da1280-pro-drum-throne-w-backrest/) has a back support.' },
      { q: 'Do you have DXP cymbal stands?', a: 'Yes. The [650 Series boom stand](/shop/drums-percussion/dxp-650-series-cymbal-boom-stand/) has an arm that lets you place a cymbal over the drums.' },
      { q: 'Will a 14 inch snare fit my stand?', a: 'Most snare stands hold a 14 inch drum. A 13 inch drum fits many of them too, but check the smallest size your stand can close to.' },
    ],
  },

  dynaudio: {
    title: 'Dynaudio Speakers for Studios: LYD & BM',
    description: 'Compare Dynaudio speakers for the studio: LYD 5, 7, 8 and 48, BM monitors and the 9S subwoofer. Prices in AUD inc. GST, Australian stock.',
    h1: 'Dynaudio Speakers for the Studio',
    intro: 'Dynaudio speakers are designed in Denmark. We stock the studio models, which are active monitors for mixing and editing, plus a studio subwoofer.',
    sections: [
      {
        heading: 'Which Dynaudio speakers suit your room?',
        paragraphs: [
          'Match the woofer to the room and to your distance from the speakers. A 5 inch model suits a small desk where you sit about a metre away. A 7 inch model suits a medium room. An 8 inch model goes lower and louder. A big speaker in a tiny room can make the bass hard to judge.',
          'The [LYD5 Dynaudio monitor](/shop/music-audio/dynaudio-lyd5-5in-studio-monitor-black-single/) is the small choice. Step up to the [LYD 7](/shop/music-audio/dynaudio-lyd7-7in-studio-monitor-black-single/) or the [LYD 8](/shop/music-audio/dynaudio-lyd8-8in-studio-monitor-black-single/) when you have more space.',
        ],
      },
      {
        heading: 'What is different about the LYD 48?',
        paragraphs: [
          'It is a three-way speaker. An 8 inch woofer handles the bass, a second driver handles the middle, and a tweeter handles the top. Splitting the sound three ways can make voices and guitars easier to judge. The speaker is made in left and right versions, so you need one of each for a pair.',
          'Order the [left LYD 48](/shop/music-audio/dynaudio-lyd48-3-way-8in-studio-monitor-black-left/) and the [right LYD 48](/shop/music-audio/dynaudio-lyd48-3-way-8in-studio-monitor-black-right/) together. A white finish is also listed.',
        ],
      },
      {
        heading: 'Should you add a subwoofer?',
        paragraphs: [
          'Add one if you make music with deep bass or work on film sound, and your main speakers cannot reach low enough. In a small untreated room, a sub can cause more trouble than it solves. Try placing your speakers well and treating the corners first. Then add a sub at a low level.',
          'The [Dynaudio 9S subwoofer](/shop/music-audio/dynaudio-9s-9-5in-300w-studio-subwoofer/) has a 9.5 inch driver and is listed at 300W. It is made to work with smaller active monitors.',
        ],
      },
    ],
    faq: [
      { q: 'Are Dynaudio speakers sold singly or in pairs?', a: 'Our listings are for single speakers. Order two for stereo, and check left and right on the LYD 48 and BM15A.' },
      { q: 'Do I need an amplifier?', a: 'No. The studio monitors we list are active, so the amplifier is built in. You need an audio interface or a monitor controller.' },
      { q: 'Which BM models do you list?', a: 'We list the [Dynaudio BM5A MKIII](/shop/music-audio/dynaudio-bm5a-mkiii-7in-2-way-active-monitor-single/), the [Dynaudio BM6A](/shop/music-audio/dynaudio-bm6a-2-way-active-nearfield-monitor-single/) and the larger [Dynaudio BM15A](/shop/music-audio/dynaudio-bm15a-2-way-active-nearfield-monitor-left-single/).' },
      { q: 'Can I buy Dynaudio speakers and pay later?', a: 'Payment options are on our [financing](/financing/) page. Terms apply to each option.' },
    ],
  },

  lilliput: {
    title: 'Lilliput Monitor Range: 5 to 21.5 Inch',
    description: 'Find the right Lilliput monitor for your camera or studio: A5, A7S, H7S, FS7, A11, OLED A13 and PVM210S. AUD inc. GST, Australian stock.',
    h1: 'Lilliput Monitor Range',
    intro: 'A Lilliput monitor gives you a bigger, clearer view than the screen on your camera. Sizes run from a 5 inch on-camera model to a 21.5 inch studio display.',
    sections: [
      {
        heading: 'Which Lilliput monitor should you choose?',
        paragraphs: [
          'Choose the size by where it will sit. A 5 inch screen is light enough for a gimbal or a small camera. A 7 inch screen is the usual choice on a tripod or shoulder rig. A 10 inch or larger screen suits a director or client who stands back from the camera.',
          'The [Lilliput A5](/shop/video/lilliput-a5-5in-4k-hdmi-full-hd-on-camera-monitor/) is the smallest. The [Lilliput A7S](/shop/video/lilliput-a7s/) is a 7 inch field monitor with a protective rubber housing. The [Lilliput A11](/shop/video/lilliput-a11-10-1in-4k-hdmi-3g-sdi-vga-field-monitor/) gives you 10.1 inches to share.',
        ],
      },
      {
        heading: 'Do you need HDMI or SDI?',
        paragraphs: [
          'Look at the video output on your camera. Mirrorless cameras almost always use HDMI. Cinema and broadcast cameras often use SDI, which has a plug that locks in place. If you own both kinds, or hire different cameras, buy a screen with both inputs so that you do not need a converter.',
          'The [Lilliput FS7](/shop/video/lilliput-fs7-7in-4k-hdmi-3g-sdi-monitor/) accepts both HDMI and SDI. The A5 and A7S are HDMI camera monitors, so they suit mirrorless users.',
        ],
      },
      {
        heading: 'What helps when you film in sunlight?',
        paragraphs: [
          'Brightness matters most. A normal screen is hard to read in direct sun, so look for a model described as ultra-bright. A sun hood helps as well. Bright screens use more power, so pack extra batteries. Turn the brightness down indoors, or your picture will look lighter than it really is.',
          'The [Lilliput H7S](/shop/video/lilliput-h7s-7in-4k-hdmi-3g-sdi-ultra-bright-on-camera-monitor/) is the ultra-bright 7 inch choice. Indoors, the [A13 OLED](/shop/video/lilliput-a13-13-3in-4k-hdmi-3g-sdi-oled-broadcast-monitor/) gives deep blacks for checking dark scenes.',
        ],
      },
    ],
    faq: [
      { q: 'Is every Lilliput monitor a 4K screen?', a: 'No. Many accept a 4K signal but show it on a Full HD panel. Check the screen resolution as well as the input.' },
      { q: 'Which model suits a studio?', a: 'The [Lilliput PVM210S](/shop/video/lilliput-pvm210s-21-5in-3g-sdi-hdmi-professional-production-monitor/) is a 21.5 inch production display with SDI and HDMI.' },
      { q: 'What do the SFP modules do?', a: 'They let compatible devices send or receive SDI over fibre. We list a [12G receiver](/shop/audio-visual/lilliput-12-gb-s-video-sfp-optical-receiver/) and 3G modules. Check that your monitor supports them.' },
      { q: 'Does the monitor come with a battery?', a: 'Do not assume so. Read the box contents on the product page, or [ask us](/contact/) which battery plate it uses.' },
    ],
  },

  'native-instruments': {
    title: 'Native Instruments Keyboard & DJ Range',
    description: 'Choose a Native Instruments keyboard, Maschine or Traktor DJ controller. Kontrol sizes from 25 to 88 keys. AUD inc. GST, Australian stock.',
    h1: 'Native Instruments Keyboard and DJ Gear',
    intro: 'A Native Instruments keyboard controls music software on your computer. We also stock Maschine for making beats and Traktor for DJs.',
    sections: [
      {
        heading: 'Which Native Instruments keyboard should you buy?',
        paragraphs: [
          'Pick the number of keys first. Small keyboards with 25 or 32 keys suit beats, bass lines and travel. A 49 or 61 key model lets you play with both hands. Choose 88 weighted keys if you play piano. Then decide between the simpler A-Series and the more advanced S-Series.',
          'The [Native Instruments Komplete Kontrol M32](/shop/keys-synths/native-instruments-komplete-kontrol-m32-controller-keyboard/) is the smallest. The [Kontrol A49](/shop/keys-synths/native-instruments-kontrol-a49-keyboard-controller/) is a simple mid-size model. The [Native Instruments Kontrol S61](/shop/keys-synths/native-instruments-kontrol-s61-mkiii-controller-keyboard/) MK3 is the advanced 61 key choice.',
        ],
      },
      {
        heading: 'Is Maschine right for making beats?',
        paragraphs: [
          'Yes, if you like to build songs by tapping pads. You play drums and samples on the pads, record short patterns, then join them into a song. Most models need a computer. One model works alone, which is useful for stage or travel. Think about whether you want a screen-free way to work.',
          'The [Maschine Mikro](/shop/keys-synths/native-instruments-maschine-mikro-pad-controller-mk3/) is the compact version. The [Native Instruments Maschine MK3](/shop/keys-synths/native-instruments-maschine-mk3-production-and-performance-system/) is larger, with screens on the unit. The [Maschine+](/shop/keys-synths/native-instruments-maschine-plus-standalone-production-system/) runs without a computer.',
        ],
      },
      {
        heading: 'Which Traktor controller suits a DJ?',
        paragraphs: [
          'Choose an all-in-one unit if you are starting out, because it has decks, a mixer and a sound card in one box. Choose a small add-on controller if you already have decks and want more buttons for effects and loops. All of them are made to work with Traktor software.',
          'The [Traktor Kontrol S3](/shop/dj-live-sound/native-instruments-traktor-kontrol-s3-dj-controller-w-traktor-pro-3/) is a full Traktor DJ controller. The [X1 MK3](/shop/dj-live-sound/native-instruments-traktor-x1-mk3-dj-controller/) and [Z1 MK2](/shop/dj-live-sound/native-instruments-traktor-z1-mk2-mixer/) are the smaller add-ons.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Native Instruments keyboard make sound by itself?', a: 'No. It sends notes to software on your computer, and the software makes the sound.' },
      { q: 'Is there a Native Instruments 88 key model?', a: 'Yes. The [Kontrol S88 MKIII](/shop/keys-synths/native-instruments-kontrol-s88-mkiii-controller-keyboard-w-weighted-action/) has 88 weighted keys for piano players.' },
      { q: 'Is Kontakt 8 a boxed product?', a: 'No. [Kontakt 8](/shop/music-audio/native-instruments-kontakt-8-full-version-download-code/) is supplied as a download code. Check your computer meets the requirements before you buy.' },
      { q: 'What is Native Instruments Maschine software for?', a: 'It arranges your patterns, sounds and effects into a finished song. The hardware controls it.' },
    ],
  },

  'one-control': {
    title: 'One Control BJF Pedals: Drive, Fuzz & Delay',
    description: 'Shop One Control BJF guitar pedals: overdrive, fuzz, booster, chorus, tremolo, delay and reverb in a mini case. AUD inc. GST, Aussie stock.',
    h1: 'One Control BJF Guitar Pedals',
    intro: 'One Control BJF pedals are small guitar effects based on designs by Björn Juhl, the Swedish builder behind the BJFE name. Most are the size of a mini pedal.',
    sections: [
      {
        heading: 'Which One Control BJF overdrive should you try?',
        paragraphs: [
          'Start with the sound you already like. A light overdrive warms up a clean amp and keeps your picking clear. A stronger one adds sustain for solos. If your amp already distorts, use the pedal to push it a little harder. Keep the drive low at first and raise the volume.',
          'We list several overdrive pedals. The [Cranberry](/shop/amps-effects/one-control-bjf-cranberry-overdrive-pedal/), [Lingonberry](/shop/amps-effects/one-control-bjf-lingonberry-overdrive-pedal/) and [Marigold Orange](/shop/amps-effects/one-control-bjf-series-marigold-orange-overdrive-pedal/) are mini models. The [Golden Acorn](/shop/amps-effects/one-control-bjf-golden-acorn-overdrive-special-pedal/) is another overdrive guitar pedal in the same line.',
        ],
      },
      {
        heading: 'What is the difference between a booster, an overdrive and a fuzz?',
        paragraphs: [
          'A booster makes your signal louder and changes the tone very little. An overdrive adds a smooth, warm break-up, like an amp turned up. A fuzz is thicker and rougher, and it can sound almost like a synth. Many players use a booster last, to lift a solo above the band.',
          'For a boost effect pedal, see the [Raspberry Booster](/shop/amps-effects/one-control-bjf-raspberry-booster-pedal/) or the [Granith Grey](/shop/amps-effects/one-control-granith-grey-booster/). For fuzz pedals, compare the [Baltic Blue](/shop/amps-effects/one-control-bjf-baltic-blue-fuzz-pedal/) with the [Rocket Grey](/shop/amps-effects/one-control-bjfe-rocket-grey-fuzz-pedal/).',
        ],
      },
      {
        heading: 'In what order should you place the pedals?',
        paragraphs: [
          'A common order is fuzz first, then overdrive, then chorus or tremolo, then delay, with reverb at the end. This keeps the echoes clean instead of distorting them. It is only a starting point. Swap two pedals and listen, because some of the best sounds come from breaking the usual order.',
          'To finish your board, add the [Sea Turquoise delay](/shop/amps-effects/one-control-bjf-sea-turquoise-delay-pedal/) and the [Prussian Blue reverb](/shop/amps-effects/one-control-bjf-prussian-blue-reverb-pedal/). We list no single delay and reverb pedal from this brand, so you would use the two together.',
        ],
      },
    ],
    faq: [
      { q: 'What does One Control BJF mean?', a: 'BJF refers to Björn Juhl, who designed the circuits. The name BJFE is used for his own line of pedals.' },
      { q: 'What power supply do they need?', a: 'Read the voltage, current and polarity on the pedal or in its manual, and match your supply to it. The wrong supply can damage a pedal.' },
      { q: 'Which fuzz guitar pedal works with bass?', a: 'Try one with your own bass if you can. Some fuzz circuits cut the low notes. [Ask us](/contact/) and we will check the details for you.' },
      { q: 'Is there a chorus or tremolo?', a: 'Yes. The [Dimension Blue Monger](/shop/amps-effects/one-control-bjf-dimension-blue-monger-chorus-flanger-pedal/) does chorus and flanger, and the [Tiger Lily](/shop/amps-effects/one-control-bjf-tiger-lily-tremolo-pedal/) is a tremolo.' },
    ],
  },

  'se-electronics': {
    title: 'sE Electronics Microphones & Filters',
    description: 'Shop sE Electronics microphones: X1S, sE7, sE8, NEOM USB, tube models and matched pairs for home or studio. AUD inc. GST, Australian stock.',
    h1: 'sE Electronics Microphones',
    intro: 'sE Electronics makes studio microphones for voices and instruments. The range runs from a simple USB model to tube microphones for professional rooms.',
    sections: [
      {
        heading: 'Which sE Electronics microphone is best for vocals?',
        paragraphs: [
          'For most home studios, a large condenser microphone is the natural choice, because it picks up the detail in a voice. You need an audio interface with 48V phantom power to run one. If you have no interface and only want to speak or sing into a computer, choose a USB microphone.',
          'The [X1A](/shop/music-audio/se-electronics-x1a-condenser-microphone/) is the lower-cost condenser. The [sE Electronics X1S](/shop/music-audio/se-electronics-x1s-condenser-microphone-vocal-pack/) comes as a vocal pack. The [sE Electronics NEOM](/shop/music-audio/se-electronics-neom-usb-microphone/) plugs straight in by USB.',
        ],
      },
      {
        heading: 'Which model should you use for instruments?',
        paragraphs: [
          'Small condenser microphones suit acoustic guitar, cymbals, strings and choirs, because they capture quick, detailed sounds. Use one for a single guitar and two for a stereo picture. A matched pair has been chosen to sound alike, so the left and right sides stay balanced. A boundary microphone sits flat inside a kick drum or piano.',
          'See the [sE Electronics sE7](/shop/music-audio/se-electronics-se-7-small-diaphragm-condenser-microphone-single/), which also comes as a [pair](/shop/music-audio/se-electronics-se-7-pair-small-diaphragm-condenser-mics/), and the [sE Electronics sE8](/shop/music-audio/se-electronics-se8-condensor-microphone/). The [BL8](/shop/music-audio/se-electronics-bl8-boundary-microphone/) is the boundary model.',
        ],
      },
      {
        heading: 'Why would you pay more for a tube microphone?',
        paragraphs: [
          'A tube microphone uses a small valve in its circuit, which many engineers like for a warm, rich vocal. It also needs its own power supply and more care. It is a choice of taste, not a rule. If your room echoes, spend money on treating the room before you buy one.',
          'The [Z5600A II](/shop/music-audio/se-electronics-z5600a-ii-multi-pattern-tube-condenser-microphone/) has several pickup patterns. The [Gemini II](/shop/music-audio/se-electronics-gemini-ii-dual-tube-studio-condenser-microphone/) uses two tubes. The [RNT](/shop/music-audio/se-electronics-rnt-tube-valve-condenser-microphone/) was made with Rupert Neve Designs.',
        ],
      },
    ],
    faq: [
      { q: 'Do sE Electronics microphones need phantom power?', a: 'The standard condensers need 48V from your interface. Tube models use their own power supply, and the NEOM is powered by USB.' },
      { q: 'Is there an sE Electronics Reflexion Filter?', a: 'Yes. The [guitaRF](/shop/music-audio/se-electronics-guitarf-reflexion-filter-mic-stand/) is a filter and stand made for recording guitar amps.' },
      { q: 'What is the sE Electronics RN17?', a: 'The [RN17](/shop/music-audio/se-electronics-rupert-neve-rn17-small-diaphragm-instrument-microphone-single/) is a small instrument microphone made with Rupert Neve Designs.' },
      { q: 'What else do I need to start recording?', a: 'A stand, an XLR cable, a pop filter and an audio interface. The [X1S studio bundle](/shop/music-audio/se-electronics-x1s-condenser-microphone-studio-bundle/) covers several of these, so check what is in the box.' },
    ],
  },

  tamron: {
    title: 'Tamron Lenses for Sony, Nikon Z & Canon RF',
    description: 'Compare Tamron lenses for Sony E, Nikon Z and Canon RF: travel zooms, fast f/2.8 zooms and telephotos. Prices in AUD inc. GST, Australian stock.',
    h1: 'Tamron Lenses for Mirrorless Cameras',
    intro: 'Tamron lenses give mirrorless users strong zoom choices at a fair price. Check your camera mount first, then your sensor size, then the zoom range.',
    sections: [
      {
        heading: 'Which Tamron lenses fit your camera?',
        paragraphs: [
          'The mount must match exactly. A lens for Sony E will not fit Nikon Z or Canon RF. Next, check the sensor. Lenses marked Di III are made for full-frame mirrorless cameras. Lenses marked Di III-A are made for the smaller APS-C sensor, and will crop the picture on a full-frame body.',
          'Most of our stock is Tamron Sony E mount. There is also a choice of Tamron for Nikon Z, such as the [16-30mm f/2.8 G2](/shop/photography/tamron-16-30mm-f-2-8-di-iii-vxd-g2-lens-nikon-z/). For Tamron for Canon RF, see the [11-20mm f/2.8](/shop/photography/tamron-11-20mm-f-2-8-diiii-a-rxd-lens-for-canon-rf/), which is an APS-C lens.',
        ],
      },
      {
        heading: 'Which zoom is best for everyday use?',
        paragraphs: [
          'For low light, choose a zoom that stays at f/2.8, because it lets in more light and blurs the background. For travel, choose a longer range so you change lenses less often. The trade is simple: fast zooms are better in dark rooms, and long zooms are better when you cannot get closer.',
          'The [Tamron 28-75mm f/2.8 G2](/shop/photography/tamron-28-75mm-f-2-8-di-iii-vxd-g2-lens-sony-e/) is a classic wedding and event lens. The [Tamron 28-200](/shop/photography/tamron-28-200mm-f-2-8-5-6-di-iii-rxd-lens-for-sony-e/) is a one-lens travel choice. On APS-C, the [Tamron 17-70mm](/shop/photography/tamron-17-70mm-f-2-8-di-iii-a-vc-rxd-lens-for-sony-e/) covers most days.',
        ],
      },
      {
        heading: 'Which lens should you use for wildlife and sport?',
        paragraphs: [
          'Go for reach first. A 300mm lens is a fair start for sport from the sideline. For birds, 400mm is more useful. Long lenses magnify every shake, so built-in stabilisation helps when you shoot by hand. Weight matters too, because you may carry the lens all day.',
          'The [Tamron 50-400](/shop/photography/tamron-50-400mm-f-4-5-6-3-di-iii-vc-vxd-lens-for-sony-e/) has stabilisation and a very wide range. The [Tamron 70-300](/shop/photography/tamron-70-300mm-f-4-5-6-3-di-iii-rxd-lens-for-nikon-z/) for Nikon Z is the lower-cost choice.',
        ],
      },
    ],
    faq: [
      { q: 'Do Tamron lenses support autofocus?', a: 'Yes. The models we list have autofocus motors, shown as RXD or VXD in the name. VXD is Tamron’s faster motor.' },
      { q: 'What does VC mean?', a: 'VC stands for Vibration Compensation, which is Tamron’s name for image stabilisation.' },
      { q: 'Is the Tamron 35-150 good for portraits?', a: 'Yes. The [35-150mm f/2-2.8](/shop/photography/tamron-35-150mm-f-2-2-8-di-iii-vxd-lens-sony-e/) covers the most common portrait lengths and opens to f/2 at the wide end. It is a heavy lens.' },
      { q: 'Do these lenses have an Australian warranty?', a: 'Yes. We sell genuine Australian stock with the local maker’s warranty. [Contact us](/contact/) with any questions.' },
    ],
  },

  toca: {
    title: 'Toca Hand Percussion, Chimes & Timbales',
    description: 'Shop Toca hand percussion: bar chimes, tone bars, castanets, rainsticks, didgeridoos, a cajon and timbales. AUD inc. GST, Australian stock.',
    h1: 'Toca Hand Percussion',
    intro: 'Toca hand percussion covers simple sounds that anyone can play, along with timbales for the stage. It suits classrooms, bands and music therapy.',
    sections: [
      {
        heading: 'Which Toca hand percussion should you start with?',
        paragraphs: [
          'For a class or a group, choose instruments that sound good with no practice. A rainstick, tone bars and a set of chimes all do this. For a band, choose one that adds rhythm, such as a cajon. Think about noise as well, because some instruments are loud in a small room.',
          'The [24 inch rainstick](/shop/drums-percussion/toca-bamboo-painted-24in-rainstick/) and the [3-note tone bars](/shop/drums-percussion/toca-3-note-tone-bars-w-mallet/) are low-cost, small hand percussion instruments. The [bongo flip cajon](/shop/drums-percussion/toca-14in-bongo-flip-cajon-brown-sunburst-satin/) suits players who want a drum they can hold.',
        ],
      },
      {
        heading: 'What can you use chimes for?',
        paragraphs: [
          'Chimes make a shimmering sweep that marks a change in a song or a story. Teachers also use them to get attention gently. More bars give a longer sweep, and two rows sound thicker than one. A damper lets you stop the sound quickly, which helps on stage and in recordings.',
          'Start with the [26-bar dream chimes](/shop/drums-percussion/toca-hollow-26-bar-dream-chimes/). The [32-bar set](/shop/drums-percussion/toca-32-bar-chimes-w-damper/) has a damper, and the [70-bar set](/shop/drums-percussion/toca-double-row-70-bar-chimes/) has a double row.',
        ],
      },
      {
        heading: 'Are Toca timbales right for your band?',
        paragraphs: [
          'Timbales are two shallow metal drums on a stand, played with thin sticks. They are loud and bright, and they lead the fills in salsa and other Latin styles. The two numbers in the name are the drum sizes in inches. Smaller drums are higher in pitch and easier to move.',
          'The [Player Series 13 and 14 inch set](/shop/drums-percussion/toca-tpt1314-player-series-timbales-w-stand/) is the lower-cost choice. The [Pro Line 14 and 15 inch set](/shop/drums-percussion/toca-tpt1415-pro-line-timbales-w-stand-black-copper/) is larger. Both come with a stand.',
        ],
      },
    ],
    faq: [
      { q: 'Is Toca hand percussion suitable for children?', a: 'Many pieces are easy for children to use with an adult nearby. Small parts and mallets can be a risk for very young children.' },
      { q: 'What are the Toca Duro didgeridoos made from?', a: 'They are listed as synthetic, not wood, so they are light and hard to crack. They are not traditional instruments made by Aboriginal artists. See the [48 inch model](/shop/brass-woodwind/toca-duro-48in-didgeridoo-small/).' },
      { q: 'Do you sell a hand percussion set?', a: 'We do not list one from Toca. You can build your own from single hand held percussion instruments, such as chimes, a rainstick and the [castanet machine](/shop/drums-percussion/toca-castanet-machine/).' },
      { q: 'Which is the easiest Latin percussion instrument here?', a: 'The castanet machine is simple, because you tap it instead of learning finger patterns. Other hand percussion instruments, such as the cajon, take a little more time.' },
    ],
  },

  eizo: {
    title: 'EIZO Monitor Range: ColorEdge & FlexScan',
    description: 'Choose an EIZO monitor for photo, video or office work: ColorEdge CS and CG, FlexScan and the EX5 sensor. AUD inc. GST, Australian stock.',
    h1: 'EIZO Monitor Range for Colour Work',
    intro: 'An EIZO monitor is built to show colour you can trust. Photographers, video editors and print studios use them when the final result must match the screen.',
    sections: [
      {
        heading: 'Which EIZO monitor should you buy?',
        paragraphs: [
          'Start with the work you do. For photos and print, the CS models give accurate colour at a lower price. For paid video and film work, the CG models add tools for HDR and calibrate themselves. For office work, a FlexScan model is enough. Then choose the size and resolution that suit your desk.',
          'The [CS2400S](/shop/computers/eizo-coloredge-cs2400s-24-inch-led-monitor/) is the 24 inch starting point. The [EIZO CS2731](/shop/computers/eizo-coloredge-cs2731-27-inch-ips-monitor/) is a 27 inch model, and the [EIZO CS2740](/shop/computers/eizo-coloredge-cs2740-4k-27-inch-led-monitor/) is 27 inches in 4K.',
        ],
      },
      {
        heading: 'What is the difference between ColorEdge CS and CG?',
        paragraphs: [
          'Both are colour-accurate, and both can be calibrated. The main difference is the sensor. CG monitors have one built in, so they can check and correct themselves on a schedule. CS monitors need a separate sensor that you place on the screen. CG models also offer more tools for video and HDR work.',
          'In the EIZO ColorEdge CG line, compare the [EIZO CG2700S](/shop/computers/eizo-coloredge-cg2700s-27-inch-hdr-monitor/), the 4K [EIZO CG2700X](/shop/computers/eizo-coloredge-cg2700x-27-inch-4k-hdr-monitor/) and the 30 inch [CG3100X](/shop/computers/eizo-coloredge-cg3100x-4k-30-inch-hdr-monitor/).',
        ],
      },
      {
        heading: 'How often should you calibrate a monitor?',
        paragraphs: [
          'Every one to three months is a common habit for colour work. Screens drift slowly, so you may not notice the change by eye. Let the monitor warm up for about half an hour first, and keep the room light steady. Calibrate again before an important print job or a final grade.',
          'The [EX5 sensor](/shop/computers/eizo-ex5-calibration-sensor-monitor-calibrator/) is a monitor calibrator made by EIZO. It suits CS monitors, which have no sensor inside.',
        ],
      },
    ],
    faq: [
      { q: 'Is an EIZO monitor worth it for photography?', a: 'It is if you print or deliver paid work. If you only share photos online, a good standard monitor may be enough.' },
      { q: 'Which model suits office work?', a: 'The [FlexScan EV2795](/shop/computers/eizo-flexscan-ev2795-27-inch-led-monitor/) is a 27 inch screen made for business use.' },
      { q: 'Do you sell EIZO monitors with a local warranty?', a: 'Yes. We sell genuine Australian stock with the local maker’s warranty.' },
      { q: 'Where can I buy an EIZO monitor in Australia?', a: 'You can order any EIZO monitor Australia-wide from us. Orders over $500 AUD ship free, and our [shipping](/shipping/) page has the details.' },
    ],
  },

  'furch-guitars': {
    title: 'Furch Guitars: Pioneer, Vintage & Nylon',
    description: 'Compare Furch guitars in Australia: Pioneer travel models, Vintage OM, dreadnoughts, Little Jane and nylon string. AUD inc. GST, local stock.',
    h1: 'Furch Guitars from the Czech Republic',
    intro: 'Furch guitars are acoustic guitars made in the Czech Republic. We stock travel models, full-size steel strings and nylon string guitars.',
    sections: [
      {
        heading: 'Which Furch guitars suit your playing?',
        paragraphs: [
          'Start with the body shape. A small travel body is easy to carry and sits close to you. An OM is balanced and suits fingerpicking. A dreadnought is bigger and louder, so it suits strumming with singers. Then choose the top wood. Cedar sounds warm and soft, while spruce sounds brighter and clearer.',
          'A Furch OM guitar such as the [Vintage 1 OM](/shop/guitars-basses/furch-vintage-1-om-sr-a-om-acoustic-guitar-spruce-rosewood/) is a good all-rounder. For strumming, see the [Orange SR dreadnought](/shop/guitars-basses/furch-guitars-orange-sr-dreadnought-acoustic-guitar-w-stagepro-anthem-case/), which comes with a pickup and a case.',
        ],
      },
      {
        heading: 'Is a travel model a good main guitar?',
        paragraphs: [
          'It can be, if you like a smaller body and play mostly at home or on the road. You lose some volume and bass compared with a full-size guitar. You gain comfort and a case that fits in more places. Try to compare the scale length too, because shorter strings feel softer.',
          'The Furch Pioneer guitar comes in several woods, from the [Pioneer EM](/shop/guitars-basses/furch-pioneer-em-a-travel-acoustic-guitar-engelmann-spruce-african-mahogany/) to the [Pioneer ER](/shop/guitars-basses/furch-pioneer-er-a-travel-acoustic-guitar-engelmann-spruce-indian-rosewood/). The [Furch Little Jane guitar](/shop/guitars-basses/furch-little-jane-lj-10-cm-travel-guitar-cedar-mahogany/) is a Furch travel guitar made to pack down small.',
        ],
      },
      {
        heading: 'Do you need a pickup?',
        paragraphs: [
          'You need one if you plan to play through an amp or a PA. A pickup saves you from standing still in front of a microphone. If you only play at home, you can skip it and put the money into better wood. A pickup can also be fitted later by a guitar technician.',
          'The [Blue Dc-SW](/shop/guitars-basses/furch-guitars-blue-dc-sw-acoustic-guitar-w-lr-baggs-eas-vtc-pickup/) and the [Violet Gc-EM](/shop/guitars-basses/furch-violet-gc-em-a-grand-auditorium-acoustic-guitar-w-eas-vtc-pickup-engelmann/) both have one fitted.',
        ],
      },
    ],
    faq: [
      { q: 'Are there Furch nylon string guitars?', a: 'Yes. We list the [GNc 2-CW](/shop/guitars-basses/furch-gnc-2-cw-a-nylon-string-guitar-cedar-black-walnut/) in cedar and walnut, and the [GNc 4-SR](/shop/guitars-basses/furch-gnc-4-sr-a-nylon-string-guitar-sitka-spruce-indian-rosewood/) in spruce and rosewood.' },
      { q: 'Can I buy Furch guitars Australia-wide?', a: 'Yes. We send orders across Australia, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
      { q: 'How do I look after a solid wood guitar?', a: 'Keep it in its case with a humidity pack when the air is very dry. Never leave it in a hot car, because heat can loosen the glue.' },
      { q: 'Can I pay for Furch guitars over time?', a: 'Yes, on eligible orders. Our [financing](/financing/) page explains the options and the terms.' },
    ],
  },

  'hosa-technology': {
    title: 'Hosa Technology Cables: BNC & Adapters',
    description: 'Shop Hosa Technology cables: BNC leads from 3ft to 100ft, 75 ohm Pro coax and handy BNC, RCA and headphone adapters. AUD inc. GST, local stock.',
    h1: 'Hosa Technology Cables and Adapters',
    intro: 'Hosa Technology cables join video, sync and audio gear. Our range is mostly BNC leads in many lengths, with a few small adapters.',
    sections: [
      {
        heading: 'Which Hosa Technology cables do you need for video?',
        paragraphs: [
          'For SDI video, choose a 75 ohm cable, because video gear is built to that number. The Pro range is listed as 75 ohm RG-6 coax. Measure the path the cable will really take, along walls and around doors, then add a little extra. A cable that is too tight pulls on the plug.',
          'A BNC video cable in the Pro line comes in [3ft](/shop/cables-connectors/hosa-technology-pro-bnc-to-bnc-75-ohm-coax-rg-6-u-cable-3ft-0-9m/), [25ft](/shop/cables-connectors/hosa-technology-pro-bnc-to-bnc-75-ohm-coax-rg-6-u-cable-25ft-7-6m/) and [100ft](/shop/cables-connectors/hosa-technology-pro-bnc-to-bnc-75-ohm-coax-rg-6-u-cable-100ft-30-5m/) lengths, with others between.',
        ],
      },
      {
        heading: 'What length should you buy?',
        paragraphs: [
          'Buy the shortest cable that reaches with some slack. Long cables weaken a signal, and high-resolution video is affected first. Short leads suit racks and camera rigs. Middle lengths suit a desk or a small stage. For a long run at high resolution, check the limit in your camera and monitor manuals first.',
          'The standard BNC leads run from [3ft](/shop/cables-connectors/hosa-technology-bnc-male-to-bnc-male-cable-3ft-0-9m/) and [10ft](/shop/cables-connectors/hosa-technology-bnc-male-to-bnc-male-cable-10ft-3m/) up to [100ft](/shop/cables-connectors/hosa-technology-bnc-male-to-bnc-male-cable-100ft-30-5m/).',
        ],
      },
      {
        heading: 'When do you need an adapter?',
        paragraphs: [
          'Use an adapter when the signal is right but the plug is wrong. A BNC to RCA adapter lets a BNC lead reach an RCA socket. A joiner connects two leads into one longer lead. An adapter only changes the shape of the plug. It cannot turn SDI into HDMI, which needs a powered converter.',
          'Popular Hosa adapters are the [BNC to RCA](/shop/cables-connectors/hosa-technology-nbr271-female-bnc-to-male-rca-adapter/) and the [BNC joiner](/shop/cables-connectors/hosa-technology-nbn302-female-bnc-to-female-bnc-adapter/). Both are simple coax cable connectors with no power needed.',
        ],
      },
    ],
    faq: [
      { q: 'What is the Hosa GPM 103?', a: 'The [GPM-103](/shop/cables-connectors/hosa-gpm-103-female-stereo-3-5mm-mini-to-male-stereo-1-4in-6-5mm-phone-adaptor/) lets headphones with a small 3.5mm plug fit a large 6.5mm socket.' },
      { q: 'Can I use one as a BNC timecode cable?', a: 'Yes, if both devices use BNC sockets for timecode. Check the socket type on your camera and recorder first.' },
      { q: 'How does a coaxial cable BNC connector lock?', a: 'Push the plug on and turn it a quarter turn. It clicks into place, so it will not fall out during a shoot.' },
      { q: 'Do you ship Hosa cables Australia-wide?', a: 'Yes. We send Hosa Technology cables to every state and territory. See [shipping](/shipping/) for costs on small orders.' },
    ],
  },

  krk: {
    title: 'KRK Monitors: Rokit G5, Kreate & V Series',
    description: 'Compare KRK monitors for home and pro studios: Rokit G5, Kreate, V Series, GoAux and matching subwoofers. AUD inc. GST, Australian stock.',
    h1: 'KRK Monitors and Subwoofers',
    intro: 'KRK monitors are powered studio speakers, best known for their yellow cones. We stock the Rokit, Kreate and V Series, plus subwoofers.',
    sections: [
      {
        heading: 'Which KRK monitors should you choose?',
        paragraphs: [
          'Match the size to your room. A 5 inch model suits a bedroom or a small desk. A 7 inch model suits a medium room. An 8 inch model plays deeper and louder, but it needs more space around it. In a small room, big speakers can make the bass sound stronger than it really is.',
          'The [KRK Rokit 5](/shop/music-audio/krk-rokit5-g5-5in-2-way-active-studio-monitor-single/) is the usual first choice. The [Rokit 7](/shop/music-audio/krk-rokit7-g5-7in-2-way-active-studio-monitor-single/) sits in the middle, and the [KRK Rokit 8](/shop/music-audio/krk-rokit8-g5-8in-2-way-active-studio-monitor-single/) is the largest.',
        ],
      },
      {
        heading: 'What is the difference between Kreate, Rokit and V Series?',
        paragraphs: [
          'Kreate is the lower-cost line for creators, gamers and first studios. Rokit is the middle line, made for music production. The V Series is aimed at professional mixing, where a flat and detailed sound matters most. All three are powered, so you do not need an amplifier for any of them.',
          'The [KRK Kreate 3](/shop/music-audio/krk-kreate-3-studio-monitors-pair/) is sold as a pair. The [KRK Kreate 8](/shop/music-audio/krk-kreate-8-studio-monitor-single/) is the biggest in that line. For mixing work, see the [V6 S4](/shop/music-audio/krk-v6-s4-6in-powered-studio-monitor-single/).',
        ],
      },
      {
        heading: 'Do you need a subwoofer?',
        paragraphs: [
          'Not at first. Learn how your speakers sound before you add one. A sub helps when you make bass-heavy music or work with film sound, and your room has some acoustic treatment. Start with the level low, then raise it until you just notice it. If neighbours are close, headphones may be kinder.',
          'A KRK subwoofer comes in [8 inch](/shop/music-audio/krk-s8-4-8in-studio-subwoofer/), [10 inch](/shop/music-audio/krk-s10-4-10in-studio-subwoofer/) and [12 inch](/shop/music-audio/krk-s12-4-12in-studio-subwoofer/) sizes. The 10 inch model is the KRK S10.4.',
        ],
      },
    ],
    faq: [
      { q: 'Are KRK monitors sold as a pair?', a: 'Most are listed one at a time, so order two for stereo. The Kreate 3 is listed as a pair.' },
      { q: 'Which KRK 8 speakers do you stock?', a: 'We list the Rokit 8 G5, the Kreate 8 and the [V8 S4](/shop/music-audio/krk-v8-s4-8in-powered-studio-monitor-single/).' },
      { q: 'Is there a portable set?', a: 'Yes. The [GoAux3](/shop/music-audio/krk-goaux3-portable-studio-monitors-w-stands-transport-bag/) comes with stands and a bag, so you can work away from home.' },
      { q: 'What is the KRK 12sHO subwoofer for?', a: 'The [12sHO](/shop/music-audio/krk-12sho-high-output-active-studio-subwoofer/) is a high-output model for larger studios that need more bass.' },
    ],
  },

  moog: {
    title: 'Moog Synthesizers: Minimoog to Mavis',
    description: 'Compare Moog synthesizers: Minimoog Model D, Muse, Matriarch, Subsequent 37, Messenger and semi-modular boxes. AUD inc. GST, Australian stock.',
    h1: 'Moog Synthesizers in Australia',
    intro: 'Moog synthesizers are known for thick bass and warm lead sounds. The range runs from small desktop boxes to full keyboards for the stage and studio.',
    sections: [
      {
        heading: 'Which Moog synthesizers are best to start with?',
        paragraphs: [
          'Decide if you want a keyboard first. A keyboard model lets you play straight away and learn by turning knobs. A desktop box costs less, but you may need a separate keyboard or a sequencer to play it. Pick one with a clear control for each job, because it teaches you what each part does.',
          'The [Messenger](/shop/keys-synths/moog-messenger-synthesizer/) is a Moog Messenger analog synthesizer with keys. The [Grandmother](/shop/keys-synths/moog-grandmother-semi-modular-analog-synthesizer/) adds patch points and a spring reverb. The [Mavis](/shop/keys-synths/moog-mavis-semi-modular-analog-synth/) is the lowest-cost box here.',
        ],
      },
      {
        heading: 'How many notes can you play at once?',
        paragraphs: [
          'Many classic models play one note at a time, which suits bass and solos. Some play a few notes that share one filter, which is called paraphonic. A true polyphonic model gives every note its own voice, so you can play full chords. More voices cost more, so think about the parts you will play.',
          'The [Moog Matriarch](/shop/keys-synths/moog-matriarch-semi-modular-patchable-4-note-paraphonic-analogue-synthesiser/) is a four-note paraphonic model. The [Muse](/shop/keys-synths/moog-muse-8-voice-polyphonic-synthesizer/) has eight voices for chords. The [Moog Subsequent 37](/shop/keys-synths/moog-subsequent-37-polyphonic-analog-synthesizer/) is a favourite for bass and leads.',
        ],
      },
      {
        heading: 'What does semi-modular mean?',
        paragraphs: [
          'It means the synth works as soon as you turn it on, but you can also change the sound path with small cables. You can link several boxes and let one control another. This is a friendly way to learn modular sound without building a system from parts. You can add more boxes over time.',
          'The [Moog Mother 32 synthesizer](/shop/keys-synths/moog-mother-32-semi-modular-desktop-synthesizer/) has its own sequencer. The [DFAM](/shop/keys-synths/moog-dfam-semi-modular-analog-percussion-synthesizer/) makes drum sounds, and the [Moog Spectravox](/shop/keys-synths/moog-spectravox-semi-modular-analog-spectral-processor/) shapes voices and other sounds.',
        ],
      },
    ],
    faq: [
      { q: 'Is the Minimoog the original design?', a: 'The [Minimoog Model D](/shop/keys-synths/moog-minimoog-model-d-synthesizer/) is a modern Moog Model D synthesizer based on the classic from the 1970s.' },
      { q: 'What is the Moog Theremini?', a: 'The [Theremini](/shop/keys-synths/moog-theremini-mini-theremin/) is played by moving your hands in the air near two antennas. It can help you stay in tune.' },
      { q: 'Do Moog synthesizers have speakers?', a: 'Most do not. You will need headphones, an amp or an audio interface to hear them. The Theremini has a small speaker inside.' },
      { q: 'Can I control one from a computer?', a: 'Many have MIDI by USB or a MIDI socket. Check the connections on the product page, or [ask us](/contact/).' },
    ],
  },

  portkeys: {
    title: 'Portkeys Monitor Range with Camera Control',
    description: 'Find a Portkeys monitor for your camera: PT5 II, PT6, LH5C, LH7P, LS7P, BM5 IV and BM7 II, plus EVFs. AUD inc. GST, Australian stock.',
    h1: 'Portkeys Monitor and EVF Range',
    intro: 'A Portkeys monitor sits on your camera and gives you a bigger, brighter picture. Many models can also change camera settings from the touchscreen.',
    sections: [
      {
        heading: 'Which Portkeys monitor fits your camera?',
        paragraphs: [
          'Check two things first. Look at the video socket on your camera, because some screens take HDMI only and others also take SDI. Then check the camera control list for your exact model. Control may work by cable or without one, and it does not cover every camera or every setting.',
          'For HDMI cameras, the [Portkeys PT5 II](/shop/video/portkeys-pt5-ii-5in-4k-hdmi-touchscreen-monitor-with-3d-lut-support/) and [Portkeys PT6](/shop/video/portkeys-pt6-5-2in-4k-hdmi-touchscreen-monitor/) are simple small screens. The [Portkeys LH5C](/shop/video/portkeys-lh5c-4k-hdmi-touchscreen-monitor-with-wired-camera-control/) adds camera control by cable.',
        ],
      },
      {
        heading: 'Do you want a 5 inch or a 7 inch screen?',
        paragraphs: [
          'A 5 inch screen is lighter, so it suits a gimbal or a handheld camera. A 7 inch screen is easier to focus with and easier to share with someone beside you. It weighs more and uses more power. If your rig already feels heavy at the front, stay with the smaller size.',
          'In the larger size, compare the [Portkeys LH7P](/shop/video/portkeys-lh7p-7in-high-bright-touchscreen-monitor-with-wireless-control-black/), the [Portkeys LS7P](/shop/video/portkeys-ls7p-7in-hdmi-sdi-high-bright-monitor-with-wireless-camera-control/) with SDI, and the [Portkeys BM7 II](/shop/video/portkeys-bm7-ii-ds-7in-high-bright-monitor-with-wireless-camera-control/).',
        ],
      },
      {
        heading: 'When is a viewfinder better than a monitor?',
        paragraphs: [
          'A viewfinder is better in strong sun, because you put your eye against it and block the light. It also steadies the camera against your face. A monitor is better on a tripod, on a gimbal or when others need to see. Some operators fit both and use each when it suits.',
          'The [Portkeys LEYE III](/shop/video/portkeys-leye-iii-4k-hdmi-2-4in-lcd-electronic-viewfinder/) takes HDMI. The [LEYE SDI](/shop/video/portkeys-leye-3g-sdi-and-hdmi-2-4in-lcd-electronic-viewfinder/) takes both SDI and HDMI.',
        ],
      },
    ],
    faq: [
      { q: 'Is there a very bright Portkeys monitor?', a: 'Yes. The [LH5P II](/shop/video/portkeys-lh5p-ii/) is rated at 2000 nits, which helps when you film outdoors in daylight.' },
      { q: 'What does the Portkeys BM5 IV add?', a: 'The [BM5 IV](/shop/video/portkeys-bm5-iv-5-5-inch-hdmi-touchscreen-monitor-with-camera-control/) has HDMI and SDI sockets and wired camera control. The [BM5 IV WR](/shop/video/portkeys-bm5-iv-wr-5-5in-hdmi-sdi-touchscreen-monitor-with-camera-control/) adds wireless control for supported cameras.' },
      { q: 'Do these monitors record video?', a: 'No, not the models listed here. They show and help control the picture, while the camera does the recording.' },
      { q: 'Can you check my camera before I buy?', a: 'Yes. Send us your camera model through our [contact](/contact/) page, and we will check which controls should work.' },
    ],
  },

  zeiss: {
    title: 'Zeiss Binoculars, Scopes & Lenses',
    description: 'Compare Zeiss binoculars from the Terra ED to Conquest and Victory Pocket, plus spotting scopes and lenses. AUD inc. GST, Australian stock.',
    h1: 'Zeiss Binoculars and Optics',
    intro: 'Zeiss binoculars are a favourite with birdwatchers and travellers. We also stock Zeiss spotting scopes and a small choice of camera lenses.',
    sections: [
      {
        heading: 'Which Zeiss binoculars should you buy?',
        paragraphs: [
          'Read the two numbers. The first is how many times closer things look. The second is the width of the front lens in millimetres, and a wider lens lets in more light. An 8x is steadier in your hands. A 10x shows more detail. A 25mm pair fits in a pocket, while a 42mm pair suits all-day use.',
          'The [Zeiss Terra ED binoculars](/shop/outdoor-optics/zeiss-terra-ed-10x42-binoculars-black-green/) are the lowest-cost full-size pair here. The [Conquest HD](/shop/outdoor-optics/zeiss-conquest-hd-10x42-t-lotutec-black-binoculars/) is a step up in Zeiss binoculars 10x42. The [8x32](/shop/outdoor-optics/zeiss-conquest-hd-8x32-t-lotutec-black-binoculars-32mm-8x-roof-prism/) is lighter to carry.',
        ],
      },
      {
        heading: 'Are compact binoculars good enough?',
        paragraphs: [
          'Yes, for walks, travel, sport and the theatre in good light. They are light, so you will have them with you more often. They gather less light than a full-size pair, so the view gets dim sooner in the evening. If you mostly watch birds at dawn or dusk, choose a wider front lens.',
          'The [Zeiss Victory Pocket 8x25](/shop/outdoor-optics/zeiss-victory-pocket-8x25-t-binoculars-25mm-8x-roof-prism/) and [10x25](/shop/outdoor-optics/zeiss-victory-pocket-10x25-t-binoculars/) fold small. For low light, the [Zeiss Conquest HDX 10x56](/shop/outdoor-optics/zeiss-conquest-hdx-10x56-binoculars/) has much larger front lenses.',
        ],
      },
      {
        heading: 'When do you need a spotting scope?',
        paragraphs: [
          'Choose a scope when birds or animals are too far away for binoculars, such as across water or a wide paddock. A scope zooms much further, so it must sit on a steady tripod. An angled body is comfortable to look down into and easy to share between people of different heights.',
          'The [Zeiss Conquest Gavia](/shop/outdoor-optics/zeiss-conquest-gavia-30-60x85-angled-spotting-scope-with-ocular/) comes with an eyepiece. The [Zeiss Victory Harpia 95](/shop/outdoor-optics/zeiss-victory-harpia-95-body-angled-spotting-scope/) is listed as a body, so you need to add an eyepiece.',
        ],
      },
    ],
    faq: [
      { q: 'Can I look at the sun with Zeiss binoculars?', a: 'Never. Looking at the sun through any binoculars or scope can blind you in an instant.' },
      { q: 'Do you stock Zeiss camera lenses?', a: 'Yes. We list the [Batis 135mm f/2.8](/shop/photography/zeiss-batis-135mm-f-2-8-lens-for-sony-e-mount/) for Sony E mount and the [CP.3 50mm](/shop/video/zeiss-cp3-50mm-t2-1/) cinema lens.' },
      { q: 'How should I clean the lenses?', a: 'Blow off the grit first, then wipe gently with a clean lens cloth. Rubbing dust into the glass can scratch the coating.' },
      { q: 'Are your Zeiss binoculars Australia stock?', a: 'Yes. We sell genuine Australian stock with the local maker’s warranty.' },
    ],
  },

  'bartel-amplifiers': {
    title: 'Bartel Amplifiers: Combos, Heads & Cabs',
    description: 'See Bartel Amplifiers in Australia: Sugarland 12W, Starwood 28W and Roseland 45W tube combos, heads and cabs. AUD inc. GST, local stock.',
    h1: 'Bartel Amplifiers: Hand-Built Tube Amps',
    intro: 'Bartel Amplifiers are hand-built in the USA by Mark Bartel. We stock three models: the Sugarland, the Starwood and the Roseland.',
    sections: [
      {
        heading: 'Which of the Bartel Amplifiers suits you?',
        paragraphs: [
          'Think about how loud you play. A 12 watt amp gives you a rich, pushed sound at a level that works in a studio or a small room. A 28 watt amp covers most gigs. A 45 watt amp stays clean at higher volume, which suits bigger stages and players who use pedals.',
          'The [Sugarland 12W](/shop/amps-effects/bartel-sugarland-12w-1x12in-guitar-amp-combo-cream-brown/) is the smallest combo tube guitar amp here. The [Starwood 28W](/shop/amps-effects/bartel-starwood-28w-1x12in-guitar-amp-combo-cream-green/) is the middle model, and the [Roseland 45W](/shop/amps-effects/bartel-roseland-45w-1x12in-guitar-amp-combo-emerald-green/) is the most powerful.',
        ],
      },
      {
        heading: 'Should you buy a combo or a head?',
        paragraphs: [
          'An electric guitar amp combo has the speaker built in, so you carry one box and plug in. A head has no speaker, so you need a cabinet as well. Heads let you change the speaker later and split the weight into two trips. Combos are simpler for home, rehearsals and small gigs.',
          'We list two guitar amp heads: the [Starwood head](/shop/amps-effects/bartel-starwood-28w-guitar-amp-head-cream-green/) and the [Roseland head](/shop/amps-effects/bartel-roseland-45w-guitar-amp-head-tweed-brown/). Match a tube guitar amp head to a cabinet with the same ohms.',
        ],
      },
      {
        heading: 'Which cabinet should you pair with a head?',
        paragraphs: [
          'Match the ohms first, because the wrong load can damage a tube amp. Then check that the speaker can handle the power. After that, choose by shape and colour. A straight cabinet is easy to stack a head on. A slanted one points more sound up toward your ears when you stand close.',
          'Each cabinet here has one 12 inch Fane speaker. See the [Starwood straight cab](/shop/amps-effects/bartel-starwood-1x12in-straight-cab-cream-green-fane-speaker/) and the [Roseland slant cab](/shop/amps-effects/bartel-roseland-1x12in-slant-cab-black-fane-speaker/).',
        ],
      },
    ],
    faq: [
      { q: 'Where are Bartel Amplifiers made?', a: 'They are hand-built by Mark Bartel in his workshop in the United States.' },
      { q: 'Do tube amps need more care?', a: 'Yes, a little. Tubes wear out and need changing over time. Inside a tube amp there are dangerous voltages, even when it is unplugged, so leave repairs to a technician.' },
      { q: 'Is a valve guitar amp head the same as a tube head?', a: 'Yes. Valve is the British and Australian word, and tube is the American word.' },
      { q: 'Can I pay for one in stages?', a: 'Payment options are listed on our [financing](/financing/) page. Terms apply, so read them before you order.' },
    ],
  },

  brinno: {
    title: 'Brinno Time-Lapse Camera Range & Kits',
    description: 'Choose a Brinno time-lapse camera for building sites, gardens or events: TLC300, TLC2020, BCC2000 and 4K BCC5000. AUD inc. GST, local stock.',
    h1: 'Brinno Time-Lapse Camera Range',
    intro: 'A Brinno time-lapse camera takes a photo at set times and joins them into a video for you. That makes a job of many months easy to watch in a minute.',
    sections: [
      {
        heading: 'Which Brinno time-lapse camera should you choose?',
        paragraphs: [
          'Start with how long the job runs and who will see the video. For a garden, a hobby or a short event, a single camera is enough. For a building site, choose a kit with a weather housing and a clamp. If the video is for clients or marketing, a 4K model gives you more detail.',
          'The [Brinno TLC300](/shop/radio-security/brinno-tlc300-outdoor-time-lapse-camera/) and the [Brinno TLC2020](/shop/radio-security/brinno-empower-tlc2020-outdoor-time-lapse-camera/) are single cameras. The [TLC2020-C bundle](/shop/radio-security/brinno-empower-tlc2020-c-outdoor-time-lapse-camera-bundle-with-waterproof-housin/) adds a waterproof housing and a clamp.',
        ],
      },
      {
        heading: 'What do you need for a building site?',
        paragraphs: [
          'You need a camera, a weatherproof housing, a strong mount and enough power for the whole job. Put the camera high, facing away from direct sun, where nobody will move it. Check the picture in the first week. A small change in angle halfway through will show as a jump in the finished video.',
          'For a construction time lapse camera, compare the [Brinno BCC2000 kit](/shop/radio-security/brinno-bcc2000-construction-camera-kit-plus/) with the [Brinno BCC5000 kit](/shop/radio-security/brinno-bcc5000-time-lapse-camera-kit-with-wifi-4k/), which records in 4K and has WiFi.',
        ],
      },
      {
        heading: 'How do you keep the camera running for months?',
        paragraphs: [
          'Take fewer photos to save power. One photo every few minutes is plenty for slow work such as building. For long jobs, add a rechargeable pack or a solar panel, and place the panel where it gets clear sun. Visit now and then to clean the lens and check the memory card.',
          'The [solar power kit](/shop/video/brinno-asp1000-p-solar-power-kit/) helps on sites with no power point. We do not list solar powered time lapse cameras as one unit, so you add the panel. There is also a [rechargeable battery kit](/shop/video/brinno-apb1000-rechargable-battery-kit/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a Brinno time-lapse camera waterproof?', a: 'Use a housing for rain. Some kits include one. If you buy a camera alone, check its weather rating before you leave it outside.' },
      { q: 'How do I mount an outdoor time lapse camera?', a: 'Use the [Clamp Plus](/shop/video/brinno-acc1000p-outdoor-camera-clamp-plus/) on a pole or rail, or the [wall mount](/shop/video/brinno-awm100-wall-mount-for-time-lapse-cameras/) on a flat surface.' },
      { q: 'Do I need permission to film a site?', a: 'Ask the site owner first. If the camera can see a street or a neighbour, check the privacy and surveillance rules in your state.' },
      { q: 'Do I need editing software?', a: 'Not for a simple video, because the camera makes the clip itself. You can still trim it or add music on a computer.' },
    ],
  },

  dexibell: {
    title: 'Dexibell Digital Piano & Stage Range',
    description: 'Compare every Dexibell digital piano we stock: VIVO H10 home models, S-series stage pianos and the CLASSICO organ. AUD inc. GST, local stock.',
    h1: 'Dexibell Digital Piano Range',
    intro: 'A Dexibell digital piano is designed in Italy for players who want a real piano feel. The range covers the home, the stage and the organ bench.',
    sections: [
      {
        heading: 'Which Dexibell digital piano is right for you?',
        paragraphs: [
          'Decide where it will live. A home model has a cabinet and speakers and looks like furniture. A stage model is a flat keyboard that you carry to shows, and most need an amp or PA. Then check the number of keys. A full piano has 88, and fewer keys make a lighter case.',
          'For the home, the [Dexibell VIVO H10](/shop/keys-synths/dexibell-vivo-h10-88-note-premium-digital-piano-black-matte-made-in-italy/) comes in matte and polished finishes. The [H10MG](/shop/keys-synths/dexibell-vivo-h10mg-mini-grand-digital-piano-black-polished/) has a mini grand shape.',
        ],
      },
      {
        heading: 'Which stage model should you take to a gig?',
        paragraphs: [
          'Think about weight and the parts you play. If you play full piano pieces, choose 88 hammer action keys. If you mostly play chords, organ and strings in a band, 68 or 73 keys may be enough and much easier to carry. Models with speakers help at rehearsals, but they weigh more.',
          'For a stage piano 88 keys wide, compare the [Dexibell VIVO S10](/shop/keys-synths/dexibell-vivo-s10-88-note-stage-piano-w-wood-hybrid-keyboard/) with the [S8M](/shop/keys-synths/dexibell-vivo-s8m-88-note-stage-piano-w-hammer-action-keyboard-onboard-speakers/), which has speakers. The [Dexibell VIVO S2](/shop/keys-synths/dexibell-vivo-s2-68-key-digital-stage-piano/) is a lighter digital stage piano with 68 keys.',
        ],
      },
      {
        heading: 'What does hammer action mean?',
        paragraphs: [
          'Inside a real piano, each key lifts a small hammer. Hammer action keys copy that weight, so they push back and feel heavier at the low end. This helps your fingers get strong and makes it easier to move to an acoustic piano. Organ and synth players often prefer lighter keys.',
          'The [VIVO S4](/shop/keys-synths/dexibell-vivo-s4-73-note-stage-piano-w-hammer-action-keyboard/) gives you hammer action in a 73-note size, and the [S8](/shop/keys-synths/dexibell-vivo-s8-88-note-stage-piano-w-hammer-action-keyboard/) gives you all 88.',
        ],
      },
    ],
    faq: [
      { q: 'Can I get the sounds without a keyboard?', a: 'Yes. The [Dexibell VIVO SX8](/shop/keys-synths/dexibell-vivo-sx8-rack-desktop-sound-module/) is a sound module. You play it from a MIDI keyboard you already own.' },
      { q: 'What is the Dexibell CLASSICO L4?', a: 'The [CLASSICO L4](/shop/keys-synths/dexibell-classico-l4-76-note-digital-organ-made-in-italy/) is a 76-note digital organ made in Italy, suited to churches and classical players.' },
      { q: 'Can I practise a Dexibell digital piano with headphones?', a: 'Yes. Plug in headphones and nobody else will hear you, which is helpful in a flat or late at night.' },
      { q: 'How are large pianos delivered?', a: 'They go by road freight. Read our [shipping](/shipping/) page, then [tell us](/contact/) about any stairs or narrow doors.' },
    ],
  },

  elixir: {
    title: 'Elixir Guitar Strings: Nanoweb & Attune',
    description: 'Shop Elixir guitar strings for acoustic: Nanoweb 80/20, phosphor bronze and Attune sets from 10-47 to 13-56. AUD inc. GST, Australian stock.',
    h1: 'Elixir Guitar Strings for Acoustic',
    intro: 'Elixir guitar strings have a thin coating that keeps out sweat and dirt, so they stay bright for longer. All the sets we list are for acoustic guitar.',
    sections: [
      {
        heading: 'Which Elixir guitar strings should you choose?',
        paragraphs: [
          'Pick the thickness first. Extra light sets from 10 to 47 are the easiest to press, so they suit beginners and sore fingers. Light sets from 12 to 53 are the most common choice. Medium sets from 13 to 56 are louder but harder to bend. If unsure, match the set that is on your guitar now.',
          'The [Elixir Nanoweb 12-53](/shop/guitars-basses/elixir-nanoweb-phosphor-bronze-acoustic-string-set-12-53-light/) is a safe start. For a softer feel, try the [10-47 set](/shop/guitars-basses/elixir-nanoweb-phosphor-bronze-acoustic-string-set-10-47-extra-light/). For more volume, try the [13-56 set](/shop/guitars-basses/elixir-nanoweb-phosphor-bronze-acoustic-string-set-13-56-medium/).',
        ],
      },
      {
        heading: 'What is the difference between 80/20 and phosphor bronze?',
        paragraphs: [
          'The metal changes the tone. Strings made from 80/20 bronze sound bright and crisp, which helps a dark or small guitar cut through. Phosphor bronze sounds warmer and fuller, which suits fingerpicking and singers. Neither one is better. Many players try both and keep the one that suits their guitar.',
          'Compare the [80/20 light set](/shop/guitars-basses/elixir-nanoweb-80-20-bronze-acoustic-string-set-12-53-light/) with Elixir phosphor bronze Nanoweb acoustic guitar strings in the same gauge. Both are Elixir Nanoweb strings with the thin coating.',
        ],
      },
      {
        heading: 'Do coated strings really last longer?',
        paragraphs: [
          'In most cases, yes. The coating slows down rust and stops grime from filling the gaps in the wound strings. They cost more per set, but you change them less often. You can help any string last by washing your hands before you play and wiping the strings down afterwards.',
          'If you play every day, Elixir acoustic guitar strings can save you time as well as money. A dull sound, dark spots or trouble staying in tune all mean it is time for a new set.',
        ],
      },
    ],
    faq: [
      { q: 'Do you stock Elixir ATTUNE?', a: 'Yes. [Attune](/shop/guitars-basses/elixir-attune-phosphor-bronze-strings-light-12-53/) phosphor bronze sets come in extra light, custom light, light and medium.' },
      { q: 'Is there a set for a 12-string guitar?', a: 'Yes. The [12-string light set](/shop/guitars-basses/elixir-nanoweb-80-20-bronze-acoustic-string-set-12-string-light/) is made for 12-string acoustics.' },
      { q: 'Can I put these on an electric or classical guitar?', a: 'No. Elixir light acoustic guitar strings are for steel string acoustics. On a classical guitar, steel strings can damage the neck and bridge.' },
      { q: 'How often should I change Elixir guitar strings?', a: 'It depends on how much you play. Change them when the sound goes dull or the strings feel rough.' },
    ],
  },

  'ernie-ball': {
    title: 'Ernie Ball Guitar Strings: Earthwood & Nylon',
    description: 'Shop Ernie Ball guitar strings for acoustic, 12-string and classical: Earthwood, Bell Bronze and nylon sets. AUD inc. GST, Australian stock.',
    h1: 'Ernie Ball Guitar Strings',
    intro: 'Our Ernie Ball guitar strings are for acoustic and classical players. The range covers Earthwood steel sets, Bell Bronze sets and nylon sets.',
    sections: [
      {
        heading: 'Which Ernie Ball guitar strings suit your acoustic?',
        paragraphs: [
          'Choose by thickness, which is called gauge. The numbers are the thinnest and thickest strings in the set. A set from 10 to 50 is easy on your fingers. A set from 11 to 52 is a good all-round choice. A set from 13 to 56 is louder and stiffer, so it suits strong hands.',
          'New players can start with the [Earthwood extra light 10-50](/shop/guitars-basses/ernie-ball-earthwood-acoustic-guitar-strings-extra-light-10-50/). The [light 11-52](/shop/guitars-basses/ernie-ball-earthwood-acoustic-guitar-string-set-light-11-52/) and [medium light 12-54](/shop/guitars-basses/ernie-ball-earthwood-acoustic-guitar-string-set-medium-light-12-54/) are popular Ernie Ball acoustic strings.',
        ],
      },
      {
        heading: 'What is different about Bell Bronze?',
        paragraphs: [
          'It is a different metal mix, so it has its own tone. Ernie Ball Earthwood strings in the standard sets are the everyday choice at a lower price. Bell Bronze costs more and is made with a bronze like the kind used in bells and cymbals. Try one set of each on the same guitar and compare.',
          'Ernie Ball Bell Bronze comes in [11-52](/shop/guitars-basses/ernie-ball-earthwood-bell-bronze-acoustic-strings-light-11-52/), [12-54](/shop/guitars-basses/ernie-ball-earthwood-bell-bronze-acoustic-strings-medium-light-12-54/) and [13-56](/shop/guitars-basses/ernie-ball-earthwood-bell-bronze-acoustic-strings-medium-13-56/) sets.',
        ],
      },
      {
        heading: 'Which strings go on a classical guitar?',
        paragraphs: [
          'Use nylon only. A classical guitar is built lightly, and steel strings pull much harder, so they can bend the neck or lift the bridge. Nylon sets come with plain ends that you tie, or ball ends that slot in. Ball ends are quicker to fit, but check that your bridge accepts them.',
          'The [2409 set](/shop/guitars-basses/ernie-ball-inernesto-pallain-medium-tension-classical-strings-ball-end-2409/) is for players who want Ernie Ball ball end nylon strings. There is also a [clear and silver set](/shop/guitars-basses/ernie-ball-ernesto-palla-nylon-classical-guitar-strings-clear-silver/) and a [Tim Henson signature set](/shop/guitars-basses/ernie-ball-tim-henson-signature-classical-string-set-medium-tension/).',
        ],
      },
    ],
    faq: [
      { q: 'Do you have Ernie Ball 12 string sets?', a: 'Yes. We list [light 9-46](/shop/guitars-basses/ernie-ball-earthwood-12-string-acoustic-guitar-strings-light-9-46/) and [custom light 10-48](/shop/guitars-basses/ernie-ball-earthwood-12-string-acoustic-guitar-strings-custom-light-10-48/) sets for 12-string acoustics.' },
      { q: 'Do you stock Ernie Ball guitar strings for electric guitar?', a: 'Not at the moment. Our range is acoustic and classical. [Contact us](/contact/) if you need an electric set.' },
      { q: 'What is the Ernie Ball VOLT?', a: 'The [VOLT](/shop/amps-effects/ernie-ball-volt-pedal-power-supply/) is a power supply for guitar pedals. Match the voltage and current to each pedal.' },
      { q: 'When should I change my strings?', a: 'Change them when they sound dull, feel rough or will not hold their tuning. Regular players often do this every month or two.' },
    ],
  },

  jupio: {
    title: 'Jupio Battery Range: V-Mount, NP-F & More',
    description: 'Find a Jupio battery for your camera, light or monitor: NP-F, NP-FZ100, BP-U and V-mount packs, plus chargers. AUD inc. GST, Australian stock.',
    h1: 'Jupio Battery and Charger Range',
    intro: 'A Jupio battery is a replacement or spare for cameras, lights and monitors. We stock small NP-F packs, camcorder packs and large V-mount batteries.',
    sections: [
      {
        heading: 'Which Jupio battery fits your gear?',
        paragraphs: [
          'Look at the label on your old battery and match the model code exactly. Codes such as NP-F, NP-FZ100 and BP-U are different shapes and voltages, so they do not swap. If you have no old battery, check the camera manual. Never force a pack into place, because that can damage the contacts.',
          'For many lights and monitors, choose the [NP-F550](/shop/video/jupio-proline-np-f550-3350mah-l-series-type-battery/), the [Jupio NP-F750](/shop/video/jupio-proline-np-f750-6700mah-l-series-type-battery/) or the [NP-F970](/shop/outdoor-optics/jupio-np-f970-lithium-ion-battery-pack-7-2v-7400mah/). For newer Sony cameras, the [Jupio NP-FZ100 value pack](/shop/video/jupio-pair-of-np-fz100-v3-batteries-and-usb-dual-charger-value-pack-2040mah/) has two batteries and a charger.',
        ],
      },
      {
        heading: 'How much capacity do you need?',
        paragraphs: [
          'A bigger number in mAh means longer running time in the same battery type. It also means more weight. For a small on-camera light, a light pack keeps the rig balanced. For a monitor or a light on a stand, a large pack saves you from swapping. Carry one more than you think you need.',
          'In the camcorder shape, compare the [BP-U60](/shop/video/jupio-proline-bp-u60-battery-6700mah/) with the [BP-U100](/shop/outdoor-optics/jupio-proline-bp-u100-14-4v-6700mah-lithium-ion-battery-pack/). Both are in the Jupio ProLine range.',
        ],
      },
      {
        heading: 'When should you use V-mount batteries?',
        paragraphs: [
          'Use them when you need to run a cinema camera, a strong light or several devices at once. They lock onto a plate, hold a lot of power and often have extra outputs. They are heavy, so they also help balance a shoulder rig. Check the voltage and the power draw of your camera first.',
          'See the [ProLine 155 Extreme](/shop/outdoor-optics/jupio-proline-155w-extreme-v-mount-battery/) and the [142Wh pack](/shop/outdoor-optics/jupio-14-8v-142wh-v-mount-battery-for-red-raven-dragon/) made for RED Raven and Dragon cameras.',
        ],
      },
    ],
    faq: [
      { q: 'Can I fly with a Jupio battery?', a: 'Spare lithium batteries go in your carry-on, not in checked bags. Packs over 100Wh, such as large V-mounts, usually need approval from the airline, so ask before you travel.' },
      { q: 'Which Jupio charger do you stock?', a: 'We list a [duo charger](/shop/video/jupio-dedicated-duo-charger-for-sony-np-f-l-series-batteries/) for Sony NP-F packs. It charges two at once.' },
      { q: 'Is a third-party Jupio camera battery safe to use?', a: 'Yes, if you match the right model and use a suitable charger. Stop using any battery that swells, leaks or gets very hot.' },
      { q: 'How do I dispose of an old battery?', a: 'Never put it in a household bin, because it can start a fire. Tape the contacts and take it to a battery recycling point.' },
    ],
  },

  obsbot: {
    title: 'OBSBOT Camera Range: Tiny, Meet & Tail',
    description: 'Choose an OBSBOT camera for calls, teaching or live shows: Tiny 2, Meet 2, Tail Air and Tail 2, plus adapters. AUD inc. GST, Australian stock.',
    h1: 'OBSBOT Camera Range',
    intro: 'An OBSBOT camera can follow you as you move, so you do not need someone behind it. The range runs from small webcams to a live production camera.',
    sections: [
      {
        heading: 'Which OBSBOT camera should you buy?',
        paragraphs: [
          'It depends on how you work. If you sit at a desk for calls, a small fixed webcam is enough. If you stand, teach or walk around, choose a model with a motor that turns to follow you. If you stream events or need a camera far from the computer, choose one of the Tail models.',
          'For a desk, see the [OBSBOT Meet 2 webcam](/shop/streaming-podcasting/obsbot-meet-2-4k-webcam/). To be followed as you move, see the [OBSBOT Tiny 2 Lite](/shop/streaming-podcasting/obsbot-tiny-2-lite-ai-powered-4k-ptz-webcam/) or the [Tiny 2](/shop/streaming-podcasting/obsbot-tiny-2-ai-powered-ptz-4k-webcam/).',
        ],
      },
      {
        heading: 'What is the difference between Tiny, Meet and Tail?',
        paragraphs: [
          'Tiny webcams sit on a small motor, so they really turn and tilt. Meet webcams stay still and adjust the picture digitally. Tail models are stand-alone cameras for streaming and events, with more ways to connect. Prices rise in that order for the most part, so start with the simplest one that does your job.',
          'The [OBSBOT Tail Air camera](/shop/streaming-podcasting/obsbot-tail-air-ai-powered-ptz-streaming-camera/) suits solo streamers. The [OBSBOT Tail 2 camera](/shop/streaming-podcasting/obsbot-tail-2-ai-powered-ptzr-4k-live-production-camera/) is made for live production and can also rotate the picture.',
        ],
      },
      {
        heading: 'How do you connect one to a switcher or TV?',
        paragraphs: [
          'A webcam sends its picture over USB, but most switchers and TVs want HDMI. An adapter changes one into the other, so you can use the webcam without a computer. NDI is another option. It sends video over your network cable, which helps when the camera is in a different room.',
          'For OBSBOT USB to HDMI, use the [UVC to HDMI adapter](/shop/audio-visual/obsbot-uvc-to-hdmi-adapter/). For OBSBOT NDI over a network, use the [UVC to NDI adapter](/shop/audio-visual/obsbot-uvc-to-ndi-adapter/). Check that your webcam model is supported.',
        ],
      },
    ],
    faq: [
      { q: 'Does an OBSBOT camera work with Zoom and Teams?', a: 'Yes. The webcams connect by USB and appear in the camera list of your video app.' },
      { q: 'Is there an OBSBOT remote?', a: 'Yes. The [smart remote](/shop/streaming-podcasting/obsbot-smart-remote-controller-with-usb-a-dongle-for-tiny-2/) is made for the Tiny 2. It plugs a small dongle into your computer.' },
      { q: 'What is the lowest-cost model?', a: 'Prices change, so sort this page by price. The [Meet 1080](/shop/streaming-podcasting/obsbot-meet-1080-webcam/) and [Tiny SE](/shop/streaming-podcasting/obsbot-tiny-se-webcam/) are the simpler webcams.' },
      { q: 'Can I use a longer cable?', a: 'Yes. The [5m USB cable](/shop/cables-connectors/obsbot-usb-a-to-usb-c-cable-for-tiny-meet-series-5m/) is made for the Tiny and Meet series.' },
    ],
  },

  soldano: {
    title: 'Soldano Amps: SLO, Astro-20, Cabs & Pedals',
    description: 'Compare Soldano amps: SLO-100, SLO-30, Astro-20 and SLO Mini, plus cabinets, the X88-IR preamp and pedals. AUD inc. GST, Australian stock.',
    h1: 'Soldano Amps, Cabinets and Pedals',
    intro: 'Soldano amps are known for smooth, singing high-gain sound. The most famous is the SLO, short for Super Lead Overdrive, and we stock it in several sizes.',
    sections: [
      {
        heading: 'Which Soldano amps suit home, studio or stage?',
        paragraphs: [
          'For home, choose a small head or a pedal, because a big tube amp only sounds its best when it is loud. For recording and small gigs, 20 or 30 watts is plenty. For large stages, 100 watts stays clear and strong. Think about the volume you can really use, not the biggest number.',
          'The [Soldano SLO Mini](/shop/amps-effects/soldano-slo-mini-30w-mini-guitar-amp-head/) is the small, low-cost head. The [Soldano Astro 20](/shop/amps-effects/soldano-astro-20-3ch-20w-tube-guitar-head/) has three channels. The [SLO-30](/shop/amps-effects/soldano-slo30-classic-super-lead-overdrive-amp-head/) and [Soldano SLO100](/shop/amps-effects/soldano-slo100-custom-super-lead-overdrive-amp-head-snake-skin/) are the classic heads.',
        ],
      },
      {
        heading: 'Can you get the sound without a big amp?',
        paragraphs: [
          'Yes. A preamp pedal gives you the front end of the amp in a small box, so you can use it with an amp you already own. A rack preamp does the same job for a larger rig. Both let you record or practise quietly, which is hard to do with a full tube head.',
          'The [Soldano SLO pedal](/shop/amps-effects/soldano-slo-preamp-overdrive-distortion-pedal/) is the simple version, and the [SLO Plus](/shop/amps-effects/soldano-slo-plus-preamp-overdrive-distortion-pedal/) gives you more control. The [Soldano X88-IR](/shop/music-audio/soldano-x88-ir-3-ch-all-tube-stereo-rackmount-preamp/) is a three-channel rack preamp.',
        ],
      },
      {
        heading: 'Which cabinet should you use?',
        paragraphs: [
          'Match the ohms to your head first, then check that the speakers can take the power. A 1x12 is easy to carry. A 2x12 sounds wider and suits most stages. A 4x12 is loud and heavy, and it moves a lot of air. A smaller cabinet is often enough when the PA carries your sound.',
          'See the [1x12](/shop/amps-effects/soldano-1x12in-closed-back-speaker-cabinet/), the [Soldano 2x12 vertical](/shop/amps-effects/soldano-2x12in-vertical-cab-black-tolex-black-grille/) and the [Soldano 4x12](/shop/amps-effects/soldano-4x12in-slant-cab-snake-skin/).',
        ],
      },
    ],
    faq: [
      { q: 'Are all Soldano amplifiers tube amps?', a: 'No. The SLO-30, SLO-100 and Astro-20 use tubes. The SLO Mini is a small solid-state head, so it is lighter and costs less.' },
      { q: 'Do Soldano amps come as combos?', a: 'Yes. We list the [Astro-20 combo](/shop/amps-effects/soldano-astro-20-1x12-20w-tube-guitar-combo/) and the [SLO-30 combo](/shop/amps-effects/soldano-slo30-1x12in-guitar-combo-snakeskin/).' },
      { q: 'Can I run a tube head with no speaker?', a: 'No. Always connect a cabinet or a proper load box with the right ohms, or you can damage the amp.' },
      { q: 'Is delivery free on a head or cabinet?', a: 'Orders over $500 AUD ship free in Australia. See [shipping](/shipping/) for the details.' },
    ],
  },

  'source-audio': {
    title: 'Source Audio Pedals: Delay, Reverb & EQ',
    description: 'Compare Source Audio pedals: Collider, Nemesis, Ventris, C4 Synth, EQ2, Atlas and Pathways for guitar and bass. AUD inc. GST, Australian stock.',
    h1: 'Source Audio Pedals for Guitar and Bass',
    intro: 'Source Audio pedals put many sounds into a small box. Our range covers delay, reverb, chorus, fuzz, compression, EQ and a synth pedal.',
    sections: [
      {
        heading: 'Which Source Audio pedals should you try first?',
        paragraphs: [
          'Pick the effect you will use on the most songs. For most players that is delay or reverb. If your board is small, choose one pedal that does both. If you already have those, look at an EQ or a compressor, because they improve the sound you have instead of adding a new one.',
          'The [Source Audio Collider](/shop/amps-effects/source-audio-collider-stereo-delay-reverb-pedal/) joins delay and reverb in one stereo box. For a single job, choose the [Source Audio Nemesis delay](/shop/amps-effects/source-audio-nemesis-delay-pedal/) or the [Source Audio Ventris](/shop/amps-effects/source-audio-ventris-dual-reverb-pedal/) reverb.',
        ],
      },
      {
        heading: 'What is the difference between the reverb and delay models?',
        paragraphs: [
          'A plain reverb gives your sound a sense of space. A dual reverb can run two at once. A delay repeats what you play. An ambient pedal blends both into long, dreamy sounds. Simple models are quicker to set on stage, while larger ones give you more sounds to save and recall.',
          'The [True Spring](/shop/amps-effects/source-audio-true-spring-reverb-pedal/) does classic spring reverb. The [Source Audio Pathways](/shop/amps-effects/source-audio-pathways-stereo-reverb-tremolo-pedal/) adds tremolo. The [Encounter](/shop/amps-effects/source-audio-encounter-ambient-delay-reverb-effects-pedal/) is the ambient choice, and the [Source Audio Artifakt](/shop/amps-effects/source-audio-artifakt-lofi-elements-pedal/) makes sounds feel old and worn.',
        ],
      },
      {
        heading: 'Are they useful for bass players?',
        paragraphs: [
          'Yes. A compressor evens out loud and soft notes, and an EQ helps you fit with the kick drum. A synth pedal can turn a bass line into something like a keyboard part. Place the compressor early in the chain and the EQ near the end, then adjust them while the band is playing.',
          'See the [Atlas compressor](/shop/amps-effects/source-audio-atlas-compressor-pedal/), the [Source Audio EQ2 pedal](/shop/amps-effects/source-audio-eq2-equaliser-pedal/) and the [Source Audio C4 Synth](/shop/amps-effects/source-audio-c4-synth-pedal/).',
        ],
      },
    ],
    faq: [
      { q: 'Do Source Audio pedals work with an app?', a: 'Many of them can be edited with the Neuro software from Source Audio. Check the product page for your model before you buy.' },
      { q: 'What does the Source Audio ZIO do?', a: 'The [ZIO](/shop/amps-effects/source-audio-zio-analog-front-end-boost-pedal/) is an analogue boost for the front of your board. It lifts the signal and shapes the tone.' },
      { q: 'Is there a chorus and a fuzz?', a: 'Yes. The [Gemini](/shop/amps-effects/source-audio-gemini-chorus-pedal/) is a chorus and the [Kingmaker](/shop/amps-effects/source-audio-kingmaker-fuzz-pedal/) is a fuzz.' },
      { q: 'Which power supply should I use?', a: 'Match the voltage, current and polarity printed on the pedal. Digital pedals often need more current than simple ones, so check before you plug in.' },
    ],
  },

  symply: {
    title: 'Symply LTO-9 Tape Drives & Cartridges',
    description: 'Compare Symply LTO-9 tape drives for post houses and film sets: Thunderbolt, SAS and Ethernet, plus 18TB tapes. AUD inc. GST, Australian stock.',
    h1: 'Symply LTO-9 Tape Drives',
    intro: 'Symply LTO drives save large video projects to tape, so you can store them safely for years. We stock desktop, rackmount and on-set models, plus cartridges.',
    sections: [
      {
        heading: 'Which Symply LTO drive should you choose?',
        paragraphs: [
          'Choose by how it connects. Thunderbolt suits editors who plug straight into a Mac or PC. SAS suits a server that has a SAS card. Ethernet lets several people reach the drive over a network. Then choose the shape: a desktop box for a suite, or a 1RU unit for a rack.',
          'For a desk, see the [PRO XTH](/shop/audio-visual/symply-pro-xth-half-height-archiving-drive-lto-9/) with Thunderbolt or the [SAS XTH](/shop/audio-visual/symply-sas-xth-half-height-archiving-drive-lto-9/). For a rack, compare the [Thunderbolt 3 rackmount](/shop/audio-visual/symply-pro-thunderbolt-3-half-height-rackmount-tape-drive-lto-9/) with the [Ethernet model](/shop/audio-visual/symply-pro-1u-ethernet-rackmount-tape-drive-lto-9/).',
        ],
      },
      {
        heading: 'Is tape better than RAID for old projects?',
        paragraphs: [
          'They do different jobs. RAID data storage is fast, so it is right for projects you are editing now. Tape is slower to search, but a cartridge costs less for each terabyte and uses no power on the shelf. It also stays offline, so a virus on your network cannot reach it.',
          'Many studios use Thunderbolt RAID storage or NAS storage with RAID for current work, then move finished jobs to tape. RAID 5 NAS storage can survive one failed disk, but it is not a backup by itself, because deleted files are gone from every disk.',
        ],
      },
      {
        heading: 'What do you need besides the drive?',
        paragraphs: [
          'You need cartridges, a suitable cable or card, and software that can write to tape. Plan two copies of every job and keep one in a different building. Label each tape and keep a list of what is on it. Test a restore now and then, because a copy you cannot read is no help.',
          'We list a standard [18TB LTO-9 cartridge](/shop/audio-visual/symply-lto-9-ultrium-data-cartridge-tape-18tb/) and a [pre-optimised cartridge](/shop/audio-visual/symply-lto-9-pre-optimised-ultrium-data-cartridge-tape-18tb/), which skips the set-up step a new LTO-9 tape needs on first use.',
        ],
      },
    ],
    faq: [
      { q: 'How much does one LTO-9 tape hold?', a: 'Each LTO-9 cartridge holds 18TB before compression. Video files are already compressed, so plan on 18TB and not more.' },
      { q: 'Is there a Symply LTO drive for film sets?', a: 'Yes. The [Symply DIT](/shop/audio-visual/symply-dit-half-height-archiving-drive-lto-9/) and [DIT XTH](/shop/audio-visual/symply-dit-xth-half-height-archiving-drive-lto-9/) are made for data work on location.' },
      { q: 'Can tape replace my RAID backup storage?', a: 'It can take over long-term storage. Keep a fast disk copy of anything you may need today, and use tape for finished work.' },
      { q: 'Can you help me choose?', a: 'Yes. [Tell us](/contact/) your computer, your software and how many terabytes you save each month, and we will suggest a drive.' },
    ],
  },

  'xtreme-bags': {
    title: 'Xtreme Guitar Bag, Pedal Case & Stand Range',
    description: 'Shop the Xtreme guitar bag range for small classical guitars, plus pedal board cases, stands and a piano stool. AUD inc. GST, Australian stock.',
    h1: 'Xtreme Guitar Bag and Case Range',
    intro: 'An Xtreme guitar bag is a low-cost way to protect a student guitar. The brand also makes pedal cases, stands and a hydraulic piano stool.',
    sections: [
      {
        heading: 'Which Xtreme guitar bag fits your guitar?',
        paragraphs: [
          'The bags we list are for small classical guitars in 1/4, 1/2 and 3/4 sizes. The size is usually printed on the label inside the sound hole. If you cannot find it, measure the full length and ask us. A bag that is too big lets the guitar slide around and take knocks.',
          'Choose the [1/4 size bag](/shop/guitars-basses/xtreme-heavy-duty-1-4-size-classical-guitar-bag/), the [1/2 size bag](/shop/guitars-basses/xtreme-heavy-duty-1-2-size-classical-guitar-bag/) or the [3/4 size bag](/shop/guitars-basses/xtreme-tb305c36-heavy-duty-3-4-size-classical-guitar-bag/). These guitar bags are listed as heavy duty.',
        ],
      },
      {
        heading: 'Which pedal board should you buy?',
        paragraphs: [
          'Lay out your pedals on the floor, leave room for the cables, and measure the space. A board with a bag is light and easy to carry on your shoulder. A pedal board case has hard sides, so it protects your gear better in a van. Buy a little bigger than you need today.',
          'The Pro boards come with a bag in [small](/shop/amps-effects/xtreme-pro-pedal-board-w-bag-small-xpb3715/), [medium](/shop/amps-effects/xtreme-pro-pedal-board-w-bag-medium-xpb5023/) and [large](/shop/amps-effects/xtreme-pro-pedal-board-w-bag-large-xpb5629/). For a guitar pedal case with a vintage look, see the [tweed medium](/shop/amps-effects/xtreme-pc315-tweed-pedal-case-medium/) and [tweed large](/shop/amps-effects/xtreme-pc320-tweed-pedal-case-large/).',
        ],
      },
      {
        heading: 'Are the stands and stool right for home use?',
        paragraphs: [
          'Yes, they suit home, school and rehearsal rooms. For a keyboard, check the width and the weight the stand can hold. A bench style stand is steadier than a simple folding one. For a piano stool, choose one you can adjust, so that your elbows sit level with the keys.',
          'The [KS-141](/shop/keys-synths/xtreme-ks-141-bench-style-keyboard-stand/) is a bench style Xtreme keyboard stand. The [KTW23 stool](/shop/keys-synths/xtreme-easy-lift-hydraulic-piano-stool-ktw23/) uses a hydraulic lift to change height.',
        ],
      },
    ],
    faq: [
      { q: 'Do Xtreme bags protect a guitar like a hard case?', a: 'No. A soft bag guards against scratches, dust and light knocks. For flights or a packed van, use a hard case.' },
      { q: 'Is there an Xtreme guitar bag for a full-size guitar?', a: 'Not in our current range. We list the smaller sizes. [Contact us](/contact/) and we can suggest another brand.' },
      { q: 'Which Xtreme music stand do you stock?', a: 'We list the [MS88 Pro](/shop/brass-woodwind/xtreme-ms88-pro-music-stand/), a full-size stand for practice and performance.' },
      { q: 'What is the difference between the PC215 and PC220?', a: 'It is the size. The [PC215](/shop/amps-effects/xtreme-pc215-large-pedal-board-case/) is listed as large and the [PC220](/shop/amps-effects/xtreme-pc220-extra-large-pedal-board-case/) as extra large.' },
    ],
  },

  xvive: {
    title: 'Xvive Wireless In-Ear & Microphone Systems',
    description: 'Compare Xvive wireless systems: U4 and U45 in-ear monitors, extra receivers and the U3C for condenser mics. AUD inc. GST, Australian stock.',
    h1: 'Xvive Wireless Systems and Audio Gear',
    intro: 'Xvive wireless gear frees singers and players from cables. Most of our range is in-ear monitoring, with a microphone system and small recording tools.',
    sections: [
      {
        heading: 'Which Xvive wireless in-ear system should you choose?',
        paragraphs: [
          'Count how many people need to hear the mix. One person needs one transmitter and one receiver. A band sharing the same mix can use one transmitter with several receivers. If each person wants a different mix, you need a separate transmitter for each one and enough outputs on your mixer.',
          'The [Xvive U4 IEM system](/shop/dj-live-sound/xvive-u4-in-ear-wireless-monitor-system/) is a set for one person. The [U4R2](/shop/dj-live-sound/xvive-u4r2-wireless-monitor-system-for-in-ear-monitors-2-receivers/) has two receivers, and the [U4R4](/shop/dj-live-sound/xvive-u4r4-wireless-monitor-system-for-in-ear-monitors-4-receivers/) has four.',
        ],
      },
      {
        heading: 'What is the difference between the U4 and U45?',
        paragraphs: [
          'The main difference is the radio band. The U4 uses 2.4GHz, which is shared with a lot of WiFi and Bluetooth gear. The U45 uses 5.8GHz, which can be less crowded at a busy venue. The U45D is listed as stereo and comes with a case. Always test at the venue before the show.',
          'Compare the [Xvive U45](/shop/dj-live-sound/xvive-u45-in-ear-monitor-system-5-8ghz/) with the [Xvive U45D](/shop/dj-live-sound/xvive-u45d-5-8ghz-stereo-wireless-in-ear-monitor-system-w-case/). Transmitters and receivers must use the same system, so do not mix the two.',
        ],
      },
      {
        heading: 'Do you need earphones as well?',
        paragraphs: [
          'Yes, unless you buy a set that includes them. The receiver clips to your belt and has a socket for earphones. Earphones made for monitoring block out the stage noise, so you can keep the volume lower and protect your hearing. Start with the level low, then raise it slowly.',
          'The [Xvive T9](/shop/dj-live-sound/xvive-t9-in-ear-monitors/) is the Xvive in-ear model. The [U4T9](/shop/dj-live-sound/xvive-u4t9-wireless-in-ear-monitor-system/) puts the T9 and the U4 system together in one set.',
        ],
      },
    ],
    faq: [
      { q: 'Is there an Xvive wireless system for condenser mics?', a: 'Yes. The [U3C](/shop/music-audio/xvive-u3c-wireless-system-for-condenser-microphone/) plugs into an XLR microphone and is made for condenser models.' },
      { q: 'Can I buy another receiver later?', a: 'Yes. The [U4R](/shop/dj-live-sound/xvive-u4r-in-ear-monitor-receiver/) adds one more person to a U4 system.' },
      { q: 'What is the Xvive More You Hub?', a: 'The [More You Hub](/shop/music-audio/xvive-more-you-hub-audio-interface/) is an audio interface. A [2X expansion unit](/shop/music-audio/xvive-more-you-2x-expansion-unit/) is also listed for it.' },
      { q: 'How do I pair an Xvive transmitter and receiver?', a: 'Set both to the same channel, then check the light on each one. The guide in the box shows the steps for your model.' },
    ],
  },

  aer: {
    title: 'AER Amp Range: Compact 60, Domino & Bass',
    description: 'Find the right AER amp for acoustic guitar, voice or bass: Compact 60, Alpha, Compact Mobile, Domino and Amp Three. AUD inc. GST, local stock.',
    h1: 'AER Amp Range for Acoustic Players',
    intro: 'An AER amp makes an acoustic guitar louder without changing how it sounds. The German brand is a favourite with solo players, duos and small groups.',
    sections: [
      {
        heading: 'Which AER amp should you choose?',
        paragraphs: [
          'Count what you need to plug in. If it is only a guitar, a small one-channel amp will do. If you also sing, choose a model with a second channel for a microphone. For a duo, look for more inputs and more power. Then think about the weight, because you will carry it to every gig.',
          'The [Alpha](/shop/amps-effects/aer-alpha-40w-acoustic-guitar-amp/) is the simple choice at 40 watts. The [AER Compact 60](/shop/amps-effects/aer-compact-60-acoustic-guitar-amp/) is the best-known model. The [Domino 3](/shop/amps-effects/aer-domino-3-acoustic-instrument-amplifier/) suits players with several inputs.',
        ],
      },
      {
        heading: 'Why not use an electric guitar amp?',
        paragraphs: [
          'An electric guitar amp adds its own colour, which is part of its charm. An acoustic guitar usually sounds boxy or harsh through one. Acoustic guitar amps are made to stay clean and to cover the high notes that give an acoustic its sparkle. Many also have an input for a voice.',
          'If you want an AER acoustic amp with a little more power, see the [AER Compact 80 Pro](/shop/amps-effects/aer-compact-80-pro-acoustic-instrument-amplifier/) or the [Domino 2](/shop/amps-effects/aer-domino2-100w-acoustic-guitar-amp/) at 100 watts.',
        ],
      },
      {
        heading: 'Which model works away from a power point?',
        paragraphs: [
          'Look for a model that runs on a battery, which suits busking, markets and outdoor weddings. Running time drops as you turn up, so test it at your real volume before the day. Charge it fully the night before, and take the mains lead in case there is power nearby.',
          'The [AER Compact Mobile](/shop/amps-effects/aer-compact-mobile-60w-acoustic-guitar-amp-v2/) is the 60 watt portable model. For playing music between sets, the [Cubello](/shop/amps-effects/aer-incubelloin-80w-acoustic-instrument-amplifier-w-bluetooth/) has Bluetooth.',
        ],
      },
    ],
    faq: [
      { q: 'Is there an AER bass amplifier?', a: 'Yes. The [Amp Three](/shop/amps-effects/aer-amp-three-2x8in-bass-amp-combo/) is a combo with two 8 inch speakers, and the [Head One](/shop/amps-effects/aer-head-one-bass-amp-head/) is a bass head.' },
      { q: 'What is the AER AG8 for?', a: 'The [AG8/3](/shop/dj-live-sound/aer-ag8-3-compact-active-60w-twin-cone-8in-monitor-speaker-system/) is a small powered speaker. Use it as a monitor or to spread the sound wider.' },
      { q: 'Can I sing through an AER amp?', a: 'Yes, on models with a microphone channel, such as the Compact 60. Check the inputs on the product page first.' },
      { q: 'Is every AER amplifier made for guitar only?', a: 'No. Many suit violin, ukulele, double bass and other acoustic instruments that have a pickup.' },
    ],
  },

  avenger: {
    title: 'Avenger Light Stand, C Stand & Boom Range',
    description: 'Shop the Avenger light stand range: C stands, grip heads, extension arms, mini booms and a roller case for sets. AUD inc. GST, Australian stock.',
    h1: 'Avenger Light Stand and Grip Range',
    intro: 'An Avenger light stand is made for film and photo sets, where gear must stay where you put it. We stock C stands, arms, booms and small grip parts.',
    sections: [
      {
        heading: 'Which Avenger light stand should you choose?',
        paragraphs: [
          'Think about the floor first. On flat ground, a standard base is fine. On stairs or a slope, choose a sliding leg, because one leg moves up to sit on a higher step. A turtle base comes apart, so it packs flat for travel. Then check the height and the weight it can hold.',
          'The [A2033FCB](/shop/lighting-studio/avenger-a2033fcb-black-c-stand/) is a black C stand that will not reflect light into your shot. The [A2033L](/shop/lighting-studio/avenger-a2033l-sliding-leg-c-stand-3-25m-chrome-plated/) has a sliding leg. The [Avenger turtle base C stand kit](/shop/lighting-studio/avenger-turtle-base-c-stand-grip-arm-kit-3m-black/) includes an arm.',
        ],
      },
      {
        heading: 'What makes a C stand different?',
        paragraphs: [
          'A C stand, or century stand, has three legs at different heights. That lets you slide several stands close together around a subject. It also takes a grip head and arm, which can hold flags, reflectors and small lights at almost any angle. A normal folding stand is lighter, but it is not as steady.',
          'To build up a C stand light stand, add a [double grip head](/shop/lighting-studio/avenger-d100-double-grip-head/) and a [40 inch extension arm](/shop/lighting-studio/avenger-d520b-40-inch-extension-grip-arm-black/).',
        ],
      },
      {
        heading: 'When do you need a boom arm?',
        paragraphs: [
          'Use a boom when the light must hang over a person or a table and the stand has to stay out of the picture. A boom puts weight out to one side, so it can tip. Put sandbags on the stand, add a counterweight, and point the longest leg in the same direction as the arm.',
          'The [Avenger D600 mini boom arm](/shop/lighting-studio/avenger-d600-mini-boom-chrome-plated/) suits small lights and also comes in [black](/shop/lighting-studio/avenger-d600cb-mini-boom-in-black/). The [Avenger D650 boom arm](/shop/lighting-studio/avenger-d650-junior-boom-arm-with-counterweight-chrome-plated/) comes with a counterweight for heavier work.',
        ],
      },
    ],
    faq: [
      { q: 'Do I need sandbags with an Avenger light stand?', a: 'Yes, for almost every set-up, and always outdoors or with a boom arm light stand. Place the bag on the highest leg so that it hangs clear of the floor.' },
      { q: 'How do I tighten a grip head properly?', a: 'Set the arm so that the weight pulls the head tighter, not looser. On most stands, that means the load sits on the right side when you face the knob.' },
      { q: 'How can I carry several stands?', a: 'The [Triple C-Stand case](/shop/lighting-studio/avenger-triple-c-stand-roller-case/) has wheels and holds three.' },
      { q: 'Can I hang a light from a drop ceiling?', a: 'The [C1000 scissor clamp](/shop/lighting-studio/avenger-c1000-drop-ceiling-scissor-clamp/) is made for that with small lights only. Check the load limit and add a safety cable.' },
    ],
  },

  'bourbon-street': {
    title: 'Bourbon Street Resonator Guitars & Cases',
    description: 'Compare every Bourbon Street resonator we stock: single cone, tricone and parlour models in metal or wood. AUD inc. GST, Australian stock.',
    h1: 'Bourbon Street Resonator Guitars',
    intro: 'A Bourbon Street resonator uses metal cones inside the body to make a loud, ringing sound. It is a favourite for blues, slide and roots music.',
    sections: [
      {
        heading: 'Which Bourbon Street resonator should you choose?',
        paragraphs: [
          'Start with the cones. A single cone model sounds punchy and direct, which suits blues and playing with a pick. A tricone has three smaller cones, and it sounds smoother and rings for longer. That suits slide and fingerstyle. If you can, listen to both types before you decide, because the difference is easy to hear.',
          'For a single cone, see the [sunburst model](/shop/guitars-basses/bourbon-street-single-cone-resonator-w-case-sunburst-bsr-1c-w/). For three cones, see the [matte copper tricone](/shop/guitars-basses/bourbon-street-tricone-resonator-guitar-w-pickup-case-matte-copper-finish/) or the [chrome cutaway](/shop/guitars-basses/bourbon-street-tricone-cutaway-resonator-w-pickup-case-chrome-finish/).',
        ],
      },
      {
        heading: 'Is a metal or a wood body better?',
        paragraphs: [
          'Neither is better, but they feel and sound different. A bell brass body is bright, loud and heavy, and it has the shiny look many players love. A wood body is lighter on your shoulder and sounds warmer. If you stand up to play for a long time, the weight may matter more than you expect.',
          'The [etched tricone](/shop/guitars-basses/bourbon-street-tri-cone-resonator-chrysanthemum-etched-pattern-bsr-3c-n-en/) has a bell brass body. The [12-fret sunburst](/shop/guitars-basses/bourbon-street-single-cone-12-fret-resonator-sunburst-bsr-1c12-w/) is a Bourbon Street resonator guitar with a maple body.',
        ],
      },
      {
        heading: 'Do you want a smaller size?',
        paragraphs: [
          'A parlour or three-quarter body is easier to hold and to carry. It suits smaller players and long sessions on the couch. You lose a little bass and volume, but a resonator is loud to begin with, so many players do not mind. Check the scale length too, because it changes how tight the strings feel.',
          'Compare the [parlour model](/shop/guitars-basses/bourbon-street-parlour-resonator-guitar-w-pickup-case-chrome-finish/) with the [Louisiana single cone](/shop/guitars-basses/bourbon-street-bsr-lsa-ms-e-louisiana-single-cone-resonator-w-pickup-case/).',
        ],
      },
    ],
    faq: [
      { q: 'Does a Bourbon Street resonator have a pickup?', a: 'Many of them do. An acoustic guitar pickup lets you plug in to an acoustic guitar amp or a PA. Check the name and details on each product page.' },
      { q: 'Is an acoustic guitar case included?', a: 'The models with “case” in the name include one. A metal body dents if it is dropped, so use the case each time you travel.' },
      { q: 'Can I play normal chords on one?', a: 'Yes. These are round-neck style guitars you hold like any other. You can use a slide, a pick or your fingers.' },
      { q: 'How should I store it at home?', a: 'Use its case or a padded acoustic guitar stand, away from heat. Wipe a metal body after playing, because sweat can mark the finish.' },
    ],
  },

  buffet: {
    title: 'Buffet Clarinet & Oboe Range by Level',
    description: 'Choose a Buffet clarinet for school, intermediate or professional playing: B12, Prodige, E11, E13, RC and R13. AUD inc. GST, Australian stock.',
    h1: 'Buffet Clarinet and Oboe Range',
    intro: 'A Buffet clarinet is a common sight in school bands and orchestras. The full brand name is Buffet Crampon, and we stock clarinets and oboes for each level.',
    sections: [
      {
        heading: 'Which Buffet clarinet suits your level?',
        paragraphs: [
          'For a beginner, choose a plastic body, because it is light, tough and does not crack in dry weather. When you move into higher grades, a wood body gives you a warmer sound. Professional models offer the finest tone and tuning, but they need careful warming up. Ask the teacher before you buy, as some schools prefer one model.',
          'The [Buffet B12 clarinet](/shop/brass-woodwind/buffet-crampon-b12-b-flat-clarinet-w-gig-bag-bc2540n-5-0gb/) is the usual first choice. The [Buffet Prodige](/shop/brass-woodwind/buffet-prodige-student-clarinet-bc2541-2-0gb/) is another student clarinet at a slightly higher price.',
        ],
      },
      {
        heading: 'When should you move up to a wood model?',
        paragraphs: [
          'Move up when the player practises often, holds a steady tone and plans to keep going. Around the middle grades is common. A wood body responds to small changes in breath, so it rewards good habits. It also needs more care, such as swabbing it dry and playing it in slowly when it is new.',
          'The [E11](/shop/brass-woodwind/buffet-crampon-b-flat-clarinet-e11-bc2501-2-0gb/) is the first step. The [E12F](/shop/brass-woodwind/buffet-e12f-intermediate-clarinet-silver-plated-keys-grenadilla-body-bc2512f-2-0/) and [E13](/shop/brass-woodwind/buffet-e13-b-flat-clarinet-w-case-bc1102c-2-0/) sit above it. For the top level, see the [R13](/shop/brass-woodwind/buffet-r13-bb-pro-african-blackwood-professional-clarinet-bc1131-2-0/) and [RC](/shop/brass-woodwind/buffet-rc-professional-b-flat-clarinet-bc1114-2-0/).',
        ],
      },
      {
        heading: 'Do you need a B flat, A or E flat clarinet?',
        paragraphs: [
          'Nearly everyone starts on a B flat clarinet, and it is the right one for school bands. An A clarinet is slightly longer and is used in orchestras. An E flat clarinet is small and high, and it adds a bright top line. Buy the A or E flat only when a group or teacher asks for it.',
          'We list an [E11 in A](/shop/brass-woodwind/buffet-e11-a-clarinet-w-single-hard-case-bc2401-2-0/) and an [E11 Eb clarinet](/shop/brass-woodwind/buffet-e11-eb-student-clarinet-w-single-case-bc2301-2-0w/). An E11 Buffet Crampon clarinet in B flat costs less than either.',
        ],
      },
    ],
    faq: [
      { q: 'Do you stock a student oboe?', a: 'Yes. We list the Prodige oboe with a [simplified system](/shop/brass-woodwind/buffet-prodige-simplified-conservatoire-oboe-bc4030-2-0/) and with a [full conservatoire system](/shop/brass-woodwind/buffet-prodige-conservatoire-oboe-bc4062-2-0/).' },
      { q: 'Does a Buffet clarinet come with a case?', a: 'Most listings name a case or a gig bag. Check the product page, because the same model can come with either one.' },
      { q: 'What else does a beginner need?', a: 'Buy reeds, cork grease and a cleaning swab. Reeds chip easily, so keep a few spares in the case.' },
      { q: 'Is a Buffet Crampon clarinet covered by warranty?', a: 'Yes. It is genuine Australian stock with the local maker’s warranty. See [returns](/returns/) for what to do if something is wrong.' },
    ],
  },

  harmon: {
    title: 'Harmon Trumpet Mute & Trombone Mute Range',
    description: 'Find the right Harmon trumpet mute: wow-wow, straight, cup, pixie, plunger and Triple Play, plus trombone mutes. AUD inc. GST, Australian stock.',
    h1: 'Harmon Trumpet Mute Range',
    intro: 'A Harmon trumpet mute gives you the buzzy, distant sound heard on many jazz records. We stock the original wow-wow designs as well as straight, cup and plunger types.',
    sections: [
      {
        heading: 'Which Harmon trumpet mute should you buy first?',
        paragraphs: [
          'Read your music and see what it asks for. School and concert band parts often call for a straight mute, so that is a safe first buy. Jazz and big band parts often ask for a wow-wow mute, a cup or a plunger. Buy the one you need now, then add others as your parts need them.',
          'The [aluminium straight mute](/shop/brass-woodwind/harmon-the-original-harmon-trumpet-straight-mute-aluminium-htrpx1/) is a simple trumpet straight mute. The [original wow-wow mute](/shop/brass-woodwind/harmon-the-original-harmon-wow-wow-trumpet-mute-htrpb/) is the jazz trumpet mute most people picture.',
        ],
      },
      {
        heading: 'How does the wow-wow mute work?',
        paragraphs: [
          'It is a metal mute with a small tube, called the stem, in the middle. Cork seals it against the bell, so all the air goes through the mute. With the stem in, you open and close your hand over it to make a talking sound. With the stem out, the tone is thin, cool and quiet.',
          'As a trumpet wah wah mute, compare the [Solo Master](/shop/brass-woodwind/harmon-the-original-harmon-trumpet-wow-wow-solo-master-mute-aluminium-htrpa/) with the [copper Swingmaster](/shop/brass-woodwind/harmon-the-original-harmon-trumpet-swingmaster-wow-mute-copper-htrpl/). The [Symphony model](/shop/brass-woodwind/harmon-the-original-harmon-trumpet-symphony-wow-wow-mute-aluminium-htrpca/) is another choice in aluminium.',
        ],
      },
      {
        heading: 'What do cup, pixie and plunger mutes do?',
        paragraphs: [
          'A cup mute sounds soft and round, which helps in ballads and quiet sections. A pixie is a slim straight mute that leaves room to use a plunger over the bell at the same time. A plunger is held in your hand and moved to shape the note. Each one changes the tuning a little, so listen carefully.',
          'See the [adjustable trumpet cup mute](/shop/brass-woodwind/harmon-the-original-harmon-trumpet-adjustable-cup-mute-htrpj2/), the [pixie trumpet mute](/shop/brass-woodwind/harmon-the-original-harmon-trumpet-straight-pixie-mute-aluminium-htrpo/) and the [plunger trumpet mute](/shop/brass-woodwind/harmon-the-original-harmon-trumpet-inhatin-plunger-mute-htrph1/).',
        ],
      },
    ],
    faq: [
      { q: 'Is there a Harmon trombone mute?', a: 'Yes. We list a [trombone wow-wow mute](/shop/brass-woodwind/harmon-the-original-harmon-trombone-wow-wow-mute-aluminium-htbne/) and a [trombone Triple Play](/shop/brass-woodwind/harmon-the-original-harmon-trombone-triple-play-mute-aluminium-htbnj3/).' },
      { q: 'What is the Triple Play mute?', a: 'The [Triple Play](/shop/brass-woodwind/harmon-the-original-harmon-trumpet-triple-play-mute-htrpj1/) is made to cover more than one mute sound, so you carry less to a gig.' },
      { q: 'How do I stop a Harmon trumpet mute falling out?', a: 'Breathe warm air into the bell, then push the mute in with a slight twist. Clean cork grips best, so keep oil away from it.' },
      { q: 'Can I use one to practise quietly?', a: 'It lowers the volume, but it also makes the horn harder to blow. For daily quiet practice, a proper practice mute is a better choice.' },
    ],
  },

  hprc: {
    title: 'HPRC Cases for Cameras, Drones & Gimbals',
    description: 'Compare HPRC cases with foam cut for the Sony FX3, Canon C300, DJI Ronin and Phantom, Atomos Sumo and more. AUD inc. GST, Australian stock.',
    h1: 'HPRC Cases for Film and Drone Gear',
    intro: 'HPRC cases are tough waterproof cases for cameras, drones and gimbals. Many of the ones we list have foam cut to hold one exact product.',
    sections: [
      {
        heading: 'Which HPRC cases suit your gear?',
        paragraphs: [
          'Look for your exact model in the case name first. Foam cut for one camera or drone holds it firmly and has a place for each part. If your model is not listed, choose a case with foam you can shape yourself. Measure your gear with the lens and handle on, not just the body.',
          'The [HPRC 2400 for Sony FX3](/shop/cases-bags/hprc-2400-case-for-sony-fx3-cinema-line/) is made for one camera. The [2400F](/shop/cases-bags/hprc-2400f-hard-case-with-foam-black-with-blue-handle/) is a small hard case with foam for general use.',
        ],
      },
      {
        heading: 'Do you need a case with wheels?',
        paragraphs: [
          'If the full case is too heavy to carry across a car park, buy wheels. A camera with lenses, batteries and a monitor soon weighs a lot. Model numbers that end in W are the wheeled ones. Small cases are easier to carry by hand and take up less room in the car.',
          'The HPRC 2700W size is made for the [Canon C300 Mark III](/shop/cases-bags/hprc-2700w-wheeled-hard-case-for-canon-eos-c300-mark-iii/). The HPRC 2730W size holds the [Ronin 4D](/shop/cases-bags/hprc-2730w-wheeled-hard-case-for-dji-ronin-4d-6k-8k-combo/) or the [URSA Mini Pro Broadcast](/shop/cases-bags/hprc-2730w-hard-case-for-ursa-mini-pro-broadcast-black/).',
        ],
      },
      {
        heading: 'Can you use one case for a different product?',
        paragraphs: [
          'You can, but only if the foam suits it. Foam cut for a Phantom drone will not hold a camera well, and loose gear gets damaged. If you change gear often, choose plain foam or dividers. If you keep one kit for years, cut foam is quicker to pack and easier to check.',
          'Drone owners can compare the [Phantom 4 Pro case](/shop/cases-bags/hprc-2700w-wheeled-hard-case-for-dji-phantom-4-pro-pro-orange/) with the [Phantom 4 RTK case](/shop/cases-bags/hprc-2700w-hard-case-for-dji-phantom-4rtk-black/). For a Matrice 100, there is an [HPRC 4600W](/shop/cases-bags/hprc-4600w-hard-case-for-dji-matrice-100-black/).',
        ],
      },
    ],
    faq: [
      { q: 'Is there an HPRC hard case for a monitor?', a: 'Yes. The [Sumo 19 case](/shop/cases-bags/hprc-sm19-2730w-01-wheeled-hard-case-for-atomos-sumo-19/) holds an Atomos Sumo 19 inch monitor and its parts.' },
      { q: 'Which case fits the DJI Ronin 2?', a: 'The [HPRC 2780W](/shop/cases-bags/hprc-2780w-hard-case-for-dji-ronin-2-black/) is listed for the Ronin 2. It has wheels because the gimbal is heavy.' },
      { q: 'Can I take HPRC cases on a plane?', a: 'Small ones may fit as carry-on, but airline limits differ, so measure first. Carry spare lithium batteries in the cabin, never in checked bags.' },
      { q: 'Do you ship HPRC cases Australia-wide?', a: 'Yes. Orders over $500 AUD ship free. See [shipping](/shipping/) for large case details.' },
    ],
  },

  insta360: {
    title: 'Insta360 Camera Range & Accessories',
    description: 'Compare each Insta360 camera we stock, from the X3 to the X5, plus selfie sticks, batteries and the Flow 2 Pro. AUD inc. GST, local stock.',
    h1: 'Insta360 Camera and Accessory Range',
    intro: 'An Insta360 camera films in every direction at once, so you can choose the angle later. We stock the X5, X4, X4 Air and X3 along with sticks, mounts and batteries.',
    sections: [
      {
        heading: 'Which Insta360 camera should you choose?',
        paragraphs: [
          'The X5 is newer than the X4, and it has larger sensors, which help in the evening and indoors. The X4 still films in 8K and costs less. If you film mostly in bright daylight, the X4 may be all you need. If you film at dusk, choose the X5.',
          'See the [Insta360 X5 action camera](/shop/video/insta360-x5/) or the [X5 Essentials Bundle](/shop/video/insta360-x5-360-action-camera-essentials-bundle/). The [Insta360 X4 action camera](/shop/video/insta360-x4-360-degree-8k-camera/) is the older 8K model. The [X4 Air](/shop/video/instaone-insta360-x4-air-360-camera/) is a smaller 8K camera, and the [X3 bundle](/shop/video/instaone-insta360-x3-standard-bundle/) costs the least.',
        ],
      },
      {
        heading: 'Why film in 360 degrees?',
        paragraphs: [
          'You press record once and film everything around you. Later you pick the view in the app, turn it, or follow a person. This is handy on a bike, on the snow or on a trip, when you cannot aim a camera. The files are large, though, and editing takes a little time to learn.',
          'An [Insta360 selfie stick](/shop/mobile/insta360-114cm-invisible-selfie-stick/) vanishes from the finished 360 shot, so it looks as if the camera is floating. The [extended stick](/shop/mobile/insta360-extended-2-0-selfie-stick-for-x3-one-rs-x2-r-x-and-one-35cm-to-300cm/) reaches 3 metres. Keep it well away from power lines.',
        ],
      },
      {
        heading: 'Which accessories do you need first?',
        paragraphs: [
          'Start with a spare battery, because 8K filming uses a lot of power. Then add a stick, since it gives you the best angles. After that, buy a mount for the sport you do. A lens cloth and a soft pouch help too, as both lenses stick out and can scratch.',
          'Match the battery to the camera. There is an [Insta360 X4 battery](/shop/video/insta360-rechargeable-2290mah-battery-for-x4-camera/) and a separate [X5 battery](/shop/video/insta360-rechargeable-battery-for-x5-camera-2400mah/). Other Insta360 accessories include a [microphone adapter for the X4](/shop/cables-connectors/insta360-microphone-adapter-for-x4/).',
        ],
      },
    ],
    faq: [
      { q: 'Is there an Insta360 motorcycle mount?', a: 'Yes. The [mount bundle](/shop/video/insta360-motorcycle-mount-bundle-v2/) is made for bikes. Check it before each ride, and check your state’s rules before you fix anything to a helmet.' },
      { q: 'What is the Insta360 Flow 2 Pro gimbal?', a: 'The [Flow 2 Pro](/shop/mobile/insta360-flow-2-pro-smartphone-gimbal-stabilizer-gray/) is a handheld stabiliser for a phone. It keeps your video steady and can follow you.' },
      { q: 'Can I use an Insta360 camera under water?', a: 'The X4 and X5 are waterproof to a set depth. Check the rating on the product page, and close every cover firmly first.' },
      { q: 'Do I need a fast memory card?', a: 'Yes. Use a microSD card on the Insta360 approved list, because a slow card can stop a recording.' },
    ],
  },

  jbl: {
    title: 'JBL PA Speakers, Subs & Practice Amps',
    description: 'Compare JBL PA speakers for bands, DJs, schools and events: EON700, PRX900, EON ONE and PRX ONE columns, plus a sub. AUD inc. GST, local stock.',
    h1: 'JBL PA Speakers and Amps',
    intro: 'JBL PA speakers are used by bands, DJs, schools and event crews. Our range is the professional side of the brand, not the small Bluetooth speakers.',
    sections: [
      {
        heading: 'Which JBL PA speakers suit your event?',
        paragraphs: [
          'Think about the number of people and the type of sound. For speeches and small groups, a 10 inch speaker is light and clear. For a band or DJ, a 12 or 15 inch speaker gives you more low end. Outdoors you need more power, because there are no walls to bounce the sound back.',
          'In the EON700 line, the [JBL EON 710](/shop/audio-visual/jbl-eon710-two-way-10-1300w-powered-portable-pa-speaker-with-bluetooth-and-dsp/) is the smallest. The [EON712](/shop/audio-visual/jbl-eon712-two-way-12-1300w-powered-portable-pa-speaker-with-bluetooth-and-dsp/) and [EON715](/shop/audio-visual/jbl-eon715-two-way-15-1300w-powered-portable-pa-speaker-with-bluetooth-and-dsp/) are larger. For bigger shows, see the [PRX935](/shop/audio-visual/jbl-prx935-three-way-15-2000w-powered-pa-system-with-bluetooth-control/).',
        ],
      },
      {
        heading: 'Is a column system better than speakers on stands?',
        paragraphs: [
          'A column is quick to set up and looks neat, which suits weddings, cafes and solo acts. It spreads sound evenly from side to side. Normal speakers on stands usually play louder for the money and are easier to add to. If you carry everything alone, a column may save your back.',
          'Among JBL column speakers, the [EON ONE MK2](/shop/audio-visual/jbl-eon-one-mk2-all-in-one-battery-powered-column-pa-with-built-in-mixer-and-dsp/) runs on a battery, so it works away from power. The [PRX ONE](/shop/audio-visual/jbl-prx-one-powered-column-pa-system/) is the larger professional model.',
        ],
      },
      {
        heading: 'When should you add a subwoofer?',
        paragraphs: [
          'Add one when people will dance, or when you use a kick drum, bass guitar or keyboard bass. A sub also takes the deep notes away from the main speakers, so voices sound clearer. For speeches and acoustic duos you can leave it at home. Place it on the floor, close to the main speakers.',
          'The [JBL subwoofer](/shop/audio-visual/jbl-eon718s-1500w-18-powered-subwoofer-with-bluetooth-control-and-dsp/) we list is an 18 inch model that matches the JBL EON speakers.',
        ],
      },
    ],
    faq: [
      { q: 'What is the JBL BandBox?', a: 'It is a practice amp that can also pull the vocals or guitar out of a song. We list the [Solo](/shop/amps-effects/jbl-bandbox-solo-18w-1-x-2-25in-practice-amplifier/) and the larger [Trio](/shop/amps-effects/jbl-bandbox-trio-135w-1-x-6-5in-practice-amplifier/).' },
      { q: 'Are JBL powered PA speakers easy to set up?', a: 'Yes. The amplifier is inside, so you need only a power lead and an audio cable. Turn the speakers on last and off first.' },
      { q: 'Is there a small JBL EON ONE?', a: 'Yes. The [EON ONE Compact](/shop/audio-visual/jbl-eon-one-compact-all-in-one-rechargeable-pa/) is a small battery model for buskers, classes and speeches.' },
      { q: 'Can I use JBL PA speakers for music mixing?', a: 'They are made to be loud, not flat. For mixing, choose a studio model such as the [LSR308](/shop/music-audio/jbl-lsr308-8in-mkii-studio-monitor-single/).' },
    ],
  },

  kurzweil: {
    title: 'Kurzweil Keyboard & Digital Piano Range',
    description: 'Compare the Kurzweil keyboard range: K2700 workstation, K2061 and K2088 synths, M90 and M120 home pianos and more. AUD inc. GST, local stock.',
    h1: 'Kurzweil Keyboard and Piano Range',
    intro: 'A Kurzweil keyboard is well known for its piano, string and layered sounds. The range covers stage workstations, portable pianos and home pianos with a cabinet.',
    sections: [
      {
        heading: 'Which Kurzweil keyboard is right for you?',
        paragraphs: [
          'Decide where you will play it. For the stage and studio, a workstation gives you thousands of sounds and tools to build songs. For lessons at home, a digital piano is simpler and has speakers inside. For a small flat, a portable piano can go away in a cupboard. Try not to pay for features you will not use.',
          'The [Kurzweil K2700](/shop/keys-synths/kurzweil-k2700-workstation-keyboard/) is the full workstation. For lighter stage use, compare the [K2061](/shop/keys-synths/kurzweil-k2061-61-note-synthesiser/) with 61 keys and the [K2088](/shop/keys-synths/kurzweil-k2088-88-note-synthesiser/) with 88.',
        ],
      },
      {
        heading: 'Which model suits piano lessons?',
        paragraphs: [
          'Choose 88 weighted keys, because they feel closest to a real piano and build finger strength. A stand that does not wobble and a pedal are the next things to get right. A cabinet piano stays in one place and looks tidy. A portable one costs less and is easy to move between rooms.',
          'For the home, a Kurzweil piano with a cabinet is the easy choice. See the [Kurzweil M90](/shop/keys-synths/kurzweil-m90-sr-88-note-digital-piano-rosewood/) and the [Kurzweil M120](/shop/keys-synths/kurzweil-m120-sr-digital-piano-rosewood/). The [KA-P1](/shop/keys-synths/kurzweil-ka-p1-lb-portable-digital-piano/) is portable.',
        ],
      },
      {
        heading: 'What is an arranger keyboard?',
        paragraphs: [
          'An arranger plays a backing band for you. You hold a chord with your left hand, and drums, bass and other parts follow along. That makes it fun for home players and handy for solo performers. It usually has lighter keys, so it is not the best choice for piano exams.',
          'The [KP150](/shop/keys-synths/kurzweil-kp150-portable-arranger-keyboard/) is the portable arranger we list, and it is also the lowest-cost keyboard in the range.',
        ],
      },
    ],
    faq: [
      { q: 'Do you have a Kurzweil baby grand?', a: 'Yes. The digital baby grand comes in [black](/shop/keys-synths/kurzweil-cup-g1w-digital-baby-grand-piano-black-polish/) and [white](/shop/keys-synths/kurzweil-cup-g1w-digital-baby-grand-piano-white-polish/). It never needs tuning.' },
      { q: 'Is the Kurzweil 2061 or Kurzweil 2088 better for travel?', a: 'The 61-note model is shorter and easier to carry. Choose 88 notes if you play full piano parts.' },
      { q: 'Which stands fit the KA-P1?', a: 'We list a [furniture style stand](/shop/keys-synths/kurzweil-st4-furniture-style-piano-stand-suit-ka-p1-series/) and the [STC1 stand](/shop/keys-synths/kurzweil-stc1-digital-piano-stand-suit-ka-p1-series/), both made for the KA-P1 series.' },
      { q: 'Can I practise a Kurzweil keyboard in silence?', a: 'Yes. Plug in headphones and only you will hear it. Stage models without speakers need headphones or an amp to make any sound.' },
    ],
  },

  lenkeng: {
    title: 'Lenkeng HDMI Extender over Cat6 & Matrix',
    description: 'Find a Lenkeng HDMI extender over Cat6 for homes, shops and AV racks, plus splitters, a matrix and a multiviewer. AUD inc. GST, local stock.',
    h1: 'Lenkeng HDMI Extender over Cat6 Range',
    intro: 'A Lenkeng HDMI extender over Cat6 sends a picture and sound much further than a normal HDMI lead can. We also stock splitters, converters and an 8x8 matrix.',
    sections: [
      {
        heading: 'Which HDMI extender over Cat6 do you need?',
        paragraphs: [
          'Write down three things: the distance, the picture size and how many screens you have. Then match them to the limits on the product page. A long run may work at 1080p but not at 4K, so do not guess. A box at the screen end needs power too, unless the kit sends power along the cable.',
          'The [compact HDMI 2.0 kit](/shop/audio-visual/lenkeng-hdmi-2-0-compact-extender-over-cat6-6e-with-poe-tx-rx/) is a small sender and receiver. The [LKV582](/shop/audio-visual/lenkeng-lkv582-4k-hdmi-extender/) is a 4K HDMI extender, and the [HDBaseT model](/shop/audio-visual/lenkeng-hdbaset-hdmi-extender-over-cat6/) is another option.',
        ],
      },
      {
        heading: 'How is HDMI over IP different?',
        paragraphs: [
          'A simple extender links one box to another with its own cable. HDMI over IP sends the picture through network switches, so one source can reach many screens in different rooms. It is more flexible, but the network has to be set up well. Large video streams can slow down an office network that is shared with computers.',
          'For HDMI over Ethernet networks, see the [LKV683PoE](/shop/audio-visual/lenkeng-lkv683poe-4-0-hdmi-over-ip-extender-with-poe/). If you only need to feed eight screens from one player, the [1 to 8 HDMI extender splitter kit](/shop/cables-connectors/lenkeng-1-to-8-hdmi-extender-splitter-kit/) is simpler.',
        ],
      },
      {
        heading: 'Do you need a splitter, a switch or a matrix?',
        paragraphs: [
          'A splitter sends one source to several screens. A switch lets one screen choose between several sources. A matrix does both, so any screen can show any source. A multiviewer is different again, because it puts several pictures on one screen at the same time. Pick the simplest one that does the job.',
          'We list a [two-way splitter](/shop/audio-visual/lenkeng-lv312v2-hdmi-splitter-with-hdr-and-edid/), an [8x8 HDMI matrix switcher](/shop/audio-visual/lenkeng-4k-60hz-8x8-matrix-switcher/) and a [four-input HDMI multiviewer](/shop/audio-visual/lenkeng-4x1-hdmi-quad-screen-multiviewer-switch/).',
        ],
      },
    ],
    faq: [
      { q: 'Can an HDMI extender over Cat6 carry a mouse and keyboard?', a: 'A KVM model can. The [4K KVM extender](/shop/cables-connectors/lenkeng-4k-hdmi-extender-with-kvm-support-over-single-cat6-6a-cable/) sends video and USB control along one cable.' },
      { q: 'Do you have an RCA to HDMI converter?', a: 'Yes. The [converter](/shop/audio-visual/lenkeng-rca-to-hdmi-converter/) lets old players and consoles work on a new TV. It will not make the old picture sharper.' },
      { q: 'Can I plug the extender into my router?', a: 'Not with a point-to-point kit. It needs its own direct cable. Only the IP models are made to run through a network.' },
      { q: 'Can you help me plan a job?', a: 'Yes. [Tell us](/contact/) the distance, the picture size and the number of screens, and we will suggest parts.' },
    ],
  },

  midas: {
    title: 'Midas Mixer Range: M32, MR18 & DM Series',
    description: 'Choose a Midas mixer for bands, churches and tours: DM12, DM16, MR12, MR18, M32C, M32R LIVE and M32 LIVE. AUD inc. GST, Australian stock.',
    h1: 'Midas Mixer and Preamp Range',
    intro: 'A Midas mixer is a popular choice for live sound because of its clean microphone preamps. We stock small analogue desks, rack mixers and full digital consoles.',
    sections: [
      {
        heading: 'Which Midas mixer should you choose?',
        paragraphs: [
          'Count your inputs, then add a few spares. A duo may need four, while a full band with drums can need sixteen or more. Next, think about who will run it. A desk with a knob for each job is easy for volunteers to learn. A digital mixer can do more, but it takes some training.',
          'For simple analogue mixing, see the [Midas DM12](/shop/dj-live-sound/midas-dm12-12-input-analogue-mixer-w-midas-preamps/) and the [Midas DM16](/shop/dj-live-sound/midas-dm16-16-input-analogue-mixer-w-midas-preamps/). For a digital Midas mixing console with faders, see the [Midas M32R LIVE](/shop/dj-live-sound/midas-m32r-live-digital-mixing-console/).',
        ],
      },
      {
        heading: 'Is a rack mixer without faders a good idea?',
        paragraphs: [
          'It is, if you are happy to mix from a tablet or laptop. You can walk around the room and hear what the crowd hears. The box is small and can sit on stage, which means fewer long cables. Bring a good WiFi router and a wired backup, because the signal can drop in a crowded venue.',
          'The [Midas MR12](/shop/dj-live-sound/midas-mr12-12-input-digital-mixer/) suits duos and small bands. The [Midas MR18 mixer](/shop/dj-live-sound/midas-mr18-18-input-digital-mixer/) handles larger groups. The [Midas M32C](/shop/dj-live-sound/midas-m32c-digital-rack-mixer/) is the rack version of the M32.',
        ],
      },
      {
        heading: 'What do you need for a large show?',
        paragraphs: [
          'You need more channels, more outputs and a way to save your settings between acts. A full-size console gives each engineer more faders within reach, so changes are faster. Plan the stage box and cable runs early. It also helps to give the performers control of their own headphone mix.',
          'The [M32 LIVE](/shop/dj-live-sound/midas-m32live-digital-mixer-console/) is the largest desk we list. The [Midas DP48](/shop/dj-live-sound/midas-dp48-dual-ch-personal-monitor-mixer/) lets players adjust their own mix.',
        ],
      },
    ],
    faq: [
      { q: 'Can a Midas mixer record a show?', a: 'Many digital models can record several tracks by USB or to a card. Check the product page for the number of tracks.' },
      { q: 'Do you stock Midas studio gear?', a: 'Yes. We list the [522 compressor](/shop/music-audio/midas-500-series-compressor-limiter-522-v2/) and [512 equaliser](/shop/music-audio/midas-500-series-parametric-equaliser-512-v2/) for 500 series racks.' },
      { q: 'Do the 500 series units work alone?', a: 'No. They need a 500 series rack or case, which gives them power and connections.' },
      { q: 'Can a church buy a Midas mixer on an invoice?', a: 'Please [contact us](/contact/) with your list and your ABN, and we will tell you the options for your order.' },
    ],
  },

  'music-nomad': {
    title: 'Music Nomad: Brass, Piano & Vinyl Care',
    description: 'Shop Music Nomad care kits for trumpet, trombone, woodwind, piano and vinyl records, plus polish and cloths. AUD inc. GST, Australian stock.',
    h1: 'Music Nomad Cleaning and Care Products',
    intro: 'Music Nomad makes cleaners, polishes and brushes for musical instruments. Our range covers brass, woodwind, pianos and vinyl records.',
    sections: [
      {
        heading: 'Which Music Nomad products do you need?',
        paragraphs: [
          'Choose by the instrument and its finish. A lacquered trumpet needs a different polish from a silver one. A wooden clarinet needs bore oil, while a plastic one does not. For a school player, a full kit is the easiest start, because it has the brushes and cloths in one pack.',
          'The [trumpet cleaning kit](/shop/brass-woodwind/music-nomad-premium-trumpet-cleaning-and-care-kit-6-pce/) has six pieces, and the [trombone kit](/shop/brass-woodwind/music-nomad-premium-trombone-cleaning-and-care-kit-5-pce/) has five. Most other Music Nomad products here cost under $20.',
        ],
      },
      {
        heading: 'How do you clean a brass instrument safely?',
        paragraphs: [
          'Wipe it after each time you play, because sweat marks the finish. Every month or so, wash the inside with lukewarm water and a soft brush. Never use hot water, as it can damage lacquer. Dry each part well, then grease the slides and oil the valves. If a slide is stuck, take it to a technician.',
          'Use the [lacquer polish](/shop/brass-woodwind/music-nomad-brass-and-woodwind-lacquer-polish-120ml/) on lacquer and the [silver polish](/shop/brass-woodwind/music-nomad-silver-and-silver-plating-polish-120ml/) on silver. Do not swap them. The [slide grease](/shop/brass-woodwind/music-nomad-tuning-slide-grease-lube-for-brass-instruments/) is for tuning slides.',
        ],
      },
      {
        heading: 'What should you use on a piano or keyboard?',
        paragraphs: [
          'Use a cleaner made for the surface. Household sprays can leave a film or harm the finish. Put the cleaner on the cloth and never straight onto the keys, so nothing runs down between them. Turn an electric keyboard off first. Test any product on a small hidden spot before you do the whole case.',
          'The [Key One](/shop/keys-synths/music-nomad-all-purpose-key-one-cleaner/) is a Music Nomad cleaner for keys. The [Piano One](/shop/keys-synths/music-nomad-piano-one-all-in-1-cleaner-polish-and-wax-for-gloss-pianos/) is a Music Nomad all in one cleaner, polish and wax for gloss pianos.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use Music Nomad polish on a matte finish?', a: 'Check the label first. Polish can turn a matte surface shiny in patches, so use a dry cloth if you are not sure.' },
      { q: 'Do you have a kit for vinyl records?', a: 'Yes. The [6-in-1 vinyl kit](/shop/dj-live-sound/music-nomad-6-in-1-vinyl-record-care-kit/) has what you need to clean records at home.' },
      { q: 'What is bore oil for?', a: 'It helps stop a wooden clarinet or oboe from drying out. See the [bore oil](/shop/brass-woodwind/music-nomad-bore-oil-cleaner-and-conditioner-60ml/), and ask your teacher how often to use it.' },
      { q: 'Do you ship Music Nomad Australia-wide?', a: 'Yes. Delivery costs for small orders are on our [shipping](/shipping/) page.' },
    ],
  },

  nanuk: {
    title: 'Nanuk Cases for Cameras, Drones & Cinema',
    description: 'Compare Nanuk cases by size: 915 drone case, 918 to 975 Pro Photo Kits, 935 on wheels and a Sony BURANO case. AUD inc. GST, Australian stock.',
    h1: 'Nanuk Cases for Cameras and Drones',
    intro: 'Nanuk cases are hard, waterproof cases that keep gear safe from knocks, dust and rain. We stock camera kits, drone cases and one made for the Sony BURANO.',
    sections: [
      {
        heading: 'Which Nanuk cases fit your camera gear?',
        paragraphs: [
          'Lay your gear on a table the way you would pack it, then measure the width, length and height. Leave a little space for padding around each item. A bigger number usually means a bigger case, but not always, so read the inside size. If you plan to buy another lens soon, go up one size.',
          'The Pro Photo Kits have padded dividers and a lid organiser. Start with the [918](/shop/cases-bags/nanuk-918-camera-case-pro-photo-kit/) or [920](/shop/cases-bags/nanuk-920-camera-case-pro-photo-kit/). The [Nanuk 950](/shop/cases-bags/nanuk-950-camera-case-pro-photo-kit/) and [Nanuk 955](/shop/cases-bags/nanuk-955-camera-case-pro-photo-kit/) hold larger kits.',
        ],
      },
      {
        heading: 'Should you choose foam or dividers?',
        paragraphs: [
          'Dividers move, so they suit photographers who change their kit from job to job. Foam is cut to a shape, so it holds one set of gear more tightly. Drones and cinema cameras travel best in foam made for them. A Nanuk camera case with dividers is the easier choice for lenses and camera bodies.',
          'For drones, the [Nanuk 915](/shop/cases-bags/nanuk-915-hard-shell-case-for-dji-mini-3-mini-4-pro-fly-more-combo-black/) is made for the DJI Mini 3 and Mini 4 Pro. For cinema, see the [960 for Sony BURANO](/shop/cases-bags/nanuk-960-sony-burano/).',
        ],
      },
      {
        heading: 'Can you take one on a plane?',
        paragraphs: [
          'Some sizes are made with carry-on travel in mind, but every airline sets its own size and weight limits. Measure the outside of the case, with the wheels and handle, and weigh it when full. Put spare lithium batteries in the cabin with you. For checked cases, use locks your airline and airport accept.',
          'The [Nanuk 935](/shop/cases-bags/nanuk-935-wheeled-hard-case-w-foam-28-5l/) has wheels and is a popular travel size. For heavy kits, the [962](/shop/cases-bags/nanuk-962-pro-photo-kit/) and [975](/shop/cases-bags/nanuk-975-pro-photo-kit/) have more room.',
        ],
      },
    ],
    faq: [
      { q: 'Are Nanuk protective cases waterproof?', a: 'They have a seal and are listed as waterproof. Keep the seal clean, because sand or hair can let water in.' },
      { q: 'What is the Nanuk 995 for?', a: 'The [995](/shop/cases-bags/nanuk-995-for-dji-ground-station-rtk/) we list is set up for a DJI ground station. It is one of the longest cases in the range.' },
      { q: 'Do you stock Nanuk cases for firearms?', a: 'We list the [988 rifle case](/shop/cases-bags/nanuk-988-4-up-rifle-case/). Follow the storage and transport laws in your state or territory.' },
      { q: 'Do you ship Nanuk cases Australia-wide?', a: 'Yes. We ship to every state and territory, and orders over $500 AUD ship free. See [shipping](/shipping/).' },
    ],
  },

  'tc-helicon': {
    title: 'TC Helicon Vocal Pedals, Amps & GoXLR',
    description: 'Compare TC Helicon gear for singers and streamers: VoiceTone pedals, Harmony amps, GoXLR mixers and microphones. AUD inc. GST, Australian stock.',
    h1: 'TC Helicon Gear for Singers and Streamers',
    intro: 'TC Helicon makes tools for the voice. We stock vocal pedals, acoustic amps with vocal effects, and the GoXLR range for streaming.',
    sections: [
      {
        heading: 'Which TC Helicon product should you choose?',
        paragraphs: [
          'Start with where you use your voice. On stage, a small pedal adds echo or reverb and gives you control of it. For solo acoustic gigs, an amp with vocal effects can replace several boxes. For streaming and podcasts, choose a desk unit that mixes your microphone, game and music. Each one solves a different problem.',
          'Singers can start with a VoiceTone pedal. Guitar players who sing can look at a Harmony amp. Streamers can start with the [GoXLR Mini](/shop/music-audio/tc-helicon-goxlr-mini-all-in-one-audio-interface/).',
        ],
      },
      {
        heading: 'What do the VoiceTone pedals do?',
        paragraphs: [
          'Each pedal does one job, so it is easy to use in the dark on stage. Your microphone plugs into the pedal, and the pedal plugs into the mixer. An echo repeats your words, while a reverb makes a small room sound bigger. Use a little less than you think you need, because the room adds its own.',
          'For echo and slapback, see the [TC Helicon E1](/shop/amps-effects/tc-helicon-voicetone-e1-echo-and-tap-delay-pedal/). For reverb, see the [TC Helicon R1](/shop/amps-effects/tc-helicon-voicetone-r1-vocal-tuned-reverb-pedal/). You can use both TC Helicon voice pedals together.',
        ],
      },
      {
        heading: 'Is the full GoXLR better than the Mini?',
        paragraphs: [
          'The full size unit has motorised faders, voice effects and buttons for sound clips. The Mini keeps the main controls for four sounds and takes less space on your desk. If you only want clean sound and quick volume changes, the smaller one is enough. Both are made for Windows computers, so check that before you buy.',
          'The full [TC Helicon GoXLR](/shop/music-audio/tc-helicon-goxlr-compact-broadcast-mixer-w-midas-preamps/) also comes in [white](/shop/music-audio/tc-helicon-goxlr-white-compact-broadcast-mixer-w-midas-preamps/). The matching [TC Helicon mic](/shop/music-audio/tc-helicon-goxlr-mic-dynamic-broadcast-microphone-black/) is a dynamic type that picks up less room noise.',
        ],
      },
    ],
    faq: [
      { q: 'What is the difference between the V60 and V100?', a: 'It is mainly power. The [TC Helicon V60](/shop/amps-effects/tc-helicon-harmony-v60-acoustic-amplifier-w-built-in-effects-looper-footswitch/) suits small rooms, and the [TC Helicon V100](/shop/amps-effects/tc-helicon-harmony-v100-acoustic-amplifier-w-built-in-effects-looper-footswitch/) is louder.' },
      { q: 'Can I record guitar to my phone?', a: 'Yes. The [GO GUITAR PRO](/shop/music-audio/tc-helicon-go-guitar-pro-guitar-interface-for-mobile-devices/) connects a guitar to a phone, tablet or computer.' },
      { q: 'Do TC Helicon vocal pedals work with any microphone?', a: 'They use an XLR microphone lead. Some microphones need phantom power, so check that the pedal supplies it.' },
      { q: 'Can you help me connect one to my mixer?', a: 'Yes. [Send us](/contact/) your mixer and microphone models, and we will explain which leads you need.' },
    ],
  },

  'way-huge': {
    title: 'Way Huge Pedals: Fuzz, Drive & Delay',
    description: 'Shop Way Huge pedals: Swollen Pickle and Doom Hammer fuzz, STO and Supa-Lead drives, Aqua-Puss delay and more. AUD inc. GST, Australian stock.',
    h1: 'Way Huge Pedals for Guitar',
    intro: 'Way Huge pedals have odd names and big sounds. The range is mostly fuzz, overdrive and analogue delay, and many come in the small “Smalls” size.',
    sections: [
      {
        heading: 'Which Way Huge pedals should you try first?',
        paragraphs: [
          'Pick by the sound you are missing. If your amp is clean and you want grit, choose an overdrive. If you want a thick wall of sound, choose a fuzz. If your tone is good but feels dry, choose a delay or chorus. Buy one, learn it well, and then think about the next one.',
          'For light grit, the [Way Huge STO pedal](/shop/amps-effects/way-huge-smalls-sto-overdrive-pedal/) is a safe start. The [Supa-Lead](/shop/amps-effects/way-huge-smalls-supa-lead-overdrive-pedal/) and the [Way Huge Conspiracy Theory](/shop/amps-effects/way-huge-smalls-conspiracy-theory-overdrive-pedal/) are two more overdrives.',
        ],
      },
      {
        heading: 'What is the difference between the fuzz models?',
        paragraphs: [
          'Some are smooth and wide, some are rough and broken up, and some add a note an octave lower. A fuzz with a scoop or mid control is easier to fit in with a band, because the middle of your tone is what people hear. Listen to a few clips, then compare them at the same volume.',
          'The [Way Huge Swollen Pickle](/shop/amps-effects/way-huge-smalls-swollen-pickle-fuzz-pedal/) is the famous one, and there is a [full-size MkII](/shop/amps-effects/way-huge-swollen-pickle-mkii-jumbo-fuzz-pedal/). The [Way Huge Doom Hammer](/shop/amps-effects/way-huge-smalls-doom-hammer-fuzz/) is thick and heavy. The [Way Huge Stone Burner](/shop/amps-effects/way-huge-wm81-stone-burner-sub-atomic-fuzz-pedal/) reaches down low.',
        ],
      },
      {
        heading: 'Why choose an analogue delay?',
        paragraphs: [
          'An analogue delay gets darker with each repeat, so the echoes sit behind your playing and do not get in the way. A digital delay is clearer and usually has longer times and presets. If you want a warm slapback or gentle echo, analogue is a lovely choice. If you need exact, long repeats, go digital.',
          'The [Way Huge Aqua-Puss](/shop/amps-effects/way-huge-smalls-aqua-puss-analog-delay-mkiii-pedal/) is simple and small. The [Way Huge Supa-Puss](/shop/amps-effects/way-huge-supa-puss-analog-delay-pedal/) gives up to 900 milliseconds and more control.',
        ],
      },
    ],
    faq: [
      { q: 'What does the Way Huge Attack Vector do?', a: 'The [Attack Vector](/shop/amps-effects/way-huge-smalls-attack-vector-phaser-envelope-filter-pedal/) joins a phaser and an envelope filter, so it can swirl or quack as you pick.' },
      { q: 'Is there a chorus?', a: 'Yes. The [Way Huge Blue Hippo](/shop/amps-effects/way-huge-smalls-blue-hippo-analog-chorus-pedal/) is an analogue chorus with only speed and depth to set.' },
      { q: 'Which power supply do Way Huge pedals use?', a: 'Many use 9V DC, but check the label on yours. The wrong voltage or plug can damage a pedal.' },
      { q: 'Can I return a pedal if I do not like the sound?', a: 'Please read our [returns](/returns/) page before you order. It explains the time limit and the condition we need.' },
    ],
  },

  'fender-studio': {
    title: 'Fender Studio USB-C Audio Interface Range',
    description: 'Choose a Fender Studio USB-C audio interface: AudioBox GO, Quantum LT and Quantum HD, plus Motion controllers. AUD inc. GST, Australian stock.',
    h1: 'Fender Studio USB-C Audio Interface Range',
    intro: 'A USB-C audio interface connects a microphone or guitar to your computer. Fender Studio is the new name for gear that was sold under the PreSonus brand.',
    sections: [
      {
        heading: 'Which USB-C audio interface do you need?',
        paragraphs: [
          'Count the things you record at the same time. One singer with a guitar needs two inputs. A podcast with four people needs four microphone inputs. A drum kit or full band needs eight or more. Buy a little above what you need now, because adding inputs later often means buying a new box.',
          'For one or two sources, see the [Quantum LT 2](/shop/music-audio/fender-quantum-lt2-2x2-24-bit-192-khz-usb-c-audio-interface/). For more, see the [Quantum LT 16](/shop/music-audio/fender-quantum-lt16-16x8-24-bit-192-khz-usb-c-audio-interface/). The [AudioBox GO](/shop/music-audio/fender-audiobox-go-ultra-compact-mobile-2x2-usb-c-audio-interface-black/) is a tiny portable audio interface.',
        ],
      },
      {
        heading: 'What do the Quantum HD models add?',
        paragraphs: [
          'They have more inputs and outputs, digital connections and controls for bigger studios. That matters if you record bands, use outside gear or run several headphone mixes. For home vocals and guitar, the LT models do the job for much less. Spend the money you save on a good microphone and some room treatment.',
          'Compare the [Quantum HD 2](/shop/music-audio/fender-quantum-hd2-20x24-24-bit-192-khz-usb-c-audio-interface/) with the [Quantum HD 8](/shop/music-audio/fender-quantum-hd8-26x30-24-bit-192-khz-usb-c-audio-interface/). Both can work as an audio interface for guitar, vocals and more.',
        ],
      },
      {
        heading: 'Is a bundle good value for beginners?',
        paragraphs: [
          'It is if you own nothing yet. A bundle gives you the interface, headphones and a microphone that work together, so you can record on the first day. If you already have good headphones, buy the interface alone. Remember that you also need recording software, and check which version comes in the box.',
          'The [Creator Bundle](/shop/music-audio/fender-quantum-lt2-creator-bundle-w-interface-heaphones-and-microphone/) has headphones and a microphone. The [Complete Bundle](/shop/music-audio/fender-quantum-lt2-complete-bundle-w-interface-h-ph-mic-and-eris35-speakers/) adds a pair of speakers.',
        ],
      },
    ],
    faq: [
      { q: 'Is this the same as PreSonus Quantum?', a: 'Fender moved the PreSonus Quantum and PreSonus AudioBox lines to its own name in January 2026. Older boxes may still show the PreSonus logo.' },
      { q: 'Will a USB-C audio interface work with a Mac?', a: 'These connect by USB-C, so they suit an audio interface for Mac or Windows. Check the system version listed by the maker first.' },
      { q: 'Are the Motion units a MIDI controller keyboard?', a: 'No. The [Motion 16](/shop/keys-synths/fender-motion-16-controller/) and [Motion 32](/shop/keys-synths/fender-motion-32-controller/) use pads, not piano keys. They play sounds and beats in your software.' },
      { q: 'Why does a USB audio interface need a driver?', a: 'Some do and some do not. A driver can lower the delay you hear while recording, so install the latest one from the maker’s own site.' },
    ],
  },

  kramer: {
    title: 'Kramer AV Cables & HDBaseT Extenders',
    description: 'Shop Kramer AV gear: slim PICO HDMI cables, heavy-duty PRO cables up to 10.7m and an HDBaseT sender and receiver. AUD inc. GST, local stock.',
    h1: 'Kramer AV Cables and Extenders',
    intro: 'Kramer AV gear is used in meeting rooms, schools and event racks. We stock HDMI cables in many lengths, plus boxes that send HDMI over long distances.',
    sections: [
      {
        heading: 'Which Kramer AV cable should you choose?',
        paragraphs: [
          'Measure the run first, then pick the type. A slim cable bends easily and suits tight racks, desks and small screens. A thicker cable suits longer runs and gear that is plugged in and out a lot. Choose the shortest one that reaches with a little slack, because a stretched cable puts strain on the socket.',
          'The slim PICO cables come in [1ft](/shop/cables-connectors/kramer-c-hm-hm-pico-bk-1-ultra-slim-flexible-high-speed-hdmi-cable-with-ethernet/), [2ft](/shop/cables-connectors/kramer-c-hm-hm-pico-bk-2-ultra-slim-flexible-high-speed-hdmi-cable-with-ethernet/), [3ft](/shop/cables-connectors/kramer-c-hm-hm-pico-bk-3-ultra-slim-flexible-high-speed-hdmi-cable-with-ethernet/) and [10ft](/shop/cables-connectors/kramer-c-hm-hm-pico-bk-10-ultra-slim-flexible-high-speed-hdmi-cable-with-etherne/) lengths.',
        ],
      },
      {
        heading: 'When do the PRO cables make sense?',
        paragraphs: [
          'Use them for permanent rooms, stages and hire kits, where a loose plug would stop the show. They have a tougher build and plugs that grip the socket. They cost more than a basic lead, so you do not need them for a TV at home. Check that the length and picture format you need are both supported.',
          'Choose from [3m](/shop/cables-connectors/kramer-c-hm-hm-pro10-premium-high-speed-hdmi-cable-with-ethernet-3m/), [4.6m](/shop/cables-connectors/kramer-c-hm-hm-pro15-premium-high-speed-hdmi-cable-with-ethernet-4-6m/), [7.6m](/shop/cables-connectors/kramer-c-hm-hm-pro25-premium-high-speed-hdmi-cable-with-ethernet-7-6m/) and [10.7m](/shop/cables-connectors/kramer-c-hm-hm-pro35-premium-high-speed-hdmi-cable-with-ethernet-10-7m/).',
        ],
      },
      {
        heading: 'How do you send HDMI further than a cable can?',
        paragraphs: [
          'Use an extender. One box at the source changes the signal so it can travel along network-style cable. A second box at the screen changes it back to HDMI. This is neater than a very long HDMI lead and easier to pull through a wall. You need both boxes, so do not order only one.',
          'The [TP-580T](/shop/audio-visual/kramer-tp-580t-hdbaset-twisted-pair-transmitter/) sends and the [TP-580R](/shop/audio-visual/kramer-tp-580r-twisted-pair-receiver/) receives. Together they make an HDBaseT HDMI extender that runs HDMI over Cat6 or similar cable.',
        ],
      },
    ],
    faq: [
      { q: 'Is this the same company as Kramer guitars?', a: 'No. Kramer AV makes audio-visual equipment. The guitar brand is a different company that shares the name.' },
      { q: 'Is an HDMI extender the same as an HDMI extender cable?', a: 'No. An extender uses two powered boxes. An extender cable is just a longer lead, and it works only over short distances.' },
      { q: 'Can I run the TP-580 pair through a network switch?', a: 'No. It needs a direct cable from one box to the other. It uses the same type of plug as a network, but not the same signal.' },
      { q: 'Do you supply Kramer Australia-wide?', a: 'Yes. We ship to every state and territory. For a large room fit-out, [send us](/contact/) your list and we will quote it.' },
    ],
  },

  'lauten-audio': {
    title: 'Lauten Audio Studio & Drum Microphones',
    description: 'Compare Lauten Audio microphones: Black LA-220, LA-120 and LA-320, Synergy drum mics, Clarion, Atlantis and Eden. AUD inc. GST, local stock.',
    h1: 'Lauten Audio Microphones',
    intro: 'Lauten Audio makes condenser microphones for studios. The Black models are for smaller budgets, the Synergy models suit drums and stages, and the Signature models sit at the top.',
    sections: [
      {
        heading: 'Which Lauten Audio microphone should you choose?',
        paragraphs: [
          'Begin with what you record most. For a voice, choose a large microphone that you sing into from the side. For acoustic guitar or cymbals, a matched pair of small microphones is a good choice. For drums, use models made for each drum. Then set your budget, and leave some for a stand, a cable and a pop filter.',
          'The [Lauten LA-220](/shop/music-audio/lauten-audio-black-la-220-v2-fet-condenser-microphone/) is a large diaphragm condenser mic at a fair price. The [LA-120 pair](/shop/music-audio/lauten-audio-black-la-120-v2-small-diaphragm-condenser-microphone-pair/) suits stereo recording.',
        ],
      },
      {
        heading: 'What is special about the drum microphones?',
        paragraphs: [
          'Many drum microphones are dynamic types. The Synergy models are condensers, which pick up more detail and a sharper attack. The hard part on a kit is keeping the cymbals out of the other microphones, so these are built to reject sound from around them. Place each one carefully and check that the drummer cannot hit it.',
          'There is a [Lauten Audio snare mic](/shop/music-audio/lauten-audio-ls408-snare-mic/), a [Lauten Audio tom mic](/shop/music-audio/lauten-audio-ls508-tom-mic/) and a [Lauten Audio kick mic](/shop/music-audio/lauten-audio-ls-608-kick-mic/).',
        ],
      },
      {
        heading: 'Do you need a tube microphone?',
        paragraphs: [
          'No, but some singers love them. A tube can add a soft, rich colour to a voice. A FET microphone is usually cleaner, costs less and needs less care. If you record many kinds of music, start with a FET model. If you know the sound you want for one voice, a tube may be worth it.',
          'The [LA-320](/shop/music-audio/lauten-audio-black-la-320-v2-tube-condenser-microphone/) is the lower-cost tube model. The [Lauten Audio Eden](/shop/music-audio/lauten-audio-signature-eden-lt-386-tube-condenser-microphone/) is the top tube model we list.',
        ],
      },
    ],
    faq: [
      { q: 'Do these microphones need phantom power?', a: 'The FET condensers do, so your interface or mixer needs a 48V switch. Tube models use their own power supply.' },
      { q: 'How do the Clarion and Atlantis differ?', a: 'Both are FET Signature models. The [Lauten Audio Clarion](/shop/music-audio/lauten-audio-signature-clarion-fc-357-classic-fet-condenser-microphone/) costs less, and the [Lauten Audio Atlantis](/shop/music-audio/lauten-audio-signature-atlantis-fc-387-fet-condenser-microphone/) has more voicing options.' },
      { q: 'Which Lauten Audio model suits a noisy room?', a: 'Look at the [LS-208](/shop/music-audio/lauten-audio-synergy-ls-208-noise-rejecting-condenser-microphone/), which is listed as noise rejecting. No microphone can remove all room noise.' },
      { q: 'Can I pay in stages?', a: 'Yes, on eligible orders. Read our [financing](/financing/) page for the options and terms.' },
    ],
  },

  lumens: {
    title: 'Lumens Ladibug Document Camera Range',
    description: 'Choose a Lumens Ladibug document camera for class, court or online teaching, plus a video soundbar and NDI boxes. AUD inc. GST, local stock.',
    h1: 'Lumens Ladibug Document Camera Range',
    intro: 'A Lumens Ladibug document camera shows a page, a book or a small object on a big screen. It is a favourite in classrooms, training rooms and online lessons.',
    sections: [
      {
        heading: 'Which Lumens Ladibug document camera should you choose?',
        paragraphs: [
          'Decide how it will connect. A USB model plugs into a computer and suits online lessons. A model with HDMI can go straight to a TV or projector, so you do not need a computer. Then think about size. A folding camera fits in a bag, while a desktop unit stays on the teacher’s desk and has its own lights.',
          'The [DC136](/shop/audio-visual/lumens-dc136-4k-portable-usb-document-camera/) is a small 4K model with a bendy neck. The [DC172](/shop/audio-visual/lumens-dc172-4k-hdmi-document-camera/) has HDMI and USB. The [DC193](/shop/audio-visual/lumens-dc193-20x-zoom-document-camera/) zooms in on fine detail.',
        ],
      },
      {
        heading: 'Is a document camera better than a webcam?',
        paragraphs: [
          'For showing paper and objects, yes. It points down, focuses close and shows the page the right way round. A webcam points at your face and often blurs small text. Many teachers use both, one for the face and one for the desk. Good light helps more than a higher number of pixels.',
          'The [DC-F20](/shop/audio-visual/lumens-dc-f20-hd-2k-usb-document-camera/) is the lowest-cost Lumens option here. The [PC193](/shop/audio-visual/lumens-ladibug-pc193-hd-document-camera-black/) is a Lumens Ladibug HD model.',
        ],
      },
      {
        heading: 'What suits a large room or a meeting space?',
        paragraphs: [
          'In a lecture room or court, a ceiling model keeps the desk clear and cannot be knocked. It needs an installer. For meetings, choose a unit that has a camera, microphones and speakers in one bar. That keeps the cables short and means there is less for people to set up before each call.',
          'See the [CL511 ceiling camera](/shop/audio-visual/lumens-cl-511-4k-ceiling-mount-document-camera/) and the [PS753 desktop model](/shop/audio-visual/lumens-ps753-4k-desktop-document-camera/). For calls, the [MS-10](/shop/audio-visual/lumens-ms-10-video-soundbar-with-auto-framing-eptz-5x-beamforming-mic-array-and-speakers/) is a soundbar and camera in one.',
        ],
      },
    ],
    faq: [
      { q: 'Can the MS-10 be a video conferencing camera for Teams?', a: 'It connects by USB like a webcam and speaker. Check with your IT team if your workplace needs certified audio visual video conferencing equipment.' },
      { q: 'Does a Lumens Ladibug document camera need software?', a: 'With HDMI you can use it alone. With USB it works as a USB camera in most video apps, and the Ladibug software adds drawing and recording tools.' },
      { q: 'What are the OIP boxes for?', a: 'They send video over a network. The [N40E](/shop/audio-visual/lumens-oip-n40e-video-to-ip-ndi-hx-hd-encoder/) sends and the [N60D](/shop/audio-visual/lumens-oip-n60d-av-over-ip-and-ndi-hx-4k-decoder/) receives, so classroom audio visual systems can share pictures between rooms.' },
      { q: 'Can a school order several units?', a: 'Yes. [Contact us](/contact/) with the models and numbers you need, and we will reply with a quote.' },
    ],
  },

  maestro: {
    title: 'Maestro Acoustic Guitar with Pickup & Bag',
    description: 'Compare Maestro models from Singapore. Choose an acoustic guitar with pickup, a dreadnought or a travel size, each with gig bag. AUD inc. GST.',
    h1: 'Maestro Acoustic Guitar with Pickup or Without',
    intro: 'Maestro is a guitar maker from Singapore. You can choose an acoustic guitar with pickup for the stage, or a plain one for home, and each comes with a gig bag.',
    sections: [
      {
        heading: 'Do you need an acoustic guitar with pickup?',
        paragraphs: [
          'You need one if you play through a PA or an amp, or if you plan to. A pickup gives you a steady sound and lets you move around on stage. If you only play at home, a plain guitar costs less and sounds the same in the room. A technician can also fit a pickup later.',
          'The [Raffles with armrest and LR Baggs pickup](/shop/guitars-basses/maestro-project-x-x1-ra-ele-raffles-acoustic-guitar-w-armrest-gigbag-lr-baggs-pi/) and the [dreadnought with pickup](/shop/guitars-basses/maestro-project-x-x1-sd-ele-dreadnought-acoustic-guitar-w-gigbag-lr-baggs-pickup/) are both ready to plug in.',
        ],
      },
      {
        heading: 'Which body shape should you choose?',
        paragraphs: [
          'Acoustic guitar sizes change both comfort and sound. A dreadnought is wide and strong, so it suits strumming and singing along. A small jumbo is round and rich. An OM shape is slimmer at the waist and suits fingerpicking. A travel size is the easiest to carry. Sit with each shape if you can before you decide.',
          'The [X1-SD](/shop/guitars-basses/maestro-project-x-x1-sd-dreadnought-acoustic-guitar-w-gigbag/) is a dreadnought acoustic guitar. The [X1-RA Raffles](/shop/guitars-basses/maestro-project-x-x1-ra-raffles-acoustic-guitar-w-gigbag/) is a small jumbo. The [X1-VI Victoria](/shop/guitars-basses/maestro-project-x-x1-vi-victoria-acoustic-guitar-w-gigbag/) is the slimmer shape, and the [X1-TE](/shop/guitars-basses/maestro-project-x-x1-te-travel-acoustic-guitar-w-gigbag/) is a travel acoustic guitar.',
        ],
      },
      {
        heading: 'What do the Cardinal models add?',
        paragraphs: [
          'The Project X line is the lower-priced way into the brand. The Cardinal line costs more, uses different woods for the back and sides, and is sold as acoustic-electric. Mahogany tends to sound warm and even. Wenge is a dark, hard wood that tends to sound clear. The best way to choose is to listen to both.',
          'Compare the [Raffles in mahogany](/shop/guitars-basses/maestro-cardinal-raffles-mh-acoustic-electric-guitar-w-gigbag/) with the [Raffles in wenge](/shop/guitars-basses/maestro-cardinal-raffles-we-acoustic-electric-guitar-w-gigbag/). The Victoria shape also comes in [mahogany](/shop/guitars-basses/maestro-cardinal-victoria-mh-acoustic-electric-guitar-w-gigbag/).',
        ],
      },
    ],
    faq: [
      { q: 'Is a guitar gig bag included?', a: 'Yes, each Maestro guitar we list comes with one. A gig bag stops scratches, but use a hard case for flights.' },
      { q: 'What is the armrest for?', a: 'It is a smooth edge where your arm sits on the body. It feels softer on your forearm in a long session.' },
      { q: 'Do electro acoustic guitars need a battery?', a: 'Many do, to run the preamp. Unplug the lead when you stop playing, because leaving it in can drain the battery.' },
      { q: 'Can I order an acoustic electric guitar Australia-wide?', a: 'Yes. Orders over $500 AUD ship free, so an acoustic guitar with pickup from this range has no delivery charge. See [shipping](/shipping/).' },
    ],
  },

  numark: {
    title: 'Numark DJ Controller, Mixer & Turntable Range',
    description: 'Pick a Numark DJ controller for parties or practice: Mixtrack GO, Party Mix III and Party Mix Live, plus mixers. AUD inc. GST, local stock.',
    h1: 'Numark DJ Controller and Mixer Range',
    intro: 'A Numark DJ controller is a low-cost way to start mixing music. We stock small controllers, simple mixers, a portable turntable and headphones.',
    sections: [
      {
        heading: 'Which Numark DJ controller is best for a beginner?',
        paragraphs: [
          'Choose one with two decks, a crossfader and pads, because those teach you the basics. If you want to play at home with friends, built-in lights are fun. If you do not own speakers, choose a model with them inside. Keep some money for headphones, as you need to hear the next song before the crowd does.',
          'The [Numark Party Mix III](/shop/dj-live-sound/numark-party-mix-iii-dj-controller-w-built-in-light-show/) has a light show. The [Numark Party Mix Live](/shop/dj-live-sound/numark-party-mix-live-dj-controller-w-built-in-light-show-and-speakers/) adds speakers. The [Numark Mixtrack GO](/shop/dj-live-sound/numark-mixtrack-go-pocket-dj-controller/) is the pocket-size choice.',
        ],
      },
      {
        heading: 'Do you need a mixer as well?',
        paragraphs: [
          'Not with a controller, because the mixer is built in. You need a separate mixer if you use turntables or media players, or if you want to join microphones and music at an event. Count your sources, then choose a mixer with enough channels. A spare channel is helpful when a guest wants to plug in a phone.',
          'The [Numark M4](/shop/dj-live-sound/numark-m4-3-channel-dj-mixer/) has three channels. The [Numark M6](/shop/dj-live-sound/numark-m6-usb-four-channel-usb-dj-mixer/) has four, and it connects to a computer by USB.',
        ],
      },
      {
        heading: 'Can you learn to scratch on Numark gear?',
        paragraphs: [
          'Yes. A small portable turntable is a good place to practise, because you can use it anywhere and it costs far less than two full decks. You also need a scratch record and a crossfader you can move quickly. Practise slowly with a simple beat. For club-level work, you will want full-size turntables later.',
          'The [Numark PT01 Scratch](/shop/dj-live-sound/numark-pt01-scratch-portable-dj-turntable/) is made for this. If your needle is worn, see the [cartridge and stylus](/shop/dj-live-sound/numark-gt-entry-level-tt-cartridge-and-stylus-1/), and check that it fits your tonearm.',
        ],
      },
    ],
    faq: [
      { q: 'Does a Numark DJ controller need a laptop?', a: 'Most work with software on a laptop, and some also work with a phone or tablet. Check the supported apps on the product page.' },
      { q: 'Which headphones should I buy?', a: 'Start with the [HF125](/shop/dj-live-sound/numark-hf125-dj-headphones/). The [HF175](/shop/dj-live-sound/numark-hf175-dj-headphones/) is the step up. Keep the volume low to protect your hearing.' },
      { q: 'Are Numark DJ decks good for a party?', a: 'Yes, for a house party. For a bigger room, connect the controller to powered speakers.' },
      { q: 'Is the Numark Party Mix range sold in other colours?', a: 'Yes. The Party Mix III also comes in [cream](/shop/dj-live-sound/numark-party-mix-iii-dj-controller-w-built-in-light-show-cream/).' },
    ],
  },

  'tech-21': {
    title: 'Tech 21 SansAmp, Fly Rig & Wah Pedals',
    description: 'Compare Tech 21 SansAmp pedals and Fly Rigs for electric and acoustic guitar, plus Killer Wail wahs and MIDI Mouse. AUD inc. GST, local stock.',
    h1: 'Tech 21 SansAmp and Fly Rig Pedals',
    intro: 'A Tech 21 SansAmp gives you the sound of a guitar amp without the amp. You can plug it straight into a PA or a recording interface.',
    sections: [
      {
        heading: 'Which Tech 21 SansAmp should you choose?',
        paragraphs: [
          'If you want a whole pedal board in one small box, choose a Fly Rig. It joins an amp sound with effects such as delay and reverb. If you already have effects you like, choose a single pedal that gives you one type of amp sound. Acoustic players should pick the acoustic model, because the electric ones shape tone differently.',
          'The [Fly Rig 5 v2](/shop/amps-effects/tech-21-sansamp-flyrig-5-v2-multi-effect-pedal/) is the all-round choice. The [Tech 21 RK5](/shop/amps-effects/tech-21-sansamp-ritchie-kotzen-rk5-guitar-pedal-preamp-v2/) is the Richie Kotzen version. The [Tech 21 acoustic FlyRig](/shop/amps-effects/tech-21-sansamp-acoustic-fly-rig-multi-effect-pedal/) is for acoustic guitar.',
        ],
      },
      {
        heading: 'What are the Character Plus pedals?',
        paragraphs: [
          'Each one copies the feel of a certain style of amp. One leans toward bright American sounds, while others lean toward British sounds from different years. They work in front of your own amp or straight into a mixer. Think of the records you like and choose the amp style you hear on them.',
          'For American tones, see the [Tech 21 Blonde](/shop/amps-effects/tech-21-character-plus-series-screaming-blonde-pedal/). For British tones, see the [Mop Top Liverpool](/shop/amps-effects/tech-21-character-plus-series-mop-top-liverpool-pedal/) and the [Fuzzy Brit](/shop/amps-effects/tech-21-character-plus-series-fuzzy-brit-pedal/).',
        ],
      },
      {
        heading: 'Can you really play a gig without an amp?',
        paragraphs: [
          'Yes, many players do. You run the pedal to the PA and hear yourself through a floor monitor or in-ear system. It saves carrying a heavy amp, and the sound is the same each night. The feel is different, though, so rehearse this way first. Ask the sound engineer for a good monitor mix.',
          'A pedal SansAmp also helps with quiet recording at home. The [Marty Friedman model](/shop/amps-effects/tech-21-marty-friedman-signature-sansamp/) is a signature SansAmp for lead players.',
        ],
      },
    ],
    faq: [
      { q: 'Do other Tech 21 pedals use a light sensor?', a: 'Yes. The [Killer Wail wah](/shop/amps-effects/tech-21-killer-wail-wah-v2/) uses one in place of a normal wah control, so there is less to wear out and get scratchy.' },
      { q: 'Is there a wah for bass?', a: 'Yes. The [Killer Wail Bass Wah](/shop/amps-effects/tech-21-killer-wail-bass-wah/) is voiced for bass, so you keep more of the low notes.' },
      { q: 'What does the MIDI Mouse do?', a: 'The [MIDI Mouse](/shop/amps-effects/tech-21-midi-mouse-foot-controller-pedal/) changes presets on other gear with your foot. It can reach 128 patches.' },
      { q: 'Does Tech 21 guitar gear come from the phone case brand?', a: 'No. The makers of Tech 21 SansAmp pedals and the phone case brand are separate companies.' },
    ],
  },

  wenger: {
    title: 'Wenger Music Stand, Podium & Cart Range',
    description: 'Choose a Wenger music stand for school, band or orchestra, plus conductor stands, podiums, carts and a riser. AUD inc. GST, Australian stock.',
    h1: 'Wenger Music Stand and Podium Range',
    intro: 'A Wenger music stand is made for rooms where gear gets used every day. We stock player stands, conductor stands, podiums, carts and a folding riser.',
    sections: [
      {
        heading: 'Which Wenger music stand should you choose?',
        paragraphs: [
          'Think about who will use it. For a school music room, choose a tough stand that is simple to raise and lower. For concerts, choose one that looks neat on stage and holds a full folder without tipping. If you need twenty or more, buy one model, because matching stands are easier to stack and repair.',
          'The [Classic 50](/shop/brass-woodwind/wenger-classic-50-sheet-music-stand-w039e500/) is the lower-cost choice. The [Bravo](/shop/brass-woodwind/wenger-bravo-sheet-music-stand-black-on-black-w1020351/) is the heavy-duty model for concerts and rehearsals.',
        ],
      },
      {
        heading: 'What does a conductor need?',
        paragraphs: [
          'A conductor needs a wide desk, because a full score is much bigger than a player’s part. The stand should also change height quickly and stay still when pages are turned. A podium lifts the conductor so that the back row can see. Choose one with a rail if the platform is high or the person steps back a lot.',
          'The best music stand for conductor use depends on the room. For a conductor music stand, compare the [Preface](/shop/brass-woodwind/wenger-preface-conductor-stand/) with the [Flex](/shop/brass-woodwind/wenger-flex-conductors-stand-poly-w236b002/). The [folding podium](/shop/brass-woodwind/wenger-black-folding-podium/) is easy to move, and the [upper podium with rail](/shop/brass-woodwind/wenger-conductor-s-podium-upper-podium-with-rail/) adds a safety rail.',
        ],
      },
      {
        heading: 'How do you move and store many stands?',
        paragraphs: [
          'Use a cart. It keeps the stands upright, protects the desks and lets one person move the whole set to the hall. Measure your doorways and the storage room first, because a loaded cart is longer than you expect. Teach students to lift stands by the base and not by the desk, so they last longer.',
          'There is a [small sheet music stand cart](/shop/brass-woodwind/wenger-small-sheet-music-stand-cart-w039d201/) and a [large cart](/shop/brass-woodwind/wenger-large-sheet-music-stand-cart-w039c203/). For choirs, see the [Tourmaster three-step riser](/shop/brass-woodwind/wenger-tourmaster-3-step-riser-6x18-feet/).',
        ],
      },
    ],
    faq: [
      { q: 'Is Wenger the same as the watch and bag brand?', a: 'No. This Wenger makes equipment for music rooms and stages. It is a separate company from the one that sells watches and luggage.' },
      { q: 'Do you have music stands for sale in bulk?', a: 'Yes. If your school wants to buy music stand sets, [send us](/contact/) the model and number, and we will reply with a quote.' },
      { q: 'Is the Wenger music stand heavy to carry?', a: 'It is heavier than a folding wire stand, and that is why it stays steady. For outdoor gigs, a light folding stand may suit you better.' },
      { q: 'Does the riser come with rails?', a: 'Back and side rails are not included with the Tourmaster. Ask us about rails before a performance, because safety rules may require them.' },
    ],
  },

  'wooden-camera': {
    title: 'Wooden Camera Rigs, Cages & Cables',
    description: 'Shop Wooden Camera gear for film sets: A-Box audio adapters, a unified baseplate, monitor cage, mounts and short cables. AUD inc. GST, local stock.',
    h1: 'Wooden Camera Accessories for Film Sets',
    intro: 'Wooden Camera makes metal parts for cinema cameras, not cameras made of wood. We stock audio boxes, a baseplate, a monitor cage and short camera cables.',
    sections: [
      {
        heading: 'Which Wooden Camera parts fit your camera?',
        paragraphs: [
          'Start with the camera name in the product title. These parts are cut to match certain bodies, so a part for one model may not fit the next one, even if they look alike. Check the exact version too, such as Mini or Mini LF. If you are not sure, send us a photo of your rig before you order.',
          'The [unified Wooden Camera baseplate](/shop/video/wooden-camera-unified-baseplate-fx9-fs7/) is made for the Sony FX9 and FS7 and some Canon cameras. Other Wooden Camera accessories here are for ARRI, RED and Blackmagic bodies.',
        ],
      },
      {
        heading: 'What does an A-Box do?',
        paragraphs: [
          'Small cinema cameras often have tiny audio sockets, or sockets in awkward places. An A-Box gives you full-size XLR sockets for normal microphone leads. It bolts to the rig, so a pulled cable tugs on the box and not on the camera. You still need to set your sound levels in the camera menu.',
          'Choose the Wooden Camera A-Box for the [ALEXA Mini](/shop/cables-connectors/wooden-camera-a-box-audio-distribution-adapter-box-for-arri-alexa-mini/), the [ALEXA Mini LF](/shop/cables-connectors/wooden-camera-a-box-alexa-mini-lf/) or the [RED WEAPON and RAVEN](/shop/cables-connectors/wooden-camera-a-box-adapter-for-red-weapon-and-raven-camera/).',
        ],
      },
      {
        heading: 'How do you set up monitors for a director?',
        paragraphs: [
          'Put the monitors in a cage with handles, so the director can hold them or set them on a stand. Two screens side by side help when you shoot with two cameras. A quick-release mount saves time when you move between setups. Keep the video cable locked and leave some slack, so nobody trips over a tight line.',
          'The [dual Wooden Camera cage](/shop/audio-visual/wooden-camera-dual-director-s-monitor-cage-v3/) holds two screens. The [Ultra QR](/shop/audio-visual/wooden-camera-ultra-quick-release-articulating-monitor-mount-baby-pin-c-stand/) is a Wooden Camera monitor mount for a baby pin or C-stand.',
        ],
      },
    ],
    faq: [
      { q: 'Do you stock short BNC cables?', a: 'Yes. The coiled cables come in [25 to 56cm](/shop/cables-connectors/wooden-camera-coiled-bnc-to-bnc-cable-25-to-56cm/) and [20 to 36 inch](/shop/cables-connectors/wooden-camera-coiled-bnc-to-bnc-cable-20-to-36-0-5m-0-9m/) lengths, and they carry SDI video.' },
      { q: 'Is there an audio cable for the Pocket Cinema Camera?', a: 'Yes. The [mini XLR cable](/shop/cables-connectors/wooden-camera-3-pin-mini-xlr-male-to-3-pin-xlr-female-audio-cable-for-bmpcc-6k-4k-20/) fits the BMPCC 4K and 6K.' },
      { q: 'Where can I buy Wooden Camera Australia-wide?', a: 'We ship these parts to every state and territory. Orders over $500 AUD ship free. See [shipping](/shipping/) for smaller orders.' },
      { q: 'Can I return a part that does not fit?', a: 'Read our [returns](/returns/) page first. It lists the time limit and the condition we need the part to be in.' },
    ],
  },

  calibrite: {
    title: 'Calibrite ColorChecker & Display Tools',
    description: 'Compare each Calibrite ColorChecker chart for photo and video, plus Display 123, Pro HL and Plus HL screen tools. AUD inc. GST, Australian stock.',
    h1: 'Calibrite ColorChecker Charts and Display Tools',
    intro: 'A Calibrite ColorChecker is a card of known colours that you photograph or film. It gives you a true reference, so you can fix colour quickly when you edit.',
    sections: [
      {
        heading: 'Which Calibrite ColorChecker should you buy?',
        paragraphs: [
          'Match the chart to your work. For video, choose one with grey and skin tone patches that suit video tools. For travel, choose a folding case that protects the patches. For tiny products and macro shots, choose a chart that is small enough to fit in the frame. For studio artwork, a chart with more patches gives a finer result.',
          'For video, see the [ColorChecker Video](/shop/computers/calibrite-colorchecker-video/) or the pocket-size [Passport Video 2](/shop/computers/calibrite-colorchecker-passport-video-2/). The [Classic Nano](/shop/computers/calibrite-colorchecker-classic-nano/) is only 24 x 40mm, and the [Digital SG](/shop/computers/calibrite-colorchecker-digital-sg/) is for detailed studio work.',
        ],
      },
      {
        heading: 'Do you need to calibrate your screen too?',
        paragraphs: [
          'Yes, if you edit photos or video. A chart fixes the file, but you still judge it by eye on a screen. If the screen is too blue or too bright, your prints and exports will look wrong. Calibrate once a month or so, and let the screen warm up for half an hour before you start.',
          'The [Display 123](/shop/computers/calibrite-display-123/) is a simple monitor calibration tool for beginners. For more control, the [Calibrite Display Pro HL](/shop/computers/calibrite-display-pro-hl/) is a colorimeter for monitor calibration that reads up to 3,000 nits. The [Calibrite Display Plus HL](/shop/computers/calibrite-display-plus-hl/) is the top model.',
        ],
      },
      {
        heading: 'How do you use a chart on a shoot?',
        paragraphs: [
          'Place the chart where your subject will be, in the same light, and fill a good part of the frame with it. Take one photo or film a few seconds. Do this again each time the light changes. Then use that shot in your editing software to set the colour for the rest of the scene.',
          'For quick exposure and white balance, the [3-Step Grayscale](/shop/computers/calibrite-colorchecker-3-step-grayscale/) is the simplest card. If you also print, the [ColorChecker Studio](/shop/computers/calibrite-colorchecker-studio/) covers screen, camera and printer.',
        ],
      },
    ],
    faq: [
      { q: 'Is Calibrite the same as X-Rite?', a: 'The ColorChecker range was sold under the X-Rite name before Calibrite took it over for photo and video users.' },
      { q: 'Does a Calibrite ColorChecker wear out?', a: 'Yes, slowly. Light and fingerprints change the patches over time. Keep the chart closed, hold it by the edges and replace it if it looks faded.' },
      { q: 'Will a monitor calibrator work with a laptop?', a: 'It works with most laptop screens. Check that the software supports your version of Windows or macOS before you buy.' },
      { q: 'Is the Calibrite Passport good for photos as well?', a: 'Yes. The video model has patches that help with both stills and video. [Ask us](/contact/) if you are unsure which version suits you.' },
    ],
  },

  cinetreak: {
    title: 'CineTreak HDMI to USB Capture Card & PTZ',
    description: 'Find a CineTreak HDMI to USB capture card, SDI capture box, PTZ camera or video switcher for live streams. AUD inc. GST, Australian stock.',
    h1: 'CineTreak HDMI to USB Capture Card and Camera Range',
    intro: 'A CineTreak HDMI to USB capture card lets your computer see a camera as if it were a webcam. We also stock PTZ cameras and switchers for live events.',
    sections: [
      {
        heading: 'Which HDMI to USB capture card do you need?',
        paragraphs: [
          'Look at the socket on your camera. Most mirrorless cameras and laptops use HDMI. Many broadcast cameras use SDI, which locks in place and runs over longer cables. Then count your cameras. One camera needs a simple box, while a show with three or four cameras needs a unit with more inputs. Use a fast USB port on your computer.',
          'For one camera, see the [HDMI to USB video capture card](/shop/streaming-podcasting/cinetreak-hdmi-to-usb-3-0-video-capture-device/) or the SDI [video capture device](/shop/streaming-podcasting/cinetreak-sdi-to-usb-3-0-video-capture-device/). The [CineTreak CT-4](/shop/streaming-podcasting/cinetreak-ct-4-4k-4-channel-hdmi-to-usb-capture-device/) takes four HDMI sources.',
        ],
      },
      {
        heading: 'When is a PTZ camera a better choice?',
        paragraphs: [
          'A PTZ camera can turn, tilt and zoom by remote control. It suits churches, classrooms and meetings, where nobody can stand behind a camera. One person can run several from a desk. Mount it at eye level or a little higher, and check the zoom range against the distance to the stage before you buy.',
          'The [CT-P20H](/shop/streaming-podcasting/cinetreak-ct-p20h-usb-hdmi-ip-live-stream-4k-ptz-camera-with-20x-optical-zoom/) and [CT-PT20](/shop/streaming-podcasting/cinetreak-ct-pt20-ptz-camera-with-20x-optical-zoom/) have a 20x zoom. The [CT-PT25K](/shop/streaming-podcasting/cinetreak-ct-pt25k-4k-hdmi-3g-sdi-usb-ptz-camera-with-25x-optical-zoom/) has a 25x zoom and films in 4K.',
        ],
      },
      {
        heading: 'Do you need a video switcher?',
        paragraphs: [
          'You need one if you want to cut between cameras live without loading up your computer. A switcher has real buttons, so you can work quickly and safely. If you have one camera and a slide show, streaming software can do the job. Always test the full setup the day before the event, with the same cables.',
          'The [CineTreak Touch-S](/shop/audio-visual/cinetreak-touch-s-4-channel-hdmi-sdi-uhd-4k-video-switcher-with-10in-touchscreen/) has a 10 inch touchscreen. The [Stream Master](/shop/audio-visual/cinetreak-stream-master-sdi-video-switcher/) is made for SDI cameras.',
        ],
      },
    ],
    faq: [
      { q: 'Does a USB HDMI capture card need a driver?', a: 'These use a common USB video format, so most computers see them as a webcam. Pick the device in your streaming app.' },
      { q: 'Can one USB 3.0 video capture card take both SDI and HDMI?', a: 'Yes. The [dual model](/shop/streaming-podcasting/cinetreak-sdi-hdmi-to-usb-3-1-video-capture-device/) captures one SDI and one HDMI source.' },
      { q: 'Can I send a USB camera to a TV?', a: 'Yes. The [CT-B1](/shop/audio-visual/cinetreak-ct-b1-4k-usb-uvc-to-hdmi-converter/) works the other way round and turns a USB camera signal into HDMI.' },
      { q: 'Why is there no picture from my HDMI to USB capture card?', a: 'First check that the camera is sending a clean HDMI signal. Then try a USB 3 port and a shorter cable. Copy-protected video will not show.' },
    ],
  },

  'db-technologies': {
    title: 'dB Technologies Speakers & Stage Monitors',
    description: 'Compare dB Technologies active speakers: B-Hype, Opera, LVX and Ingenia, plus DVA line array and a VIO stage monitor. AUD inc. GST, local stock.',
    h1: 'dB Technologies Active Speakers',
    intro: 'dB Technologies is an Italian maker of active speakers for live sound. The amplifier is built in, so you need only power and a signal from your mixer.',
    sections: [
      {
        heading: 'Which dB Technologies speaker suits your event?',
        paragraphs: [
          'Start with the size of the crowd. For speeches and small parties, a light 10 inch speaker is easy to carry and set up. For bands and DJs, a 12 inch model gives you more low end. For long rooms, choose a speaker that throws sound forward, so the back row can hear without hurting the front row.',
          'The [dB Technologies B-Hype 10](/shop/audio-visual/db-technologies-b-hype-10-active-speaker/) is the smallest price here. The [dB Technologies Opera 12](/shop/audio-visual/db-technologies-opera-12-active-speaker/) is the next step for bands and DJs.',
        ],
      },
      {
        heading: 'What is the difference between LVX and Ingenia?',
        paragraphs: [
          'LVX speakers are normal two-way boxes in three sizes, so you choose by how loud and deep you need to go. Ingenia speakers are tall and slim, with small woofers in a column shape. They let you adjust how the sound spreads up and down. That helps in halls with hard walls or a balcony.',
          'In dB Technologies LVX, compare the [LVX 8](/shop/audio-visual/db-technologies-lvx-8-2-way-active-speaker/), [LVX 10](/shop/audio-visual/db-technologies-lvx-10-2-way-active-speakers/) and [LVX 12](/shop/audio-visual/db-technologies-lvx-12-2-way-active-speaker/). In Ingenia, see the [IG2T](/shop/audio-visual/db-technologies-ig2t-ingenia-2-way-active-speakers-2-x-8/), [dB Technologies IG3T](/shop/audio-visual/db-technologies-ingenia-ig3t-2-way-active-speakers/) and [dB Technologies IG4T](/shop/audio-visual/db-technologies-ingenia-ig4t-2-way-active-speakers/).',
        ],
      },
      {
        heading: 'When do you need a line array?',
        paragraphs: [
          'A line array is for large rooms and outdoor shows, where a pair of speakers cannot reach everyone evenly. You use several matching boxes, hung or stacked in a column. It needs rigging, planning and trained people. For most parties, schools and small venues, good speakers on stands are simpler, safer and cheaper.',
          'The [dB Technologies DVA K5](/shop/audio-visual/db-technologies-dva-k5-3-way-active-line-array-module-speaker/) is one line array module, so you will need several. For performers, the [dB Technologies VIO W12T](/shop/audio-visual/db-technologies-vio-w12t-2-way-active-coaxial-stage-monitor-12/) is a floor monitor.',
        ],
      },
    ],
    faq: [
      { q: 'Are dB Technologies prices for one speaker or a pair?', a: 'Check the product page before you order. Most active speakers are sold one at a time, and you need two for stereo.' },
      { q: 'Do I need an amplifier?', a: 'No. These are active speakers with the amplifier inside. Do not connect them to the speaker output of another amplifier.' },
      { q: 'Can I use them outdoors?', a: 'Yes, in dry weather. Keep them out of rain, use a stable stand and make sure the power leads are safe for outdoor use.' },
      { q: 'Can I spread the cost?', a: 'Yes, on eligible orders. See our [financing](/financing/) page for the options and terms.' },
    ],
  },

  ecoflow: {
    title: 'EcoFlow Australia: Batteries & Fridges',
    description: 'Shop EcoFlow Australia stock: extra batteries for River 3, Delta and Wave 3, Glacier portable fridges and a power station. AUD inc. GST, warranty.',
    h1: 'EcoFlow Australia: Batteries, Fridges and Power',
    intro: 'Our EcoFlow Australia range is mostly extra batteries and portable fridges. They suit camping, long film shoots and backup power at home.',
    sections: [
      {
        heading: 'Which EcoFlow Australia product do you need?',
        paragraphs: [
          'Start with what you own now. If you have an EcoFlow power station that runs flat too soon, an extra battery is cheaper than a second unit. If you are starting fresh, add up the watts of the gear you will run and the hours you need. If cold food is the goal, look at a fridge first.',
          'Among EcoFlow power stations, we list the [River600 PRO](/shop/outdoor-optics/ecoflow-river600-pro-power-station/). For cooling, the EcoFlow Glacier Classic comes in [35 litres](/shop/outdoor-optics/ecoflow-glacier-classic-fridge-35l/) and [45 litres](/shop/outdoor-optics/ecoflow-glacier-classic-fridge-45l/).',
        ],
      },
      {
        heading: 'Which extra battery fits your power station?',
        paragraphs: [
          'Each EcoFlow battery pack works only with the models it is made for. The plug and the software must both match. Read the label on your power station, then find the same name in the product title. Do not buy by size alone. An extra battery also adds weight, so think about how you will carry it.',
          'The [EB300](/shop/outdoor-optics/ecoflow-eb300-extra-lithium-battery-pack-for-river-3-plus-and-river-3-max-with-2/) fits the River 3 Plus. There are also packs for the [Delta 3](/shop/outdoor-optics/ecoflow-extra-lithium-battery-pack-for-delta-3-power-station-with-1024wh-85ah-12/), [Delta Pro 3](/shop/outdoor-optics/ecoflow-delta-pro-3-extra-battery-with-4096wh-341ah-12v-power-capacity/) and the [Delta 2 Max](/shop/outdoor-optics/ecoflow-delta-2-max-smart-extra-battery/).',
        ],
      },
      {
        heading: 'Is an EcoFlow fridge good for camping?',
        paragraphs: [
          'It suits trips where you have no power, because it can run from its own battery. The two zones let you keep food cold on one side and frozen on the other. Cool the fridge at home first and pack it with cold food. Park it in the shade, and open the lid as little as you can.',
          'The EcoFlow fridge can take a [plug-in battery](/shop/outdoor-optics/ecoflow-plug-in-battery-for-glacier-with-24ah-12v-with-usb-c-input-output-port/). Check that the battery suits your exact fridge model before you order.',
        ],
      },
    ],
    faq: [
      { q: 'Can I take EcoFlow batteries on a plane?', a: 'No. These packs are well over the size that airlines allow for passengers. Drive with them, or use small camera batteries for a flight.' },
      { q: 'What is the EcoFlow Wave 3 battery for?', a: 'The [Wave 3 battery](/shop/outdoor-optics/ecoflow-wave-3-battery/) runs the Wave 3 portable air conditioner when you have no mains power.' },
      { q: 'Do you have an EcoFlow Delta 2 extra battery?', a: 'We list the EcoFlow extra battery for the Delta 2 Max. It is a different model from the standard Delta 2, so check your label first.' },
      { q: 'Is EcoFlow Australia stock covered by warranty?', a: 'Yes. It is genuine Australian stock with the local maker’s warranty. See [returns](/returns/) for help with a fault.' },
    ],
  },

  fujinon: {
    title: 'Fujinon Binoculars & Cine Lens Range',
    description: 'Compare Fujinon binoculars for boats, birds and travel, from 7x50 marine to image stabilised, plus cine zooms. AUD inc. GST, Australian stock.',
    h1: 'Fujinon Binoculars and Cine Lenses',
    intro: 'Fujinon binoculars are made by the optics arm of Fujifilm. We stock marine, stabilised and general-use models, along with zoom lenses for cinema cameras.',
    sections: [
      {
        heading: 'Which Fujinon binoculars should you choose?',
        paragraphs: [
          'Read the two numbers first. In 10x42, the 10 is how much closer things look, and the 42 is the width of the front lens in millimetres. More zoom shows more detail but also more shake. A wider front lens is brighter at dusk but heavier. For birds and walking, 10x42 is a popular middle choice.',
          'The [Hyper Clarity 10x42 binoculars](/shop/outdoor-optics/fujinon-hyper-clarity-10x42-binoculars/) suit birds, sport and travel. They use extra-low dispersion glass, which helps to keep colours true.',
        ],
      },
      {
        heading: 'What makes marine binoculars different?',
        paragraphs: [
          'Marine binoculars are usually 7x50. The lower zoom is easier to hold still on a moving boat, and the big front lenses are bright at dawn and dusk. They are sealed against water and built to take knocks. They are heavy, so use the neck strap. A model with a compass helps you find and report a direction.',
          'Choose the [7x50 FMTR-SX2](/shop/outdoor-optics/fujinon-7x50-fmtr-sx2-binoculars/), or the [FMTRC-SX2](/shop/outdoor-optics/fujinon-7x50-fmtrc-sx2-binoculars-with-compass/) if you want the compass.',
        ],
      },
      {
        heading: 'Are image stabilised binoculars worth the money?',
        paragraphs: [
          'They are if you want high zoom without a tripod. Small motors inside cancel the shake of your hands, so you can read a boat name or watch a distant bird. They need batteries and cost more than plain models. If your hands shake, or you watch from a boat or a grandstand, you will notice the difference straight away.',
          'Fujinon Techno-Stabi binoculars come as the [14x40 TS-X1440](/shop/outdoor-optics/fujinon-ts-x1440-techno-stabiscope-binoculars/) and the stronger [16x40 TS-L1640](/shop/outdoor-optics/fujinon-ts-l1640-techno-stabi-16x40-binoculars/).',
        ],
      },
    ],
    faq: [
      { q: 'Can I look at the sun with Fujinon binoculars?', a: 'Never. It can blind you in a moment. Take care near sunset too, and do not leave binoculars where a child could use them that way.' },
      { q: 'Do you sell Fujinon cine lenses?', a: 'Yes. The [MK18-55mm](/shop/video/fujinon-mk18-55mm-t2-9/) is for Sony E-mount cameras. The [Fujinon Cabrio 14-35mm](/shop/video/fujinon-zk14-35mm-t2-9-cabrio-lens-pl-mount/) and [Premista 28-100mm](/shop/video/fujinon-premista-28-100mm-t2-9-large-format-cine-lens-in-pl-mount/) have PL mounts.' },
      { q: 'Can I use them with glasses?', a: 'Most people can. Fold or twist the eyecups down so your glasses sit close, then set the focus for your own eyes.' },
      { q: 'Do Fujinon binoculars Australia-wide ship free?', a: 'Yes. Every pair we list costs more than $500 AUD, so delivery is free. See [shipping](/shipping/).' },
    ],
  },

  headrush: {
    title: 'HeadRush Pedalboard, Core & FRFR Range',
    description: 'Compare the HeadRush Pedalboard with Prime, Core, Gigboard and Flex Prime, plus FRFR speakers and a looper. AUD inc. GST, Australian stock.',
    h1: 'HeadRush Pedalboard and Speaker Range',
    intro: 'A HeadRush pedalboard puts amps, cabinets and effects in one floor unit with a touchscreen. We stock the full-size and compact units, and speakers to match.',
    sections: [
      {
        heading: 'Which HeadRush pedalboard should you choose?',
        paragraphs: [
          'Count the footswitches you need on stage. If you change sounds many times in a song, a large unit gives you more to step on. If you play at home or travel by train, a compact unit is enough. If you also sing, look for a model that can process a voice, so you carry one less box.',
          'The [Pedalboard](/shop/amps-effects/headrush-pedalboard-guitar-effects-processor/) and the [Prime](/shop/amps-effects/headrush-prime-guitar-fx-amp-modeller-vocal-processor/) are the large units. The [HeadRush Core](/shop/amps-effects/headrush-core-multi-effects-amp-modeller/) and [Gigboard](/shop/amps-effects/headrush-gigboard-guitar-effects-processor/) are smaller. The [HeadRush Flex Prime](/shop/amps-effects/headrush-flex-prime-compact-multifx-w-touchscreen/) is the most compact.',
        ],
      },
      {
        heading: 'Why use an FRFR speaker?',
        paragraphs: [
          'FRFR means full range, flat response. It adds very little sound of its own, so you hear the amp and cabinet you picked on the screen. A normal guitar amp adds its own colour on top, which can sound muddy. An FRFR speaker also works for vocals and backing tracks, so it can do two jobs at a gig.',
          'In HeadRush FRFR speakers, compare the [FRFR-108 MKII](/shop/amps-effects/headrush-frfr-108-mkii-8in-speaker/) with the [FRFR-112 MKII](/shop/amps-effects/headrush-frfr-112-mkii-12in-speaker/), a HeadRush 12 inch speaker with more low end.',
        ],
      },
      {
        heading: 'How do you get a good sound quickly?',
        paragraphs: [
          'Start with one amp, one cabinet and a little reverb. Set the volume near the level you will play at, because tone changes as it gets louder. Add other effects one at a time. Save three sounds first: clean, rhythm and lead. Update the unit at home, never on the day of a show.',
          'HeadRush guitar effects can also go straight to headphones or a PA. For quiet practice, the [HeadRush FRFR-GO](/shop/amps-effects/headrush-frfrgo-portable-30w-rechargeable-full-range-speaker/) is a small speaker that runs on a battery.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use a HeadRush pedalboard with my guitar amp?', a: 'Yes. Plug it in to the effects return if your amp has one, and turn off the cabinet sound in the menu.' },
      { q: 'Do you sell a looper?', a: 'Yes. The [Sheeran Looper +](/shop/amps-effects/headrush-sheeran-looper-plus-by-headrush/) records two tracks, so you can build a song on your own.' },
      { q: 'Do HeadRush effects work for bass?', a: 'Yes. You can use many of the sounds with a bass. Choose a larger HeadRush FRFR cabinet, because low notes need more air.' },
      { q: 'Can you help me choose between two units?', a: 'Yes. [Tell us](/contact/) what you play and where, and we will suggest one.' },
    ],
  },

  'monster-oil': {
    title: 'Monster Oil Trumpet Valve Oil & Grease',
    description: 'Pick a Monster Oil trumpet valve oil by feel: Original, Smoother, Faster or plant-based, plus rotor oils and slide grease. AUD inc. GST, local stock.',
    h1: 'Monster Oil Trumpet Valve Oil and Rotor Oil',
    intro: 'Monster Oil trumpet valve oil is made by brass players for brass players. The range also covers rotors, linkages and tuning slides.',
    sections: [
      {
        heading: 'Which trumpet valve oil should you choose?',
        paragraphs: [
          'Choose by the age and fit of your valves. New valves are tight, so they need a thin oil. Older valves have more space around them, so a thicker oil fills the gap and stops air leaking. If you have no idea, begin with the standard one. Oil will not fix a dented valve, so see a repairer.',
          'Begin with the [Original](/shop/brass-woodwind/monster-oil-original-valve-oil/). The [Faster](/shop/brass-woodwind/monster-oil-faster-valve-oil/) Monster valve oil is for new, tight valves, and the [Smoother](/shop/brass-woodwind/monster-oil-smoother-valve-oil/) is another option to try.',
        ],
      },
      {
        heading: 'What do French horns and other rotor horns need?',
        paragraphs: [
          'Rotor valves turn instead of moving up and down, so they use different oils in different places. A thin oil goes on the rotor itself. A thicker oil goes on the bearings and the moving links. Use one small drop at each point. Too much oil collects dirt and can drip on to your clothes.',
          'For valve oil French horn players can use, look at the [light rotor oil](/shop/brass-woodwind/monster-oil-light-rotor-oil/) and the [heavy rotor oil](/shop/brass-woodwind/monster-oil-heavy-rotor-oil/). The [bearing and linkage oil](/shop/brass-woodwind/monster-oil-bearing-linkage-oil/) is for the outside parts.',
        ],
      },
      {
        heading: 'How often should you oil your valves?',
        paragraphs: [
          'Oil them each day you play, before you start. Unscrew one valve at a time, lift it halfway, add a few drops and turn it back until it clicks. Wipe off old oil every week or two. Give the whole horn a wash in lukewarm water about once a month. This keeps the valves quick and the horn healthy.',
          'Tuning slides need grease, not oil. The [slide grease](/shop/brass-woodwind/monster-oil-tuning-slide-grease/) is thick, so the slides stay where you put them. Note that a trombone hand slide needs its own product. Grease there makes each trombone slide position slow to reach.',
        ],
      },
    ],
    faq: [
      { q: 'Is there a plant-based trumpet valve oil?', a: 'Yes. The [Eco Pro light oil](/shop/brass-woodwind/monster-oil-eco-pro-plant-based-light-viscosity-valve-oil-single-bottle/) is made from plants, and there is an [Eco Pro rotor oil](/shop/brass-woodwind/monster-oil-eco-pro-plant-based-heavy-rotor-oil-single-bottle/) as well.' },
      { q: 'Can I use it as euphonium valve oil?', a: 'Yes. The maker lists the valve oils for trumpet, tuba, French horn, trombone and euphonium.' },
      { q: 'Can I mix two different oils?', a: 'It is better not to. Wipe the valve and the inside of the casing clean first, then change to the new oil.' },
      { q: 'What does delivery cost on one bottle?', a: 'Small orders have a delivery charge. See [shipping](/shipping/), and think about ordering a few bottles at once.' },
    ],
  },

  stylophone: {
    title: 'Stylophone Australia: Synths & Theremin',
    description: 'Shop Stylophone Australia stock: the S-1, Bowie edition, Beat drum machine, Gen X-2, Theremin and CPM modules. AUD inc. GST, local warranty.',
    h1: 'Stylophone Australia: Pocket Synths and More',
    intro: 'Our Stylophone Australia range covers the original pocket synth and the newer models. You play most of them by touching a metal strip with a small pen.',
    sections: [
      {
        heading: 'Which model in our Stylophone Australia range is best to start with?',
        paragraphs: [
          'The original is the best first buy. It is small, cheap and makes a sound within seconds, so it suits children and adults. If you like beats more than tunes, choose the drum machine. If you already own music gear and want to connect it, choose a model with input and output sockets for other synths.',
          'The [S-1](/shop/keys-synths/stylophone-s-1-the-original-pocket-synthesizer/) is the classic pocket synthesizer. The [Beat](/shop/keys-synths/stylophone-beat-pocket-sized-drum-machine/) makes drums and bass lines. The [Stylophone Gen X-2](/shop/keys-synths/stylophone-gen-x-2-portable-analog-synthesizer/) connects to other gear.',
        ],
      },
      {
        heading: 'What is the Stylophone Theremin?',
        paragraphs: [
          'A theremin is played by moving your hand near an aerial, without touching it. It makes the wobbly sound you hear in old space films. This one is small and also responds to touch, so it is easier for beginners than a full-size model. Play it away from other people and metal objects, as they can change the note.',
          'See the [Stylophone Theremin](/shop/keys-synths/stylophone-theremin-portable-touch-sensitive-synthesizer/). If you want keys and tape-style looks, there is the [Stylosette](/shop/keys-synths/stylophone-stylosette-touch-keyboard-x-cassette/).',
        ],
      },
      {
        heading: 'Who are the CPM models for?',
        paragraphs: [
          'They are for people who already enjoy synths. They cost more and have many knobs, but no pen or tune strip like the original. One makes long, slow drones and the other shapes the sound of whatever you plug in to it. They work well in a small studio with other modules, pedals or a drum machine.',
          'In the Stylophone CPM line, the [Stylophone DS-2](/shop/keys-synths/stylophone-cpm-ds-2-analogue-drone-synthesizer/) is the drone synth and the [DF-8](/shop/amps-effects/stylophone-cpm-df-8-analog-dynamic-multi-filter/) is the filter.',
        ],
      },
    ],
    faq: [
      { q: 'Is there a Bowie Stylophone?', a: 'Yes. The [Bowie edition](/shop/keys-synths/stylophone-bowie-the-original-pocket-synthesizer-limited-edition/) is a white version of the original, made for fans and collectors.' },
      { q: 'Can I buy one with a Stylophone case?', a: 'Yes. The [S-1 with case](/shop/keys-synths/stylophone-s-1-the-original-pocket-synthesizer-including-carry-case/) and the [Beat with case](/shop/keys-synths/stylophone-beat-pocket-sized-drum-machine-including-carry-case/) each come with a carry case.' },
      { q: 'Does Stylophone Australia stock include batteries?', a: 'Check the product page, and buy a spare set for a gift. Keep small batteries away from young children.' },
      { q: 'Is the Stylophone Beat Australia stock ready to ship?', a: 'It is listed as in stock, and we ship to every state and territory. See [shipping](/shipping/) for small order costs.' },
    ],
  },

  tiffen: {
    title: 'Tiffen Filters: Black Pro-Mist & ND',
    description: 'Compare Tiffen filters for photo and film: Black Pro-Mist, Glimmerglass, fixed ND and variable ND, round or 4 x 5.65. AUD inc. GST, local stock.',
    h1: 'Tiffen Filters for Photo and Film',
    intro: 'Tiffen filters go in front of your lens to soften the picture or cut the light. We stock round screw-in filters and 4 x 5.65 inch glass for a matte box.',
    sections: [
      {
        heading: 'Which Tiffen filters do you need?',
        paragraphs: [
          'Decide what you want to change. If the light is too strong, choose an ND filter, which works like sunglasses for the lens. If the picture looks too sharp and digital, choose a diffusion filter, which softens it and makes lights glow. Then choose the shape. Round filters screw on to the lens, while square ones need a matte box.',
          'For stills, the [Tiffen Black Pro-Mist 1/8 in 77mm](/shop/photography/tiffen-77mm-black-pro-mist-1-8-filter/) is a gentle start. For bright days, the [82mm variable ND](/shop/photography/tiffen-82mm-variable-neutral-density-filter/) covers a range of light levels.',
        ],
      },
      {
        heading: 'How strong should a Black Pro-Mist filter be?',
        paragraphs: [
          'Start weak. A 1/8 is so gentle that many people only notice nicer skin and a soft glow around lamps. A 1/2 is easy to see, and a 1 or 2 is a strong, dreamy look. You cannot remove the effect later, so test it first. Wide lenses show less of the effect than long lenses do.',
          'For a matte box, the Tiffen Black Pro-Mist filter comes in [1/2](/shop/photography/tiffen-4-x-5-65in-black-pro-mist-1-2-filter/) and in full strength as [Black Pro-Mist 1](/shop/photography/tiffen-4-x-5-65in-black-pro-mist-1-filter/). The [Glimmerglass 1/8](/shop/photography/tiffen-4-x-5-65in-glimmerglass-1-8-filter/) is another way to soften a face.',
        ],
      },
      {
        heading: 'Should you buy a fixed or a variable ND?',
        paragraphs: [
          'A variable ND is quick, because you turn a ring until the light is right. It suits travel and solo video work. At the strongest settings it can show a dark cross in the corners. A fixed ND has one strength and gives a cleaner result. Film crews often use a set of fixed filters in a matte box.',
          'An ND filter 77mm wide fits many zoom lenses, such as the [77mm ND 0.3](/shop/photography/tiffen-77mm-neutral-density-0-3-filter/). For film work, see the [Natural ND 0.3](/shop/photography/tiffen-4-x-5-65in-natural-nd-0-3-filter/) and the [Natural IRND 0.6](/shop/photography/tiffen-4-x-5-65in-water-white-natural-irnd-0-6-filter-2-stop/).',
        ],
      },
    ],
    faq: [
      { q: 'How do I find my filter size?', a: 'Look for the ø sign and a number on the front of the lens or inside the lens cap. A 77mm lens needs a 77mm filter.' },
      { q: 'What does ND 0.3 mean?', a: 'It cuts one stop of light, which is half the light. ND 0.6 cuts two stops. Each extra 0.3 halves the light again.' },
      { q: 'How do I clean Tiffen filters?', a: 'Blow off the dust first, then wipe gently with a clean lens cloth. Rubbing grit across the glass will scratch it.' },
      { q: 'Can you help me match camera lenses and filters?', a: 'Yes. [Send us](/contact/) the lens name and thread size, and we will check which ND filter camera and lens can use together.' },
    ],
  },

  'v-gear': {
    title: 'V-Gear V Mount Battery & NP-F Range',
    description: 'Choose a V-Gear V mount battery in 130Wh or 190Wh, with chargers, a battery plate and NP-F packs for Sony gear. AUD inc. GST, Australian stock.',
    h1: 'V-Gear V Mount Battery and Charger Range',
    intro: 'A V-Gear V mount battery can run a camera, a light or a monitor for hours. We also stock NP-F packs, chargers and a battery plate.',
    sections: [
      {
        heading: 'Which V mount battery size do you need?',
        paragraphs: [
          'Add up the watts of everything the battery will run. Then divide the watt hours by that number. A 130Wh pack runs a 40 watt rig for roughly three hours. In real use you get a little less, so carry a spare. A bigger pack lasts longer, but it adds weight to a shoulder rig or gimbal.',
          'Compare the [130Wh VG-130S](/shop/video/v-gear-vg-130s-v-mount-14-8v-130wh-li-ion-rechargeable-battery/) with the [190Wh VG-190S](/shop/video/v-gear-vg-190s-v-mount-14-8v-190wh-li-ion-rechargeable-battery/). Both have a D-Tap socket to power small extras.',
        ],
      },
      {
        heading: 'Which charger should you buy?',
        paragraphs: [
          'Match the charger to the number of batteries you use in a day. A small travel charger is light, but it fills one pack at a time. A two or four bay charger lets a crew charge overnight and start full. Charge on a hard surface, in a dry place, and never leave a damaged battery on charge.',
          'For travel, see the [D-Tap charger](/shop/video/v-gear-vg-t1d-d-tap-travel-charger-for-li-ion-v-gear-v-mount-camera-batteries/). For a crew, compare the [dual charger](/shop/video/v-gear-vg-2ks-portable-li-ion-v-mount-dual-battery-charger/) with the [quad charger](/shop/video/v-gear-vg-4ks-portable-li-ion-v-mount-quad-battery-charger/).',
        ],
      },
      {
        heading: 'When is an NP-F battery the better choice?',
        paragraphs: [
          'NP-F packs are small and cheap, so they suit on-camera lights, monitors and wireless units. They do not have the power for a cinema camera or a large light. Choose a small pack for less weight or a large pack for longer life. Many crews carry both types and save the big batteries for the camera.',
          'The [NP-F570](/shop/video/v-gear-np-f570-lithium-ion-battery-pack-7-2v-3500mah/) is the lightest. The [NP-F750](/shop/video/v-gear-np-f750-lithium-ion-battery-pack-7-2v-5200mah/) and [NP-F970](/shop/video/v-gear-np-f970-lithium-ion-battery-pack-7-2v-8800mah/) last longer. The [CHG970](/shop/video/v-gear-vg-chg970-single-channel-pro-smart-charger-for-sony-np-f-l-series-batteri/) charges them.',
        ],
      },
    ],
    faq: [
      { q: 'Can I fly with a V mount battery?', a: 'A 130Wh pack usually needs approval from the airline first. A 190Wh pack is over the 160Wh limit for passengers, so leave it at home. Carry approved batteries in the cabin, with the contacts covered.' },
      { q: 'Is a V lock battery the same thing?', a: 'Yes. V lock is another name for V mount. Gold mount is different and does not fit.' },
      { q: 'Will it work as a Sony V mount battery or Canon V mount battery?', a: 'It works with a camera that has a V mount plate and takes 14.8V. Smaller cameras need a [V mount battery plate](/shop/video/v-gear-vg-ks-v-mount-battery-plate/) and the right cable.' },
      { q: 'Should I buy a cheap V mount battery online?', a: 'Be careful. A poor battery can swell or catch fire. Buy V mount batteries with a local warranty, and stop using any pack that gets very hot.' },
    ],
  },

  waldorf: {
    title: 'Waldorf Synthesizers: Blofeld to Iridium',
    description: 'Compare Waldorf synthesizers: Blofeld desktop and keyboard, Protein, M, Iridium, Streichfett and STVC strings. AUD inc. GST, Australian stock.',
    h1: 'Waldorf Synthesizers and String Machines',
    intro: 'Waldorf synthesizers come from Germany and are loved for bright, moving wavetable sounds. The range runs from small desktop boxes to large keyboards.',
    sections: [
      {
        heading: 'Which Waldorf synthesizers are best to start with?',
        paragraphs: [
          'If you already own a keyboard, choose a desktop box, because it costs less and takes up little space. You play it from the keyboard over MIDI. If you have nothing yet, choose a model with keys. If you know you want strings above all, choose a string machine. Each does one job well.',
          'The [Protein](/shop/keys-synths/waldorf-protein-synthesizer/) is a small eight-voice wavetable synthesizer. The [Waldorf Blofeld desktop](/shop/keys-synths/waldorf-blofeld-desktop-synth-black/) can make a much wider range of sounds.',
        ],
      },
      {
        heading: 'What is wavetable sound?',
        paragraphs: [
          'A wavetable is a row of small wave shapes. The synth moves through them as you hold a note, so the sound changes from soft to sharp, or from glassy to rough. This is why it feels alive. You control the movement with a knob, an envelope or the way you press a key. It is great for pads.',
          'The [M](/shop/keys-synths/waldorf-m-wavetable-desktop-synth/) brings back the sound of the classic Microwave. The Waldorf Iridium goes further, as an [engine without keys](/shop/keys-synths/waldorf-iridium-core-synth-engine/) or with [49 keys](/shop/keys-synths/waldorf-iridium-synthesizer-49-key-synth-keyboard/).',
        ],
      },
      {
        heading: 'Do you want strings instead?',
        paragraphs: [
          'String machines from the 1970s have a soft, wide sound that fills the space behind a song. Modern versions keep that sound and add a second layer for bells, choirs or pianos. They are simple, with a few knobs and no deep menus. For a warm background in a band, one may be all you need.',
          'The [Streichfett](/shop/keys-synths/waldorf-streichfett-string-synth/) is the small desktop version. The [STVC](/shop/keys-synths/waldorf-stvc-string-synthesizer-w-vocoder/) has keys and a vocoder, which lets you play chords with your voice.',
        ],
      },
    ],
    faq: [
      { q: 'Does the Blofeld synth come with keys?', a: 'Yes, as a separate model. The keyboard comes in [black](/shop/keys-synths/waldorf-blofeld-keyboard-synth-black/) and [white](/shop/keys-synths/waldorf-blofeld-keyboard-synth-white/).' },
      { q: 'Is the Waldorf Blofeld black version different from the white one?', a: 'The desktop is the same inside, and only the colour changes. Choose whichever suits your studio.' },
      { q: 'Do Waldorf synthesisers have speakers?', a: 'No. Connect headphones, studio speakers or an audio interface. Turn the volume down first, because some sounds are very loud.' },
      { q: 'Can I pay for Waldorf synthesizers over time?', a: 'Yes, on eligible orders. Our [financing](/financing/) page explains the options and terms.' },
    ],
  },

  admira: {
    title: 'Admira Guitars: Classical & Flamenco',
    description: 'Compare Admira guitars made in Spain, from a half-size student model to solid-top classical and flamenco guitars. AUD inc. GST, Australian stock.',
    h1: 'Admira Guitars: Classical and Flamenco',
    intro: 'Admira guitars are nylon string instruments from Spain. We stock student models, solid-top step-up guitars, a flamenco guitar and one with a pickup.',
    sections: [
      {
        heading: 'Which Admira guitars suit a beginner?',
        paragraphs: [
          'Get the size right first. A young child may need a half-size guitar, while most teenagers and adults need a full size. Nylon strings are soft on the fingers, so they suit new players. A teacher can check the size in a minute. A guitar that fits is easier to hold, and that makes practice more fun.',
          'The [Infante](/shop/guitars-basses/admira-infante-1-2-size-nylon-string-guitar-natural-gloss-19448/) is a half-size starter classical guitar. In full size, compare the [Paloma](/shop/guitars-basses/admira-paloma-classical-spanish-guitar-19470/) with the [Rosario](/shop/guitars-basses/admira-rosario-classical-spanish-guitar-19475/).',
        ],
      },
      {
        heading: 'When should you step up to a solid top?',
        paragraphs: [
          'Step up when you play most days and want a richer sound. A solid top is one real sheet of wood on each side of the join, so it moves more freely than a layered top. Its sound also opens up with age. It needs a little more care, so keep it in its case and away from heaters.',
          'The [Admira Malaga](/shop/guitars-basses/admira-malaga-nylon-string-classical-guitar-natural-gloss-19500/) has a solid cedar top and is a natural next step. The [A10](/shop/guitars-basses/admira-a10-nylon-sting-classical-guitar-natural-gloss-19540/) and [A15](/shop/guitars-basses/admira-a15-nylon-string-classical-guitar-natural-gloss-19550/) come from the Handcrafted line.',
        ],
      },
      {
        heading: 'How is a flamenco guitar different?',
        paragraphs: [
          'A flamenco guitar is made for fast, sharp rhythm. The sound is brighter and dies away sooner, and the strings often sit lower. The top has a guard, because players tap it with their fingers. A classical guitar sounds rounder and holds notes for longer. Choose by the music you play, not by looks.',
          'The [F4 Flamenco](/shop/guitars-basses/admira-f4-flamenco-nylon-string-classical-guitar-natural-gloss-19545/) has a solid spruce top. For the finest classical tone here, the [Admira A20](/shop/guitars-basses/admira-a20-nylon-string-classical-guitar-natural-gloss-19555/) uses all solid woods.',
        ],
      },
    ],
    faq: [
      { q: 'Is there an Admira guitar with a pickup?', a: 'Yes. The [Malaga-ECTF](/shop/guitars-basses/admira-malaga-ectf-thinline-classical-guitar-w-cutaway-fishman-pickup/) has a slim body, a cutaway and a Fishman pickup, so you can plug in.' },
      { q: 'Can I put steel strings on Admira guitars?', a: 'No. Steel strings pull much harder and can bend the neck or lift the bridge. Use nylon strings only.' },
      { q: 'Are Spanish guitars and classical guitars the same?', a: 'People often use both names for a nylon string classical guitar. The brand makes its student range in Spain.' },
      { q: 'Do your classical guitars for sale come with a case?', a: 'Check the product page, because it differs by model. If you need one, [ask us](/contact/) which case fits.' },
    ],
  },

  crdbag: {
    title: 'CRDBAG Pouches, Bricks & Patches',
    description: 'Shop CRDBAG storage for camera crews: Brick pouches, organiser pouches in three sizes, Fused Mini, buckles and patches. AUD inc. GST, local stock.',
    h1: 'CRDBAG Pouches for Camera Crews',
    intro: 'CRDBAG makes tough pouches that keep small camera gear in order. They suit camera assistants, sound crews and anyone who is tired of digging for a cable.',
    sections: [
      {
        heading: 'Which CRDBAG pouch should you choose?',
        paragraphs: [
          'Think about what you lose most often. For cables and batteries, a see-through pouch saves time, because you can spot the right item without opening it. For tape, pens and tools, a tough nylon pouch is better. Measure the case or backpack it will go in, then choose the size that fills the space without bulging.',
          'The nylon organiser pouch comes in [small](/shop/cases-bags/crdbag-organiser-pouch-small/), [medium](/shop/cases-bags/crdbag-organizer-pouch-medium/) and [large](/shop/cases-bags/crdbag-organiser-pouch-large/). The large camera pouch measures 33 x 20cm.',
        ],
      },
      {
        heading: 'What is a CRDBAG Brick?',
        paragraphs: [
          'It is a block-shaped pouch that is partly see-through. You can change the inside to suit what you carry, and it fits neatly in most hard cases. Using several of the same shape makes a case quick to pack and easy to check. Give each one a job, such as audio, power or lenses, and add a label.',
          'Choose the [Full Brick](/shop/cases-bags/crdbag-full-brick-organiser-pouch/) for a full set of cables, or the [Half Brick](/shop/cases-bags/crdbag-half-brick-organiser-pouch/) for smaller parts. If you need a camera pouch for backpack use, the Half Brick takes up less room.',
        ],
      },
      {
        heading: 'How do you attach pouches to a bag?',
        paragraphs: [
          'Look for rows of flat webbing on your bag. This is called MOLLE, and many pouches and buckles clip to it. Hook-and-loop strips are another way. Give the pouch a good pull before you trust it with anything costly. Keep heavy items low and close to your body, so the bag does not swing.',
          'The [Fused Mini](/shop/video/crdbag-fused-mini/) fixes to MOLLE or hook-and-loop and holds memory cards and small cables. The [Maglock buckles](/shop/video/crdbag-maglock-buckles-black-2-pack/) hold loads of up to 10kg.',
        ],
      },
    ],
    faq: [
      { q: 'What are the patches for?', a: 'They label your pouches. The [18-pack](/shop/video/crdbag-misc-01-embroidery-patches-18-pack/) has 12 words and 6 colours, and there is a [cable set](/shop/cables-connectors/crdbag-cable-patch-3-pack/) too.' },
      { q: 'Is there a CRDBAG alternative?', a: 'Yes. We stock organisers from other brands as well. [Tell us](/contact/) your bag and budget, and we will suggest a camera accessory pouch.' },
      { q: 'Are CRDBAG pouches waterproof?', a: 'Do not rely on them in heavy rain. Put them inside a waterproof case if you will be working near water.' },
      { q: 'Can I return a pouch if it is the wrong size?', a: 'Check the size on the product page first, then see our [returns](/returns/) page for the rules.' },
    ],
  },

  elinchrom: {
    title: 'Elinchrom Flash Kits, Umbrellas & Grids',
    description: 'Compare Elinchrom flash gear: the battery ONE, ELC 500 and D-Lite RX 4 kit, plus umbrellas, grids and a case. AUD inc. GST, Australian stock.',
    h1: 'Elinchrom Flash and Light Shapers',
    intro: 'Elinchrom is a Swiss maker of flash lighting. We stock a battery flash for location work, studio lights, and the umbrellas and grids that shape them.',
    sections: [
      {
        heading: 'Which Elinchrom flash should you choose?',
        paragraphs: [
          'Decide where you shoot. For weddings and portraits outdoors, a battery flash is light and needs no power point. For a home studio, a mains kit with softboxes gives you two lights at once. For fast action and paid studio work, choose a stronger light that recycles quickly, so you never miss a frame while you wait.',
          'The [Elinchrom ONE](/shop/photography/elinchrom-one-off-camera-flash-kit/) weighs 1.5kg and has its own battery. The [Elinchrom D-Lite RX 4 kit](/shop/lighting-studio/elinchrom-d-lite-rx-4-4-softbox-to-go-kit/) has two heads and softboxes. The [Elinchrom ELC 500](/shop/photography/elinchrom-elc-500-ttl-studio-monolight/) is the stronger studio light.',
        ],
      },
      {
        heading: 'Should you use an umbrella or a softbox?',
        paragraphs: [
          'An umbrella opens in seconds and spreads light widely, so it suits groups and small rooms. A softbox gives you more control and keeps light off the background. White cloth looks soft and gentle. Silver looks brighter and crisper. A deep shape brings the light to the centre, which looks lovely on faces.',
          'For an Elinchrom umbrella, compare the [deep white 105cm](/shop/lighting-studio/elinchrom-deep-white-umbrella-105cm/) with the [deep silver 125cm](/shop/lighting-studio/elinchrom-deep-silver-umbrella-125cm/). Clamp the stand and add a sandbag, because an umbrella catches the wind.',
        ],
      },
      {
        heading: 'What does a grid do?',
        paragraphs: [
          'A grid is a honeycomb that fits over the light and narrows the beam. Use it to light hair, a face or one spot on the wall without spilling light everywhere. A small angle gives a tight circle, and a larger angle gives a wider one. Take a test shot before the model arrives.',
          'The [Elinchrom grid kit](/shop/lighting-studio/elinchrom-21cm-grid-kit/) has 12, 20 and 30 degree grids. If your Elinchrom Deep Octa is worn, we list a [reflective cloth](/shop/lighting-studio/elinchrom-reflective-cloth-deep-octa-100cm/) for the 100cm size.',
        ],
      },
    ],
    faq: [
      { q: 'Can I buy two Elinchrom ONE lights together?', a: 'Yes. The [dual kit](/shop/photography/elinchrom-one-off-camera-flash-dual-kit/) has two, and the [ONE case](/shop/cases-bags/elinchrom-one-case/) keeps one safe on the road.' },
      { q: 'Will it work with my camera?', a: 'You need a trigger made for your camera brand to get automatic exposure. Check which one is in the box, or [ask us](/contact/).' },
      { q: 'Is Elinchrom studio flash safe to use at home?', a: 'Yes, with care. Let a bulb cool before you touch it, keep leads out of the way and never look into the flash.' },
      { q: 'Can I fly with a battery flash?', a: 'Usually yes, as cabin baggage. Check the watt hours on the battery against your airline’s limits before you travel.' },
    ],
  },

  ev: {
    title: 'Electro-Voice Speakers: EVOLVE & EVERSE',
    description: 'Compare Electro-Voice speakers for bands, DJs and events: EVOLVE 30M, 50, 70 and 90 columns and the battery EVERSE 8. AUD inc. GST, local stock.',
    h1: 'Electro-Voice Speakers: Columns and Portable PA',
    intro: 'Electro-Voice speakers, or EV for short, are a common sight at gigs and events. We stock the EVOLVE column systems and the battery-powered EVERSE 8.',
    sections: [
      {
        heading: 'Which Electro-Voice speakers suit your gig?',
        paragraphs: [
          'Think about the crowd and the trip. For a busker, a class or a wedding ceremony, a small battery speaker is quick to carry and needs no power point. For a band or DJ in a hall, a column with a subwoofer gives fuller sound. For big rooms, choose a larger column, and get help to lift it.',
          'The [EVERSE 8](/shop/dj-live-sound/ev-electrovoice-ev-everse8-8in-portable-powered-speaker-black/) runs on a battery and also comes in [white](/shop/dj-live-sound/ev-electrovoice-ev-everse8-8in-portable-powered-speaker-white/). The [EVOLVE 30M](/shop/dj-live-sound/ev-electrovoice-ev-evolve-30m-portable-column-speaker-system/) is the smallest column.',
        ],
      },
      {
        heading: 'Why choose a column speaker?',
        paragraphs: [
          'A column is slim, so it looks tidy and does not block the view. It spreads sound evenly from side to side, so people at the edges hear well. The subwoofer sits on the floor and works as the stand. Set-up takes a few minutes. For very loud outdoor shows, normal speakers and extra subs may suit you better.',
          'EV column speakers go up in size and power. The [EVOLVE 70](/shop/dj-live-sound/ev-electrovoice-ev-evolve-70-portable-column-system-black/) and [EVOLVE 90](/shop/dj-live-sound/ev-electrovoice-ev-evolve-90-portable-column-system-black/) are the large systems for halls and bigger crowds.',
        ],
      },
      {
        heading: 'What does the M in the name mean?',
        paragraphs: [
          'Models with an M have a mixer inside. You can plug in microphones, a guitar and a phone, then change the levels and effects from an app. That is a big help for solo acts and duos. If you already own a good mixer, you can save money with the simpler model.',
          'Compare the [EVOLVE 50](/shop/dj-live-sound/ev-electrovoice-ev-evolve-50-portable-column-speaker-system-w-pole-carry-bag/) with the [EVOLVE 50M](/shop/dj-live-sound/ev-electrovoice-ev-evolve-50m-portable-column-pa-system/). Each EV 50 column speaker works as a portable column PA system for a small band.',
        ],
      },
    ],
    faq: [
      { q: 'Is one EV portable PA system enough?', a: 'One column is fine for a small room, a solo act or speeches. Use two for stereo music or a wide room.' },
      { q: 'Do Electro-Voice speakers need a separate amplifier?', a: 'No. Every Electro Voice column speaker here has the amplifier inside. Plug in the power, connect your sound and turn the volume up slowly.' },
      { q: 'Can I leave a column PA speaker system outside?', a: 'Not in the rain. Put it on firm, level ground, keep it dry and take it down in strong wind.' },
      { q: 'Do you deliver Electro-Voice speakers for free?', a: 'Yes. Every model here costs more than $500 AUD, so delivery is free within Australia. See [shipping](/shipping/).' },
    ],
  },

  'gravity-stands': {
    title: 'Gravity Stands for Keys, Monitors & Laptops',
    description: 'Shop Gravity Stands for keyboards, studio monitors and laptops, with X-frame, table and 4-tier options. AUD inc. GST, Australian stock.',
    h1: 'Gravity Stands for Keyboards and Studio Monitors',
    intro: 'Gravity Stands hold keyboards, speakers and laptops safely on stage and in the studio. The range is strong, simple to set up and quick to pack away.',
    sections: [
      {
        heading: 'Which Gravity Stands suit your keyboard?',
        paragraphs: [
          'Weigh the keyboard first, then check the limit of the stand. An X-shaped stand is light, folds flat and suits most stage keyboards. A double X is steadier for longer or heavier models. A table-style stand gives your knees more room and wobbles the least, so it is the best choice for a heavy stage piano.',
          'The [KSX1](/shop/keys-synths/gravity-ksx1-single-keyboard-stand-x-frame-w-varifoot/) holds up to 55kg, and the [KSX2](/shop/keys-synths/gravity-ksx2-double-braced-keyboard-stand-x-frame-w-varifoot/) holds up to 65kg. The [table-style Gravity keyboard stand](/shop/keys-synths/gravity-ksts01b-height-adjustable-keyboard-stand-table-w-varifoot/) is for heavier gear.',
        ],
      },
      {
        heading: 'How should you place studio monitors?',
        paragraphs: [
          'Put each speaker at the height of your ears and the same distance from your head as the other one. Keep them away from the wall if you can. A stand lifts the speaker off the desk, so the desk shakes less and the bass sounds clearer. Small changes matter, so move them a little and listen again.',
          'On a desk, compare the [SP3102](/shop/music-audio/gravity-sp3102-table-top-adjustable-studio-monitor-stand-single/) with the [clamp model](/shop/music-audio/gravity-gsp3102tm-adjustable-monitor-stand-w-table-clamp-single/). The [SP3202](/shop/music-audio/gravity-sp3202-height-adjustable-studio-monitor-speaker-stand-single/) is a Gravity studio monitor stand for the floor.',
        ],
      },
      {
        heading: 'Can one stand hold several keyboards?',
        paragraphs: [
          'Yes. You can add a second tier to a normal stand, or buy a stand made for many levels. Put the heaviest keyboard at the bottom and tie the cables to the frame. Leave enough space between levels to reach the knobs. Check the limit for each level, not just the total for the stand.',
          'The [KSX2T](/shop/keys-synths/gravity-ksx2t-tilting-tier-for-gravity-gksx-keyboard-stands/) adds a second level to KSX keyboard stands. The [4 tier keyboard stand](/shop/keys-synths/gravity-gksmks01b-4-tier-keyboard-stand/) suits a full synth setup.',
        ],
      },
    ],
    faq: [
      { q: 'Are Gravity speaker stands sold as a pair?', a: 'The studio monitor stands here are sold one at a time, so order two for a stereo pair.' },
      { q: 'Is there a Gravity laptop stand?', a: 'Yes. The [LTST 01](/shop/music-audio/gravity-gltst01-laptop-stand-w-adjustable-hold/) adjusts to hold a laptop on stage or in the studio. Another model with a flat steel base comes in [black](/shop/music-audio/gravity-stands-universal-laptop-stand-with-adjustable-holding-pins-and-steel-bas/) or [white](/shop/music-audio/gravity-stands-universal-laptop-stand-with-adjustable-holding-pins-and-steel-bas-2/).' },
      { q: 'Will a studio monitor stand desk clamp damage the surface?', a: 'Use the pads, and do the clamp up firmly but not too tight. Check that your desk is thick enough for the clamp.' },
      { q: 'Why do Gravity Stands wobble on some floors?', a: 'The floor may be uneven. Turn the adjustable foot until every leg touches the ground, then tighten all the locks.' },
    ],
  },

  hdfury: {
    title: 'HDFury HDMI Fixers, eARC & Matrix Boxes',
    description: 'Compare HDFury boxes for home theatre: Arcana 2 eARC, VRRooM, Diva, Vertex2, Integral 2, X4 and Dr. HDMI. AUD inc. GST, Australian stock.',
    h1: 'HDFury HDMI Boxes for Home Theatre',
    intro: 'HDFury makes small boxes that solve HDMI problems. They help when a TV, projector, soundbar and player do not agree on picture or sound.',
    sections: [
      {
        heading: 'Which HDFury box do you need?',
        paragraphs: [
          'Write down the problem before you shop. If there is no picture or it drops out, a small EDID box may fix it. If the TV will not pass full sound to your amplifier, you need an eARC adapter. If you have many players and two screens, you need a matrix. Buy for the problem, not the feature list.',
          'For picture faults, see the [Dr. HDMI 4K](/shop/audio-visual/hdfury-dr-hdmi-4k-18gbps-edid-manager/) or the [HDFury Dr HDMI 8K](/shop/audio-visual/hdfury-dr-hdmi-8k-2-1-edid-manager/). For sound, see the [HDFury Arcana 2](/shop/audio-visual/hdfury-8k-arcana-2-earc-adapter/).',
        ],
      },
      {
        heading: 'What is EDID and why does it matter?',
        paragraphs: [
          'EDID is a short note that a screen sends to a player. It says which picture sizes and sound types the screen can use. If the note is wrong or gets lost, you may see a black screen, the wrong colours or plain stereo. An EDID box sends a correct note each time, so the player knows what to do.',
          'The [HDFury Integral 2](/shop/audio-visual/hdfury-integral-2-4k60-4-4-4-600mhz-18gbps-hdmi2-0b-smart-converter/) adds EDID and HDR control to a 4K system. The [HDFury Vertex2](/shop/audio-visual/hdfury-vertex2-4k-uhd-hdr-splitter-switcher-and-scaler/) can also split, switch and scale.',
        ],
      },
      {
        heading: 'Do you need a 40Gbps model?',
        paragraphs: [
          'You need one if you play games in 4K at 120 frames a second, or own a new console and a TV that supports it. For films and most streaming, an 18Gbps box is enough, because those play at lower frame rates. Every part in the chain must support the speed, and that includes each cable.',
          'The [HDFury VRRooM](/shop/audio-visual/hdfury-8k-vrroom-40gbps/) is the 40Gbps switcher. For 18Gbps systems with two screens, the [HDFury Diva](/shop/audio-visual/hdfury-4k-diva-18gbps/) is a 4x2 matrix.',
        ],
      },
    ],
    faq: [
      { q: 'Can I connect a new player to an old projector?', a: 'Often, yes. The [X4](/shop/audio-visual/hdfury-x4-hdmi-to-rgb-yuv-dvi-hdmi-converter-with-scaler-firmware/) changes HDMI to older RGB, YUV or DVI signals.' },
      { q: 'Is HDFury hard to set up?', a: 'Simple boxes use a switch or two. The larger ones have many settings, so allow an evening and change one thing at a time.' },
      { q: 'What is the difference between Vertex and Vertex2?', a: 'The Vertex2 is the later model with better processing. Compare both pages before you pick, and match the version to your sound system.' },
      { q: 'Do you give advice on HDFury Australia-wide?', a: 'Yes. [Send us](/contact/) a list of your TV, amplifier and players, and tell us what goes wrong.' },
    ],
  },

  'hughes-and-kettner': {
    title: 'Hughes and Kettner Guitar Amps & Red Box',
    description: 'Shop Hughes and Kettner guitar amps: GrandMeister 40 Deluxe, Black Spirit 200 Floor and AmpMan, plus Red Box 5. AUD inc. GST, Australian stock.',
    h1: 'Hughes and Kettner Guitar Amps',
    intro: 'Hughes and Kettner is a German brand known for guitar amps with a blue glow. We stock a tube head, two floor amps, a small cabinet and useful extras.',
    sections: [
      {
        heading: 'Which Hughes and Kettner amp suits you?',
        paragraphs: [
          'Decide how much you want to carry. A tube head and cabinet give you the classic feel, but they are heavy. A floor amp fits in a backpack and still drives a cabinet. If you change sounds many times in a set, choose one that stores presets. If you use only two sounds, a simple amp is enough.',
          'The [GrandMeister 40 Deluxe](/shop/amps-effects/hughes-and-kettner-grandmeister-40-deluxe-guitar-amp-head/) is an all-tube head that saves your settings. The [Black Spirit 200 Floor](/shop/amps-effects/hughes-and-kettner-black-spirit-200-floor-effects-amplifier-unit/) puts an amp and effects in one floor unit.',
        ],
      },
      {
        heading: 'Can a pedal-size amp be loud enough?',
        paragraphs: [
          'Yes, for most practice rooms and small gigs. A 50 watt power amp in a pedal can drive a normal guitar cabinet. For larger stages, the sound engineer will put you through the PA anyway. Check the ohms on your cabinet before you plug in, because the wrong match can damage the amp.',
          'The [AmpMan Modern](/shop/amps-effects/hughes-and-kettner-ampman-modern-50w-power-amp-floor-unit/) is a Hughes & Kettner guitar amp with two channels and 50 watts. The [1x10 TubeMeister cabinet](/shop/amps-effects/hughes-and-kettner-tubemeister-1x10in-speaker-cabinet/) is a small Hughes and Kettner cab that suits it.',
        ],
      },
      {
        heading: 'What does the Red Box do?',
        paragraphs: [
          'It lets you send your amp to a mixer without a microphone. The box copies the sound of a guitar cabinet, so the crowd hears a natural tone. The sound is also the same each night. It is handy for recording at home too. A tube amp still needs a cabinet or a load connected.',
          'The [Red Box 5](/shop/amps-effects/hughes-and-kettner-red-box-5-guitar-cabinet-emulator/) has switches for cabinet size and for a modern or vintage sound, so you can match it to your music.',
        ],
      },
    ],
    faq: [
      { q: 'Can I run a tube head without a speaker?', a: 'Not unless the maker says you can. A tube amp needs a cabinet or a load, or it can be damaged. Check the instructions first.' },
      { q: 'What is the Hughes & Kettner FS-1?', a: 'The [FS-1](/shop/amps-effects/hughes-and-kettner-fs-1-foot-switch/) is a single foot switch with a light. It turns one function on and off, such as a channel or boost.' },
      { q: 'Do you have covers and bags for Hughes & Kettner amplifiers?', a: 'Yes, for the Hughes & Kettner Black Spirit 200. We list a [bag for the head](/shop/amps-effects/hughes-and-kettner-soft-bag-for-black-spirit-200-amp-head/), a [combo cover](/shop/amps-effects/hughes-and-kettner-softcover-for-black-spirit-200-combo/) and a [rack kit](/shop/amps-effects/hughes-and-kettner-rm-bs-rack-mount-kit/).' },
      { q: 'Is the Hughes & Kettner AmpMan covered by warranty?', a: 'Yes. Hughes and Kettner gear from us is genuine Australian stock with a local warranty. See [returns](/returns/) for faults.' },
    ],
  },

  meris: {
    title: 'Meris Pedals: Reverb, Delay & Synth',
    description: 'Compare Meris pedals: MercuryX and Mercury7 reverb, LVX and Polymoon delay, Enzo synth, Hedra pitch and Ottobit. AUD inc. GST, Australian stock.',
    h1: 'Meris Reverb, Delay and Synth Pedals',
    intro: 'Meris makes creative effects pedals for guitar, keys and studio use. The range covers big reverbs, moving delays, synth sounds and lo-fi textures.',
    sections: [
      {
        heading: 'Which Meris pedal should you try first?',
        paragraphs: [
          'Think about the sound you miss most. For wide, slow music, start with a reverb. For rhythm and movement, start with a delay. If you want your guitar to sound like a keyboard, choose a synth pedal. If you like old game sounds and broken tones, choose a lo-fi pedal. One good pedal is enough to begin with.',
          'The [Meris Mercury 7](/shop/amps-effects/meris-mercury7-off-world-ambient-reverb-pedal/) is a reverb for large, dreamy spaces. The [Meris Polymoon](/shop/amps-effects/meris-polymoon-super-modulated-delay-pedal/) is a delay with plenty of movement.',
        ],
      },
      {
        heading: 'What do the X models add?',
        paragraphs: [
          'The X models are the larger, newer pedals. They have a screen and let you build a sound from separate blocks, so you can shape far more of it. They also store many sounds. The smaller pedals are simpler, cost less and take up less room on a board. If you dislike menus, the smaller ones may suit you better.',
          'Compare the [Meris Mercury X](/shop/amps-effects/meris-mercuryx-modular-reverb-system-pedal/) for reverb, the [LVX](/shop/amps-effects/meris-lvx-modular-delay-system/) for delay and the [Meris Enzo X](/shop/amps-effects/meris-enzo-x-multi-voice-instrument-synthesizer-pedal/) for synth sounds. The [Ottobit X](/shop/amps-effects/meris-ottobit-x-modular-80s-texture-engine-black/) is for lo-fi textures.',
        ],
      },
      {
        heading: 'Where should these pedals go in your chain?',
        paragraphs: [
          'Put pitch and synth pedals near the start, because they track a clean note best. Put delay and reverb near the end, so the echoes stay clear. If your amp makes the distortion, try delay and reverb in the effects loop. Then swap the order and listen, because some of the best sounds come from breaking the rules.',
          'The [Meris Hedra](/shop/amps-effects/meris-hedra-3-voice-rhythmic-pitch-shifter-pedal/) adds three pitch voices in time with your playing. The [Meris Enzo](/shop/amps-effects/meris-enzo-multi-voice-instrument-synthesizer-pedal/) follows a normal guitar pickup, so you need no special parts.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use Meris pedals with a synth?', a: 'Yes. Many keyboard players do. Start with the volume low, because a synth is often louder than a guitar.' },
      { q: 'What power supply do I need?', a: 'Use an isolated 9V supply with enough current for each pedal. Check the figure on the pedal or in its manual before you plug in.' },
      { q: 'What is the Ottobit Jr.?', a: 'The [Ottobit Jr.](/shop/amps-effects/meris-ottobit-jr-arcade-effect-pedal/) makes crushed, stuttering sounds inspired by old game consoles.' },
      { q: 'Can I pay for a pedal over time?', a: 'Yes, on eligible orders. See our [financing](/financing/) page for the options and terms.' },
    ],
  },

  modal: {
    title: 'Modal Wavetable Synthesizer & Synth Range',
    description: 'Find a Modal wavetable synthesizer or virtual analogue synth: ARGON8, COBALT8, CARBON8 and portable models. AUD inc. GST, Australian stock.',
    h1: 'Modal Wavetable Synthesizer and Analogue-Style Range',
    intro: 'Looking for a wavetable synthesizer with real knobs? Modal Electronics makes the ARGON8 range, along with warmer analogue-style synths and small portable ones.',
    sections: [
      {
        heading: 'Which Modal wavetable synthesizer should you buy?',
        paragraphs: [
          'All ARGON8 models share the same sound, so choose by the keys. If you have a keyboard already, buy the desktop module. If you want one tidy instrument, choose 37 keys. If you play with two hands or perform piano parts, choose 61 keys. Try to leave room for your laptop and headphones as well.',
          'The [ARGON8M](/shop/keys-synths/modal-argon8m-compact-desktop-synth-module/) is the desktop version. The [ARGON8](/shop/keys-synths/modal-argon8-37-key-8-voice-wavetable-synthesizer/) has 37 keys and the [ARGON8X](/shop/keys-synths/modal-argon8x-61-key-8-voice-wavetable-synthesizer/) has 61.',
        ],
      },
      {
        heading: 'How is the COBALT8 different?',
        paragraphs: [
          'The COBALT8 copies the way older analogue synths work. It sounds warm and round, so it suits bass, brass and soft pads. The ARGON8 sounds brighter and changes more as a note plays. Both can play eight notes at once. If your music leans on classic sounds, begin with the COBALT8 and add a stranger synth later.',
          'If you love analogue synths, compare the [COBALT8](/shop/keys-synths/modal-cobalt8-8-voice-extended-virtual-analogue-synthesiser/), the [COBALT8M module](/shop/keys-synths/modal-cobalt-8m-virtual-analogue-synthesiser-module/) and the [COBALT8X](/shop/keys-synths/modal-cobalt-8x-61-key-virtual-analogue-synthesiser/) with 61 keys.',
        ],
      },
      {
        heading: 'Is there a small model for travel?',
        paragraphs: [
          'Yes. A small synth is easy to carry to a friend’s house or use on the couch. Check how it is powered before you plan a trip, because some need a USB power bank. Small keys take some practice if you are used to a piano. Pack headphones too, so you can play anywhere without bothering people.',
          'The [COBALT5S](/shop/keys-synths/modal-cobalt5s-portable-synthesizer/) is the portable synth in the range. It is also the lowest-priced one we list, so it makes a good first portable synthesizer.',
        ],
      },
    ],
    faq: [
      { q: 'What does a wavetable synthesizer do?', a: 'It moves through a row of different wave shapes while a note plays. That makes the sound change over time instead of staying the same.' },
      { q: 'Which Modal synthesizer keyboard is the most experimental?', a: 'The [CARBON8](/shop/keys-synths/modal-carbon-8-8-voice-advanced-experimental-synth-w-37-keys/). The maker says its sound engine is twice as complex as the older ones.' },
      { q: 'Do these keyboard synthesizers have speakers?', a: 'No. Plan to use headphones, studio speakers or an audio interface. Turn the level down before you switch on.' },
      { q: 'What is the Element One?', a: 'The [Element One](/shop/keys-synths/modal-element-one-8-voice-virtual-analog-synth/) is an eight-voice synth made for hands-on playing. [Ask us](/contact/) if you want help comparing it.' },
    ],
  },

  'opus-percussion': {
    title: 'OPUS Percussion Drums, Kalimbas & Gongs',
    description: 'Shop OPUS Percussion tongue drums, a handpan, kalimbas, a darbuka, gong, chimes and a xylophone for home or school. AUD inc. GST, local stock.',
    h1: 'OPUS Percussion Hand Drums and Kalimbas',
    intro: 'OPUS Percussion makes friendly instruments that most people can enjoy on the first day. They suit homes, classrooms, music therapy and quiet play.',
    sections: [
      {
        heading: 'Which OPUS Percussion instrument is easiest to learn?',
        paragraphs: [
          'Start with a tongue drum or a kalimba. Their notes are chosen to sound good together, so it is hard to play a wrong one. You need no lessons. A kalimba fits in your hands and is quiet. A tongue drum is louder and rings for longer, so it suits a group or a calm room.',
          'The [10 inch OPUS Percussion tongue drum](/shop/drums-percussion/opus-percussion-10in-metal-11-note-tongue-drum-chestnut/) has 11 notes, and the [12 inch set](/shop/drums-percussion/opus-percussion-12in-metal-11-note-lotus-tongue-drum-w-mallets-and-carry-bag/) comes with mallets and a bag. Kalimbas come in [koa](/shop/drums-percussion/opus-percussion-17-key-box-kalimba-koa-natural-gloss/) and [curly maple](/shop/drums-percussion/opus-percussion-17-key-box-kalimba-curly-maple-sunburst/).',
        ],
      },
      {
        heading: 'How is a handpan different from a tongue drum?',
        paragraphs: [
          'A tongue drum has slots cut in the metal, and each strip is a note. A handpan has round dents hammered by hand, so it has a richer sound and costs much more. You play a handpan with your fingers only, never with hard sticks. Keep both dry, wipe off sweat, and store them away from heat.',
          'The [20 inch handpan](/shop/drums-percussion/opus-percussion-20in-metal-9-note-handpan-drum-w-bag-d-minor-scale/) has nine notes in D minor and comes with a bag.',
        ],
      },
      {
        heading: 'What suits a school or a band?',
        paragraphs: [
          'For rhythm, a hand drum is loud, simple and easy to share. For tunes, a xylophone helps students see how notes step up and down. For special moments, a gong or a set of chimes adds drama with one gentle tap. Label the mallets and keep them with each instrument, because they are the first thing to go missing.',
          'See the [darbuka](/shop/drums-percussion/opus-percussion-8in-aluminium-darbuka-15-5in-tall/) for rhythm and the [32-note xylophone](/shop/drums-percussion/opus-percussion-32-note-rosewood-bar-xylophone-with-mallets-stand-and-bag/) for tunes. For effects, there is a [12 inch gong](/shop/drums-percussion/opus-percussion-12in-gong-w-stand-and-mallet/) and a [20 bar chime set](/shop/drums-percussion/opus-percussion-20-bar-chime-set-on-wooden-frame-stand-w-mallet/).',
        ],
      },
    ],
    faq: [
      { q: 'Do you stock an OPUS Percussion cajon?', a: 'We do not list one from this brand right now. [Ask us](/contact/), and we can suggest a cajon from another maker.' },
      { q: 'Are darbuka drums hard to play?', a: 'The first two sounds, a low one in the middle and a sharp one on the edge, take minutes to learn. Fast finger rolls take months.' },
      { q: 'Is a percussion hand drum too loud for a flat?', a: 'It can be. Play softly with your fingertips, or choose a kalimba, which is much quieter.' },
      { q: 'Can I return an instrument if it is a gift?', a: 'Keep it unused and in its box, then follow the steps on our [returns](/returns/) page.' },
    ],
  },

  polyend: {
    title: 'Polyend Tracker, Drums, Synth & Pedals',
    description: 'Compare Polyend gear: Tracker+ and Tracker Mini, Drums, Synth and the Step, Loop, Mess and Press pedals. AUD inc. GST, Australian stock.',
    h1: 'Polyend Music Machines and Pedals',
    intro: 'Polyend is a Polish maker of music machines that work without a computer. We stock its trackers, drum machine and synth, plus four pedals for guitar and studio.',
    sections: [
      {
        heading: 'Which Polyend machine should you start with?',
        paragraphs: [
          'If you want to make whole songs in one box, start with a tracker. It handles samples, drums and tunes in a list that runs down the screen. If you mainly need beats, choose a drum machine. If you have beats already and want chords and leads, choose the synth. Watch a short video of each one before you decide.',
          'The [Polyend Tracker+](/shop/keys-synths/polyend-tracker-standalone-audio-workstation/) is the desktop model. The smaller Polyend Mini is the [Tracker Mini](/shop/keys-synths/polyend-tracker-mini-portable-audio-workstation/), which you hold in two hands. The [Synth](/shop/keys-synths/polyend-synth-multi-engine-polyphonic-synthesizer/) plays three sound engines at once.',
        ],
      },
      {
        heading: 'What makes the Drums machine special?',
        paragraphs: [
          'It mixes real analogue drum voices with digital sounds and samples. That gives you deep, warm kicks and crisp, modern hats in the same pattern. You have a knob for most jobs, so you can change the beat while it plays. It costs far more than a simple drum box, so it is best for studios and live acts.',
          'Polyend Drums comes in [black](/shop/keys-synths/polyend-drums-hybrid-analog-digital-drum-machine-black/) or [silver](/shop/keys-synths/polyend-drums-hybrid-analog-digital-drum-machine-silver/). Only the colour is different.',
        ],
      },
      {
        heading: 'Do the pedals work with a guitar?',
        paragraphs: [
          'Yes. They have the size and sockets of normal pedals, so they fit on a board. One gives you a drummer, one records loops, one chops and twists your sound in steps, and one evens out your volume. They also work with synths. Give each one its own power outlet to keep noise down.',
          'For a pedal-size Polyend drum machine, see [Step](/shop/keys-synths/polyend-step-pedal-format-drum-machine/). The [Polyend Loop](/shop/amps-effects/polyend-loop-8-track-performance-looper/) has eight tracks, and [Mess](/shop/amps-effects/polyend-mess-multi-effect-step-sequencer/) is the wildest Polyend guitar pedal. The [Polyend compressor](/shop/amps-effects/polyend-press-analog-stereo-compressor/) is called Press.',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a computer to use Polyend gear?', a: 'No. Each machine works by itself. A computer is still handy for backing up songs and installing updates.' },
      { q: 'What is a tracker?', a: 'It is a way to write music in a list. Each line is a step in time, and the notes scroll past as the song plays.' },
      { q: 'Is a tracker hard for beginners?', a: 'It looks strange for a day or two. Learn how to place a note, copy a pattern and change a sample, and the rest will follow.' },
      { q: 'Is delivery free on Polyend gear?', a: 'Yes. Everything listed here costs more than $500 AUD, so delivery in Australia is free. See [shipping](/shipping/).' },
    ],
  },

  radial: {
    title: 'Radial DI Boxes, Load Boxes & Preamps',
    description: 'Choose a Radial DI box, load box, reamper, acoustic preamp or keyboard mixer for stage and studio. AUD inc. GST, genuine Australian stock.',
    h1: 'Radial DI Boxes and Stage Tools',
    intro: 'A Radial DI box sends your instrument to the mixer with a clean, strong signal. Radial Engineering is a Canadian brand that many stage crews trust.',
    sections: [
      {
        heading: 'Which Radial DI do you need?',
        paragraphs: [
          'Look at what you will plug in. For a guitar amp, use a DI that sits between the amp and the speaker, so the crowd hears the real amp tone. For a pedalboard with no amp, use a DI that copies the sound of a speaker cabinet. For recording, a studio DI gives you more ways to shape the tone.',
          'The [JDX 48](/shop/amps-effects/radial-jdx-48-amplifier-direct-box/) is the Radial direct box for amps. The [JDX Direct-Drive](/shop/amps-effects/radial-tonebone-jdx-direct-drive-amp-simulator-di/) suits a pedalboard, and the [HDI](/shop/music-audio/radial-hdi-high-definition-studio-grade-direct-box-di/) is the studio model.',
        ],
      },
      {
        heading: 'What is a load box for?',
        paragraphs: [
          'A load box lets you turn up a tube amp without shaking the house. It takes the place of a speaker, or it reduces the power that reaches one. You can then record the amp in silence or play at a sensible level. Match the ohms of the amp and box exactly, because a mismatch can damage the amp.',
          'The [Headload Prodigy](/shop/amps-effects/radial-headload-prodigy-load-box-di-attenuator/) is a load box, a DI and a volume reducer in one. To share one cabinet between two amps, see the [Headbone VT](/shop/amps-effects/radial-headbone-vt-guitar-amp-head-switcher/).',
        ],
      },
      {
        heading: 'What helps acoustic and keyboard players?',
        paragraphs: [
          'Acoustic players need control over tone and feedback, because a hollow guitar can howl on a loud stage. A preamp with an EQ and a notch filter solves most of that. Keyboard players with two or three instruments need a small mixer at their feet. It saves space and sends one tidy signal to the sound desk.',
          'The [PZ-Pre](/shop/music-audio/radial-pz-pre-acoustic-instrument-preamp/) is an acoustic guitar preamp with an EQ and feedback control. The [Key-Largo](/shop/dj-live-sound/radial-key-largo-keyboard-mixer-and-performance-pedal/) mixes three keyboards and a laptop.',
        ],
      },
    ],
    faq: [
      { q: 'Is a Radial DI box active or passive?', a: 'It depends on the model. Some need power and some do not. Check the product page, and make sure your mixer can supply phantom power if it is needed.' },
      { q: 'What does the Reamp do?', a: 'The [Reamp JCR](/shop/music-audio/radial-reamp-jcr-studio-reamper/) plays a recorded track back through a real amp, so you can change the tone later.' },
      { q: 'Can I use an acoustic preamplifier for a violin?', a: 'Yes, if the violin has a pickup. Start with the tone controls flat and turn the volume up slowly.' },
      { q: 'Is there a Radial Engineering DI for summing mixes?', a: 'That is a different tool. The [Space Heater](/shop/music-audio/radial-space-heater-analog-summing-mixer/) is an eight-channel tube mixer. [Ask us](/contact/) if you need advice on a Radial DI for your studio.' },
    ],
  },

  'seymour-duncan': {
    title: 'Seymour Duncan PowerStage Amps & Pedals',
    description: 'Compare Seymour Duncan PowerStage power amps for guitar and bass, plus overdrive, distortion, delay and boost pedals. AUD inc. GST, local stock.',
    h1: 'Seymour Duncan PowerStage Amps and Pedals',
    intro: 'A Seymour Duncan PowerStage is a small, light power amp that drives a real speaker cabinet from your pedalboard. We also stock the brand’s guitar and bass pedals.',
    sections: [
      {
        heading: 'Which Seymour Duncan PowerStage is right for you?',
        paragraphs: [
          'Think about how loud you play and how much you carry. A 200 watt model fits on a pedalboard and suits rehearsals and most small gigs. A 700 watt model stays cleaner at high volume, so it suits loud bands and large stages. If your pedals run in stereo, choose the stereo model and use two cabinets.',
          'Compare the [PowerStage 200](/shop/amps-effects/seymour-duncan-powerstage-200-pedalboard-guitar-amplifier/), the [Seymour Duncan 700](/shop/amps-effects/seymour-duncan-powerstage-700-amplifier/) and the [PowerStage 100 Stereo](/shop/amps-effects/seymour-duncan-powerstage-100-stereo-pedalboard-amplifier/).',
        ],
      },
      {
        heading: 'Do you still need a preamp?',
        paragraphs: [
          'Yes, something must shape your tone first. That can be a modeller, a preamp pedal or a drive pedal. The power amp then makes it loud enough for a cabinet. If your modeller has a cabinet effect, turn it off for the speaker and leave it on for the PA. Always connect the cabinet before you switch on.',
          'A Seymour Duncan power amp works well with floor modellers. Bass players can choose the [PowerStage 700 Bass](/shop/amps-effects/seymour-duncan-powerstage-700-bass-amp-head/), a light Seymour Duncan bass amp.',
        ],
      },
      {
        heading: 'Which pedals does the brand make?',
        paragraphs: [
          'There is a pedal for each step in your chain. A compressor evens out your notes. A booster pushes your amp a little harder. An overdrive adds warm grit, and a distortion goes all the way to metal. A delay adds echoes at the end. If you own none of these, start with overdrive, because you will use it most.',
          'The [Seymour Duncan 805 overdrive](/shop/amps-effects/seymour-duncan-805-overdrive-pedal/) goes from mild to heavy. For high gain, the [Diamondhead](/shop/amps-effects/seymour-duncan-diamondhead-multistage-distortion-boost-pedal/) is the Seymour Duncan distortion and boost in one box. The [Vapor Trail Deluxe](/shop/amps-effects/seymour-duncan-vapor-trail-deluxe-analog-delay-pedal/) is an analogue delay.',
        ],
      },
    ],
    faq: [
      { q: 'Do you sell Seymour Duncan pickups?', a: 'This page lists amps and pedals. [Ask us](/contact/) about a pickup by name, and we will check if we can get it.' },
      { q: 'Can I use a Seymour Duncan PowerStage without a cabinet?', a: 'Some models have a headphone or line output. Check the product page, and never connect a speaker output to a mixer.' },
      { q: 'Is there a Seymour Duncan bass compressor?', a: 'Yes. The [Studio Bass](/shop/amps-effects/seymour-duncan-studio-bass-compressor-pedal/) keeps low notes even without making them dull.' },
      { q: 'What does the Pickup Booster Mini do?', a: 'The [Pickup Booster Mini](/shop/amps-effects/seymour-duncan-pickup-booster-mini-pedal/) adds clean volume and has a switch that changes how your pickups sound.' },
    ],
  },

  teradek: {
    title: 'Teradek Wireless Video & Bolt 6 Range',
    description: 'Compare Teradek Bolt 6 wireless video kits and receivers for film sets, from 750 to 5,000 feet, plus SDI cables. AUD inc. GST, Australian stock.',
    h1: 'Teradek Wireless Video for Film Sets',
    intro: 'Teradek sends a live camera picture to monitors around a film set without cables. Our range is built on the Bolt 6, with kits, extra receivers and short SDI cables.',
    sections: [
      {
        heading: 'Which Teradek kit do you need?',
        paragraphs: [
          'Start with distance and format. The number in the name is the range in feet with a clear view, so walls reduce it. If you shoot for the web and TV, a light kit is enough. If you need 4K at 60 frames a second, look for a 12G model. Buy a little more range than you think you need.',
          'The [Bolt 6 LT 750](/shop/video/teradek-bolt-6-lt-750/) is the simplest full kit. This Teradek 750 LT set covers most small sets. The [XT 750 12G Deluxe](/shop/video/teradek-bolt-6-xt-750-12g-tx-rx-deluxe-set-v-mount/) handles Teradek 4K video at up to 60 frames a second.',
        ],
      },
      {
        heading: 'Can you add more receivers?',
        paragraphs: [
          'Yes. One transmitter can feed several receivers, so the director, focus puller and client can each have a screen. The receiver must belong to the same family as the transmitter. Check this before you order, because older units may not talk to newer ones. Pair everything at base, and label each unit with tape.',
          'For Teradek 750 kits, there is a [spare receiver](/shop/video/teradek-bolt-6-lt-750-3g-sdi-hdmi-receiver-with-internal-antennas/). For longer range, see the [LT 1500](/shop/video/teradek-bolt-6-lt-1500-3g-sdi-hdmi-wireless-receiver/) and the [LT MAX](/shop/video/teradek-bolt-6-lt-max-3g-sdi-hdmi-wireless-receiver/).',
        ],
      },
      {
        heading: 'How do you get a strong signal on set?',
        paragraphs: [
          'Keep a clear line between the two units and lift the receiver above people’s heads. Stay away from Wi-Fi routers and metal walls. Keep the antennas upright. A wireless video transmitter gets warm, so do not cover its vents. Always carry a long SDI cable too, because it will save the day when the radio band is crowded.',
          'A short coiled SDI cable keeps the camera tidy. The [CineCoil cable](/shop/cables-connectors/teradek-cinecoil-3g-hd-sd-sdi-cable-25cm/) is 25cm long, or about 10 inches, and it stretches when you need more.',
        ],
      },
    ],
    faq: [
      { q: 'Can I put a Bolt 6 Teradek receiver on a SmallHD monitor?', a: 'Yes. The [monitor module](/shop/video/teradek-bolt-6-monitor-module-1500-rx-gold-mount/) fits the back of the Cine 7, Indie 7 and 702 Touch, so your SmallHD Teradek setup is one piece.' },
      { q: 'Is there a delay with Teradek video?', a: 'It is less than one frame, so a focus puller can work from the picture without a problem.' },
      { q: 'What is the LEMO power cable for?', a: 'The [AC adapter cable](/shop/cables-connectors/teradek-2-pin-lemo-to-ac-adapter-cable-1-8m/) is a spare for the Bond, Link and Bond II.' },
      { q: 'Can you help me match a Teradek receiver?', a: 'Yes. [Send us](/contact/) the model name on your transmitter, and we will check it before you order.' },
    ],
  },

  thypoch: {
    title: 'Thypoch Lenses: Simera, Eureka & Cine',
    description: 'Compare Thypoch lenses for Leica M, Nikon Z and Sony E: Simera f/1.4, Eureka 50mm and Simera-C cine primes. AUD inc. GST, Australian stock.',
    h1: 'Thypoch Lenses for Photo and Cinema',
    intro: 'Thypoch makes manual focus lenses with a classic look and fast apertures. The range has three lines: Simera, Eureka and the Simera-C for film.',
    sections: [
      {
        heading: 'Which Thypoch lens should you choose?',
        paragraphs: [
          'Choose the focal length first. A 28mm is good for streets and travel. A 50mm sees much as your eye does, so it suits daily use. A 75mm is lovely for faces. A 21mm takes in whole rooms and wide views. Then check the mount, because the lens must fit your camera or work with an adapter you trust.',
          'The Thypoch Simera 28mm f/1.4 comes for [Nikon Z](/shop/photography/thypoch-simera-28mm-f-1-4-nikon-z-black/) or [Leica M](/shop/photography/thypoch-simera-28mm-f-1-4-type-ii-lens-leica-m-black/). The [Thypoch Simera 75mm](/shop/video/thypoch-simera-75mm-f-1-4-asph-lens-leica-m-black/) is the portrait choice, and the [21mm](/shop/photography/thypoch-simera-21mm-f-1-4-lens-leica-m-silver/) is the widest photo lens.',
        ],
      },
      {
        heading: 'Are manual focus lenses hard to use?',
        paragraphs: [
          'They take a week or two to learn. Turn on focus peaking, which outlines the sharp parts in colour, and zoom in to check. For street photos, set the lens to about three metres and a small aperture, so most things are sharp. You will miss some shots of fast children and pets, so keep an autofocus lens for those.',
          'Two Thypoch 50 mm lenses suit slow, careful work: the [Simera 50mm f/1.4](/shop/photography/thypoch-simera-50mm-f-1-4-leica-m-black/) and the vintage-style [Eureka 50mm f/2](/shop/photography/thypoch-eureka-50mm-f-2-lens-leica-m-brass/).',
        ],
      },
      {
        heading: 'What is the Simera-C line for?',
        paragraphs: [
          'It is for video. The rings turn smoothly and have teeth, so a follow focus can grip them. The lenses are small and close in size, which helps on a gimbal, and you can swap them quickly. The T number tells you how much light really gets through. If you only take photos, choose the normal Simera instead.',
          'Our Thypoch cinema lenses are the [21mm T1.5](/shop/video/thypoch-simera-c-21mm-t1-5-cine-lens-sony-e/) for Sony E and the [16mm T1.9](/shop/video/thypoch-simera-c-16mm-t1-9-cine-lens-leica-m/) for Leica M. A [hard case](/shop/cases-bags/thypoch-hard-case-for-4-or-5-simera-c-lenses-silver/) holds four or five.',
        ],
      },
    ],
    faq: [
      { q: 'Do Thypoch lenses have autofocus?', a: 'No, the ones we list here are all manual focus. Some cameras can still show focus help on the screen.' },
      { q: 'Can I use a Leica M lens on a Thypoch Sony setup?', a: 'Yes, with an M to E adapter. Buy a good one, because a loose adapter makes the edges soft.' },
      { q: 'Will the camera record the lens settings?', a: 'Usually not, as most of these lenses have no electronic contacts. Set the focal length in the camera menu for the stabiliser.' },
      { q: 'Can I return a Thypoch lens I do not like?', a: 'Read our [returns](/returns/) page first. Keep the box, the caps and all of the papers.' },
    ],
  },

  apogee: {
    title: 'Apogee Symphony Studio & Duet Interfaces',
    description: 'Compare Apogee Symphony Studio interfaces with the Duet 3, BOOM and Jam X for home and pro recording. AUD inc. GST, Australian stock.',
    h1: 'Apogee Symphony and Duet Audio Interfaces',
    intro: 'The Apogee Symphony Studio range is for serious mixing rooms, while the smaller Apogee units suit a home desk. All of them turn sound into clean digital audio.',
    sections: [
      {
        heading: 'Which Apogee Symphony Studio do you need?',
        paragraphs: [
          'Count your inputs and your speakers. If you record one or two people and mix in surround, choose more outputs. If you mix in stereo and use a few microphones, choose the middle model. If you record a full band, choose the one with the most inputs. Buying enough sockets now costs less than upgrading in a year.',
          'Compare the [2x12](/shop/music-audio/apogee-symphony-studio-2x12-interface/), the [8x8](/shop/music-audio/apogee-symphony-studio-8x8-interface/) and the [8x16](/shop/music-audio/apogee-symphony-studio-8x16-interface/). The first number is the inputs, and the second is the outputs.',
        ],
      },
      {
        heading: 'Which model suits a home desk?',
        paragraphs: [
          'Most people who record at home need only two inputs, one for a voice and one for a guitar. A small unit is easy to carry and gets its power from the computer. Look for a headphone socket with plenty of volume. Built-in effects are also useful, because you can hear a better sound while you record.',
          'The [Apogee Duet 3](/shop/music-audio/apogee-duet-3/) is the slim Apogee interface for travel. The [Apogee BOOM](/shop/music-audio/apogee-boom-2-x-2-usb-c-audio-interface-w-built-in-hardware-dsp-fx/) costs less and has effects built in.',
        ],
      },
      {
        heading: 'What if you only play guitar?',
        paragraphs: [
          'A one-input unit may be all you need. Plug in the guitar, connect it to your computer or tablet, and use an amp app for the tone. Look for a low delay setting, so you hear each note as you play it. If you may add a microphone later, spend a little more now and buy two inputs.',
          'The [Jam X](/shop/music-audio/apogee-jamx-guitar-interface/) is a guitar unit with a compressor inside. It works with bass and keyboards too.',
        ],
      },
    ],
    faq: [
      { q: 'Does the Apogee Duet interface work with Windows?', a: 'The Duet 3 works with macOS and PC. Check the maker’s list for your exact version before you buy.' },
      { q: 'What is Apogee Control?', a: 'The [Control](/shop/keys-synths/apogee-control-controller-for-element-and-ensemble-thunderbolt-interfaces/) is a desk remote with buttons and a knob. It is for Element, Ensemble Thunderbolt and Symphony I/O Mk II units.' },
      { q: 'Is an Apogee audio interface better than a cheap one?', a: 'You pay for cleaner sound and better headphone power. Good microphones and a quiet room will still make a bigger difference at first.' },
      { q: 'Do you ship Apogee Symphony units across Australia?', a: 'Yes. We send Apogee Australia-wide, and orders over $500 AUD go free. See [shipping](/shipping/).' },
    ],
  },

  azumi: {
    title: 'Azumi Altus Flute Range for Students',
    description: 'Choose an Azumi Altus flute by headjoint, footjoint and key style, with Z1, Z2 and Z3 models for growing players. AUD inc. GST, local stock.',
    h1: 'Azumi Altus Flute Range: Z1, Z2 and Z3',
    intro: 'An Azumi Altus flute is a step up for a student who has outgrown a first flute. The brand comes from Altus, a Japanese maker known for handmade flutes.',
    sections: [
      {
        heading: 'Which Azumi Altus flute should you choose?',
        paragraphs: [
          'The number tells you how much of the flute is silver. The Z1 has a silver lip plate and riser. The Z2 has a full silver headjoint, where most of the tone is made. The Z3 has a silver body and foot as well. More silver costs more and can give a deeper sound. Let the player try each.',
          'Compare the [Z1](/shop/brass-woodwind/azumi-az-z1e-intermediate-c-flute/), the [Z2](/shop/brass-woodwind/azumi-az-z2e-intermediate-flute-silver-plate-body-c-foot-split-e-offset-g-closed/) and the [Z3](/shop/brass-woodwind/azumi-az-z3rbeo-z3-series-flute-all-silver/). All are concert flute models in C.',
        ],
      },
      {
        heading: 'Do you want open or closed holes?',
        paragraphs: [
          'Closed holes are easier, because the pads cover the hole even if a finger is a little off. Open holes teach neat hand positions and let you bend notes, so teachers often like them for older students. You can fit small plugs in open holes and take them out one by one. Ask the teacher before you decide.',
          'For open holes, see the [Z1 open hole](/shop/brass-woodwind/azumi-az-z1reo-intermediate-flute-sterling-silver-lip-plate-riser-c-foot-split-e/) or the [Z2 open hole](/shop/brass-woodwind/azumi-az-z2reo-intermediate-flute-silver-plate-body-c-foot-split-e-offset-g-open/).',
        ],
      },
      {
        heading: 'What does a B foot add?',
        paragraphs: [
          'A B foot makes the flute a little longer and gives you one extra low note. Some advanced music needs it. It also adds weight, which a small player may feel in the right hand. A C foot is lighter and covers most school music. If the player plans to study music later, a B foot makes sense.',
          'B foot models include the [Z1](/shop/brass-woodwind/azumi-az-z1rbeo-intermediate-flute-sterling-silver-lip-plate-riser-b-foot-split/), the [Z2](/shop/brass-woodwind/azumi-az-z2rbeo-z2-series-flute-silver-headjoint/) and a [Z3 with a C sharp trill key](/shop/brass-woodwind/azumi-az-z3rbeo-c-intermediate-flute-sterling-silver-body-b-foot-split-e-offset/).',
        ],
      },
    ],
    faq: [
      { q: 'When is a student ready for an Azumi Altus flute?', a: 'Often after two or three years of lessons. A good sign is when the teacher says the first flute is holding the player back.' },
      { q: 'What is the flute price range here?', a: 'Our Azumi instruments run from about $2,000 to $4,700. You can spread the cost on eligible orders. See [financing](/financing/).' },
      { q: 'How do I care for a silver flute?', a: 'Dry the inside after each use and wipe off fingerprints with a soft cloth. Have a repairer check it once a year.' },
      { q: 'Do you have other flutes for sale?', a: 'Yes. If you need a beginner flute for sale, or a piccolo, [ask us](/contact/) and tell us the player’s age and level.' },
    ],
  },

  bose: {
    title: 'Bose PA System Range: L1, S1 & F1',
    description: 'Compare each Bose PA system: S1 Pro, L1 Pro8, Pro16 and Pro32 line arrays, F1 speakers and ToneMatch mixers. AUD inc. GST, Australian stock.',
    h1: 'Bose PA System and Mixer Range',
    intro: 'A Bose PA system is quick to set up and easy to carry. We stock the live sound range for singers, bands, DJs and events, not headphones or home speakers.',
    sections: [
      {
        heading: 'Which Bose PA system suits your event?',
        paragraphs: [
          'Count the people and think about power. For a small party, a class or street music, a battery speaker is the easy choice. For a solo act or a duo in a cafe or hall, a slim line array fills the room evenly. For a loud band or a DJ, choose a larger system with more bass.',
          'The [Bose S1 Pro speaker](/shop/dj-live-sound/bose-s1-pro-wireless-pa-system/) is the small one. The [L1 Pro8](/shop/dj-live-sound/bose-l1-pro8-portable-line-array-speaker-system/) is the most portable Bose L1, and the [L1 Pro16](/shop/dj-live-sound/bose-l1-pro16-portable-line-array-speaker-system/) adds more power.',
        ],
      },
      {
        heading: 'Why choose a line array?',
        paragraphs: [
          'A line array is a tall, thin column of small speakers. It spreads sound very wide, so people at the sides hear as well as those in front. The level also drops less as you walk back. You can often stand in front of it and hear yourself. Keep microphones a step away to avoid feedback.',
          'The [L1 Pro32](/shop/dj-live-sound/bose-l1-pro32-portable-line-array-speaker-system/) is the largest Bose L1 speaker, with 32 small drivers. It is sold here without a subwoofer, so plan to add one if you need deep bass.',
        ],
      },
      {
        heading: 'When are the F1 speakers a better fit?',
        paragraphs: [
          'Choose them when you need more punch, or when the crowd sits on steps or a slope. You can bend the front of the speaker to aim the sound up, down or straight ahead. They stand on a pole or on top of a matching subwoofer. They are heavier than the slim systems, so bring a trolley.',
          'The [Bose F1 812](/shop/dj-live-sound/bose-f1-model-812-powered-speaker/) has the flexible front. Add the [F1 subwoofer](/shop/dj-live-sound/bose-f1-powered-subwoofer/) for DJs and dance floors.',
        ],
      },
    ],
    faq: [
      { q: 'Is the Bose S1 a good Bose party speaker?', a: 'Yes, for small groups. It runs on a battery, takes a microphone and plays music from your phone.' },
      { q: 'Do I need a mixer?', a: 'Only if you have more sources than sockets. The [T4S](/shop/dj-live-sound/bose-t4s-tonematch-mixer/) has four channels and the [T8S](/shop/dj-live-sound/bose-t8s-tonematch-mixer/) has eight, both with effects.' },
      { q: 'Can I use Bose PA speakers outside?', a: 'Yes, in dry weather. Sound fades faster outdoors, so choose a larger Bose PA system than you would for a hall.' },
      { q: 'Do you sell Bose headphones?', a: 'This page covers live sound gear only. [Ask us](/contact/) if you are after something else from Bose.' },
    ],
  },

  cioks: {
    title: 'Cioks Power Supply Range for Pedalboards',
    description: 'Choose a Cioks power supply for your pedalboard: DC7 v2, SOL, expander kits, CRUX and link cables. AUD inc. GST, genuine Australian stock.',
    h1: 'Cioks Power Supply Range for Pedals',
    intro: 'A Cioks power supply gives each pedal its own clean, separate outlet. That cuts hum and noise. The units are thin, so they fit under most pedalboards.',
    sections: [
      {
        heading: 'Which Cioks power supply do you need?',
        paragraphs: [
          'Count your pedals, then add two for the future. Write down the voltage and current each pedal needs, which you will find near its power socket. Big digital pedals use much more current than a simple overdrive. Choose a supply with enough outlets, and one that can give your hungriest pedal what it needs with some to spare.',
          'The [Cioks SOL](/shop/amps-effects/cioks-sol-pedal-power-supply/) is for small boards. The [Cioks DC7 v2](/shop/amps-effects/cioks-dc7-v2-pedal-power-supply/) has seven outlets and suits a medium board.',
        ],
      },
      {
        heading: 'How do you add more outlets later?',
        paragraphs: [
          'You do not have to start again. Expander units plug in to the 24V socket on your main supply and add more outlets. That lets you spread the cost as your board grows. Check the total power as well as the number of outlets, because every expander shares what the main unit can give. Leave space for the plugs.',
          'The [Cioks 4](/shop/amps-effects/cioks-4-pedal-power-supply-expander-kit/) adds four outlets and the [Cioks 8](/shop/amps-effects/cioks-c8e-expander-kit-8-out-pedal-power-supply/) adds eight. The [Superpower bundle](/shop/amps-effects/cioks-superpower-dc7-v2-c8e-pedal-power-supply-bundle-ci-sp-bundle/) gives you 15 in total.',
        ],
      },
      {
        heading: 'Why does isolated power matter?',
        paragraphs: [
          'When pedals share one power line, noise from one can leak in to the others. You hear it as a hum or whine. Separate outlets stop this. They also let you set a different voltage for each pedal. Never give a pedal more volts than its label allows, because that can break it. More current than it needs is fine.',
          'For a large device such as the Quad Cortex, the [Cioks CRUX](/shop/amps-effects/cioks-crux-isolated-9-12v-hi-current-output-add-on-for-dc7/) adds one high-current outlet and leaves the others free.',
        ],
      },
    ],
    faq: [
      { q: 'Is the Cioks DC7 the same as the v2?', a: 'The v2 is the newer version of the DC7. It keeps the same slim shape and has been updated by the maker.' },
      { q: 'Which cable links two units?', a: 'Use a DC link cable. We list a [15cm](/shop/amps-effects/cioks-l2015-dc-link-cable-15cm/) and a [50cm](/shop/amps-effects/cioks-l2050-dc-link-cable-50cm/) length.' },
      { q: 'Is a pedalboard power supply better than batteries?', a: 'Yes, for more than one or two pedals. It costs less over time and will not go flat during a song.' },
      { q: 'Will a Cioks power supply work overseas?', a: 'Check the input voltage on the label and the plug type before you travel. [Ask us](/contact/) if you are not sure.' },
    ],
  },

  'core-swx': {
    title: 'Core SWX Batteries, Chargers & Power',
    description: 'Shop Core SWX V-mount batteries, the slim Powerbase EDGE, NANO Micro 98, a fast quad charger and the Renegade. AUD inc. GST, Australian stock.',
    h1: 'Core SWX Batteries and Chargers',
    intro: 'Core SWX makes power gear for film crews. We stock small and large batteries, a four-bay charger and a power station that can run a whole camera cart.',
    sections: [
      {
        heading: 'Which Core SWX battery should you choose?',
        paragraphs: [
          'Match the battery to the camera. A small mirrorless camera runs for hours on a slim pack that fits under the body. A cinema camera with a monitor and wireless video needs more. Add up the watts, then divide the watt hours by that number to get the run time. A light pack also keeps your rig balanced.',
          'The [Core SWX Powerbase EDGE Link](/shop/outdoor-optics/core-swx-powerbase-edge-link-70wh-v-mount-battery-pack/) is a slim 70Wh pack, and the [EDGE Lite](/shop/outdoor-optics/core-swx-powerbase-edge-lite-47wh-battery-pack/) is smaller. The [Core SWX NANO Micro 98](/shop/outdoor-optics/coreswx-core-swx-nano-micro-98-v-mount-battery/) packs 98Wh in to a tiny case. The newer [NanoX V98X](/shop/video/idx-core-swx-nanox-v98x-98w-micro-v-mount-14-8v-battery/) adds a digital fuel gauge and USB-C charging, and the [V150X](/shop/video/core-swx-nanox-micro-v150x-v-mount-14-8v-battery/) has 150Wh for longer days.',
        ],
      },
      {
        heading: 'What do large lights and cameras need?',
        paragraphs: [
          'They need a pack that can deliver a lot of power at once, not just one that lasts. Check the watts your light draws and the volts it expects. Some lights only reach full brightness with a high-voltage battery near 28 volts. A normal 14.8V pack may run them dim. Read the label on the light first.',
          'The [Hypercore XL](/shop/outdoor-optics/core-swx-hypercore-xl-14-8v-293wh-v-mount-battery/) is a 293Wh Core SWX V mount pack. The [APEX 360](/shop/outdoor-optics/core-swx-apex-360-high-capacity-29-6v-367wh-high-voltage-li-ion-v-mount-battery/) is a 29.6V battery for strong lights.',
        ],
      },
      {
        heading: 'How do you power a whole cart?',
        paragraphs: [
          'Use a power station. It has several sockets with different voltages, so it can run a monitor, a recorder and a charger together. Place it low on the cart, so the cart will not tip. Keep it dry and leave space around it for air. Charge it the night before, because a large battery takes hours to fill.',
          'The [Renegade](/shop/outdoor-optics/core-swx-renegade-mobile-power-station/) is the mobile power station. The [aluminium caddy](/shop/outdoor-optics/core-swx-power-station-caddy-for-renegade-renegade-xl-and-maverick-block-batteri/) holds it on a stand or cart.',
        ],
      },
    ],
    faq: [
      { q: 'Can I fly with these batteries?', a: 'Airlines usually allow packs up to 100Wh in the cabin, such as the 47Wh, 70Wh and 98Wh models. Packs from 100Wh to 160Wh usually need the airline’s approval. Packs above 160Wh cannot go with passengers. Check with your airline first.' },
      { q: 'Which Core SWX charger do you sell?', a: 'The [Compact Quad](/shop/video/core-swx-compact-quad-micro-battery-fast-charger-v-mount/) charges four V-mount packs, so a crew can start the day full.' },
      { q: 'Do V mount batteries fit a gold mount plate?', a: 'No. The two shapes are different. Check the plate on your camera, or use an adapter plate.' },
      { q: 'How should I store a Core SWX battery?', a: 'Keep it about half full, in a cool and dry place. Top it up every few months, and stop using it if it swells or smells.' },
    ],
  },

  'gator-cases': {
    title: 'Gator Cases Australia: Screen Bags & Racks',
    description: 'Shop Gator Cases Australia stock: padded screen bags from 19 to 60 inch, a mic bag, a rolling 4U rack case and a mixer flight case. AUD inc. GST.',
    h1: 'Gator Cases Australia: Bags and Flight Cases',
    intro: 'Our Gator Cases Australia range protects screens, microphones, racks and mixers on the road. Choose a soft bag for car trips or a hard case for trucks.',
    sections: [
      {
        heading: 'Which product in our Gator Cases Australia range do you need?',
        paragraphs: [
          'Think about who carries it and how. If you load your own car, a padded bag is light and cheap. If other people load a truck, choose a hard case with wood walls and wheels. Measure your gear with its knobs, handles and stand attached. Then compare that with the inside size, because the outside is always larger.',
          'The [12 mic bag](/shop/cases-bags/gator-gm-12b-12-drop-mic-padded-bag-for-up-to-12-microphones/) is the lowest-priced item. The [mixer flight case](/shop/cases-bags/gator-g-tour-series-ata-flight-case-for-behringer-wing-digital-mixer-with-two-wh/) is made for the Behringer WING.',
        ],
      },
      {
        heading: 'How do you move a TV or monitor safely?',
        paragraphs: [
          'Keep the screen upright and never lay it flat, because its own weight can crack the panel. Use a bag with a stiff shield over the glass. Take the stand off first and wrap the cables, so they cannot press on the screen. Two people should carry anything over 50 inches, and it should be strapped upright in the van.',
          'Padded bags fit [19 to 24 inch](/shop/cases-bags/gator-small-padded-nylon-carry-tote-bag-for-lcd-screens-19-24in/), [27 to 32 inch](/shop/cases-bags/gator-medium-padded-nylon-carry-tote-bag-for-lcd-screens-27-32in/) and [40 to 45 inch](/shop/cases-bags/gator-large-padded-nylon-carry-tote-bag-for-lcd-screens-40-45in/) screens. There are larger ones for [50](/shop/cases-bags/gator-lcd-tote-series-padded-transport-bag-for-50in-lcd/) and [60 inch](/shop/cases-bags/gator-lcd-tote-series-padded-transport-bag-for-60in-lcd/).',
        ],
      },
      {
        heading: 'What is a rack case?',
        paragraphs: [
          'A rack case holds gear that is 19 inches wide and bolts in to rails. The height is counted in units, so 4U means four units tall. Your gear stays wired inside, which saves time at each show. Leave one unit empty for air if you can. Check the depth too, because long power amps may not fit.',
          'The [Studio4GO](/shop/cases-bags/gator-grc-studio4go-w-ata-style-case-with-wheels-for-4u-rack-mount-recording-dev/) is a 4U rack case with room for a laptop. It is a Gator case with wheels, so it rolls to the gig.',
        ],
      },
    ],
    faq: [
      { q: 'Is a mic case or a mic bag better?', a: 'A bag is lighter and fits on a shoulder. A hard mic case is safer for studio microphones. This microphone bag case holds up to 12 handheld mics.' },
      { q: 'Can I check a flight case on a plane?', a: 'Yes, if it is within the airline’s size and weight limits. Many mixer cases are too heavy, so ask about freight first.' },
      { q: 'Is everything from Gator Cases Australia-wide in stock?', a: 'The items on this page are listed as in stock. [Ask us](/contact/) before a tour or a tight deadline.' },
      { q: 'What does it cost to ship a large case?', a: 'Orders over $500 AUD ship free in Australia. For smaller orders, see [shipping](/shipping/).' },
    ],
  },

  portastand: {
    title: 'Portastand Portable Music Stand Range',
    description: 'Choose a Portastand portable music stand for lessons, gigs or orchestra: Protege, Minstrel, Commoner, Troubadour, Maestro. AUD inc. GST.',
    h1: 'Portastand Portable Music Stand Range',
    intro: 'A Portastand portable music stand folds down small but stands firm when it is open. The range suits students, gigging players and orchestras.',
    sections: [
      {
        heading: 'Which portable music stand should you buy?',
        paragraphs: [
          'Think about what you put on it and how often you travel. For lessons and a few loose pages, a light stand is enough. For a thick folder, a laptop or outdoor gigs, choose a solid desk and a wider base. If you carry it each day, look for a low weight and a bag.',
          'The [Protege](/shop/brass-woodwind/portastand-protege-music-stand/) is the lowest-priced folding music stand here. The [Portastand Minstrel](/shop/brass-woodwind/portastand-minstrel-2-0-music-stand-black/) is a step up and still light. The [Commoner](/shop/brass-woodwind/portastand-commoner-music-stand-black/) sits in the middle.',
        ],
      },
      {
        heading: 'What makes the Troubadour different?',
        paragraphs: [
          'It has a solid metal desk instead of thin wires. That means pages do not sag, and it can hold a tablet or a large score. It still folds down for the trip to a gig. The colours help you find your own stand at the end of the night, when ten black ones lean on one wall.',
          'The Portastand Troubadour comes in [black](/shop/brass-woodwind/portastand-troubadour-music-stand-black/), [blue](/shop/brass-woodwind/portastand-troubadour-music-stand-blue/), [green](/shop/brass-woodwind/portastand-troubadour-music-stand-green/) and [red](/shop/brass-woodwind/portastand-troubadour-music-stand-red/).',
        ],
      },
      {
        heading: 'How do you stop a stand from tipping?',
        paragraphs: [
          'Open the legs all the way and tighten every knob. Turn one leg to point towards the player, because that is where the weight leans. Keep heavy books low on the desk. Outside, use clips on the pages and put a small bag over the base. If the stand still rocks, the floor is uneven, so move it a little.',
          'If a steady stand matters most, look at the [Maestro](/shop/brass-woodwind/portastand-maestro-orchestral-portable-music-stand-w-bag/). It is made for orchestras and comes with a bag.',
        ],
      },
    ],
    faq: [
      { q: 'Can I use one as a music stand for iPad?', a: 'Yes. Choose a model with a solid desk, such as the Troubadour. Use a non-slip mat, so the tablet cannot slide off.' },
      { q: 'Will a portable folding music stand last for years?', a: 'Yes, if you do not force it. Loosen each knob before you fold the stand, and never lift it by the desk.' },
      { q: 'Is a portable music stand good for a school?', a: 'It suits students who take one home. For a music room, a heavy fixed stand is better. [Ask us](/contact/) about buying in bulk.' },
      { q: 'How much is delivery on one stand?', a: 'Orders under $500 AUD have a delivery charge. See [shipping](/shipping/) for the cost.' },
    ],
  },

  tokina: {
    title: 'Tokina Cinema Lenses: Vista Primes & Zoom',
    description: 'Compare Tokina cinema lenses: Vista T1.5 primes from 18mm to 135mm and the 25-75mm T2.9 zoom for PL mount. AUD inc. GST, Australian stock.',
    h1: 'Tokina Cinema Lenses for Film Work',
    intro: 'Tokina cinema lenses are made for large sensors and working film crews. We stock the fast Vista primes and one zoom, mostly in PL mount.',
    sections: [
      {
        heading: 'Which Tokina cinema lenses should you start with?',
        paragraphs: [
          'Most crews begin with three primes: one wide, one normal and one long. That covers rooms, people and close-ups. If you work alone or shoot events, a zoom may help you more, because you can change the frame without swapping glass. Check that each lens covers your sensor, and that your tripod and matte box can take the weight.',
          'A good Tokina Vista set starts with the [25mm](/shop/video/tokina-vista-25mm-t1-5/), the [40mm](/shop/video/tokina-cinema-vista-40mm-t1-5-lens-for-pl-mount/) and the [85mm](/shop/video/tokina-cinema-vista-85mm-t1-5-lens-for-pl-mount/).',
        ],
      },
      {
        heading: 'Why do the primes match each other?',
        paragraphs: [
          'Each Tokina Vista prime has the same front size, and the focus and iris rings sit in the same place. You can swap lenses without moving the motors or the matte box. Colour and brightness also stay close from lens to lens, so shots cut together well. On a busy set, this can save you several minutes at each change.',
          'All of the Tokina Cinema Vista primes here are T1.5. The [Tokina Vista 18mm](/shop/video/tokina-cinema-vista-18mm-t1-5-lens-for-pl-mount/) is the widest, and the [Tokina 135mm](/shop/video/tokina-cinema-vista-135mm-t1-5-lens-for-pl-mount/) is the longest.',
        ],
      },
      {
        heading: 'When does a zoom make more sense?',
        paragraphs: [
          'A zoom suits documentaries, interviews and small crews. One lens does the work of three, and you lose no time on changes. It lets in less light than a fast prime, so plan for extra lamps. If you often shoot at night or want a very soft background, stay with primes and rent a zoom when you need it.',
          'The [25-75mm T2.9](/shop/video/tokina-cinema-25-75mm-t2-9-pl-lens/) is our Tokina PL mount zoom. It is designed to match the brand’s 11-20mm and 50-135mm zooms.',
        ],
      },
    ],
    faq: [
      { q: 'Which lens is best for faces?', a: 'Try the Tokina 85mm for a head and shoulders shot. The [105mm](/shop/video/tokina-cinema-vista-105mm-t1-5-lens-for-pl-mount/) is good for tighter close-ups, and the [65mm](/shop/video/tokina-cinema-vista-65mm-t1-5-lens-for-pl-mount/) suits a medium shot.' },
      { q: 'Can I use a PL lens on a mirrorless camera?', a: 'Yes, with a strong PL adapter and rods to hold the lens. These lenses are heavy, so never let the camera mount take all of the weight.' },
      { q: 'What does T1.5 mean?', a: 'It measures the light that really passes through the lens. A lower number is brighter, so T1.5 is very fast.' },
      { q: 'Can I pay for Tokina cinema lenses over time?', a: 'Yes, on eligible orders. Our [financing](/financing/) page has the options and terms.' },
    ],
  },

  vsgo: {
    title: 'VSGO Camera Sensor Cleaning Kit Range',
    description: 'Choose a VSGO camera sensor cleaning kit for full frame, APS-C or Micro 4/3, plus air blowers and travel lens kits. AUD inc. GST, local stock.',
    h1: 'VSGO Camera Sensor Cleaning Kit and Blowers',
    intro: 'A VSGO camera sensor cleaning kit removes the dust spots you see in blue skies. The range also has air blowers and small kits for lenses and screens.',
    sections: [
      {
        heading: 'Which camera sensor cleaning kit fits your camera?',
        paragraphs: [
          'The swab must be as wide as your sensor, so it can clean in one smooth pass. Use 24mm swabs for full frame, 16mm for APS-C and 12mm for Micro 4/3. If you do not know your sensor size, look up your camera’s specifications. A wide swab will catch the sides, and a narrow one leaves lines.',
          'Choose the [24mm full frame kit](/shop/photography/vsgo-vs-s03e-24mm-full-frame-sensor-cleaning-rod-swab-kit-for-digital-slr-camera/), the [16mm APS-C kit](/shop/photography/vsgo-vs-s02e-16mm-aps-c-dslr-sensor-cleaning-rod-swab-kit/) or the [12mm Micro 4/3 kit](/shop/photography/vsgo-vs-s01e-12mm-mirrorless-micro-4-3-sensor-cleaning-rod-swab-kit/).',
        ],
      },
      {
        heading: 'How do you clean a sensor safely?',
        paragraphs: [
          'Charge the battery fully first. Set the camera to its cleaning mode and hold it with the opening facing down. Blow the dust off without touching anything. If spots remain, put two drops on a swab, wipe across once, turn it over and wipe back. Use each swab once. If you feel nervous, let a repair shop do it.',
          'Always begin with air. The [Tumbler blower](/shop/photography/vsgo-tumbler-air-blower-exclusive-inbuilt-air-filtering-system/) and the [filtered VSGO air blower](/shop/photography/vsgo-filtered-air-blower/) both clean the air before it reaches the sensor.',
        ],
      },
      {
        heading: 'What do you need for lenses and screens?',
        paragraphs: [
          'Dust and fingerprints on a lens are much easier to fix. Blow first, then brush, then wipe with a soft cloth and a little fluid. Put the fluid on the cloth, never straight on the glass. A small kit in your bag is enough for a trip. Wash the cloth often, because a dirty cloth only moves the grit around.',
          'The [travel kit](/shop/photography/vsgo-travel-camera-cleaning-kit-grey/) is a small VSGO lens cleaning kit. The DKL-20 set comes for [APS-C](/shop/photography/vsgo-dkl-20-portable-camera-cleaning-and-maintenance-kit-for-aps-c-cameras/) and [full frame](/shop/photography/vsgo-dkl-20f-portable-camera-cleaning-and-maintenance-kit-for-full-frame-cameras/), and each includes sensor tools.',
        ],
      },
    ],
    faq: [
      { q: 'How often does a camera need sensor cleaning?', a: 'Only when you see spots. Take a photo of a plain sky at f/16 and zoom in. If it looks clear, leave the sensor alone.' },
      { q: 'Can a sensor cleaning kit scratch the camera?', a: 'It can if grit is left on the sensor. That is why you blow first, use a new swab each time and press very lightly.' },
      { q: 'Can I use canned air instead?', a: 'No. It can spray cold liquid on the sensor. A hand blower is safer and costs little.' },
      { q: 'Can I return a VSGO sensor cleaning kit?', a: 'An opened camera sensor cleaning kit may not be accepted for hygiene reasons. Read [returns](/returns/) before you open the VSGO camera cleaning kit.' },
    ],
  },

  wacom: {
    title: 'Wacom Drawing Tablet Range: Cintiq & Intuos',
    description: 'Compare each Wacom drawing tablet we stock, from the Intuos Pro to Cintiq 16, 24 and Cintiq Pro pen displays. AUD inc. GST, Australian stock.',
    h1: 'Wacom Drawing Tablet and Pen Display Range',
    intro: 'A Wacom drawing tablet lets you draw, retouch and design with a pen instead of a mouse. We stock tablets without a screen and pen displays you draw on.',
    sections: [
      {
        heading: 'Which Wacom drawing tablet should you buy?',
        paragraphs: [
          'First decide if you want to draw on a screen. A tablet without a screen costs less, weighs less and keeps your neck straight, but your eyes are on the monitor while your hand is on the desk. That takes a week to learn. A pen display feels natural from day one, but it costs more.',
          'Without a screen, choose the Wacom Intuos Pro in [small](/shop/computers/wacom-intuos-pro-creative-pen-tablet-small/) or [large](/shop/computers/wacom-intuos-pro-creative-pen-tablet-large/). With a screen, the [Cintiq 16](/shop/computers/wacom-cintiq-16-with-pro-pen-3/) is the lowest-priced pen display here.',
        ],
      },
      {
        heading: 'What does Cintiq Pro add?',
        paragraphs: [
          'The Pro models are for people who draw or retouch for a living. They have sharper 4K screens and show colour more truly, which matters for print and film. They also cost much more. If you are a student or draw for fun, the normal Cintiq is a better deal. Spend the difference on a good chair and lamp.',
          'Compare the [Wacom Cintiq Pro 16](/shop/computers/wacom-cintiq-pro-16-creative-pen-display/), [Pro 22](/shop/computers/wacom-cintiq-pro-22/), [Wacom Cintiq Pro 24](/shop/computers/wacom-cintiq-pro-24-pen-and-touch/) and [Pro 27](/shop/computers/wacom-cintiq-pro-27-with-wacom-pro-pen-3/). The [Wacom Cintiq 24](/shop/computers/wacom-cintiq-24-touch-with-pro-pen-3/) has touch and a 2.5K screen.',
        ],
      },
      {
        heading: 'What size suits your desk?',
        paragraphs: [
          'Measure the desk before you look at prices. A 24 inch pen display needs a deep desk and room for your arms. A 16 inch model fits beside a laptop. For tablets without a screen, small is fine for photo work and travel. Large suits people who draw from the shoulder with long lines. Leave space for a keyboard.',
          'If you travel, the Wacom Intuos small size is the easiest to pack. It works well for retouching in a hotel room or on a set.',
        ],
      },
    ],
    faq: [
      { q: 'Do Wacom tablets work with a Mac and Windows?', a: 'Yes, with the driver from the maker’s site. Check that your version is supported, and that your computer has the right video socket for a pen display.' },
      { q: 'Does a Wacom drawing tablet need a computer?', a: 'Yes. The models listed here all connect to a computer. They do not run apps by themselves.' },
      { q: 'Do the pen tips wear out?', a: 'Yes. The tip slowly gets flat, like a pencil. Change it before it becomes sharp on one side, because that can mark the surface.' },
      { q: 'Is this Wacom Australia stock?', a: 'Yes. It is genuine Australian stock with a local warranty. For a fault, see our [returns](/returns/) page.' },
    ],
  },

  yololiv: {
    title: 'YoloLiv YoloBox & YoloCam for Live Streams',
    description: 'Compare YoloLiv live streaming gear: YoloBox Mini, Ultra and Extreme, the Instream, YoloCam S3 and S7. AUD inc. GST, Australian stock.',
    h1: 'YoloLiv Live Streaming Gear',
    intro: 'YoloLiv makes all-in-one boxes that switch cameras, add titles and send your show to the internet. We also stock its cameras and a control panel.',
    sections: [
      {
        heading: 'Which YoloLiv box do you need?',
        paragraphs: [
          'Count your cameras first. For one or two cameras, a small box is light and simple. For a sports match, church or talk show with several cameras, choose a bigger box with more inputs. If you stream to phones, choose the model made for tall video. Think about next year too, because most shows add a camera sooner or later.',
          'The [YoloLiv YoloBox Mini](/shop/streaming-podcasting/yololiv-yolobox-mini-all-in-one-live-streaming-system/) is the smallest. The [YoloLiv YoloBox Ultra](/shop/streaming-podcasting/yololiv-yolobox-ultra-all-in-one-multicamera-live-streaming-and-switching-system/) suits most multicamera shows, and the [YoloLiv YoloBox Extreme](/shop/streaming-podcasting/yololiv-yolobox-extreme-all-in-one-multi-cam-livestreaming-system/) has the fastest processor.',
        ],
      },
      {
        heading: 'What is the Instream made for?',
        paragraphs: [
          'It is made for vertical video, the tall shape people watch on a phone. You can use real cameras instead of a phone and still go live on apps that expect a tall picture. That suits shops that sell live, as well as music and fitness classes. Turn your camera on its side, so you use the whole sensor.',
          'The [YoloLiv Instream](/shop/streaming-podcasting/yololiv-instream-vertical-live-streaming-encoder-and-monitor/) works with Instagram and TikTok. App rules change, so check that your account is allowed to go live before the big day.',
        ],
      },
      {
        heading: 'Which camera should you add?',
        paragraphs: [
          'If you sit at a desk, a good webcam is enough. It uses one cable and keeps you sharp. If you want a soft background or work in low light, choose a camera with a larger sensor and a real lens. Either way, light your face from the front. A cheap lamp often helps more than a costly camera.',
          'The [YoloLiv YoloCam S3](/shop/streaming-podcasting/yololiv-yolocam-s3-ai-powered-4k-live-streaming-webcam/) is a 4K webcam. The YoloLiv S7 takes Micro Four Thirds lenses and comes as a [body](/shop/video/yololiv-yolocam-s7-micro-four-thirds-uhd-4k60-live-streaming-camera/) or with an [18mm lens](/shop/streaming-podcasting/yololiv-yolocam-s7-streaming-camera-18mm-f-1-4-micro-four-thirds-lens-kit/).',
        ],
      },
    ],
    faq: [
      { q: 'Do I need a computer with a YoloLiv box?', a: 'No. The box does the switching and the streaming. You only need cameras, sound and a good internet link.' },
      { q: 'What internet speed do I need?', a: 'Aim for an upload speed at least twice your stream rate. For HD video, 10 to 15 Mbps up is a safe target. Test it at the venue.' },
      { q: 'What does the YoloDeck do?', a: 'The [YoloDeck](/shop/streaming-podcasting/yololiv-yolodeck-control-panel-for-yolobox/) gives your YoloBox 15 real buttons, so you can cut between cameras without touching the screen.' },
      { q: 'Is the YoloCam S3 good for meetings?', a: 'Yes. It works as a webcam, so you can use it for calls as well as streams. [Ask us](/contact/) if you need help with a setup.' },
    ],
  },

  'aston-microphones': {
    title: 'Aston Microphones: Origin, Spirit & Stealth',
    description: 'Compare Aston Microphones for voice, music and podcasts: Origin, Spirit, Stealth and Apex Void, with stereo pairs. AUD inc. GST, local stock.',
    h1: 'Aston Microphones for Studio and Stage',
    intro: 'Aston Microphones is a British brand with a tough, rough-finished look. We stock studio condensers, a broadcast mic and a handheld for the stage.',
    sections: [
      {
        heading: 'Which Aston Microphones model should you choose?',
        paragraphs: [
          'Start with the room and the job. A condenser hears fine detail, so it suits singing and acoustic guitar in a quiet room. It also hears traffic and the fridge. A broadcast mic hears mostly what is close, so it suits podcasts in a normal room. For the stage, choose a handheld that can take a few knocks.',
          'The [Aston Origin mic bundle](/shop/music-audio/aston-microphones-origin-silver-bundle/) is the simple studio choice. The [Aston Stealth microphone](/shop/music-audio/aston-microphones-stealth-broadcast-mic-inc-sidemount/) is for speech and comes with a side mount.',
        ],
      },
      {
        heading: 'How do the Origin and Spirit differ?',
        paragraphs: [
          'The Origin hears sound from the front only. That suits one singer or guitar, and it costs less. The Spirit has a switch, so it can also hear from all around or from the front and back. That helps with groups, room sound and two people facing each other. Most people need only the first.',
          'The Aston Spirit microphone comes [by itself](/shop/music-audio/aston-spirit-condenser-microphone/) or as a [bundle](/shop/music-audio/aston-microphones-spirit-silver-bundle-w-pop-filter-shock-mount/) with a pop filter and shock mount.',
        ],
      },
      {
        heading: 'When do you need a stereo pair?',
        paragraphs: [
          'Use two matched mics to record something wide, such as a piano, a choir or a drum kit. Because the mics sound the same, the picture between your speakers stays steady. Place both the same distance from the middle. Record a minute, listen on headphones and move them a little. A small change often makes a big difference.',
          'There is an [Aston Origin pair](/shop/music-audio/aston-microphones-origin-stereo-pair/) and a [Spirit pair](/shop/music-audio/aston-microphones-spirit-stereo-pair/). Both cost less than two single bundles.',
        ],
      },
    ],
    faq: [
      { q: 'Does an Aston condenser microphone need phantom power?', a: 'Yes. The Origin and Spirit need 48V, which most audio interfaces and mixers can supply. Look for a button marked 48V.' },
      { q: 'What is the Aston Apex microphone?', a: 'The [Apex Void](/shop/music-audio/aston-microphones-apex-void-handheld-mic-black/) is a black handheld mic for live vocals.' },
      { q: 'Do Aston Microphones need a pop filter?', a: 'The mesh head helps, but singers who stand close may still want a filter. Try it without one first.' },
      { q: 'What if my microphone arrives with a fault?', a: 'Tell us straight away and keep the box. Our [returns](/returns/) page explains what happens next.' },
    ],
  },
};
