// CBC Scholar — AI Tutor with smart built-in responses

let chatHistory = [];
let isLoading = false;

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text || isLoading) return;
  input.value = '';
  input.style.height = 'auto';
  appendUserMessage(text);
  document.getElementById('quickPrompts').style.display = 'none';
  await getAIResponse(text);
}

function sendQuickPrompt(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

function handleChatKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
  const ta = document.getElementById('chatInput');
  ta.style.height = 'auto';
  ta.style.height = Math.min(ta.scrollHeight, 100) + 'px';
}

function appendUserMessage(text) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'user-msg-wrap';
  div.innerHTML = '<div class="chat-bubble-user">' + escapeHtml(text) + '</div>';
  messages.appendChild(div);
  scrollToBottom();
  chatHistory.push({ role: 'user', content: text });
}

function appendAIMessage(text) {
  const messages = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg ai-msg';
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');
  div.innerHTML = '<div class="chat-avatar-ai">🤖</div><div class="chat-bubble-ai"><p>' + formatted + '</p></div>';
  messages.appendChild(div);
  scrollToBottom();
  chatHistory.push({ role: 'assistant', content: text });
}

function showTyping() {
  document.getElementById('typingIndicator').style.display = 'flex';
  scrollToBottom();
}

function hideTyping() {
  document.getElementById('typingIndicator').style.display = 'none';
}

function scrollToBottom() {
  const messages = document.getElementById('chatMessages');
  setTimeout(function () { messages.scrollTop = messages.scrollHeight; }, 50);
}

function escapeHtml(text) {
  return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

async function getAIResponse(userText) {
  isLoading = true;
  const sendBtn = document.getElementById('sendBtn');
  if (sendBtn) sendBtn.disabled = true;
  showTyping();

  // Simulate a short thinking delay so it feels natural
  await new Promise(r => setTimeout(r, 800 + Math.random() * 600));

  hideTyping();
  const reply = getSmartResponse(userText);
  appendAIMessage(reply);

  isLoading = false;
  if (sendBtn) sendBtn.disabled = false;
}

function getSmartResponse(text) {
  const t = text.toLowerCase();

  // ---- PHOTOSYNTHESIS ----
  if (t.includes('photosynthesis') || (t.includes('plant') && t.includes('food')) || (t.includes('plant') && t.includes('make'))) {
    return "Great question! 🌿 **Photosynthesis** is how plants make their own food.\n\nThey need three things:\n☀️ **Sunlight** — energy from the sun\n💧 **Water** — absorbed from the soil through roots\n🌬️ **Carbon dioxide** — absorbed from the air through tiny holes in leaves called stomata\n\nThis process happens in the **leaves**, using a green substance called **chlorophyll** (that's what makes leaves green!).\n\nThe plant produces **glucose** (sugar) for energy and releases **oxygen** as a by-product — which is the air we breathe! 😊\n\n📝 **Formula to remember:**\nSunlight + Water + CO₂ → Glucose + Oxygen\n\nRemember: Photo = light, Synthesis = making. Photosynthesis = making food using light! 🌱";
  }

  // ---- WATER CYCLE ----
  if (t.includes('water cycle') || t.includes('rain') && t.includes('cloud') || t.includes('evaporation') || t.includes('precipitation')) {
    return "The water cycle is fascinating! 💧 Here's exactly how it works:\n\n1️⃣ **Evaporation** ☀️ — The sun heats water in oceans, lakes and rivers (like Lake Victoria!) and turns it into water vapour (invisible gas) that rises into the sky.\n\n2️⃣ **Condensation** 🌥️ — As water vapour rises higher, it cools down and turns back into tiny water droplets that form **clouds**.\n\n3️⃣ **Precipitation** 🌧️ — When clouds get heavy enough, water falls back to Earth as **rain**, hail, or snow.\n\n4️⃣ **Collection** 🌊 — Water collects in rivers, lakes and soaks into the ground. Then the cycle starts again!\n\nIn Kenya, this cycle gives us the **long rains** (March–May) and **short rains** (October–December). 🇰🇪\n\nDo you want me to quiz you on the water cycle? 😊";
  }

  // ---- FRACTIONS ----
  if (t.includes('fraction') || t.includes('numerator') || t.includes('denominator') || t.includes('½') || t.includes('¼')) {
    return "Fractions are very useful in real life! 🔢\n\nA **fraction** shows a **part of a whole**.\n\n🫓 **Example:** If you cut a chapati into 4 equal pieces and eat 1 piece, you ate **¼** (one quarter) of the chapati!\n\n**Parts of a fraction:**\n- **Top number = Numerator** → how many parts you HAVE\n- **Bottom number = Denominator** → total EQUAL parts\n\n**Types of fractions:**\n✅ Proper fraction: top < bottom (e.g. ¾)\n✅ Improper fraction: top > bottom (e.g. 5/3)\n✅ Mixed number: whole + fraction (e.g. 1½)\n\n**Adding fractions (same denominator):**\n¼ + ¼ = 2/4 = ½ → just add the top numbers!\n\n**Adding fractions (different denominators):**\n½ + ¼ → make them the same: 2/4 + 1/4 = **¾**\n\nWould you like me to give you a fraction practice question? 😊";
  }

  // ---- MULTIPLICATION ----
  if (t.includes('multipl') || t.includes('times table') || t.includes('product')) {
    return "Let's master multiplication! ✖️\n\n**Multiplication** is repeated addition.\nExample: 4 × 3 means 4 added 3 times = 4+4+4 = **12**\n\n**Key tips to remember times tables:**\n\n🔢 **×2** → just double the number (7×2 = 14)\n🔢 **×5** → always ends in 0 or 5 (6×5 = 30)\n🔢 **×10** → add a zero (8×10 = 80)\n🔢 **×9** trick → fingers method! Hold up 9 fingers. Fold down the Nth finger. Fingers left = tens, fingers right = units.\n\n**Example:** 9×3 → fold 3rd finger → 2 fingers left, 7 right = **27** ✅\n\n**Word problem example:**\nA shopkeeper has 6 rows of oranges with 8 in each row. Total = 6×8 = **48 oranges**\n\nWhich times table are you practising? I can quiz you! 🎯";
  }

  // ---- DIVISION ----
  if (t.includes('divis') || t.includes('divide') || t.includes('quotient') || t.includes('remainder')) {
    return "Division — let's break it down! ➗\n\n**Division** means sharing equally or splitting into groups.\n\n🍊 **Example:** 12 oranges shared among 4 friends = 12 ÷ 4 = **3 oranges each**\n\n**Parts of division:**\n- **Dividend** → the number being divided (12)\n- **Divisor** → the number you divide by (4)\n- **Quotient** → the answer (3)\n- **Remainder** → what's left over (if any)\n\n**Example with remainder:**\n13 ÷ 4 = 3 remainder 1 (because 4×3=12, and 13-12=1 left)\n\n**Long division steps:**\n1. How many times does the divisor go into the first digit?\n2. Multiply and write the answer\n3. Subtract\n4. Bring down the next digit\n5. Repeat!\n\nWant me to walk you through a long division problem step by step? 😊";
  }

  // ---- HUMAN BODY / HEART ----
  if (t.includes('heart') || t.includes('blood') || t.includes('pump') || (t.includes('human') && t.includes('body'))) {
    return "The human body is amazing! 💓\n\n**The Heart:**\nThe heart is a **muscular organ** about the size of your fist. It pumps blood around your entire body continuously — even when you sleep!\n\n**How it works:**\n1. Heart receives blood from the body (used blood, low in oxygen)\n2. Pumps it to the **lungs** to pick up oxygen\n3. Receives the oxygenated blood back\n4. Pumps it to the **whole body** through arteries\n5. Blood returns through veins — cycle repeats!\n\n**Key facts:**\n❤️ The heart beats about **70 times per minute**\n❤️ That's over **100,000 times per day!**\n❤️ Blood vessels in your body, laid end to end, would stretch **100,000 km!**\n\n**To keep your heart healthy:**\n✅ Exercise regularly\n✅ Eat fruits and vegetables\n✅ Drink enough water\n✅ Avoid too much sugar and junk food\n\nWhat else about the human body would you like to know? 😊";
  }

  // ---- KENYA GEOGRAPHY ----
  if ((t.includes('kenya') && (t.includes('capital') || t.includes('nairobi') || t.includes('city'))) || t.includes('county') || t.includes('province')) {
    return "Let's learn about Kenya! 🇰🇪\n\n**Capital city:** Nairobi (also called 'The Green City in the Sun')\n\n**Kenya's main cities:**\n🏙️ Nairobi — capital & largest city\n🌊 Mombasa — coastal city & major port\n🐟 Kisumu — lakeside city on Lake Victoria\n🌿 Nakuru — known for flamingos & Lake Nakuru\n🌾 Eldoret — agricultural and athletics hub\n\n**Counties:** Kenya has **47 counties** created by the 2010 Constitution under devolution.\n\n**Major lakes in Kenya:**\n💧 Lake Victoria (largest in Africa)\n💧 Lake Turkana (world's largest desert lake)\n💧 Lake Nakuru, Lake Naivasha, Lake Baringo\n\n**Major rivers:**\n🌊 River Tana (longest in Kenya)\n🌊 River Athi / Galana\n🌊 River Ewaso Ng'iro\n\n**Highest mountain:** Mount Kenya (5,199m) — second highest in Africa!\n\nWhat else about Kenya's geography? 😊";
  }

  // ---- KENYA GOVERNMENT ----
  if ((t.includes('kenya') || t.includes('kenyan')) && (t.includes('government') || t.includes('constitution') || t.includes('president') || t.includes('parliament'))) {
    return "Kenya's Government — very important for Social Studies! 🇰🇪\n\n**Kenya has 3 Arms of Government:**\n\n1️⃣ **Legislature** (Parliament) — Makes laws\n- National Assembly (350 members)\n- Senate (67 senators, one per county + more)\n\n2️⃣ **Executive** — Runs the country\n- President (Head of State & Government)\n- Deputy President\n- Cabinet Secretaries\n\n3️⃣ **Judiciary** — Interprets laws, handles justice\n- Supreme Court (highest)\n- Court of Appeal\n- High Court\n- Magistrate Courts\n\n**The 2010 Constitution** introduced **devolution** — giving power to **47 county governments** each led by a **Governor**.\n\n**National values** (Article 10): Patriotism, National Unity, Rule of Law, Democracy, Human Dignity, Human Rights, Equity, Equality, Non-discrimination.\n\nWould you like to know about elections or the Bill of Rights? 😊";
  }

  // ---- ENGLISH GRAMMAR ----
  if (t.includes('grammar') || t.includes('noun') || t.includes('verb') || t.includes('adjective') || t.includes('parts of speech') || t.includes('tense')) {
    return "English Grammar made easy! 📖\n\n**The 8 Parts of Speech:**\n\n📌 **Noun** — naming word (Nairobi, teacher, book, happiness)\n📌 **Pronoun** — replaces a noun (he, she, they, it, we)\n📌 **Verb** — action or being word (run, eat, is, were)\n📌 **Adjective** — describes a noun (tall, clever, beautiful, three)\n📌 **Adverb** — describes a verb (quickly, loudly, very, never)\n📌 **Preposition** — shows position/relationship (in, on, at, under, between)\n📌 **Conjunction** — joins words/sentences (and, but, or, because, although)\n📌 **Interjection** — expresses emotion (Oh! Wow! Ouch! Hurray!)\n\n**Example sentence:**\n*The clever student studied quietly in the library.*\n- The → article\n- clever → adjective\n- student → noun\n- studied → verb\n- quietly → adverb\n- in → preposition\n- library → noun\n\nWhat grammar topic do you need more help with? 😊";
  }

  // ---- TENSES ----
  if (t.includes('tense') || t.includes('past') || t.includes('present') || t.includes('future') || (t.includes('was') && t.includes('were'))) {
    return "Verb Tenses — let's get this right! ⏰\n\n**3 main tenses:**\n\n**1. Present Tense** (happening NOW)\n- Simple: She **walks** to school.\n- Continuous: She **is walking** to school.\n- Perfect: She **has walked** to school.\n\n**2. Past Tense** (already happened)\n- Simple: She **walked** to school.\n- Continuous: She **was walking** to school.\n- Perfect: She **had walked** to school.\n\n**3. Future Tense** (will happen)\n- Simple: She **will walk** to school.\n- Continuous: She **will be walking** to school.\n\n**Common irregular past tenses:**\n- go → went\n- eat → ate\n- run → ran\n- see → saw\n- come → came\n- buy → bought\n- teach → taught\n\n**Tip:** Regular verbs just add **-ed** for past tense: walk→walked, play→played, cook→cooked\n\nWant to practise with some sentences? 😊";
  }

  // ---- KISWAHILI ----
  if (t.includes('kiswahili') || t.includes('swahili') || t.includes('ngeli') || t.includes('wingi') || t.includes('umoja')) {
    return "Kiswahili — lugha yetu ya taifa! 🇰🇪\n\n**Sehemu za Sentensi (Parts of a Sentence):**\n- **Kitenzi** — kitendo (verb): kula, kwenda, kusoma\n- **Nomino** — jina la kitu/mtu (noun): mti, mwalimu, nyumba\n- **Kivumishi** — kuelezea nomino (adjective): mzuri, kubwa, mfupi\n\n**Ngeli za Kiswahili (Noun Classes):**\nKiswahili organises nouns into classes:\n- M-/Wa- class: **m**tu → **wa**tu (person → people)\n- M-/Mi- class: **m**ti → **m**iti (tree → trees)\n- Ki-/Vi- class: **ki**tabu → **vi**tabu (book → books)\n- N-/N- class: **n**yumba → **n**yumba (house → houses)\n\n**Mfano wa sentensi:**\nMtoto **anasoma** kitabu **kizuri**.\n(The child is reading a good book.)\n- Mtoto = noun (M-Wa class)\n- anasoma = verb (present continuous)\n- kizuri = adjective (Ki-Vi class, agreeing with kitabu)\n\nUnahitaji msaada gani zaidi katika Kiswahili? 😊";
  }

  // ---- AGRICULTURE ----
  if (t.includes('agriculture') || t.includes('farming') || t.includes('crop') || t.includes('soil') || t.includes('plant') && t.includes('grow')) {
    return "Agriculture is so important in Kenya! 🌱\n\n**Types of Farming in Kenya:**\n🌾 **Subsistence farming** — growing food for your own family (most common in rural Kenya)\n💰 **Commercial farming** — growing crops to sell (tea, coffee, flowers)\n🐄 **Pastoral farming** — keeping animals (cattle, goats, sheep)\n🌊 **Irrigation farming** — using water channels in dry areas\n\n**Major crops in Kenya:**\n☕ **Cash crops:** Tea (Kericho), Coffee (Central Kenya), Pyrethrum, Flowers\n🌽 **Food crops:** Maize, Beans, Potatoes, Cassava, Millet, Sorghum\n🍌 **Horticultural crops:** Fruits, vegetables, cut flowers\n\n**Soil types:**\n🟤 **Loam soil** — best for farming (holds water + allows drainage)\n🟡 **Sandy soil** — drains too fast, poor for most crops\n⚫ **Clay soil** — holds too much water, can flood roots\n\n**Good farming practices:**\n✅ Crop rotation (prevents soil exhaustion)\n✅ Composting (natural fertiliser)\n✅ Terracing (prevents soil erosion on hillsides)\n✅ Mulching (keeps soil moist)\n\nWhat farming topic do you need help with? 😊";
  }

  // ---- ENVIRONMENT / POLLUTION ----
  if (t.includes('environment') || t.includes('pollution') || t.includes('climate') || t.includes('global warming') || t.includes('conserv')) {
    return "The Environment — we must protect it! 🌍\n\n**Types of Pollution:**\n💨 **Air pollution** — smoke from cars, factories, burning rubbish\n💧 **Water pollution** — dumping waste in rivers and lakes\n🗑️ **Land pollution** — littering, plastic waste, chemicals\n🔊 **Noise pollution** — loud machines, matatus, construction\n\n**Effects of pollution:**\n- Diseases (breathing problems, cholera from dirty water)\n- Death of fish and animals\n- Climate change and global warming\n- Destruction of forests and habitats\n\n**Global Warming:**\nHuman activities release **CO₂ and other greenhouse gases** that trap heat in the atmosphere, causing Earth's temperature to rise. This causes:\n- Longer droughts in Kenya\n- Unpredictable rainfall\n- Melting glaciers on Mount Kenya\n- Rising sea levels\n\n**How WE can help:**\n♻️ Reduce, Reuse, Recycle\n🌱 Plant trees (Kenya's Green Belt Movement!)\n💡 Save electricity\n🚶 Walk or cycle instead of driving\n🚫 Don't litter!\n\nWhat else about the environment? 😊";
  }

  // ---- SCIENCE GENERAL ----
  if (t.includes('science') || t.includes('experiment') || t.includes('hypothesis') || t.includes('observation')) {
    return "Science is all about exploring and discovering! 🔬\n\n**The Scientific Method (how scientists work):**\n1️⃣ **Observation** — Notice something interesting\n2️⃣ **Question** — Ask WHY or HOW\n3️⃣ **Hypothesis** — Make an educated guess (prediction)\n4️⃣ **Experiment** — Test your hypothesis\n5️⃣ **Results** — Record what happened\n6️⃣ **Conclusion** — Was your hypothesis correct?\n\n**Example:**\n🔍 Observation: Plants near the window grow faster\n❓ Question: Does sunlight affect plant growth?\n💭 Hypothesis: Plants with more sunlight grow faster\n🧪 Experiment: Grow 2 plants — one in sunlight, one in darkness\n📊 Results: Sunlight plant grew 10cm, dark plant grew 2cm\n✅ Conclusion: Sunlight DOES help plants grow faster!\n\n**Key Science topics in CBC Grade 5:**\n- Photosynthesis\n- The human body\n- States of matter (solid, liquid, gas)\n- The water cycle\n- Simple machines\n- Electricity basics\n\nWhich science topic do you need help with? 😊";
  }

  // ---- STATES OF MATTER ----
  if (t.includes('solid') || t.includes('liquid') || t.includes('gas') || t.includes('state') && t.includes('matter') || t.includes('matter')) {
    return "States of Matter — everything around us! ⚗️\n\n**The 3 States of Matter:**\n\n🧱 **SOLID**\n- Has a definite shape and size\n- Particles are tightly packed\n- Examples: ice, rock, wood, book, chapati 🫓\n\n💧 **LIQUID**\n- Has a definite size but takes the shape of its container\n- Particles are loosely packed\n- Examples: water, milk, juice, uji, petrol\n\n💨 **GAS**\n- Has no definite shape or size — spreads everywhere\n- Particles are far apart and move freely\n- Examples: air, steam, smoke, oxygen\n\n**Changing states:**\n🧊→💧 **Melting** — solid to liquid (ice melting in the sun)\n💧→💨 **Evaporation** — liquid to gas (water drying up)\n💨→💧 **Condensation** — gas to liquid (steam forming water drops)\n💧→🧊 **Freezing** — liquid to solid (water freezing)\n\n**Kenyan example:** When you boil water for chai ☕, the water (liquid) turns to steam (gas) — that's evaporation!\n\nAny questions about states of matter? 😊";
  }

  // ---- SIMPLE MACHINES ----
  if (t.includes('machine') || t.includes('lever') || t.includes('pulley') || t.includes('inclined plane') || t.includes('wheel')) {
    return "Simple Machines make work easier! ⚙️\n\n**6 Types of Simple Machines:**\n\n1️⃣ **Lever** — A bar that pivots on a fulcrum\n📌 Examples: seesaw, crowbar, scissors, bottle opener\n\n2️⃣ **Wheel and Axle** — Wheel attached to a rod\n📌 Examples: bicycle wheels, steering wheel, matatu wheels 🚌\n\n3️⃣ **Pulley** — A wheel with a rope\n📌 Examples: flagpole, well bucket, crane\n\n4️⃣ **Inclined Plane** — A sloping surface\n📌 Examples: ramp, staircase, road on a hill\n\n5️⃣ **Wedge** — Two inclined planes joined\n📌 Examples: knife, axe, needle, teeth!\n\n6️⃣ **Screw** — An inclined plane wrapped around a cylinder\n📌 Examples: bolts, jar lids, corkscrews\n\n**Why use simple machines?**\nThey reduce the **effort** (force) needed to do work, or change the **direction** of force.\n\n**Formula:** Work = Force × Distance\n\nCan you name a simple machine you used today? 😊";
  }

  // ---- MATHS - PERCENTAGE ----
  if (t.includes('percent') || t.includes('%')) {
    return "Percentages — very useful in everyday life! 💯\n\n**What is a percentage?**\nA percentage is a fraction out of **100**.\n\n💡 **Per cent** means 'per hundred' in Latin!\n\n**Converting fraction to percentage:**\n¾ = 3÷4 × 100 = **75%**\n\n**Converting percentage to fraction:**\n60% = 60/100 = **3/5**\n\n**Finding percentage of a number:**\n20% of 500 = 20/100 × 500 = **100**\n\n**Real life examples in Kenya:**\n🛒 A shirt costs KSh 800. There's a 25% discount. How much do you save?\n→ 25% of 800 = 25/100 × 800 = **KSh 200 saved!**\n→ You pay: 800 - 200 = **KSh 600**\n\n📊 In a class of 40 students, 32 passed. What percentage passed?\n→ 32/40 × 100 = **80% passed!**\n\n**Quick tips:**\n- 50% = half\n- 25% = quarter\n- 10% → divide by 10\n- 1% → divide by 100\n\nWould you like a percentage practice question? 😊";
  }

  // ---- CIVICS / RIGHTS ----
  if (t.includes('right') || t.includes('citizen') || t.includes('civic') || t.includes('bill of rights') || t.includes('responsib')) {
    return "Civics and Rights — every Kenyan should know these! 🇰🇪\n\n**What is Citizenship?**\nA citizen is a person who belongs to a country and has rights and responsibilities.\n\n**Rights of Kenyan Citizens (Bill of Rights, Chapter 4):**\n✅ Right to life\n✅ Right to education\n✅ Right to health care\n✅ Right to clean water\n✅ Right to freedom of expression\n✅ Right to vote (at 18+)\n✅ Right to own property\n✅ Freedom of religion\n✅ Right to a fair trial\n✅ Protection from discrimination\n\n**Responsibilities of Citizens:**\n🤝 Obey the law\n🤝 Pay taxes\n🤝 Vote in elections\n🤝 Protect public property\n🤝 Respect others' rights\n🤝 Conserve the environment\n🤝 Report crime to police\n\n**National Symbols of Kenya:**\n🏳️ Flag (black, red, green with Maasai shield)\n🦅 Coat of Arms (two lions with shield)\n🎵 National Anthem: 'Ee Mungu Nguvu Yetu'\n\nWhat else about civics? 😊";
  }

  // ---- HEALTH ----
  if (t.includes('health') || t.includes('disease') || t.includes('malaria') || t.includes('hygiene') || t.includes('nutrition') || t.includes('food') && t.includes('nutrient')) {
    return "Health and Nutrition — taking care of our bodies! 💪\n\n**The 6 Nutrients the body needs:**\n\n1️⃣ **Carbohydrates** — Energy foods\n📌 Examples: ugali, rice, bread, potatoes, chapati\n\n2️⃣ **Proteins** — Body-building foods\n📌 Examples: beans, eggs, meat, fish, milk, ndengu\n\n3️⃣ **Fats and Oils** — Energy and warmth\n📌 Examples: cooking oil, avocado, butter, groundnuts\n\n4️⃣ **Vitamins** — Protect the body\n📌 Examples: fruits, vegetables (oranges=Vit C, carrots=Vit A)\n\n5️⃣ **Minerals** — Strong bones and teeth\n📌 Examples: milk (calcium), meat (iron), salt (iodine)\n\n6️⃣ **Water** — Most important! Every body process needs water\n📌 Drink at least 8 glasses per day\n\n**Common diseases and prevention:**\n🦟 **Malaria** → use mosquito nets, clear stagnant water\n🦠 **Cholera** → drink clean water, wash hands\n👁️ **Trachoma** → keep eyes clean, wash hands\n\n**Good hygiene habits:**\n🧼 Wash hands before eating and after toilet\n🦷 Brush teeth twice daily\n🛁 Bathe daily\n\nAny health topic you'd like to explore? 😊";
  }

  // ---- HELLO / GREETINGS ----
  if (t.includes('hello') || t.includes('hi') || t.includes('habari') || t.includes('hey') || t === 'hie' || t.length < 10 && (t.includes('helo') || t.includes('hallow'))) {
    return "Habari! Hello! 👋 Welcome to CBC Scholar AI Tutor!\n\nI'm here to help you with **any CBC subject** from Grade 1 to Grade 12.\n\nYou can ask me about:\n📐 **Mathematics** — fractions, percentages, division, geometry\n🔬 **Science** — photosynthesis, human body, water cycle, matter\n📖 **English** — grammar, tenses, composition, comprehension\n🇰🇪 **Kiswahili** — ngeli, sentensi, insha, methali\n🌍 **Social Studies** — Kenya geography, government, history\n✝️ **CRE/IRE** — Bible stories, values, Islamic teachings\n🌱 **Agriculture** — farming, soil, crops\n💪 **PE & Health** — nutrition, diseases, hygiene\n\nWhat subject are you studying today? Let's learn together! 😊";
  }

  // ---- THANK YOU ----
  if (t.includes('thank') || t.includes('asante') || t.includes('thanks')) {
    return "You're very welcome! 😊 Karibu sana!\n\nRemember — every question you ask makes you smarter. Keep it up! 🌟\n\nIs there anything else you'd like to learn today? I'm always here to help! 📚";
  }

  // ---- TRIVIA ----
  if (t.includes('trivia') || t.includes('quiz me') || t.includes('give me a question') || t.includes('test me')) {
    const trivia = [
      "Here's a trivia question for you! ⚡\n\n**Which is the tallest mountain in Kenya?**\n\nA. Mount Elgon\nB. Mount Kenya\nC. Kilimanjaro\nD. Aberdare Range\n\nThink carefully and tell me your answer! 🤔",
      "Trivia time! ⚡\n\n**How many bones does an adult human body have?**\n\nA. 150 bones\nB. 206 bones\nC. 300 bones\nD. 256 bones\n\nWhat do you think? 🤔",
      "Here's one! ⚡\n\n**What is the chemical symbol for water?**\n\nA. WA\nB. HO\nC. H₂O\nD. W₂O\n\nDo you know this one? 💧",
      "Science trivia! ⚡\n\n**Which planet is closest to the sun?**\n\nA. Venus\nB. Earth\nC. Mercury\nD. Mars\n\nTake your best guess! ☀️",
      "Kenya trivia! ⚡\n\n**How many counties does Kenya have?**\n\nA. 42\nB. 45\nC. 47\nD. 50\n\nDo you know this one? 🇰🇪"
    ];
    return trivia[Math.floor(Math.random() * trivia.length)];
  }

  // ---- DEFAULT — topic-specific helpful response ----
  const topic = text.length > 60 ? text.substring(0, 60) + '...' : text;
  return "That's a great topic to study! 📚 Let me help you with: **" + topic + "**\n\nHere's what I can tell you:\n\nIn CBC, this topic connects to real life and builds your understanding step by step. The key is to:\n\n1️⃣ **Understand the concept** — don't just memorise, understand WHY\n2️⃣ **Connect to real life** — find examples around you in Kenya\n3️⃣ **Practise** — do questions and activities\n4️⃣ **Ask questions** — just like you're doing now! 😊\n\nCould you be more specific about what you'd like to know? For example:\n- Are you asking about a **definition**?\n- Do you need an **explanation**?\n- Do you want **examples**?\n- Do you need help with a specific **question or exercise**?\n\nTell me more and I'll give you a detailed answer! 🤖";
}

document.addEventListener('DOMContentLoaded', function () {
  const ta = document.getElementById('chatInput');
  if (ta) {
    ta.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 100) + 'px';
    });
  }
});