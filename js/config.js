// Every number and word the demo's screens share. Change a number here and every screen follows.
// Sources: pearl-ops roadmap/phases/04-pay-to-read.md (Dec 8), growth/segments-and-interviews.md (Dec 9),
// and Lucas's answers of Dec 19 (weekly limit $40, money only on this site, phones in).
window.PAY = {
  perWord: 0.0032,          // dollars for each mouthed word
  hourly: 27,               // what perWord comes to at 140 words a minute, as advertised
  weeklyLimit: 40,          // dollars a week from reading; soft: a quiet notice, reading carries on unpaid
  launchVideo: "",          // the launch video file once it is out (Jan 5); empty plays a 12-second stand-in
  wordsPerMinute: 140,     // $27 an hour at $0.0032 a word
  cashOutFrom: 6.72,        // 2,100 words
  setPays: 2,               // one group's questions (1,000 words), outside the weekly limit
  setWords: 625,
  modelGoal: 540000,        // words that trigger the next Pearl model
  modelSoFar: 212480,       // the public counter's starting point in the demo
};

// The signup groups and their questions, as decided (growth/segments-and-interviews.md).
window.GROUPS = [
  { id: "student", label: "I'm a student", qs: [
    ["Where do you write the most?", ["Library", "Class", "My room", "Café", "Somewhere else"]],
    ["What do you write the most?", ["Notes", "Essays and assignments", "Messages", "AI prompts", "Something else"]],
    ["Would you mouth words to your laptop?", ["Yes", "Maybe", "No"]] ] },
  { id: "coder", label: "I write code with AI agents (Claude Code, Cursor, Codex…)", qs: [
    ["How long is your typical prompt to AI?", ["A sentence or two", "A paragraph", "Several paragraphs", "A page or more"]],
    ["Have you ever found yourself in a situation where you want to narrate a prompt, but can't due to your surroundings?", ["Yes", "No"]],
    ["How often do you find yourself in that situation?", ["Every day", "A few times a week", "A few times a month", "Rarely"]] ] },
  { id: "pro", label: "I work in healthcare, finance or law", qs: [
    ["How much of what you write at work is sensitive enough that you couldn't say it out loud near others?", ["Most of it", "Some", "A little", "None"]],
    ["Who decides which apps you can use at work?", ["I do", "My manager", "IT or compliance", "I'm not sure"]],
    ["Do you use voice dictation at work today?", ["Yes, often", "Sometimes", "No, it's not allowed", "No, I'd rather not be heard", "No, I've never tried it"]] ] },
  { id: "cowork", label: "I work in a coworking space or open office", qs: [
    ["How many hours a week do you work in your coworking space?", ["Under 10", "10 to 20", "20 to 40", "Over 40"]],
    ["When you want to talk to your laptop there, what do you usually do?", ["Talk anyway", "Type instead", "Step away", "Wait until later"]],
    ["How often do you want to talk to your laptop at your coworking space but don't?", ["Every day", "A few times a week", "A few times a month", "Rarely"]] ] },
  { id: "calls", label: "I'm on calls for much of my day", qs: [
    ["How many hours a day are you on calls?", ["Under 2", "2 to 4", "4 to 6", "Over 6"]],
    ["How often do you need to write while someone else on the call is talking?", ["Every call", "Most calls", "Some calls", "Rarely"]],
    ["If you could voice dictate during calls without anyone hearing, who would pay for that tool?", ["Me", "My company", "Not sure"]] ] },
  { id: "dictate", label: "I speak to my laptop a lot (Wispr Flow, Superwhisper, etc.)", qs: [
    ["How much of your writing do you speak instead of type?", ["Almost all", "About half", "A little"]],
    ["How often do you type instead of speak because of the people around you?", ["Every day", "A few times a week", "A few times a month", "Rarely"]],
    ["Where would you most want to dictate without a sound?", ["Open office", "Calls", "Public places", "At home with others nearby", "Nowhere"]] ] },
  { id: "teacher", label: "I'm a teacher", qs: [
    ["How often do you use voice to text?", ["Every day", "A few times a week", "Rarely", "Never"]],
    ["How much of your day is spent where you have to watch what you say, like in class?", ["Most of it", "About half", "A little", "None"]] ] },
  { id: "quiet", label: "I share my space with someone who needs quiet", qs: [
    ["How often do you use voice to text?", ["Every day", "A few times a week", "Rarely", "Never"]],
    ["How often do you need to write while someone nearby needs quiet?", ["Every day", "A few times a week", "A few times a month", "Rarely"]],
    ["What do you usually do then?", ["Type it", "Wait until later", "Leave the room"]] ] },
];

// Said while reading, at a quarter, half and three quarters of the way through.
window.CHEERS = [
  [0.25, "A quarter of the way. You're getting the hang of it."],
  [0.5, "Halfway there. Keep that pace."],
  [0.75, "Three quarters done. The end is close."],
];
