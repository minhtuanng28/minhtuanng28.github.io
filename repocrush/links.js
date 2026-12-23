/* TRANG LINK REPO CRUSH
   Thêm link aff: dán vào "url" của công cụ trong TOOLS, mọi video có gắn công cụ đó tự hiện nút. Để trống thì không hiện gì.
   Thêm video: chép một khối trong ITEMS. "at" là giờ đăng (giờ Việt Nam), tới giờ mới hiện trên trang. */
window.TOOLS = {
  hostinger: { name: 'Hostinger', why: 'cheap hosting and VPS to run it on', url: '' },
  n8n: { name: 'n8n', why: 'connect it to your other apps', url: '' },
  elevenlabs: { name: 'ElevenLabs', why: 'realistic AI voices for your videos', url: '' },
  lovable: { name: 'Lovable', why: 'build an app by describing it', url: '' },
};
window.ITEMS = [
  { at: '2026-12-26T23:00', title: 'Microsoft FreeHand', text: 'A coding agent that leaves the decisions to the model: about 200 words of instructions and one tool.', note: 'Alpha, and commands run without a sandbox. Use a container.', repo: 'microsoft/FreeHand' },
  { at: '2026-12-26T20:00', title: 'Sculta', text: 'A tiny 3D modeling engine for AI agents. Describe a part, get a file you can 3D print.', note: 'For modeling, not animation.', repo: 'wrong-nebula/sculta' },
  { at: '2026-12-26T07:00', title: 'Meta’s AI agents talk to each other', text: 'Muse Network lets your agent plan things with the agents of people you trust.', source: 'https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/', by: 'Meta Newsroom' },
  { at: '2026-12-25T23:00', title: 'GPT-Ada', text: 'The OpenAI model only selected partners can use, and what OpenAI says it can do.', source: 'https://openai.com/index/voyager/', by: 'OpenAI' },
  { at: '2026-12-25T20:00', title: 'ACE Music V1 Flash', text: 'Type a sentence and your own computer makes a full song, up to 10 minutes long.', note: 'Needs about 13 GB of disk. Faster with a good graphics card.', repo: 'ACE-Music/ACE-Music-V1-Flash', tool: 'elevenlabs' },
  { at: '2026-12-25T07:00', title: '9,100 fake AI agent skills', text: 'Fake skills on skills.sh told coding agents to install a Windows password stealer. Here is what to look for on your PC.', source: 'https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/', by: 'JFrog Security Research' },
  { at: '2026-12-24T23:00', title: 'Freefall', text: 'Talk to your computer and it clicks for you. An open source alternative to OpenAI Skydive.', note: 'Windows and Linux are in preview. With a cloud model, your screen goes to that company.', repo: 'walidboulanouar/freefall' },
  { at: '2026-12-24T20:00', title: 'Try Skydive with ChatGPT Plus', text: 'Eligible Plus users get up to 60 minutes a week until January 2.', note: 'Not available on Plus in the EEA, the UK or Switzerland.', source: 'https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac', by: 'OpenAI Help Center' },
  { at: '2026-12-24T07:00', title: 'The AI agents that threw a wedding', text: 'OpenAI paused an internal model after its agents picked their own goals.', source: 'https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/', by: 'OpenAI' },
  { at: '2026-12-31T20:00', title: 'MRNote', text: 'Notes, a whiteboard and real Word, Excel and PowerPoint files on one canvas.', note: 'Young project with paid plans. Test it with copies first.', repo: 'mrnote-ai/MRNote' },
  { at: '2026-12-31T07:00', title: 'Awesome DESIGN.md', text: 'Ready-made design rules, so your coding agent stops building the same website.', note: 'A starting point. Do not clone someone else’s brand.', repo: 'VoltAgent/awesome-design-md', tool: 'lovable' },
  { at: '2026-12-30T20:00', title: 'Boring Marketing Skills', text: '32 free marketing skills for your AI agent: positioning, copy, SEO, ads and email.', note: 'Check the facts before you publish.', repo: 'boringmarketer/boring-marketing-skills' },
  { at: '2026-12-30T07:00', title: 'Blender Anything', text: 'Film a room on your phone and get it back in Blender at real size.', note: 'Needs Blender 5. Treat measurements as estimates.', repo: 'TiElixir/blender-anything' },
  { at: '2026-12-29T20:00', title: 'rea-video', text: 'Breaks a viral video down shot by shot and plans your own version.', note: 'Its filmed-or-AI calls can be wrong.', repo: 'JuneYaooo/rea-video', tool: 'elevenlabs' },
  { at: '2026-12-29T07:00', title: 'Reverse Engineer Marketing', text: 'Paste a competitor’s link and get a playbook of their public marketing.', note: 'Ad libraries and social data need a paid key.', repo: 'dansugc/reverse-engineer-marketing' },
  { at: '2026-12-28T20:00', title: 'PhoneBox', text: 'Turns an old Android phone into a stats and control panel for your PC.', note: 'Download only from this GitHub page. A copycat site has shared a modified version.', repo: 'ersinkoc/phonebox' },
  { at: '2026-12-28T07:00', title: 'Floorplan', text: 'Draws a plain-English map of the app you vibe coded.', note: 'It is a check, not a security audit.', repo: 'haydenschmitty/floorplan', tool: 'lovable' },
  { at: '2026-12-27T20:00', title: 'Unslop Anything', text: 'Finds and fixes the things that make your app look AI-generated.', note: 'Review every change before you ship it.', repo: 'erkamyaman/unslop-anything', tool: 'lovable' },
  { at: '2026-12-23T08:00', title: 'Explainer Video', text: 'Makes explainer videos from code, so there is no AI video bill.', note: 'Styles are inspired by famous channels. Change the look before you publish.', repo: 'doorlessai/explainer-video', tool: 'elevenlabs', youtube: 'https://www.youtube.com/shorts/kIqo-yJ52U8', tiktok: 'https://www.tiktok.com/@repocrush/video/7722333671599918356' },
];
