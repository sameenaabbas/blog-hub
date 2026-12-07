
const categories=[
{id:"design",name:"Design",icon:"✦",count:18,desc:"Visual systems, interfaces and creative practice."},
{id:"technology",name:"Technology",icon:"⌘",count:26,desc:"Tools, trends and thoughtful digital work."},
{id:"business",name:"Business",icon:"◫",count:14,desc:"Ideas for building resilient modern businesses."},
{id:"culture",name:"Culture",icon:"◎",count:12,desc:"People, places, media and the ideas shaping us."},
{id:"productivity",name:"Productivity",icon:"◷",count:16,desc:"Better systems for focused, sustainable work."},
{id:"lifestyle",name:"Lifestyle",icon:"◇",count:11,desc:"Simple rituals, spaces and everyday inspiration."},
{id:"travel",name:"Travel",icon:"↗",count:9,desc:"Slow journeys and useful travel stories."},
{id:"science",name:"Science",icon:"⚗",count:8,desc:"Curious explanations of a changing world."},
{id:"career",name:"Career",icon:"↳",count:13,desc:"Work, leadership and meaningful growth."},
{id:"wellbeing",name:"Wellbeing",icon:"♡",count:15,desc:"Habits and perspectives for a balanced life."},
{id:"creativity",name:"Creativity",icon:"✎",count:10,desc:"Practice, process and making better things."}
];
const authors=[
{id:1,name:"Maya Chen",role:"Design writer",bio:"Maya writes about thoughtful interfaces, creative process and visual culture.",avatar:"https://i.pravatar.cc/160?img=47",posts:24},
{id:2,name:"Daniel Brooks",role:"Technology editor",bio:"Daniel explores practical technology without the hype.",avatar:"https://i.pravatar.cc/160?img=12",posts:31},
{id:3,name:"Aisha Khan",role:"Culture writer",bio:"Aisha covers books, cities, people and the stories behind them.",avatar:"https://i.pravatar.cc/160?img=32",posts:19},
{id:4,name:"Noah Williams",role:"Business strategist",bio:"Noah shares lessons from building teams and durable products.",avatar:"https://i.pravatar.cc/160?img=11",posts:17},
{id:5,name:"Sofia Rossi",role:"Travel editor",bio:"Sofia documents slow travel, local food and small adventures.",avatar:"https://i.pravatar.cc/160?img=44",posts:15},
{id:6,name:"Ethan Lee",role:"Productivity coach",bio:"Ethan writes about focus, routines and humane productivity.",avatar:"https://i.pravatar.cc/160?img=68",posts:22},
{id:7,name:"Lena Patel",role:"Science communicator",bio:"Lena makes complex science clear, useful and interesting.",avatar:"https://i.pravatar.cc/160?img=49",posts:13},
{id:8,name:"Owen Carter",role:"Career columnist",bio:"Owen writes about modern careers, leadership and learning.",avatar:"https://i.pravatar.cc/160?img=5",posts:20}
];
const articles=[
{id:1,title:"Designing for Calm in a Noisy Digital World",cat:"design",author:1,date:"Sep 06, 2026",read:"7 min",image:"https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=80",excerpt:"A practical approach to interfaces that reduce cognitive load instead of adding to it.",featured:true},
{id:2,title:"The Small Systems That Make Creative Work Easier",cat:"productivity",author:6,date:"Sep 04, 2026",read:"6 min",image:"https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80",excerpt:"Good creative work is often less about motivation and more about repeatable systems."},
{id:3,title:"What AI Changes — and What It Doesn't",cat:"technology",author:2,date:"Sep 02, 2026",read:"8 min",image:"https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80",excerpt:"A grounded look at the parts of knowledge work that are changing fastest."},
{id:4,title:"Why Every Brand Needs a Point of View",cat:"business",author:4,date:"Aug 30, 2026",read:"5 min",image:"https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80",excerpt:"Strategy becomes memorable when a company can explain what it believes."},
{id:5,title:"The Quiet Art of Paying Attention",cat:"wellbeing",author:3,date:"Aug 28, 2026",read:"4 min",image:"https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1000&q=80",excerpt:"Attention is a finite resource. Here are ways to spend it deliberately."},
{id:6,title:"A Better Way to Plan a Week",cat:"productivity",author:6,date:"Aug 25, 2026",read:"5 min",image:"https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1000&q=80",excerpt:"A weekly planning ritual that leaves room for the unexpected."},
{id:7,title:"The New Grammar of Digital Spaces",cat:"culture",author:1,date:"Aug 22, 2026",read:"9 min",image:"https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80",excerpt:"How online spaces borrow visual language from architecture and publishing."},
{id:8,title:"Building Teams That Can Think",cat:"business",author:4,date:"Aug 20, 2026",read:"7 min",image:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",excerpt:"The best teams need clarity, trust and room for disagreement."},
{id:9,title:"A Weekend Guide to Slow Travel",cat:"travel",author:5,date:"Aug 17, 2026",read:"6 min",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80",excerpt:"Trade the checklist for a neighborhood, a notebook and a little time."},
{id:10,title:"How to Read a Scientific Claim",cat:"science",author:7,date:"Aug 14, 2026",read:"8 min",image:"https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80",excerpt:"Five questions that make science headlines easier to evaluate."},
{id:11,title:"Career Capital Is Built in Public",cat:"career",author:8,date:"Aug 12, 2026",read:"6 min",image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=80",excerpt:"A portfolio is more than a document — it is a record of useful work."},
{id:12,title:"Making a Home for Better Ideas",cat:"lifestyle",author:3,date:"Aug 09, 2026",read:"5 min",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",excerpt:"Your environment quietly teaches you how to behave."},
{id:13,title:"The Case for Boring Software",cat:"technology",author:2,date:"Aug 06, 2026",read:"5 min",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",excerpt:"Reliable tools disappear into the work. That can be a feature."},
{id:14,title:"Creative Confidence Is a Practice",cat:"creativity",author:1,date:"Aug 03, 2026",read:"4 min",image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80",excerpt:"Confidence grows from showing up, making drafts and learning in public."},
{id:15,title:"Small Businesses, Strong Communities",cat:"business",author:4,date:"Jul 31, 2026",read:"7 min",image:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",excerpt:"Local businesses create more than transactions — they create places."},
{id:16,title:"Learning to Travel Without Rushing",cat:"travel",author:5,date:"Jul 28, 2026",read:"6 min",image:"https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1000&q=80",excerpt:"The best memories often happen between the attractions."},
{id:17,title:"A More Human Approach to Productivity",cat:"productivity",author:6,date:"Jul 25, 2026",read:"7 min",image:"https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1000&q=80",excerpt:"Productivity should support a life, not become the life."},
{id:18,title:"The Stories We Tell About Cities",cat:"culture",author:3,date:"Jul 22, 2026",read:"8 min",image:"https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1000&q=80",excerpt:"A city is partly made from streets and partly from shared memory."},
{id:19,title:"Questions Every New Manager Should Ask",cat:"career",author:8,date:"Jul 19, 2026",read:"5 min",image:"https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80",excerpt:"Good management starts with curiosity rather than certainty."},
{id:20,title:"Why Curiosity Is a Serious Skill",cat:"science",author:7,date:"Jul 16, 2026",read:"6 min",image:"https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1000&q=80",excerpt:"Curiosity helps us notice better questions before chasing better answers."},
{id:21,title:"The Visual Language of Trust",cat:"design",author:1,date:"Jul 13, 2026",read:"7 min",image:"https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80",excerpt:"Trust is communicated through hundreds of small design decisions."},
{id:22,title:"Rest Is Part of the Process",cat:"wellbeing",author:6,date:"Jul 10, 2026",read:"4 min",image:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=80",excerpt:"Recovery is not the opposite of productive work; it enables it."}
];
const testimonials=[
["Nora James","Editor","BlogHub makes thoughtful reading feel like a ritual again."],
["Arman Malik","Founder","The writing is practical without losing personality."],
["Grace Kim","Designer","A rare publication that respects both craft and clarity."],
["Leo Martin","Developer","I always leave with one idea worth trying."],
["Sara Ahmed","Writer","Beautifully structured and genuinely useful."],
["Mina Park","Researcher","The science and technology essays are especially strong."],
["Tom Reed","Product lead","It is my favorite place to discover smart independent voices."],
["Ivy Cole","Photographer","The visual storytelling is as good as the writing."],
["Ryan Stone","Student","I found several essays that changed how I think about work."],
["Hana Ali","Consultant","Simple, warm and full of ideas."]
];
const comments=Array.from({length:50},(_,i)=>({name:["Alex Morgan","Sam Wilson","Priya Shah","Jamie Lee","Chris Evans"][i%5],text:["This is a wonderfully clear perspective.","The practical examples made this click for me.","I saved this for my next planning session.","Really thoughtful piece — especially the conclusion.","I appreciate the balance between optimism and realism."][i%5]}));
