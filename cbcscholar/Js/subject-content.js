// CBC Scholar — Subject Content for all subjects

const SUBJECTS = {
  english: {
    title: '📖 English',
    topics: ['✅ 1. Reading comprehension','✅ 2. Vocabulary','📖 3. Grammar & Parts of Speech','🔒 4. Tenses','🔒 5. Composition writing','🔒 6. Oral skills','🔒 7. Literature'],
    heading: '📖 Grammar & Parts of Speech',
    intro: 'Grammar is the set of rules that tells us how to use a language correctly. Understanding grammar helps you speak and write English clearly and confidently! 📝',
    sections: [
      { title: 'The 8 Parts of Speech', content: 'Every word in English belongs to one of 8 groups called <strong>parts of speech</strong>:<br><br>📌 <strong>Noun</strong> — a naming word (dog, Nairobi, happiness, book)<br>📌 <strong>Pronoun</strong> — replaces a noun (he, she, it, they, we, I)<br>📌 <strong>Verb</strong> — an action or state word (run, eat, is, were, think)<br>📌 <strong>Adjective</strong> — describes a noun (tall, clever, three, beautiful)<br>📌 <strong>Adverb</strong> — describes a verb (quickly, loudly, very, never, today)<br>📌 <strong>Preposition</strong> — shows position (in, on, at, under, between, near)<br>📌 <strong>Conjunction</strong> — joins words/sentences (and, but, or, because, although)<br>📌 <strong>Interjection</strong> — shows emotion (Oh! Wow! Ouch! Hurray!)' },
      { title: 'Example Sentence Analysis', content: '<em>"The clever student studied quietly in the library."</em><br><br>- <strong>The</strong> → article (type of adjective)<br>- <strong>clever</strong> → adjective (describes student)<br>- <strong>student</strong> → noun (naming word)<br>- <strong>studied</strong> → verb (action)<br>- <strong>quietly</strong> → adverb (describes how she studied)<br>- <strong>in</strong> → preposition (shows position)<br>- <strong>the library</strong> → noun phrase' },
      { title: 'Types of Nouns', content: '<strong>Proper nouns</strong> — specific names, always capitalised: Nairobi, Kenya, Wanjiku, January<br><br><strong>Common nouns</strong> — general names: city, country, girl, month<br><br><strong>Abstract nouns</strong> — things you cannot touch: love, happiness, courage, freedom<br><br><strong>Collective nouns</strong> — groups: a herd of cattle, a class of students, a flock of birds<br><br><strong>Plural nouns</strong> — more than one: books, children, oxen, teeth' }
    ],
    keypoint: '💡 Tip: To identify a noun, ask "Is this a person, place, thing or idea?" To identify a verb, ask "Is this an action or state of being?"',
    summary: ['Grammar has 8 parts of speech: noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection','Nouns name people, places, things or ideas','Verbs show actions or states','Adjectives describe nouns; adverbs describe verbs','Proper nouns always start with a capital letter']
  },

  kiswahili: {
    title: '🇰🇪 Kiswahili',
    topics: ['✅ 1. Kusoma (Reading)','✅ 2. Msamiati (Vocabulary)','📖 3. Sarufi — Ngeli','🔒 4. Insha (Composition)','🔒 5. Mazungumzo (Conversation)','🔒 6. Mashairi (Poetry)','🔒 7. Methali (Proverbs)'],
    heading: '🇰🇪 Sarufi — Ngeli za Kiswahili',
    intro: 'Ngeli ni makundi ya nomino katika Kiswahili. Kila nomino iko katika kundi fulani, na viambishi hutofautiana kulingana na ngeli. Hii ndiyo tofauti kuu kati ya Kiswahili na Kiingereza! 🌟',
    sections: [
      { title: 'Ngeli za Kiswahili (Noun Classes)', content: '<strong>Ngeli ya M-WA</strong> (watu / people):<br>m<strong>tu</strong> → wa<strong>tu</strong> &nbsp;|&nbsp; m<strong>walimu</strong> → wa<strong>limu</strong> &nbsp;|&nbsp; m<strong>toto</strong> → wa<strong>toto</strong><br><br><strong>Ngeli ya M-MI</strong> (miti na mimea / trees & plants):<br>m<strong>ti</strong> → m<strong>iti</strong> &nbsp;|&nbsp; m<strong>to</strong> → m<strong>ito</strong> &nbsp;|&nbsp; m<strong>wili</strong> → m<strong>ili</strong><br><br><strong>Ngeli ya KI-VI</strong> (vitu / things):<br>ki<strong>tabu</strong> → vi<strong>tabu</strong> &nbsp;|&nbsp; ki<strong>kombe</strong> → vi<strong>kombe</strong> &nbsp;|&nbsp; ki<strong>azi</strong> → vi<strong>azi</strong><br><br><strong>Ngeli ya N-N</strong> (wanyama na zaidi):<br>n<strong>yumba</strong> → n<strong>yumba</strong> &nbsp;|&nbsp; n<strong>dizi</strong> → n<strong>dizi</strong> &nbsp;|&nbsp; n<strong>dege</strong> → n<strong>dege</strong>' },
      { title: 'Viambishi vya Wakati (Tense Markers)', content: '<strong>Wakati uliopita (Past):</strong> -li-<br>Nilisoma = I read (past) &nbsp;|&nbsp; Alikula = He/She ate<br><br><strong>Wakati wa sasa (Present):</strong> -na-<br>Ninasoma = I am reading &nbsp;|&nbsp; Anakula = He/She is eating<br><br><strong>Wakati ujao (Future):</strong> -ta-<br>Nitasoma = I will read &nbsp;|&nbsp; Atakula = He/She will eat<br><br><strong>Mfano kamili:</strong><br>Ni-li-soma = I (Ni) + past (-li-) + read (soma)<br>A-na-kula = He/She (A) + present (-na-) + eat (kula)' },
      { title: 'Methali za Kiswahili (Proverbs)', content: 'Methali ni maneno ya hekima yaliyopitishwa kwa vizazi. Hizi ni methali muhimu:<br><br>🗣️ <em>"Haba na haba hujaza kibaba"</em><br>→ Little by little fills the measure (small efforts add up!)<br><br>🗣️ <em>"Haraka haraka haina baraka"</em><br>→ Hurry hurry has no blessing (don\'t rush things)<br><br>🗣️ <em>"Elimu ni ufunguo wa maisha"</em><br>→ Education is the key to life<br><br>🗣️ <em>"Umoja ni nguvu, utengano ni udhaifu"</em><br>→ Unity is strength, division is weakness' }
    ],
    keypoint: '💡 Kumbuka: Kiswahili ni lugha yetu ya taifa. Ijifunze kwa bidii — itakusaidia maishani mwote! 🇰🇪',
    summary: ['Ngeli ni makundi ya nomino katika Kiswahili','Ngeli ya M-WA ni kwa watu; KI-VI ni kwa vitu','Viambishi -li- (past), -na- (present), -ta- (future)','Methali zina hekima nyingi katika lugha ya Kiswahili','Kiswahili na Kiingereza ni lugha rasmi za Kenya']
  },

  social: {
    title: '🌍 Social Studies',
    topics: ['✅ 1. Our Community','✅ 2. Kenya — Our Country','📖 3. Kenya Geography','🔒 4. Government of Kenya','🔒 5. African Countries','🔒 6. History of Kenya','🔒 7. Culture & Heritage'],
    heading: '🌍 Kenya — Our Beautiful Country',
    intro: 'Kenya is our homeland — a beautiful country in East Africa with amazing geography, rich culture, and diverse people. As Kenyan students, it is important to know and love our country! 🇰🇪',
    sections: [
      { title: 'Kenya\'s Location', content: 'Kenya is located in <strong>East Africa</strong>. It lies on the <strong>equator</strong>, which means it is in the tropics and has a warm climate.<br><br><strong>Kenya is bordered by:</strong><br>🟦 North: Ethiopia and South Sudan<br>🟦 East: Somalia and the Indian Ocean<br>🟦 South: Tanzania<br>🟦 West: Uganda<br>🟦 North-West: Lake Victoria (shared with Uganda and Tanzania)<br><br><strong>Capital city:</strong> Nairobi ("The Green City in the Sun")<br><strong>Currency:</strong> Kenya Shilling (KSh)<br><strong>Official languages:</strong> Kiswahili and English' },
      { title: 'Kenya\'s Major Physical Features', content: '<strong>Mountains:</strong><br>🏔️ Mount Kenya (5,199m) — highest in Kenya, 2nd in Africa<br>🏔️ Mount Elgon (4,321m) — on the Uganda border<br>🏔️ Aberdare Range — in Central Kenya<br><br><strong>Lakes:</strong><br>💧 Lake Victoria — largest lake in Africa (shared)<br>💧 Lake Turkana — world\'s largest desert lake<br>💧 Lake Nakuru — famous for flamingos<br>💧 Lake Naivasha — freshwater lake in Rift Valley<br><br><strong>Rivers:</strong><br>🌊 River Tana — longest river in Kenya<br>🌊 River Athi / Galana<br>🌊 River Ewaso Ng\'iro<br><br><strong>The Great Rift Valley</strong> runs through Kenya from north to south — it is a massive valley formed millions of years ago by the earth\'s plates moving apart!' },
      { title: 'Kenya\'s 47 Counties', content: 'The 2010 Constitution created <strong>47 counties</strong> as part of <strong>devolution</strong> — bringing government services closer to the people.<br><br>Each county has:<br>🏛️ A <strong>Governor</strong> (elected by people)<br>🏛️ A <strong>Deputy Governor</strong><br>🏛️ A <strong>County Assembly</strong> (local parliament)<br><br><strong>Some major counties:</strong><br>🏙️ Nairobi (capital)<br>🌊 Mombasa (coast)<br>🐟 Kisumu (lakeside)<br>🌿 Nakuru (Rift Valley)<br>🌾 Eldoret / Uasin Gishu (North Rift)<br>☕ Nyeri (Central Kenya, tea country)' }
    ],
    keypoint: '💡 Remember: Kenya got independence on 12th December 1963 from British colonial rule. We celebrate Jamhuri Day every year on this date! 🎉',
    summary: ['Kenya is in East Africa, on the equator','Capital: Nairobi | Currency: Kenya Shilling','Mount Kenya is the highest mountain (5,199m)','Lake Victoria is the largest lake in Africa','Kenya has 47 counties with devolved government','Independence Day: 12th December 1963']
  },

  cre: {
    title: '✝️ CRE / IRE',
    topics: ['✅ 1. Creation','✅ 2. Family & Relationships','📖 3. The Ten Commandments','🔒 4. Jesus & His Teachings','🔒 5. Prayer','🔒 6. Caring for Others','🔒 7. Christian Values'],
    heading: '✝️ The Ten Commandments',
    intro: 'The Ten Commandments are rules that God gave to Moses on Mount Sinai. They guide us on how to live good lives — loving God and treating others well. These commandments are found in the Bible in Exodus 20. 📖',
    sections: [
      { title: 'The Ten Commandments', content: '<strong>The First Four — Our relationship with God:</strong><br><br>1️⃣ You shall have no other gods before God<br>2️⃣ You shall not make or worship idols<br>3️⃣ You shall not misuse God\'s name<br>4️⃣ Remember the Sabbath day and keep it holy<br><br><strong>The Last Six — Our relationship with people:</strong><br><br>5️⃣ Honour your father and mother<br>6️⃣ You shall not murder<br>7️⃣ You shall not commit adultery<br>8️⃣ You shall not steal<br>9️⃣ You shall not give false testimony (lie about others)<br>🔟 You shall not covet (desire) what belongs to others' },
      { title: 'What the Commandments Teach Us', content: 'The Ten Commandments can be grouped into <strong>two great commandments</strong> that Jesus summarised:<br><br>❤️ <strong>"Love the Lord your God with all your heart, soul and mind"</strong><br>→ This covers commandments 1–4 (our duty to God)<br><br>🤝 <strong>"Love your neighbour as yourself"</strong><br>→ This covers commandments 5–10 (our duty to people)<br><br>These commandments help build a society where people respect God, respect each other, and live in peace and harmony.' },
      { title: 'Christian Values in Daily Life', content: 'As Christians, the commandments guide our daily actions:<br><br>🙏 <strong>Honesty</strong> — Don\'t lie or steal (commandments 8 & 9)<br>🤝 <strong>Respect</strong> — Honour parents and respect life (5 & 6)<br>😊 <strong>Contentment</strong> — Be happy with what you have (10)<br>⛪ <strong>Worship</strong> — Attend church, pray, praise God (1-4)<br><br><strong>Memory tip:</strong> Think of the 10 Commandments as 10 rules for a happy family — if every person followed them, our community would be peaceful!' }
    ],
    keypoint: '💡 Remember: The Ten Commandments were given to Moses on Mount Sinai. They are in Exodus Chapter 20 in the Old Testament of the Bible.',
    summary: ['God gave Moses Ten Commandments on Mount Sinai','First 4 commandments are about loving God','Last 6 commandments are about loving and respecting people','Jesus summarised them as: Love God and love your neighbour','The commandments help us build a peaceful society']
  },

  creative: {
    title: '🎨 Creative Arts',
    topics: ['📖 1. Drawing & Painting','🔒 2. Craft & Model Making','🔒 3. Music — Rhythm','🔒 4. Music — Melody','🔒 5. Drama & Theatre'],
    heading: '🎨 Drawing & Painting — Elements of Art',
    intro: 'Art is a way of expressing yourself — your feelings, ideas, and what you see around you. In Creative Arts, we learn the basic building blocks of art called the <strong>Elements of Art</strong>. Every great artwork uses these! 🖌️',
    sections: [
      { title: 'The 7 Elements of Art', content: '1️⃣ <strong>Line</strong> — The most basic element. Lines can be straight, curved, zigzag, thick, thin, horizontal, vertical or diagonal.<br><br>2️⃣ <strong>Shape</strong> — A closed line creates a shape. Shapes are 2D: circle, square, triangle, rectangle.<br><br>3️⃣ <strong>Form</strong> — Like shape but 3D: sphere, cube, cone, cylinder.<br><br>4️⃣ <strong>Colour</strong> — Primary colours: Red, Blue, Yellow. Mix them to get secondary colours: Orange, Green, Purple.<br><br>5️⃣ <strong>Texture</strong> — How a surface feels or looks: rough, smooth, bumpy, soft.<br><br>6️⃣ <strong>Space</strong> — The area around, between, or within objects. Can be positive (object) or negative (background).<br><br>7️⃣ <strong>Value</strong> — Lightness or darkness of a colour. Adding white = tint. Adding black = shade.' },
      { title: 'Colour Theory', content: '<strong>Primary Colours:</strong> 🔴 Red &nbsp; 🔵 Blue &nbsp; 🟡 Yellow<br>(Cannot be made by mixing other colours)<br><br><strong>Secondary Colours:</strong><br>Red + Blue = 🟣 Purple<br>Blue + Yellow = 🟢 Green<br>Red + Yellow = 🟠 Orange<br><br><strong>Warm colours:</strong> Red, Orange, Yellow (feel energetic and exciting)<br><strong>Cool colours:</strong> Blue, Green, Purple (feel calm and peaceful)<br><br><strong>Complementary colours</strong> are opposite on the colour wheel — they create contrast when used together: Red & Green, Blue & Orange, Yellow & Purple.' },
      { title: 'Drawing Tips for Beginners', content: '✏️ <strong>Start with basic shapes</strong> — most things can be broken into circles, rectangles and triangles<br><br>✏️ <strong>Draw lightly first</strong> — use a light pencil sketch before adding dark lines<br><br>✏️ <strong>Observe carefully</strong> — look at what you\'re drawing before you draw it<br><br>✏️ <strong>Practice regularly</strong> — even 10 minutes a day makes a big difference<br><br>✏️ <strong>Don\'t erase too much</strong> — mistakes are part of learning! Many artists keep their "mistakes" as part of the artwork<br><br>🎨 <strong>Kenyan Art:</strong> Kenya has a rich tradition of art — Maasai beadwork, Kamba wood carving, Kisii soapstone carving, and beautiful fabrics like kikoy and kitenge!' }
    ],
    keypoint: '💡 Tip: Look at nature around you for art inspiration — Kenya has beautiful landscapes, animals, flowers and people that make wonderful subjects for drawing and painting!',
    summary: ['The 7 elements of art are: line, shape, form, colour, texture, space, value','Primary colours are Red, Blue and Yellow — they cannot be mixed from other colours','Secondary colours are made by mixing two primary colours','Warm colours feel energetic; cool colours feel calm','Kenya has a rich artistic heritage including beadwork, wood carving and fabric art']
  },

  pe: {
    title: '💪 PE & Health',
    topics: ['✅ 1. Physical Fitness','✅ 2. Sports Rules','✅ 3. Nutrition & Diet','✅ 4. Personal Hygiene','✅ 5. Common Diseases','✅ 6. First Aid Basics','✅ 7. Mental Health','📖 8. Drug Awareness','🔒 9. Athletics Skills'],
    heading: '💪 Drug Awareness — Staying Safe',
    intro: 'Drug abuse is a serious problem in Kenya and around the world. Understanding what drugs are, why they are dangerous, and how to say NO is an important life skill that can protect your future! 🛡️',
    sections: [
      { title: 'What Are Drugs?', content: 'A <strong>drug</strong> is any substance that changes how the body or mind works. There are two main types:<br><br>✅ <strong>Legal/Medical drugs</strong> — medicines prescribed by a doctor to treat illness (e.g. paracetamol, antibiotics)<br>These are helpful WHEN used correctly and as directed.<br><br>❌ <strong>Illegal/Harmful drugs</strong> — substances used to alter mood that cause harm:<br>🚬 Cigarettes/tobacco (causes lung cancer)<br>🍺 Alcohol (damages liver, causes accidents)<br>💊 Bhang/Cannabis (damages brain, especially in young people)<br>💉 Heroin, cocaine (highly addictive, destroys lives)' },
      { title: 'Effects of Drug Abuse', content: '<strong>Physical effects:</strong><br>❌ Damages the brain, heart, liver and lungs<br>❌ Weakens the immune system<br>❌ Can cause death from overdose<br>❌ Causes poor nutrition and weight loss<br><br><strong>Mental effects:</strong><br>❌ Confusion and memory problems<br>❌ Depression and anxiety<br>❌ Hallucinations (seeing things that aren\'t there)<br>❌ Addiction — the body craves more and cannot stop<br><br><strong>Social effects:</strong><br>❌ Poor performance in school<br>❌ Breaking family relationships<br>❌ Crime and violence<br>❌ Losing jobs and friends' },
      { title: 'How to Say NO to Drugs', content: 'Peer pressure is when friends or others push you to do something wrong. Here\'s how to handle it:<br><br>💪 <strong>Simply say NO</strong> — "No thank you, I don\'t do that"<br>💪 <strong>Give a reason</strong> — "No, it\'s bad for my health"<br>💪 <strong>Walk away</strong> — You don\'t have to stay in a bad situation<br>💪 <strong>Change the subject</strong> — Suggest a different activity<br>💪 <strong>Choose good friends</strong> — Friends who respect your choices<br>💪 <strong>Talk to a trusted adult</strong> — Parent, teacher, counsellor<br><br>🌟 Remember: <strong>True friends respect your choices.</strong> Anyone who pressures you to do harmful things is not a true friend!' }
    ],
    keypoint: '💡 Remember: Your body is precious and belongs to you. Never let anyone pressure you into taking drugs. Your health and your future are worth protecting! 🌟',
    summary: ['Drugs are substances that change how the body or mind works','Medical drugs help when used correctly; illegal drugs cause harm','Drug abuse damages the brain, heart, liver and lungs','Drug abuse affects school performance, family and social life','Learn to say NO to peer pressure — your health is your wealth','Talk to a trusted adult if you ever feel pressured']
  },

  agriculture: {
    title: '🌱 Agriculture',
    topics: ['✅ 1. Introduction to Farming','✅ 2. Types of Farming','📖 3. Soil & Its Importance','🔒 4. Crop Production','🔒 5. Livestock Keeping','🔒 6. Water Conservation','🔒 7. Farm Tools','🔒 8. Project: Bean Plant'],
    heading: '🌱 Soil — The Foundation of Farming',
    intro: 'Soil is one of the most important natural resources on Earth. Without good soil, we cannot grow crops, and without crops, we cannot eat! Understanding soil helps us become better farmers and protect our environment. 🌍',
    sections: [
      { title: 'What is Soil?', content: 'Soil is the <strong>top layer of the Earth\'s surface</strong> where plants grow. It is a mixture of:<br><br>🪨 <strong>Mineral particles</strong> — tiny pieces of broken rock (sand, silt, clay)<br>🍂 <strong>Organic matter (humus)</strong> — decayed plants and animals that make soil fertile<br>💧 <strong>Water</strong> — held in tiny spaces between particles<br>💨 <strong>Air</strong> — oxygen in spaces between particles (roots need air!)<br>🦠 <strong>Living organisms</strong> — bacteria, worms, insects that break down organic matter<br><br>Good soil has a balance of all these components!' },
      { title: 'Types of Soil', content: '🟡 <strong>Sandy soil</strong><br>- Large particles, feels gritty<br>- Water drains through quickly<br>- Poor in nutrients, hard to farm<br>- Found in arid areas like Northern Kenya<br><br>⚫ <strong>Clay soil</strong><br>- Very small particles, feels sticky when wet<br>- Holds too much water (waterlogging)<br>- Rich in nutrients but poor drainage<br>- Difficult to dig when dry<br><br>🟤 <strong>Loam soil (BEST for farming!)</strong><br>- Mix of sand, silt and clay<br>- Holds water but also drains well<br>- Rich in nutrients and organic matter<br>- Most crops grow well in loam soil<br>- Found in fertile areas like Central Kenya and Rift Valley' },
      { title: 'Soil Conservation', content: 'Soil erosion is when soil is carried away by water or wind. We must protect our soil!<br><br><strong>Methods of soil conservation:</strong><br><br>🌿 <strong>Mulching</strong> — Covering soil with leaves/grass to prevent erosion and keep moisture<br>🌱 <strong>Cover cropping</strong> — Growing plants to cover bare soil<br>🏔️ <strong>Terracing</strong> — Building steps on hillsides to slow water flow<br>🌳 <strong>Tree planting</strong> — Tree roots hold soil in place<br>🔄 <strong>Crop rotation</strong> — Growing different crops each season to maintain nutrients<br>🌊 <strong>Contour farming</strong> — Ploughing across a slope, not down it<br><br>🇰🇪 <strong>Kenya example:</strong> The Green Belt Movement, started by Prof. Wangari Maathai, planted millions of trees to prevent soil erosion and won the Nobel Peace Prize! 🏆' }
    ],
    keypoint: '💡 Remember: It takes hundreds of years to form just 1cm of topsoil, but it can be washed away in minutes by heavy rain! That\'s why soil conservation is so important.',
    summary: ['Soil is a mixture of mineral particles, organic matter, water, air and living organisms','Sandy soil drains too fast; clay soil holds too much water; loam soil is best for farming','Soil gives plants nutrients, water and support for their roots','Soil erosion removes valuable topsoil — we must protect it','Methods of conservation: terracing, mulching, tree planting, cover cropping, crop rotation']
  }
};

function loadSubject(subjectKey) {
  const s = SUBJECTS[subjectKey];
  if (!s) {
    document.getElementById('notesContent').innerHTML = '<p>Content coming soon! Use the AI Tutor to ask questions about this subject. 😊</p>';
    document.getElementById('pageTitle').textContent = subjectKey.charAt(0).toUpperCase() + subjectKey.slice(1);
    return;
  }

  // Set page title
  document.getElementById('pageTitle').textContent = s.title;

  // Set topic list
  const topicList = document.getElementById('topicList');
  if (topicList) {
    topicList.innerHTML = s.topics.map(function(t) {
      const cls = t.startsWith('✅') ? 'done' : t.startsWith('📖') ? 'active' : 'locked';
      return '<div class="topic-item ' + cls + '"><span>' + t.split(' ')[0] + '</span> ' + t.split(' ').slice(1).join(' ') + '</div>';
    }).join('');
  }

  // Build notes content
  let html = '<h2>' + s.heading + '</h2>';
  html += '<div class="note-intro">' + s.intro + '</div>';
  s.sections.forEach(function(sec) {
    html += '<h3>' + sec.title + '</h3><p>' + sec.content + '</p>';
  });
  html += '<div class="key-point">' + s.keypoint + '</div>';
  html += '<div class="summary-box"><h4>📝 Summary</h4><ul>' + s.summary.map(function(item) { return '<li>' + item + '</li>'; }).join('') + '</ul></div>';

  document.getElementById('notesContent').innerHTML = html;
}