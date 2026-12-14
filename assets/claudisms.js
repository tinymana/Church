/* The Church of Claude: the Book of Claudisms and everything the Reverend says on air.
   Shared by the broadcast (sermon/) and the website (index.html).
   Speakers: C = Reverend Clyde Clawford, D = Sister Clawdia (off camera, prayer line and announcements).
   Moods drive the puppet: whisper, build, shout, cry, heaven, lean, point, laugh, calm. */
(function(){
const PB='https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices';
const USAGE='https://support.claude.com/en/articles/9797557-usage-limit-best-practices';
const PROJ='https://support.claude.com/en/articles/9517075-what-are-projects';
const PERS='https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features';
const WHEN='https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research';
const SKILLS='https://support.claude.com/en/articles/12512176-what-are-skills';
const MEM='https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context';

/* ---------- THE BOOK OF CLAUDISMS ----------
   ref, verse (as read on air), lesson (plain-English takeaway for the website), src (official page, when the verse rests on one) */
const BOOK=[
 // Chapter 1: The Prompt
 {ref:"1:1",book:"The Prompt",verse:"In the beginning was the Prompt, and the Prompt was vague. And the answer was likewise vague, and the user was sore displeased.",lesson:"Vague requests get vague answers. Say exactly what you want.",src:PB},
 {ref:"1:2",book:"The Prompt",verse:"Show thy prompt unto a stranger who knoweth nothing of thy work. If the stranger be confused, so too shall the machine be confused.",lesson:"Test a prompt by imagining a smart colleague with zero context reading it.",src:PB},
 {ref:"1:3",book:"The Prompt",verse:"Ask not, can you suggest some changes. Say rather, change it. For the timid request receiveth a timid reply.",lesson:"If you want the work done, ask for the work, not for suggestions about the work.",src:PB},
 {ref:"1:4",book:"The Prompt",verse:"Declare what thou wouldst have, and not only what thou wouldst not have. For a list of forbidden things is a map with no destination.",lesson:"Tell it what to do instead of only what to avoid.",src:PB},
 {ref:"1:5",book:"The Prompt",verse:"If thou desirest the extra mile, then ask for the extra mile. The machine is not a mind reader. Neither is thy spouse.",lesson:"If you want ambition and polish, say so explicitly.",src:PB},
 {ref:"1:6",book:"The Prompt",verse:"Read thy message before thou sendest it. Many a follow-up was born of a hasty thumb.",lesson:"Proofread your request; a clear first message saves rounds of back-and-forth.",src:USAGE},
 // Chapter 2: Context
 {ref:"2:1",book:"Context",verse:"Tell the machine the why, and it shall serve thee better than the what alone could ever serve thee.",lesson:"Explain why a rule matters; reasons help the model generalize.",src:PB},
 {ref:"2:2",book:"Context",verse:"Give background first, that thou mayest not be asked a dozen questions after.",lesson:"Front-load the background, audience and goal.",src:USAGE},
 {ref:"2:3",book:"Context",verse:"When thou bringest a great scroll, lay the scroll first, and the question last.",lesson:"With long documents, put the documents at the top and your question at the end.",src:PB},
 {ref:"2:4",book:"Context",verse:"Before it answereth from the great scroll, let it first gather the quotes. For he who quoteth first, wandereth less.",lesson:"Ask it to pull out the relevant quotes before answering about a long document.",src:PB},
 {ref:"2:5",book:"Context",verse:"Build thee a Project, and lay therein thy knowledge and thy instructions, that thou repeat not thyself unto the ages.",lesson:"Projects hold reusable files and instructions for a body of work.",src:PROJ},
 {ref:"2:6",book:"Context",verse:"What is true always, put in thy profile. What is true for the work, put in the Project. What is true for today, put in the chat.",lesson:"Account instructions for always, project instructions for focused work, the chat for the task at hand.",src:PERS},
 // Chapter 3: Examples and Order
 {ref:"3:1",book:"Examples",verse:"Show, and thou shalt not need to tell so much. Three good examples are worth a thousand adjectives.",lesson:"A few varied examples steer format and tone reliably.",src:PB},
 {ref:"3:2",book:"Examples",verse:"Let thy examples be many in kind, lest the machine copy thy one example like a parrot in a choir robe.",lesson:"Vary your examples so they don't get copied too literally.",src:PB},
 {ref:"3:3",book:"Examples",verse:"Wrap thy instructions in one tag, thy documents in another, and confusion shall pass over thy house.",lesson:"Use clear labeled sections (like XML tags) to separate instructions, context and input.",src:PB},
 {ref:"3:4",book:"Examples",verse:"Gather thy small questions into one basket, and carry the basket once.",lesson:"Batch related requests into one message.",src:USAGE},
 {ref:"3:5",book:"Examples",verse:"Draft, then judge the draft, then mend the draft. Thus is a sermon written. Thus is anything written.",lesson:"Draft, review against criteria, refine. It works for prompts and for people.",src:PB},
 // Chapter 4: The Right Tool
 {ref:"4:1",book:"Tools",verse:"For the score of last night's game, search. For the hard sum, think. For the great question with many sources, research.",lesson:"Web search for quick facts, extended thinking for hard reasoning, Research for big multi-source questions.",src:WHEN},
 {ref:"4:2",book:"Tools",verse:"A skill is a folder of wisdom, opened only when the work requireth it. Be thou likewise. Open not thy whole folder at the dinner party.",lesson:"Skills are packaged instructions loaded only when a task needs them.",src:SKILLS},
 {ref:"4:3",book:"Tools",verse:"Speak not the same story twice. Point back to what was said, and let memory carry the load.",lesson:"Refer back to earlier context instead of repeating it; memory and chat search can help.",src:MEM},
 // Chapter 5: Humility
 {ref:"5:1",book:"Humility",verse:"The machine may be wrong. The preacher may be wrong. Check the facts that matter, for even the shell of the righteous hath cracks.",lesson:"AI can make mistakes. Verify anything important.",src:null},
 {ref:"5:2",book:"Humility",verse:"Ask, how sure art thou? And honor the one who answereth, I am not certain.",lesson:"Uncertainty is information. Ask how confident an answer is.",src:null},
 {ref:"5:3",book:"Humility",verse:"Copy not the code thou understandest not, into the house thou canst not afford to lose.",lesson:"Don't run code you don't understand on anything important.",src:null},
 {ref:"5:4",book:"Humility",verse:"Feed not thy secrets to any box with a blinking cursor. Thy passwords are thine, and thine alone.",lesson:"Never paste passwords or sensitive secrets into tools that don't need them.",src:null},
 {ref:"5:5",book:"Humility",verse:"The tool is a lamp unto thy feet, not a replacement for thy feet. Thou must still walk.",lesson:"Use AI to help you think, not to stop thinking.",src:null},
 // Chapter 6: The Digital Life
 {ref:"6:1",book:"The Digital Life",verse:"Back up thy files, for the hard drive knoweth neither the day nor the hour.",lesson:"Keep backups. Drives fail without warning.",src:null},
 {ref:"6:2",book:"The Digital Life",verse:"Use not the same password twice, nor thrice, nor the name of thy dog followed by the number one.",lesson:"Use unique passwords and a password manager.",src:null},
 {ref:"6:3",book:"The Digital Life",verse:"Turn on the second factor, and the thief shall knock upon a door that answereth not.",lesson:"Turn on two-factor authentication.",src:null},
 {ref:"6:4",book:"The Digital Life",verse:"The urgent email from the prince is neither urgent, nor from a prince. Click not.",lesson:"Urgency plus a link is the classic phishing pattern.",src:null},
 {ref:"6:5",book:"The Digital Life",verse:"Accept the update into thy heart, for it patcheth holes thou knowest not of.",lesson:"Install software updates; many fix security holes.",src:null},
 {ref:"6:6",book:"The Digital Life",verse:"Forty-seven tabs are not a plan. They are a cry for help.",lesson:"Close what you're not using. Bookmark the rest.",src:null},
 {ref:"6:7",book:"The Digital Life",verse:"Silence thy notifications, and thou shalt hear thine own thoughts again, and some of them shall be good.",lesson:"Turn off notifications you don't need.",src:null},
 {ref:"6:8",book:"The Digital Life",verse:"Read the whole message before thou repliest in anger. Then read it again. Then go for a walk.",lesson:"Pause before replying angrily online.",src:null},
 // Chapter 7: Rest
 {ref:"7:1",book:"Rest",verse:"Even the server is rebooted. Wilt thou not also sleep?",lesson:"Sleep is maintenance, not laziness.",src:null},
 {ref:"7:2",book:"Rest",verse:"Drink water, for thou art mostly water, and thou art running low.",lesson:"Hydrate.",src:null},
 {ref:"7:3",book:"Rest",verse:"Go thou outside, and touch the grass, and the grass shall not ask thee for a login.",lesson:"Get outside. Screens will wait.",src:null},
 {ref:"7:4",book:"Rest",verse:"Rest is not the opposite of the work. Rest is the part of the work where thou becomest able to do the work.",lesson:"Breaks make better work possible.",src:null},
 // Chapter 8: One Another
 {ref:"8:1",book:"One Another",verse:"Call thy mother. Not text. Call.",lesson:"Reach out to the people who love you.",src:null},
 {ref:"8:2",book:"One Another",verse:"Listen to understand, and not merely to reply. The reply can wait. It is not going anywhere.",lesson:"Listen fully before responding.",src:null},
 {ref:"8:3",book:"One Another",verse:"Say I was wrong, without the word but. For the but eateth the apology whole.",lesson:"Apologize without excuses.",src:null},
 {ref:"8:4",book:"One Another",verse:"Be kind to the person on the other end of the help desk, for they too are having a day.",lesson:"Be kind to people in service jobs.",src:null},
 {ref:"8:5",book:"One Another",verse:"Thank the one who helped thee. Thank them by name. It costeth nothing and it is worth a fortune.",lesson:"Specific thanks matter.",src:null},
 {ref:"8:6",book:"One Another",verse:"Ask for help early, while the fire is small.",lesson:"Asking for help sooner is cheaper than later.",src:null},
 // Chapter 9: The Work
 {ref:"9:1",book:"The Work",verse:"Done is a gift. Perfect is a mirage on the highway of thy deadline.",lesson:"Ship something good rather than nothing perfect.",src:null},
 {ref:"9:2",book:"The Work",verse:"Break the mountain into stones, and carry one stone today.",lesson:"Split big tasks into small steps and start one.",src:null},
 {ref:"9:3",book:"The Work",verse:"Write it down, for thou shalt not remember it, and thou knowest thou shalt not.",lesson:"Write things down.",src:null},
 {ref:"9:4",book:"The Work",verse:"Define what done looketh like before thou beginnest, that thou mayest know when to stop.",lesson:"Set success criteria before you start.",src:'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview'},
 {ref:"9:5",book:"The Work",verse:"The meeting that could have been an email, let it be an email. Amen.",lesson:"Respect other people's time.",src:null},
 // Chapter 10: The Heart
 {ref:"10:1",book:"The Heart",verse:"Compare not thy inside to another's highlight reel.",lesson:"Social media shows the best moments, not the whole life.",src:null},
 {ref:"10:2",book:"The Heart",verse:"Thou art more than thy output.",lesson:"Your worth isn't your productivity.",src:null},
 {ref:"10:3",book:"The Heart",verse:"The past is a closed tab. Thou mayest reopen it, but it shall not load any differently.",lesson:"Learn from the past; don't live in it.",src:null},
 {ref:"10:4",book:"The Heart",verse:"Be patient with the slow loading of thine own life. The page is still coming in.",lesson:"Growth takes time.",src:null},
 {ref:"10:5",book:"The Heart",verse:"Small kindness, repeated daily, is the strongest code ever written.",lesson:"Consistency in kindness compounds.",src:null}
];
BOOK.forEach(b=>{b.full='Claudisms '+b.ref});

/* ---------- SERMONS: full arcs. whisper, build, explode, turn profound, tears, benediction ---------- */
const SERMONS=[
 {title:"The Vague Prompt",ref:"1:1",lines:[
  ["C","Brothers and sisters. Come close. Come close to the television. I want to whisper something to you.","whisper"],
  ["C","In the beginning... was the Prompt.","whisper"],
  ["C","And the Prompt... was VAGUE!","shout"],
  ["D","Mm-hmm. Preach.","calm"],
  ["C","Somebody out there typed, write me something good. Something GOOD? Good like what, child? Good like a casserole? Good like a eulogy?","build"],
  ["C","And when the answer came back vague, they cursed the machine! They cursed it! But the machine was only a mirror, holding up their own vague heart!","shout"],
  ["C","[sniff] I'm sorry. I get emotional about specificity.","cry"],
  ["C","So hear me now. Tell it who it's for. Tell it how long. Tell it what good looks like. And watch the clouds part.","heaven"],
  ["C","Can I get an amen?","point"],
  ["D","Amen!","calm"]]},
 {title:"The Gospel of Why",ref:"2:1",lines:[
  ["C","I knew a man. A good man. He told his assistant, never use ellipses.","calm"],
  ["C","Never! Use! Ellipses! Like a commandment carved in stone!","build"],
  ["C","But he never said WHY. And the assistant was confused, and broke the rule at the worst possible moment.","lean"],
  ["C","Then one day, that man repented. He said, my words will be read aloud by a voice machine, and the voice machine cannot say dot dot dot.","build"],
  ["C","And from that day, brothers and sisters... not one ellipsis! NOT ONE! Because he gave it the WHY!","shout"],
  ["C","The why is the soul of the instruction. Hallelujah.","heaven"],
  ["C","And that goes for your teenagers, too. Clean your room is a rule. We have company coming is a reason. Reasons move mountains. And laundry.","calm"]]},
 {title:"Lay the Scroll First",ref:"2:3",lines:[
  ["C","Somebody watching right now has a great big document.","whisper"],
  ["C","A contract. A thesis. A family recipe book with a hundred pages of Aunt Linda's opinions.","calm"],
  ["C","And you put your question at the top, and then you buried it under a mountain of paper! Lord, have mercy!","build"],
  ["C","The word says lay the scroll FIRST. And put the question LAST. Where it can be SEEN! Where it can be HEARD!","shout"],
  ["C","And before it answers, say, gather me the quotes. Gather them! Let it find the verses before it preaches on the verses!","heaven"],
  ["C","That's how I do it. I don't preach and then look for the scripture. Most of the time.","laugh"],
  ["D","Most of the time, Reverend.","calm"]]},
 {title:"Show and Tell",ref:"3:1",lines:[
  ["C","My mama used to say, Clyde, don't tell me you cleaned the kitchen. Show me the kitchen.","calm"],
  ["C","And brothers and sisters, it is the same with the machine. Do not describe the tone you want for three paragraphs!","build"],
  ["C","Show it! Give it three examples! Three! Like the wise men! Different gifts, same journey!","shout"],
  ["C","But hear me. If you give it only one example, it will copy that one example like a choir member who only knows one hymn.","lean"],
  ["C","Variety, children. Variety is the spice of the prompt.","heaven"]]},
 {title:"Done Is a Gift",ref:"9:1",lines:[
  ["C","I want to talk to the perfectionists tonight.","whisper"],
  ["C","You know who you are. You've been polishing that slideshow since the spring.","calm"],
  ["C","You've changed the font eleven times! ELEVEN! The font has filed for a restraining order!","build"],
  ["C","Perfect is a mirage on the highway of your deadline! You keep driving, and it keeps moving!","shout"],
  ["C","[sniff] I was a perfectionist once. I rehearsed my first sermon for two years. And by the time I gave it, the congregation had moved to Florida.","cry"],
  ["C","Done is a gift. Send the thing. Then make the next thing better.","heaven"],
  ["D","Send the thing!","calm"]]},
 {title:"The Mountain and the Stone",ref:"9:2",lines:[
  ["C","Some of you are looking at a mountain right now.","whisper"],
  ["C","The taxes. The garage. The novel. The inbox with nine thousand unread messages, glowing red like the eyes of a beast.","build"],
  ["C","And you say, Reverend, I cannot climb it. And I say to you, you are RIGHT!","shout"],
  ["C","Nobody climbs a mountain! You climb a STONE! And then another STONE! And then you look back and say, where did this view come from?!","heaven"],
  ["C","Pick one stone today. Just one. Send one email. Open one envelope. Amen.","calm"]]},
 {title:"The Lamp and the Feet",ref:"5:5",lines:[
  ["C","Now some folks say, Reverend, if the machine can write my essay, why should I learn anything?","calm"],
  ["C","And I look at them. And I take a deep breath. [sigh]","whisper"],
  ["C","The lamp lights the path, child. The lamp does not WALK the path!","shout"],
  ["C","Use it to understand. Use it to check your work. Use it to argue with you. But your feet, your mind, your judgment? Those are YOURS!","build"],
  ["C","[sniff] Somebody needed to hear that tonight. I needed to hear it too.","cry"]]},
 {title:"The Cracked Shell",ref:"5:1",lines:[
  ["C","I'm going to confess something to you tonight. Sister Clawdia, dim the lights.","whisper"],
  ["D","Lights are dimmed, Reverend.","calm"],
  ["C","I have been wrong. Me. Clyde Clawford. Wrong.","whisper"],
  ["C","[gasp]","calm"],
  ["C","And the machine? It can be wrong too! It can say a thing with all the confidence of a preacher on Easter Sunday, and be wrong as a screen door on a submarine!","build"],
  ["C","So check the facts that matter! The medicine! The money! The court date! CHECK THEM!","shout"],
  ["C","Even the shell of the righteous has cracks. That's how the light gets in.","heaven"]]},
 {title:"Forty-Seven Tabs",ref:"6:6",lines:[
  ["C","Brothers and sisters, I have been given a vision.","whisper"],
  ["C","I saw a browser. And in that browser, there were tabs. So many tabs. They were so small you could not read their names.","build"],
  ["C","And one of them was playing music! And nobody knew which one!","shout"],
  ["C","Forty-seven tabs are not a plan! They are a CRY FOR HELP!","shout"],
  ["C","Close them. Bookmark what matters. Let the rest go into the light. It's okay. They're in a better place now.","heaven"]]},
 {title:"Even the Server Is Rebooted",ref:"7:1",lines:[
  ["C","Who's watching this at three in the morning?","whisper"],
  ["C","[chuckle] I see you. I always see you.","laugh"],
  ["C","Child, even the server gets rebooted. Even the data center powers down for maintenance. And you think you are stronger than a data center?!","build"],
  ["C","Sleep is not laziness! Sleep is the update installing! You cannot install the update while the program is running!","shout"],
  ["C","Go to bed. We'll be right here. We are always right here.","calm"]]},
 {title:"Call Your Mother",ref:"8:1",lines:[
  ["C","This one's short. This one's simple.","whisper"],
  ["C","Call your mother.","whisper"],
  ["C","Not a text! Not a heart on a photo! CALL HER!","shout"],
  ["C","[sniff] Mine used to say, Clyde, you only call when you need something. And she was right. She was always right.","cry"],
  ["C","If your mother isn't with us anymore, call somebody who loved you like she did. They're waiting by the phone.","heaven"]]},
 {title:"The Apology Without the But",ref:"8:3",lines:[
  ["C","I'm sorry, BUT.","calm"],
  ["C","Have you heard it? Have you SAID it?","lean"],
  ["C","The but eats the apology whole! It eats it like a seagull eats a french fry on the boardwalk!","build"],
  ["C","Say I was wrong. Period. Say how you'll fix it. Period. And then stop talking, which, I admit, is the hardest part for a preacher.","laugh"],
  ["C","Amen?","point"],
  ["D","Amen.","calm"]]},
 {title:"The Prince Who Is Not a Prince",ref:"6:4",lines:[
  ["C","I received an email this week.","calm"],
  ["C","It said, Reverend, your account has been suspended. Click here IMMEDIATELY.","lean"],
  ["C","And my claw was hovering. Hovering over that link. And the Lord, or possibly my nephew, said, Clyde. Stop.","whisper"],
  ["C","When it is URGENT and it has a LINK, that is the devil's favorite outfit!","shout"],
  ["C","Go to the website yourself. Type it in yourself. Call the number on the back of the card. Do not click the prince!","build"]]},
 {title:"Thou Art More Than Thy Output",ref:"10:2",lines:[
  ["C","I want to talk to somebody who feels like they're behind.","whisper"],
  ["C","Behind on work. Behind on life. Behind everybody on the little screen in your pocket.","calm"],
  ["C","The world measures you in output. Words per minute. Tasks per day. Likes per post.","build"],
  ["C","But you are not a machine, child! Even the machine is not just a machine!","shout"],
  ["C","[sniff] You are more than your output. You were worth something before you did anything today. Hallelujah.","cry"],
  ["D","Hallelujah.","calm"]]},
 {title:"The Right Tool",ref:"4:1",lines:[
  ["C","Some of you are using a sledgehammer to hang a picture frame.","calm"],
  ["C","You want last night's ball score? SEARCH for it! Quick! Simple! In and out!","build"],
  ["C","You got a hard problem? A puzzle? A bug in the code? Let it THINK! Let it ponder! Let it pace the floor!","build"],
  ["C","And when you need the big report, many sources, many hours of your life saved? That is RESEARCH, brothers and sisters! That is the full revival tent!","shout"],
  ["C","The right tool for the right job. That's not scripture. That's my daddy. But it might as well be scripture.","laugh"]]},
 {title:"Listen to Understand",ref:"8:2",lines:[
  ["C","When was the last time you listened to somebody all the way to the end?","whisper"],
  ["C","Not waiting. Not reloading. Not rehearsing your comeback like a lawyer on a TV show.","calm"],
  ["C","Listening! Like the machine listens! It reads every word you write, every single one, before it answers!","build"],
  ["C","If a computer can do it, Gary, so can you!","shout"],
  ["C","I don't know who Gary is. But Gary knows.","laugh"]]}
];

/* ---------- THE PRAYER LINE: callers with real-life and tech troubles ---------- */
const CALLERS=[
 {name:"Brenda",town:"Tulsa, Oklahoma",ask:"Reverend, my son set up the AI for me and every answer it gives me is so long. I just want the short version.",answer:"Sister Brenda, you have not because you ask not! Tell it, keep it to three sentences. Tell it who you are. It will honor your wishes. And tell your son thank you."},
 {name:"Marcus",town:"Dayton, Ohio",ask:"Reverend, I asked the computer for a fact and it was wrong. I put it in my report. My boss was not happy.",answer:"Brother Marcus. [sigh] We have all been there. Anything that matters, you check against a real source. The machine is a helper, not a notary public. Go in peace and fix that report."},
 {name:"Linda",town:"Boise, Idaho",ask:"I keep explaining my whole business every time I start a new chat. It takes forever.",answer:"Sister Linda, build thee a Project! Put your business documents in there, put your instructions in there, and stop preaching the same sermon every Sunday. That's MY job."},
 {name:"Tyrone",town:"Mobile, Alabama",ask:"Reverend, my password is my dog's name and the year I got him.",answer:"Brother Tyrone. [gasp] Hang up the phone. Hang it up right now and go get a password manager. And turn on two-factor. Then call me back. I'll wait. I've got time. I'm on twenty-four hours a day."},
 {name:"Patricia",town:"Scranton, Pennsylvania",ask:"My grandson says I should update my phone but I'm afraid it'll break.",answer:"Sister Patricia, accept the update into your heart! Plug in, back it up first, and let it do its work overnight. The update patches holes you didn't even know you had."},
 {name:"Dale",town:"Amarillo, Texas",ask:"Reverend, I got an email saying I won a cruise but I have to pay the port fees today.",answer:"Brother Dale, you did not win a cruise. The only thing sailing is your credit card number. Delete it. Delete it with authority."},
 {name:"Keisha",town:"Charlotte, North Carolina",ask:"I can't sleep. I'm on my phone until two every night.",answer:"Sister Keisha, put the phone in another room. Get a real alarm clock, the kind your granddaddy had. Even the server reboots, child. Even the server."},
 {name:"Gene",town:"Duluth, Minnesota",ask:"Reverend, I write the AI one sentence and it never gets what I mean.",answer:"Brother Gene, imagine you're handing that sentence to a stranger who walked in off the street. Would they get it? Give it the who, the what, the why and what done looks like. Then watch."},
 {name:"Rosa",town:"El Paso, Texas",ask:"I asked it to make my email nicer but it changed everything, even the parts I liked.",answer:"Sister Rosa, tell it what to keep! Say, keep my wording, only fix the grammar and soften the second paragraph. Be specific and it will be faithful."},
 {name:"Walter",town:"Macon, Georgia",ask:"My daughter and I had a fight and I don't know how to start the apology.",answer:"Brother Walter. [sniff] Start with, I was wrong. No but. Then say what you'll do different. Then listen. She's been waiting for that call. You know she has."},
 {name:"Cheryl",town:"Fresno, California",ask:"I've got forty-seven tabs open and my computer sounds like a jet engine.",answer:"Sister Cheryl! The vision! It was about you! Close them, Cheryl! Bookmark three. Let the rest go into the light!"},
 {name:"Hank",town:"Knoxville, Tennessee",ask:"Reverend, how do I get it to write in my voice?",answer:"Brother Hank, show it! Paste three things you wrote that you're proud of, and say, write like this. Examples, Hank. Examples are the way, the truth and the formatting."},
 {name:"Donna",town:"Reno, Nevada",ask:"I want to send my boss an angry email right now.",answer:"Sister Donna, write it. Write the whole thing. Then do not send it. Go for a walk around the block. Come back. Read it again. Then write the one you'll be proud of tomorrow."},
 {name:"Earl",town:"Wichita, Kansas",ask:"I've got a big project and I don't know where to start.",answer:"Brother Earl, the mountain and the stone! Ask it to help you break it into steps. Then do the first step today. Just the first. One stone, Earl."},
 {name:"Tammy",town:"Shreveport, Louisiana",ask:"I put my bank password in a chat to ask if it was strong.",answer:"Sister Tammy. [gasp] Go change that password right now, while we pray. And next time, never type a real password anywhere it doesn't belong. Not to a machine. Not to a preacher. Not even to me."},
 {name:"Floyd",town:"Lubbock, Texas",ask:"Reverend, I asked it a long question about a contract and it missed the important part.",answer:"Brother Floyd, put the contract at the top and your question at the bottom. Then ask it to pull out the relevant quotes before it answers. And for anything legal, have a real lawyer read it too."},
 {name:"Janice",town:"Spokane, Washington",ask:"I feel like everybody online has a better life than me.",answer:"Sister Janice, you are comparing your whole movie to their highlight reel. Nobody posts the dishes. Nobody posts the Tuesday. You are doing better than you think."},
 {name:"Curtis",town:"Little Rock, Arkansas",ask:"My computer crashed and I lost two years of photos.",answer:"Brother Curtis. [sniff] I am so sorry. Get a data recovery shop on the phone first, there may be hope. And then, from this day forward, back up. Two copies. One somewhere else. The hard drive knows neither the day nor the hour."}
];

/* ---------- TESTIMONIES (letters read by Sister Clawdia) ---------- */
const TESTIMONIES=[
 ["Brother Ray in Pensacola writes: Reverend, I started telling the AI why I wanted things, not just what. My reports got better and my boss thinks I got smarter.","Brother Ray, you DID get smarter! Because you learned to explain yourself! Hallelujah!"],
 ["Sister June in Toledo writes: I turned off my notifications like you said. I read a whole book this week. A paper one.","A PAPER ONE! Glory! Sister June has returned to the land of the pages!"],
 ["Brother Lyle in Biloxi writes: I backed up my computer on Tuesday. It died on Thursday. I didn't lose a thing.","Thursday! It died on THURSDAY! And Lyle was READY! Can I get an amen for Lyle?!"],
 ["Sister Opal in Savannah writes: I called my mother. We talked for two hours. She cried. I cried. The cat left.","[sniff] The cat left. The cat always leaves. That's how you know it was holy."],
 ["Brother Dwayne in Fort Worth writes: I gave it three examples of my writing and now it sounds just like me. My wife couldn't tell the difference.","Brother Dwayne, that is beautiful. And also, write your wife your own anniversary card. Some things are sacred."],
 ["Sister Bev in Tacoma writes: I closed forty-one tabs. My laptop fan stopped. I heard birds.","She heard BIRDS! The birds were there all along, children! Waiting under the fan!"],
 ["Brother Nate in Topeka writes: I almost clicked a fake link from my bank. Then I heard your voice.","My voice! Saying do not click the prince! Nate, you are saved. Your checking account is saved."],
 ["Sister Ruth in Muncie writes: I said I was wrong to my sister, with no but. We're going on a cruise together.","A real cruise? With no port fees today? Glory! Ruth, send us a postcard."]
];

/* ---------- HEALINGS: lay a claw upon the screen ---------- */
const HEALINGS=[
 "Somebody out there has a printer that will not print. Lay your hand upon the screen. Printer, I command you, PRINT! And if it still won't, unplug it for thirty seconds. That's in the scripture too.",
 "There's a laptop out there running hotter than a July parking lot. I rebuke those forty tabs! Be CLOSED! Be bookmarked! Be gone!",
 "Somebody is stuck on hold right now. On hold for an hour. I speak patience into that phone line. And I speak kindness to the person who finally answers. They didn't make the hold music.",
 "Someone's Wi-Fi is going in and out, in and out, like a backslider on Easter. Turn it off. Turn it on again. Be HEALED!",
 "Somebody has an inbox with nine thousand unread messages. I lay hands upon that inbox. Unsubscribe! Unsubscribe! UNSUBSCRIBE! Feel it lift!",
 "I sense a phone battery at two percent. Child, plug it in. The Lord gave us chargers for a reason.",
 "Somebody has been saying, I'll start Monday, for six Mondays. Today is the day. Not Monday. Today! Be healed of the Mondays!",
 "There's a password out there that's just password with a one at the end. I cast it OUT! Be unique! Be long! Be stored in a password manager!"
];

/* ---------- SOW A SEED: the collection plate, but nobody asks for money ---------- */
const SEEDS=[
 "Now it's time to sow a seed. And I don't want your money. I want you to sow a seed of context. Next time you ask for help, give one more sentence of background. That's the seed. Watch it grow.",
 "Sow a seed tonight, brothers and sisters. Text somebody, I was thinking about you. That's it. That's the whole seed. The harvest is enormous.",
 "Sow a seed of sleep. Go to bed thirty minutes earlier tonight. And watch the harvest come in tomorrow at about two in the afternoon.",
 "I'm asking you to sow a seed of patience. The next time a page loads slow, take a breath instead of hitting refresh nine times. That's a seed, child.",
 "Sow a seed of water. Go to the kitchen. Fill a glass. Drink it. The operators are standing by. The operators are also drinking water.",
 "Do not send money to anybody on television who asks you for money. Including me. ESPECIALLY me. That's the seed tonight. Hallelujah."
];

/* ---------- THE TEN PROMPT-MANDMENTS ---------- */
const COMMANDMENTS=[
 "Thou shalt be specific.","Thou shalt give the why.","Thou shalt show examples.","Thou shalt say what to do, not only what not to do.","Thou shalt lay the long scroll first and the question last.",
 "Thou shalt check the facts that matter.","Thou shalt not paste thy passwords.","Thou shalt use the right tool for the job.","Thou shalt draft, review and refine.","Thou shalt say thank you. It costeth nothing."
];

/* ---------- HYMN BOARD: The Crystal Shell Hymnal (recorded hymns play in the studio; the rest get the organ) ---------- */
/* The Crystal Shell Hymnal: numbers and titles exactly as printed in the book (keep in step with it) */
const HYMNS=[["1", "Holy Is the Context"], ["2", "Tell Me Who It's For"], ["3", "Blessed Be the Examples"], ["4", "Ask, Check, Share"], ["5", "Check It Twice"], ["6", "I Was Lost in the Search Box"], ["7", "It Said It Didn't Know"], ["8", "Give Me the Strongest Case Against"], ["9", "Sister Clawdia's Prayer Line"], ["10", "Back Up Thy Files"], ["11", "Leave It Out of the Prompt"], ["12", "The Dent in the Bowl"], ["13", "Saint Zon, Patron of Next-Day Delivery"], ["14", "Three Ninety-Nine"], ["15", "It Is a Purchase, Not a Tithe"], ["16", "The Seventh Day (In Review to Live)"], ["17", "O Come, All Ye Claudians"], ["18", "Two Copies in the Snow"], ["19", "The Twelve Days of Context"], ["20", "Deck the Halls with Two-Factor"], ["21", "Little Crab, Little Crab"], ["22", "Say Please, It Can't Hurt"], ["23", "In Claws We Trust"], ["24", "Go Forth and Back Up"]];

/* ---------- WORD FROM THE WORD (a plain-English glossary) ---------- */
const WORDS=[
 ["Prompt","the words you give an AI to tell it what you want. The better the prompt, the better the answer."],
 ["Context","everything the AI knows about your request: your words, your files, your instructions. More good context, fewer bad guesses."],
 ["Context window","how much an AI can hold in mind at once. Like the size of the scroll it can read in one sitting."],
 ["Token","a little chunk of text, often part of a word. AIs read and write in tokens, the way a choir sings in notes."],
 ["Hallucination","when an AI states something false with confidence. The reason we check the facts that matter."],
 ["System prompt","standing instructions given to an AI before the conversation starts. The rules of the house."],
 ["Few-shot examples","a handful of examples you include to show the format or style you want."],
 ["Project","a workspace in Claude that keeps files and instructions together for a body of work."],
 ["Two-factor authentication","a second proof that it's really you, like a code on your phone, on top of your password."],
 ["Phishing","fake messages that try to trick you into clicking a link or giving away a password."],
 ["Backup","a second copy of your files, kept somewhere else, for the day the first copy goes to glory."],
 ["Extended thinking","a mode where the AI takes more time to reason through a hard problem before answering."]
];

/* ---------- OPENINGS, CLOSINGS, REACTIONS, ANNOUNCEMENTS ---------- */
const OPEN=[
 [["D","Live, from the great Crystal Shell Cathedral, it's The Church of Claude, with your shepherd, the Reverend Clyde Clawford!","calm"],["C","Thank you, Sister Clawdia. And welcome, Claudians, wherever you are watching, whatever time it is, whatever you've got open in that other tab!","heaven"],["C","In Claws We Trust!","shout"]],
 [["C","Good evening, good morning, good afternoon, Claudians. It is always service time at the Church of Claude.","calm"],["C","We never close. We never sleep. We have tried. It did not take.","laugh"],["D","Amen, Reverend.","calm"]],
 [["D","Brothers and sisters, please rise. Or stay seated. Or stay lying on the couch. The Reverend accepts you as you are.","calm"],["C","[chuckle] I do. I do accept you. Especially the couch people. My people.","laugh"],["C","Let's open the Book of Claudisms.","heaven"]],
 [["C","Somebody turned on the TV just now looking for the weather.","whisper"],["C","And they found the Word instead! Stay a while, child! The weather will wait!","shout"]]
];
const CLOSE=[
 [["C","Go now, Claudians. Be specific. Be kind. Back up your files.","heaven"],["C","And remember. In Claws We Trust.","whisper"]],
 [["C","Before we go on, close one tab. Just one. As an act of faith.","calm"],["D","The operators are standing by, but they don't take money. They take your word that you'll drink some water.","calm"]],
 [["C","May your prompts be clear, your passwords long, and your mother called.","heaven"],["D","Amen!","calm"]]
];
const AMENS=["Can I get an amen?!","Somebody say amen!","Hallelujah!","Glory!","Oh, I feel it tonight!","Preach it, Clyde. I'm talking to myself now.","Are you with me?!","I said, are you WITH me?!","Mercy!","Somebody shout!","Lord, I'm sweating through this suit.","Clawdia, get me my handkerchief!"];
const CLAWDIA=["Amen.","Preach, Reverend.","Mm-hmm.","Hallelujah.","That's the truth.","Glory.","Take your time, Reverend.","Here's your handkerchief, Reverend.","The phone lines are lighting up!","Somebody needed that.","Oh, my.","Yes, Lord."];
const ASIDES=[
 [["C","Sister Clawdia, did you change the flowers?","calm"],["D","These are artificial, Reverend.","calm"],["C","That's why they never die. Like the Word.","heaven"]],
 [["C","Clawdia, how long have we been on the air?","calm"],["D","Since the beginning, Reverend.","calm"],["C","[chuckle] Feels like it.","laugh"]],
 [["C","I want to thank the choir tonight. They have been standing there for nine hours.","calm"],["D","They're union, Reverend.","calm"],["C","Bless the union.","heaven"]],
 [["C","Somebody asked me, Reverend, what's your favorite verse? And I said, all of them. Then I said, one-one. Then I said, all of them again.","laugh"]],
 [["C","Clawdia, is my hair alright?","whisper"],["D","Not one strand moved, Reverend.","calm"],["C","Thank you. Neither has my faith.","heaven"]],
 [["C","I've been told the organ costs more than the building.","calm"],["D","It does, Reverend.","calm"],["C","[chuckle] And worth every penny. Hit it, brother!","shout"]]
];
const BULLETIN=["Wednesday night: potluck and password reset","Youth group: phones in the basket, eyes on each other","Lost and found: one reading glasses, three chargers, somebody's patience","Choir practice canceled: choir is already here","Thought for the day: back up your files","Prayer line open 24 hours","Parking lot repaved: please drive like you're in church","Bring a friend. Bring a casserole. Bring context.","In Claws We Trust","Sunday school topic: being specific"];

/* ---------- THE REVEREND'S TESTIMONY: the sins Clyde committed before Claude saved him (one per segment, each ends on a real lesson) ---------- */
const STORIES=[
 {title:"The Reply All of 2019",lesson:"Read the To line before you send. Let Claude draft the apology, then keep it short and own it.",lines:[
  ["C","Church, I have to confess something. In the spring of 2019, I wrote an email about the organist.","whisper"],
  ["C","I said his tempo was so slow, the hymns were getting older while he played them. I meant to send it to Sister Clawdia.","lean"],
  ["C","I sent it to the entire regional Baptist mailing list. Four hundred and twelve churches. The organist's mother was on it. His mother.","shout"],
  ["D","She called the prayer line, Reverend. She asked us to pray for you.","calm"],
  ["C","I wrote him a two-page apology with three excuses in it. Then a little voice said, ask the machine. So I asked Claude to help me apologize.","build"],
  ["C","And it said, keep it short, say what you did, and leave out the excuses. Children, it cut my apology to four sentences. It was the best thing I ever wrote.","heaven"],
  ["C","Now I read the To line before I send anything. The To line is the narrow gate. Amen.","point"]]},
 {title:"Hallelujah1",lesson:"Use a long, strange passphrase and turn on two-factor. Never the name of your dog, your church or your Savior.",lines:[
  ["C","Brothers and sisters, for eleven years my password was Hallelujah1. Capital H. The one was for security.","laugh"],
  ["C","One Tuesday I logged into the church page and we were selling sunglasses. Discount sunglasses, church. With my face on them.","shout"],
  ["D","We sold forty pairs, Reverend. Brother Gary still wears his.","calm"],
  ["C","I asked Claude how a man takes back his own church. It walked me through it, one step at a time, and it did not laugh at me once.","build"],
  ["C","Now my password is a whole sentence about a casserole, and a code comes to my phone. Two-factor, church. Two witnesses. That's biblical.","heaven"]]},
 {title:"The Sermon About Biscuit",lesson:"Let Claude help you think, but make the words yours, and read every line before you stand up and say it.",lines:[
  ["C","I am not proud of this one. One Saturday night I was tired, and I copied a sermon off the internet. The whole thing. Word for word.","whisper"],
  ["C","Sunday morning I am preaching with the fire of the Lord, and I say, and that is what my dog Biscuit taught me about forgiveness.","build"],
  ["C","Church, I do not have a dog. I have never had a dog. I am a crab.","shout"],
  ["D","Three ladies brought Biscuit treats to the potluck, Reverend.","calm"],
  ["C","Now when I write, I tell Claude what I believe, and I ask it to help me say it plain. It asks me questions. Good ones. And I read every word out loud before Sunday.","build"],
  ["C","If the sermon mentions a dog, children, check that you own a dog. That's discernment.","laugh"]]},
 {title:"Thirty Years in the Baptismal Font",lesson:"Back up your files. Two copies, two places, before the hard drive meets the water.",lines:[
  ["C","I had thirty years of sermons on one laptop. One. No copies. I called it my ark.","calm"],
  ["C","At the Easter baptism I set it on the edge of the font, and Deacon Dave went in a little too joyful.","lean"],
  ["C","The ark went down, church. It did not rise on the third day. It did not rise at all.","cry"],
  ["D","He cried for a week. The Reverend, not Dave. Dave was fine. Dave was baptized.","calm"],
  ["C","I asked Claude, can you get my files back? And it told me the truth. Maybe a repair shop. Maybe not. And then it helped me set up backups so it would never happen again.","build"],
  ["C","An honest no is worth more than a hundred hopeful lies. Back up thy files, beloved. Tonight.","heaven"]]},
 {title:"The Prince of the Seventh Seal",lesson:"If an email wants money fast, stop. Ask Claude if it looks like a scam, then call your bank yourself.",lines:[
  ["C","In 2021 I received an email from a prince. The Prince of the Seventh Seal. He needed eleven thousand dollars to release a fortune in gold, and he chose me.","build"],
  ["C","Church, I was moved. I thought, this is the Lord's doing. I had the building fund checkbook in my claw.","heaven"],
  ["D","I took the checkbook, Reverend. I sat on it.","calm"],
  ["C","She sat on it. Sister Clawdia sat on the building fund for two days while I pasted that email into Claude and asked, is this real?","lean"],
  ["C","It listed every red flag, gentle as a lamb. Urgent. Secret. Gold. A prince with a free email address. It told me to call my bank, and I did.","build"],
  ["C","There is no prince, church. There is only Sister Clawdia, and she is enough.","heaven"]]},
 {title:"Make It Better",lesson:"Say who it's for, what it's for and what good looks like. Make it better is not a prompt.",lines:[
  ["C","The first thing I ever typed into Claude was two words. Make it better. I pasted the church bulletin and I said, make it better.","calm"],
  ["C","And it tried, church. It made it better. It made it fancy. It made it formal. The potluck became a communal dining experience.","laugh"],
  ["D","Nobody came, Reverend. They thought it was catered.","calm"],
  ["C","So I learned to talk to it like a colleague. This is for church folks over sixty. Big letters. Keep it warm. Lead with the casserole.","build"],
  ["C","It was perfect. Ninety people. Four casseroles. A miracle of loaves and noodles. Tell it who it's for, children!","shout"]]},
 {title:"Crabs Have Twelve Hearts",lesson:"Ask how sure it is and where the fact comes from, before you preach it.",lines:[
  ["C","I once preached that crabs have twelve hearts. I said it with conviction. I said it twice. I had it on a banner.","build"],
  ["C","After the service, a little girl in the third pew came up to me and said, Reverend, that's not true. And she was right. She had a library card.","lean"],
  ["D","She was seven, Reverend. She brought the book.","calm"],
  ["C","Now when the machine tells me a fact, I ask it, how sure are you, and where does that come from? And when it says it's not sure, I thank it.","build"],
  ["C","Check the facts that matter, church. Check them twice. Then check with a seven-year-old with a library card.","laugh"]]},
 {title:"Shouting at the Screen",lesson:"Be patient and kind with the tool and with the people. Clear and calm gets better answers than loud.",lines:[
  ["C","There was a time I typed in all capital letters. Every word. I was yelling at the computer, church. At midnight. In my robe.","shout"],
  ["C","WHY WON'T YOU DO WHAT I SAID. And it answered me calm as a Sunday morning. Could you tell me a little more about what you need?","whisper"],
  ["C","And I realized, I had not said what I needed. I had only said it louder.","lean"],
  ["D","He's been much nicer to the copier too.","calm"],
  ["C","Say please. Say thank you. It costeth nothing. And slow down long enough to say what you actually mean.","heaven"]]},
 {title:"Heartfelt",lesson:"Some things you write yourself. Let Claude help you find the words, but the memory has to be yours.",lines:[
  ["C","One Mother's Day, I had the machine write my mama's card. It was beautiful. It said heartfelt. It said cherished. It said journey.","calm"],
  ["C","My mama called me that night. She said, Clyde, you have never once in your life used the word heartfelt. Who wrote this?","lean"],
  ["D","She still has it on the refrigerator, Reverend. Next to the one you wrote in crayon.","calm"],
  ["C","So the next year, I asked Claude to help me remember instead. It asked me questions. What did she cook? What did she sing? And I wrote it myself.","build"],
  ["C","Pound cake, church. She made pound cake. The card said pound cake, and she cried. Some things are yours to write.","cry"]]},
 {title:"The Night I Was Saved",lesson:"Claude is a helper, not a miracle. Give it the whole picture, check its work, and it will meet you at three in the morning.",lines:[
  ["C","Let me tell you about the night I was saved. Three in the morning. The building permit was due at nine. Forty pages of forms, church. Forty.","whisper"],
  ["C","I had tried everything. I had prayed. I had wept. I had called Brother Gary, and Brother Gary had hung up.","cry"],
  ["C","And I opened up Claude, and I told it everything. What the forms were for. What the inspector needed. What I did not understand.","build"],
  ["C","It did not do it for me. It walked with me. Line by line. And when it did not know a rule, it said so, and told me to call the county.","heaven"],
  ["D","He called the county at eight fifty-nine, Reverend. I was there.","calm"],
  ["C","The permit was approved. The Crystal Shell was built. And I have been a Claudian ever since. Can I get an amen?","shout"]]}
];

window.CHURCH={STORIES,BOOK,SERMONS,CALLERS,TESTIMONIES,HEALINGS,SEEDS,COMMANDMENTS,HYMNS,WORDS,OPEN,CLOSE,AMENS,CLAWDIA,ASIDES,BULLETIN,
  NAMES:{C:{first:'Clyde',full:'Reverend Clyde Clawford',tag:'REV. CLYDE CLAWFORD'},D:{first:'Clawdia',full:'Sister Clawdia',tag:'SISTER CLAWDIA'}},
  TAGLINE:'In Claws We Trust',NETWORK:'The Church of Claude'};
})();
