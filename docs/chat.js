/* ===== Zikr App — RAG Chatbot ===== */
(function () {
  const KNOWLEDGE = [
    { keys: ['hello', 'hi', 'hey', 'salam', 'assalamu'], answer: 'Assalamu Alaikum! 👋 I\'m the Zikr App assistant. Ask me about dhikr, the app\'s features, or Islamic remembrance practices.' },
    { keys: ['what is zikr', 'what is dhikr', 'meaning of zikr', 'define dhikr'], answer: 'Dhikr (also spelled Zikr) means "remembrance" in Arabic. It refers to the practice of remembering Allah through phrases of praise, gratitude, and glorification. The Quran says: "Verily, in the remembrance of Allah do hearts find rest" (13:28).' },
    { keys: ['app', 'about', 'what does', 'this app', 'zikr app'], answer: 'Zikr is a React Native mobile app built with Expo and TypeScript. It provides a beautiful, guided dhikr experience with 4 categories of adhkar (remembrances), a tap counter with haptic feedback, bilingual Arabic/English text, and progress tracking.' },
    { keys: ['category', 'categories', 'how many'], answer: 'The app has 4 categories: After Salat (14 adhkar) — green theme, Morning Adhkar (17 adhkar) — amber theme, Evening Adhkar (16 adhkar) — pink theme, and Before Sleep (13 adhkar) — blue theme. Each has its own unique color palette.' },
    { keys: ['salat', 'prayer', 'after prayer', 'after salat'], answer: 'The After Salat category contains 14 adhkar to recite after completing your daily prayers. These include Ayat al-Kursi, Tasbih (SubhanAllah ×33), Tahmid (Alhamdulillah ×33), Takbir (Allahu Akbar ×33), and other Prophetic supplications.' },
    { keys: ['morning', 'sabah', 'morning adhkar'], answer: 'The Morning Adhkar category has 17 remembrances to recite after Fajr prayer until sunrise. These include Ayat al-Kursi, Surah Al-Ikhlas, Al-Falaq, An-Nas, and various morning-specific supplications for protection and blessings throughout the day.' },
    { keys: ['evening', 'masa', 'evening adhkar'], answer: 'The Evening Adhkar category contains 16 remembrances to recite after Asr prayer until Maghrib. Many overlap with morning adhkar but with evening-specific wording. They provide protection and blessings through the night.' },
    { keys: ['sleep', 'before sleep', 'bed', 'night'], answer: 'The Before Sleep category has 13 adhkar to recite before going to bed. These include blowing into your hands and reciting the last 3 surahs, the sleep dua, and Ayat al-Kursi for protection during the night.' },
    { keys: ['ayat al-kursi', 'ayatul kursi', 'kursi', 'throne verse'], answer: 'Ayat al-Kursi (The Throne Verse, Quran 2:255) is one of the most important verses. The Prophet ﷺ said whoever recites it after every obligatory prayer will be under Allah\'s protection. It appears in the After Salat, Morning, Evening, and Before Sleep categories.' },
    { keys: ['counter', 'tap', 'count', 'tasbih'], answer: 'The app features a tap-to-count system. Simply tap the screen to increment your count for each dhikr. When you complete the prescribed count, haptic feedback confirms completion, and the app auto-advances to the next dhikr. Progress bars show how far you are.' },
    { keys: ['haptic', 'vibration', 'feedback'], answer: 'The app uses Expo Haptics for tactile feedback. A light impact fires on each tap, and a success notification vibrates when you complete a dhikr\'s full count. This makes the counting experience more immersive without looking at the screen.' },
    { keys: ['arabic', 'english', 'bilingual', 'language', 'translation'], answer: 'Every dhikr is displayed in both Arabic and English. Arabic text uses the beautiful Amiri font for authentic calligraphic rendering, while English translations help non-Arabic speakers understand the meaning of what they\'re reciting.' },
    { keys: ['progress', 'track', 'bar'], answer: 'Each dhikr shows a segmented progress bar at the top of the screen. As you tap, segments fill up to show your progress. The bars use the category\'s theme colors (green for Salat, amber for Morning, pink for Evening, blue for Sleep).' },
    { keys: ['tech', 'stack', 'built with', 'react native', 'expo', 'typescript'], answer: 'Zikr is built with React Native + Expo SDK using TypeScript. It uses Expo Haptics for tactile feedback, AsyncStorage for local data persistence, the Amiri font for Arabic calligraphy, and Bebas Neue for headings. EAS Build handles app distribution.' },
    { keys: ['benefit', 'why dhikr', 'importance', 'reward'], answer: 'Dhikr has immense spiritual benefits: it brings peace to the heart, earns continuous rewards, strengthens connection with Allah, provides protection from harm, and is one of the easiest acts of worship. The Prophet ﷺ said: "Shall I not tell you the best and purest of your deeds? It is the remembrance of Allah."' },
    { keys: ['when', 'time', 'best time', 'schedule'], answer: 'The app automatically suggests the best category based on time of day: Morning adhkar after Fajr until sunrise, Evening adhkar after Asr until Maghrib, After Salat adhkar after each prayer, and Before Sleep adhkar at bedtime. The app\'s categoryForNow() function handles this.' },
    { keys: ['design', 'theme', 'color', 'ui', 'glass'], answer: 'Each category has a unique color theme: Salat uses green (#0FA34A), Morning uses warm amber (#FFB300), Evening uses pink-to-purple (#FF4E8A→#2A0A5E), and Sleep uses deep blue (#1E3A8A→#03050F). The landing page uses glass morphism with backdrop blur effects.' },
    { keys: ['help', 'feature', 'what can'], answer: 'I can tell you about: the app\'s features (counter, categories, bilingual support), Islamic dhikr concepts, specific categories (Salat, Morning, Evening, Sleep), the tech stack, and tips for building a dhikr habit. Just ask!' },
    { keys: ['a2sv', 'project', 'developer', 'who made'], answer: 'Zikr is an A2SV (Africa to Silicon Valley) project, built to help Muslims maintain their daily adhkar practice. It demonstrates modern mobile development with React Native, Expo, and TypeScript while serving a meaningful purpose.' },
    { keys: ['download', 'install', 'get the app', 'available'], answer: 'Zikr is built with Expo and can be run via EAS Build for iOS and Android. Check the GitHub repository for build instructions and the latest release information.' },
    { keys: ['subhanallah', 'alhamdulillah', 'allahu akbar', 'tasbih', 'tahmid', 'takbir'], answer: 'The core post-prayer dhikr: SubhanAllah (Glory be to Allah) ×33, Alhamdulillah (Praise be to Allah) ×33, Allahu Akbar (Allah is the Greatest) ×33 — totaling 99. Some narrations add "La ilaha illallah" to make it 100. These are among the most rewarding remembrances.' }
  ];

  const SUGGESTED = [
    'What is dhikr?',
    'Tell me about the categories',
    'How does the counter work?',
    'What are morning adhkar?'
  ];

  const fab = document.getElementById('chatFab');
  const win = document.getElementById('chatWindow');
  const closeBtn = document.getElementById('chatClose');
  const body = document.getElementById('chatBody');
  const sugBox = document.getElementById('chatSuggestions');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSend');

  let open = false;

  function toggle() {
    open = !open;
    win.style.display = open ? 'flex' : 'none';
    fab.innerHTML = open ? '✕' : '💬';
    if (open && !body.hasChildNodes()) {
      addMsg('bot', 'Assalamu Alaikum! ☪️ I\'m the Zikr assistant. Ask me about dhikr, app features, or Islamic remembrance.');
      renderSuggestions();
    }
  }

  function addMsg(role, text) {
    const d = document.createElement('div');
    d.className = 'chat-msg msg-' + role;
    d.textContent = text;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }

  function renderSuggestions() {
    sugBox.innerHTML = '';
    SUGGESTED.forEach(function (q) {
      const b = document.createElement('button');
      b.textContent = q;
      b.onclick = function () { send(q); };
      sugBox.appendChild(b);
    });
  }

  function findAnswer(q) {
    var low = q.toLowerCase();
    for (var i = 0; i < KNOWLEDGE.length; i++) {
      for (var j = 0; j < KNOWLEDGE[i].keys.length; j++) {
        if (low.indexOf(KNOWLEDGE[i].keys[j]) !== -1) return KNOWLEDGE[i].answer;
      }
    }
    return 'I\'m not sure about that. Try asking about dhikr categories, the counter feature, morning/evening adhkar, or the app\'s tech stack!';
  }

  function send(text) {
    var q = text || input.value.trim();
    if (!q) return;
    addMsg('user', q);
    input.value = '';
    sugBox.innerHTML = '';
    setTimeout(function () {
      addMsg('bot', findAnswer(q));
      renderSuggestions();
    }, 400);
  }

  fab.addEventListener('click', toggle);
  closeBtn.addEventListener('click', toggle);
  sendBtn.addEventListener('click', function () { send(); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') send();
  });
})();
