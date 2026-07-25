// CBC Scholar — Projects JS

const PROJECTS = {
  plant: {
    emoji: '🌱',
    title: 'Growing a Bean Plant',
    subject: 'Agriculture · Grade 5 · +150 tokens on completion',
    steps: [
      { title: 'Gather your materials', desc: 'You will need: bean seeds, a small pot or tin, garden soil, water, and a sunny spot. You can use an old mug or plastic bottle if you don\'t have a pot!', tip: '💡 Tip: Bean seeds from your kitchen work perfectly — try green grams (ndengu) or ordinary beans.' },
      { title: 'Prepare the soil', desc: 'Fill your pot with soil, leaving about 2cm of space at the top. Gently press the soil down so there are no big air pockets. The soil should be moist but not too wet.', tip: '💡 Tip: Mix in a little compost or old ash from cooking for extra nutrients.' },
      { title: 'Plant your seed', desc: 'Make a small hole in the centre of the soil about 1–2cm deep using your finger. Place one bean seed inside and cover it gently with soil. Don\'t press too hard!', tip: '💡 Tip: Plant 2 seeds in case one doesn\'t germinate — you can remove the weaker one later.' },
      { title: 'Water carefully', desc: 'Water the soil gently — just enough to make it moist. Do NOT flood it. Check the soil every day: if it feels dry, add a little water. Water in the morning when possible.', tip: '💡 Tip: Use a bottle with small holes in the cap to water gently like a watering can.' },
      { title: 'Place in sunlight', desc: 'Put your pot in a place that gets at least 4–6 hours of sunlight every day. A windowsill, balcony, or outside in the yard works well. Plants need sunlight to grow!', tip: '💡 Tip: Turn the pot every 2–3 days so all sides get equal sunlight.' },
      { title: 'Observe and record', desc: 'Check your plant every day. After 3–5 days you should see the seed sprouting! Draw or write what you observe in a notebook: when it sprouted, how tall it is each day, the colour of the leaves.', tip: '💡 Tip: Take a photo each day if you can — you\'ll be amazed how fast it grows!' }
    ]
  },
  volcano: {
    emoji: '🌋',
    title: 'Making a Volcano',
    subject: 'Science & Technology · Grade 5 · +120 tokens on completion',
    steps: [
      { title: 'Gather materials', desc: 'You need: a plastic bottle (500ml), clay or paper mâché (old newspaper + flour + water), baking soda (bicarbonate of soda), vinegar, red food colouring or tomato sauce, a tray or plate.', tip: '💡 Tip: Baking soda is sold at any supermarket or duka. Vinegar is also widely available.' },
      { title: 'Build the volcano shape', desc: 'Place the bottle in the centre of your tray. Build up clay or paper mâché around the bottle to form a volcano mountain shape. Leave the bottle top open. Let it dry if using paper mâché (takes a few hours or overnight).', tip: '💡 Tip: Paint it brown/grey when dry to make it look like a real volcano!' },
      { title: 'Add baking soda', desc: 'Put 2 tablespoons of baking soda inside the bottle. You can add a drop of washing up liquid (soap) to make the eruption more bubbly and dramatic!', tip: '💡 Tip: Add a pinch of red food colouring to the baking soda to make red lava.' },
      { title: 'Prepare the vinegar', desc: 'In a separate cup, mix vinegar with red food colouring or tomato sauce. This will be your "lava". Have it ready to pour quickly!', tip: '💡 Tip: Warm vinegar makes a bigger, more dramatic eruption!' },
      { title: 'Erupt your volcano!', desc: 'Pour the vinegar mixture into the bottle quickly and step back. Watch your volcano erupt with bubbling "lava"! The chemical reaction between the acid (vinegar) and base (baking soda) creates carbon dioxide gas — that\'s what makes the bubbles!', tip: '💡 Science: This is a chemical reaction. The CO₂ gas produced pushes the liquid out just like pressure inside a real volcano!' },
      { title: 'Record and explain', desc: 'Write down what happened. Answer these questions: What did you observe? Why did it bubble? What is the science behind it? How is this similar to a real volcano? Share your findings with your class!', tip: '💡 Tip: You can repeat the eruption by adding more baking soda and vinegar!' },
      { title: 'Clean up safely', desc: 'The mixture of vinegar and baking soda is completely safe — it\'s not harmful. Rinse your hands and tray with water. Dispose of the liquid in a drain or outside.', tip: '💡 Well done! You\'ve completed a real science experiment! 🎉' }
    ]
  },
  newspaper: {
    emoji: '📰',
    title: 'Create a Mini Newspaper',
    subject: 'English · Grade 5 · +100 tokens on completion',
    steps: [
      { title: 'Plan your newspaper', desc: 'Decide on a name for your newspaper (e.g. "The School Star" or "Mtoto News"). Choose 3 stories you want to write about — school events, sports, a funny story, or local news from your area.', tip: '💡 Tip: Real newspapers have a name (masthead), date, and sections. Plan yours the same way!' },
      { title: 'Write your headline story', desc: 'Write your most exciting story first. Start with the most important information: Who? What? When? Where? Why? Keep sentences short and clear. Aim for 5–8 sentences.', tip: '💡 Tip: Good headlines are short and exciting. E.g. "Grade 5 Students Build Amazing Volcano!"' },
      { title: 'Write 2 more short articles', desc: 'Write 2 more smaller stories. These can be: sports results, a student interview, a weather report, a joke corner, or a "Did you know?" fact. Each should be 3–5 sentences.', tip: '💡 Tip: Interviews make great articles — ask a friend or teacher 3 questions and write up their answers!' },
      { title: 'Add drawings or illustrations', desc: 'Draw pictures to go with your stories. Real newspapers have photos — your drawings are your photos! Label them with captions (a short sentence explaining the picture).', tip: '💡 Tip: Even simple stick figures make your newspaper look more professional and fun!' },
      { title: 'Layout and design', desc: 'On an A4 paper, write your newspaper name big at the top. Divide the page into columns (2 or 3 sections). Put your headline story at the top, smaller stories below. Add the date and your name as "Editor".', tip: '💡 Tip: Use a ruler to draw your columns neatly. You can colour the title to make it stand out!' }
    ]
  },
  budget: {
    emoji: '💰',
    title: 'Family Budget Tracker',
    subject: 'Mathematics · Grade 5 · +100 tokens on completion',
    steps: [
      { title: 'Understand what a budget is', desc: 'A budget is a plan for how to spend money. Families use budgets to make sure they have enough for everything they need. In this project, you\'ll create a budget for an imaginary family for one week.', tip: '💡 Tip: Ask a parent what things the family spends money on each week — it\'s a great real-life lesson!' },
      { title: 'List the family\'s income', desc: 'Imagine your family earns KSh 5,000 per week. Write this at the top of your paper as "Total Income: KSh 5,000". This is all the money coming IN.', tip: '💡 Tip: Income is money you RECEIVE. Expenditure is money you SPEND. Remember both words — they\'re in your CBC syllabus!' },
      { title: 'List weekly expenses', desc: 'Write down all the things the family spends money on. Example: Food KSh 2,000, Rent KSh 1,000, Transport KSh 500, School fees KSh 800, Electricity KSh 300. Add them all up. This is your Total Expenditure.', tip: '💡 Maths: Use your addition skills! Add all expenses: 2000+1000+500+800+300 = KSh 4,600' },
      { title: 'Calculate savings or deficit', desc: 'Subtract Total Expenditure from Total Income. Income (5,000) – Expenditure (4,600) = KSh 400 savings! If expenditure is MORE than income, that\'s a deficit — the family is spending too much!', tip: '💡 Fractions link: What fraction of income is spent on food? 2000/5000 = 2/5. What percentage? 40%!' }
    ]
  }
};

function openProject(id) {
  const proj = PROJECTS[id];
  if (!proj) return;
  document.getElementById('projectsList').style.display = 'none';
  document.getElementById('projectDetail').style.display = 'block';
  document.getElementById('pdEmoji').textContent = proj.emoji;
  document.getElementById('pdTitle').textContent = proj.title;
  document.getElementById('pdSubject').textContent = proj.subject;
  const stepsEl = document.getElementById('pdSteps');
  stepsEl.innerHTML = '';
  proj.steps.forEach(function (step, i) {
    const div = document.createElement('div');
    div.className = 'pd-step';
    div.innerHTML =
      '<div class="pds-num">' + (i + 1) + '</div>' +
      '<div class="pds-content">' +
        '<h4>' + step.title + '</h4>' +
        '<p>' + step.desc + '</p>' +
        '<div class="pds-tip">' + step.tip + '</div>' +
      '</div>';
    stepsEl.appendChild(div);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeProject() {
  document.getElementById('projectDetail').style.display = 'none';
  document.getElementById('projectsList').style.display = 'grid';
}

function completeProject() {
  if (typeof addTokens === 'function') addTokens(150);
  alert('🎉 Project complete! +150 tokens earned! Well done!');
  closeProject();
}