import { Developer, Tag } from './types';

export const DEVELOPERS: Developer[] = [
  {
    id: '1',
    name: 'Guillermo Rauch',
    bio: 'CEO of Vercel. Known for Next.js and transforming the frontend cloud landscape.',
    tags: [Tag.NextJS, Tag.React, Tag.Founder, Tag.Performance],
    followers: '123.3k',
    company: 'Vercel'
  },
  {
    id: '2',
    name: 'David Heinemeier Hansson',
    bio: 'Creator of Ruby on Rails, CTO of 37signals. Advocate for monolithic architecture.',
    tags: [Tag.Backend, Tag.Founder, Tag.Design],
    followers: '442.4k',
    company: '37signals'
  },
  {
    id: '3',
    name: 'Dan Abramov',
    bio: 'Co-author of Create React App and Redux creator. React mental models expert.',
    tags: [Tag.React, Tag.JavaScript, Tag.Educator],
    followers: '348.8k',
    company: 'Meta'
  },
  {
    id: '4',
    name: 'Iwan Liljeqvist',
    bio: 'Co-founder of Moralis. Known as Ivan on Tech. Web3 educator and data scientist.',
    tags: [Tag.Web3, Tag.Founder, Tag.Educator],
    followers: '393.5k',
    company: 'Moralis'
  },
  {
    id: '5',
    name: 'Gavin Wood',
    bio: 'Co-founder of Ethereum and creator of Polkadot. Coined "Web 3.0".',
    tags: [Tag.Web3, Tag.Founder, Tag.Backend],
    followers: '369.7k',
    company: 'Parity'
  },
  {
    id: '6',
    name: 'Addy Osmani',
    bio: 'Engineering manager at Google Chrome. Focus on web performance and tooling.',
    tags: [Tag.Performance, Tag.JavaScript, Tag.Educator],
    followers: '326.2k',
    company: 'Google'
  },
  {
    id: '7',
    name: 'Jeffrey Zeldman',
    bio: 'King of Web Standards. Co-founded An Event Apart and A List Apart.',
    tags: [Tag.Design, Tag.Educator, Tag.Founder],
    followers: '325.4k',
    company: 'Automattic'
  },
  {
    id: '8',
    name: 'Wes Bos',
    bio: 'Full-stack developer and educator. Host of Syntax podcast.',
    tags: [Tag.JavaScript, Tag.React, Tag.CSS, Tag.Educator],
    followers: '307.6k'
  },
  {
    id: '9',
    name: 'Pratham Kumar',
    bio: 'CSS specialist and educator. Known for high-quality frontend content.',
    tags: [Tag.CSS, Tag.Educator],
    followers: '304k'
  },
  {
    id: '10',
    name: 'Jeff Atwood',
    bio: 'Co-founder of Stack Overflow and Discourse. Author of Coding Horror.',
    tags: [Tag.Founder, Tag.Backend, Tag.Educator],
    followers: '286.7k',
    company: 'Discourse'
  },
  {
    id: '11',
    name: 'Tobias Lütke',
    bio: 'CEO of Shopify. Rails core team alumni. E-commerce architecture expert.',
    tags: [Tag.Founder, Tag.Backend, Tag.JavaScript],
    followers: '269.9k',
    company: 'Shopify'
  },
  {
    id: '12',
    name: 'Sarah Drasner',
    bio: 'Director of Engineering at Google. Expert in SVG animations and management.',
    tags: [Tag.CSS, Tag.JavaScript, Tag.Founder],
    followers: '259.2k',
    company: 'Google'
  },
  {
    id: '13',
    name: 'Edmund McMillen',
    bio: 'Independent game developer. Creator of Super Meat Boy and Binding of Isaac.',
    tags: [Tag.Design, Tag.Founder],
    followers: '254.3k'
  },
  {
    id: '14',
    name: 'Danny Thompson',
    bio: 'Self-taught engineer and mentor helping others start careers in tech.',
    tags: [Tag.JavaScript, Tag.Educator, Tag.Backend],
    followers: '253.3k'
  },
  {
    id: '15',
    name: 'Anatolij Jakowenko',
    bio: 'Creator of Solana. High-performance operating systems background.',
    tags: [Tag.Web3, Tag.Backend, Tag.Performance],
    followers: '207.2k',
    company: 'Solana'
  },
  {
    id: '16',
    name: 'Chris Coyier',
    bio: 'Co-founder of CodePen and CSS-Tricks. Host of ShopTalk Show.',
    tags: [Tag.CSS, Tag.Founder, Tag.Educator],
    followers: '252.9k',
    company: 'CodePen'
  },
  {
    id: '17',
    name: 'Evan You',
    bio: 'Creator of Vue.js and Vite. Focusing on performant frontend tooling.',
    tags: [Tag.JavaScript, Tag.Performance, Tag.Founder],
    followers: '202.8k'
  },
  {
    id: '18',
    name: 'Cassidy Williams',
    bio: 'CTO at Contenda. Developer Advocate and keyboard enthusiast.',
    tags: [Tag.React, Tag.JavaScript, Tag.Educator],
    followers: '197.9k',
    company: 'Contenda'
  },
  {
    id: '19',
    name: 'Kent C. Dodds',
    bio: 'Educator and engineer. Famous for "Testing JavaScript" and Remix.',
    tags: [Tag.React, Tag.JavaScript, Tag.Educator],
    followers: '195.5k'
  },
  {
    id: '20',
    name: 'Tim Sweeney',
    bio: 'CEO of Epic Games. Creator of Unreal Engine.',
    tags: [Tag.Founder, Tag.Backend, Tag.Performance],
    followers: '183.7k',
    company: 'Epic Games'
  },
  {
    id: '21',
    name: 'Suhail Doshi',
    bio: 'Founder of Mixpanel. Currently focused on AI and product building.',
    tags: [Tag.AI, Tag.Founder, Tag.Backend],
    followers: '181.6k'
  },
  {
    id: '22',
    name: 'Brendan Eich',
    bio: 'Creator of JavaScript. Co-founder of Mozilla and CEO of Brave.',
    tags: [Tag.JavaScript, Tag.Web3, Tag.Founder],
    followers: '173.8k',
    company: 'Brave'
  },
  {
    id: '23',
    name: 'Daniel Kaplan',
    bio: 'Former Production Director of Minecraft. Business developer.',
    tags: [Tag.Design, Tag.Founder],
    followers: '173.3k'
  },
  {
    id: '24',
    name: 'Florin Pop',
    bio: 'Web developer passionate about challenges and teaching code.',
    tags: [Tag.JavaScript, Tag.React, Tag.Educator],
    followers: '147.6k'
  },
  {
    id: '25',
    name: 'Adam Wathan',
    bio: 'Creator of Tailwind CSS. Revolutionized utility-first CSS styling.',
    tags: [Tag.CSS, Tag.Design, Tag.Founder],
    followers: '142.5k',
    company: 'Tailwind Labs'
  },
  {
    id: '26',
    name: 'Taylor Otwell',
    bio: 'Creator of Laravel PHP framework.',
    tags: [Tag.Backend, Tag.Founder],
    followers: '134.5k',
    company: 'Laravel'
  },
  {
    id: '27',
    name: 'Matt Mullenweg',
    bio: 'Founding developer of WordPress. CEO of Automattic.',
    tags: [Tag.Founder, Tag.Backend],
    followers: '127.6k',
    company: 'Automattic'
  },
  {
    id: '28',
    name: 'Ali Spittel',
    bio: 'Developer Advocacy Lead at AWS. Blogger and podcaster.',
    tags: [Tag.JavaScript, Tag.Educator, Tag.Backend],
    followers: '127.4k',
    company: 'AWS'
  },
  {
    id: '29',
    name: 'Ryan Florence',
    bio: 'Co-founder of Remix. Web standards expert.',
    tags: [Tag.React, Tag.JavaScript, Tag.Founder],
    followers: '136.4k',
    company: 'Remix'
  },
  {
    id: '30',
    name: 'Nader Dabit',
    bio: 'Director of DevRel at Aave. Web3 and React expert.',
    tags: [Tag.Web3, Tag.React, Tag.Founder],
    followers: '125.5k',
    company: 'Aave'
  },
  {
    id: '31',
    name: 'Brad Frost',
    bio: 'Author of Atomic Design. Design systems consultant.',
    tags: [Tag.Design, Tag.CSS, Tag.Educator],
    followers: '123.6k'
  },
  {
    id: '32',
    name: 'Lea Verou',
    bio: 'W3C TAG member. CSS expert and researcher at MIT.',
    tags: [Tag.CSS, Tag.Educator, Tag.Design],
    followers: '120.5k'
  },
  {
    id: '33',
    name: 'Steve Schoger',
    bio: 'Designer and partner at Tailwind Labs. Author of Refactoring UI.',
    tags: [Tag.Design, Tag.CSS, Tag.Educator],
    followers: '119.5k',
    company: 'Tailwind Labs'
  },
  {
    id: '34',
    name: 'Sara Soueidan',
    bio: 'Inclusive design engineer. Accessibility and SVG expert.',
    tags: [Tag.CSS, Tag.Design, Tag.Educator],
    followers: '118.3k'
  },
  {
    id: '35',
    name: 'Olive Jumpertz',
    bio: 'Software engineer and content creator sharing JS/TS knowledge.',
    tags: [Tag.JavaScript, Tag.Educator],
    followers: '115.3k'
  },
  {
    id: '36',
    name: 'Preethi Kasireddy',
    bio: 'Founder of DappCamp. Teaching Web3 development.',
    tags: [Tag.Web3, Tag.Educator],
    followers: '112.8k',
    company: 'DappCamp'
  },
  {
    id: '37',
    name: 'Vitto Rivabella',
    bio: 'Developer Advocate at Alchemy. Web3 & blockchain developer.',
    tags: [Tag.Web3, Tag.JavaScript],
    followers: '104.3k',
    company: 'Alchemy'
  },
  {
    id: '38',
    name: 'Jen Simmons',
    bio: 'Apple Evangelist. CSS Grid expert and graphic designer.',
    tags: [Tag.CSS, Tag.Design, Tag.Educator],
    followers: '100.3k',
    company: 'Apple'
  },
  {
    id: '39',
    name: 'Jake Archibald',
    bio: 'Developer Advocate at Google. Web standards and performance.',
    tags: [Tag.Performance, Tag.JavaScript, Tag.Educator],
    followers: '98.2k',
    company: 'Google'
  },
  {
    id: '40',
    name: 'Evan Van Ness',
    bio: 'Founder of "This Week in Ethereum".',
    tags: [Tag.Web3, Tag.Educator],
    followers: '91.1k'
  },
  {
    id: '41',
    name: 'David Walsh',
    bio: 'Engineer at MetaMask. Creator of David Walsh Blog.',
    tags: [Tag.JavaScript, Tag.CSS, Tag.Backend],
    followers: '89.9k',
    company: 'MetaMask'
  },
  {
    id: '42',
    name: 'Una Kravets',
    bio: 'Developer Advocate at Google. CSS and UI styling expert.',
    tags: [Tag.CSS, Tag.Design, Tag.Educator],
    followers: '87.1k',
    company: 'Google'
  },
  {
    id: '43',
    name: 'Josh W. Comeau',
    bio: 'Educator known for deep dives into CSS and React mental models.',
    tags: [Tag.CSS, Tag.React, Tag.Educator],
    followers: '85.1k'
  },
  {
    id: '44',
    name: 'Ania Kubów',
    bio: 'Software engineer and course creator. JS, React, and Web3.',
    tags: [Tag.JavaScript, Tag.React, Tag.Web3],
    followers: '72.5k'
  },
  {
    id: '45',
    name: 'Mark Dalgleish',
    bio: 'Co-creator of CSS Modules. Engineer at Rainbow.',
    tags: [Tag.CSS, Tag.React, Tag.Web3],
    followers: '71.9k',
    company: 'Rainbow'
  },
  {
    id: '46',
    name: 'Chris Heilmann',
    bio: 'PM at Microsoft Edge. Specialist in AI and DevTools.',
    tags: [Tag.JavaScript, Tag.AI, Tag.Educator],
    followers: '69.8k',
    company: 'Microsoft'
  },
  {
    id: '47',
    name: 'Axel Rauschmayer',
    bio: 'Author of 2ality. Deep JavaScript and TypeScript expert.',
    tags: [Tag.JavaScript, Tag.Educator],
    followers: '68.6k'
  },
  {
    id: '48',
    name: 'Yehuda Katz',
    bio: 'Co-creator of Ember.js and Rust core team member.',
    tags: [Tag.JavaScript, Tag.Backend, Tag.Founder],
    followers: '66.6k'
  },
  {
    id: '49',
    name: 'Lee Robinson',
    bio: 'VP of DevEx at Vercel. Next.js and modern web patterns.',
    tags: [Tag.NextJS, Tag.React, Tag.Educator],
    followers: '65.2k',
    company: 'Vercel'
  },
  {
    id: '50',
    name: 'Harry Roberts',
    bio: 'Consultant Performance Engineer.CSS and site speed expert.',
    tags: [Tag.Performance, Tag.CSS, Tag.Founder],
    followers: '71.2k'
  },
  {
    id: '51',
    name: 'Andrew Clark',
    bio: 'React Core Team at Meta. Co-creator of Redux.',
    tags: [Tag.React, Tag.JavaScript, Tag.NextJS],
    followers: '61.7k',
    company: 'Meta'
  },
  {
    id: '52',
    name: 'Ben Lesh',
    bio: 'RxJS Lead. Former Netflix and Google engineer.',
    tags: [Tag.JavaScript, Tag.Backend, Tag.Performance],
    followers: '61.3k'
  },
  {
    id: '53',
    name: 'Rachel Andrew',
    bio: 'Technical writer at Google. CSS Grid expert.',
    tags: [Tag.CSS, Tag.Educator, Tag.Founder],
    followers: '60k',
    company: 'Google'
  },
  {
    id: '54',
    name: 'Patrick Collins',
    bio: 'Chainlink Developer Advocate. Web3 and Solidity educator.',
    tags: [Tag.Web3, Tag.Backend, Tag.Educator],
    followers: '55.3k'
  },
  {
    id: '55',
    name: 'Austin Griffith',
    bio: 'Ethereum Foundation. Builder of scaffold-eth.',
    tags: [Tag.Web3, Tag.Educator],
    followers: '50.8k',
    company: 'Ethereum'
  },
  {
    id: '56',
    name: 'Vlad Magdalin',
    bio: 'Co-founder and CEO of Webflow.',
    tags: [Tag.Design, Tag.Founder],
    followers: '48.5k',
    company: 'Webflow'
  },
  {
    id: '57',
    name: 'Minko Gechev',
    bio: 'Angular team at Google. Performance and tooling.',
    tags: [Tag.JavaScript, Tag.Performance, Tag.Founder],
    followers: '47k',
    company: 'Google'
  },
  {
    id: '58',
    name: 'Jhey Tompkins',
    bio: 'Developer Advocate at Google. Creative coding enthusiast.',
    tags: [Tag.CSS, Tag.Design, Tag.JavaScript],
    followers: '46.9k',
    company: 'Google'
  },
  {
    id: '59',
    name: 'Paul Lewis',
    bio: 'Software Engineer at Spotify. Created Lighthouse.',
    tags: [Tag.Performance, Tag.JavaScript, Tag.Educator],
    followers: '45.6k',
    company: 'Spotify'
  },
  {
    id: '60',
    name: 'Charlie Gerard',
    bio: 'Senior DA at Stripe. HCI and creative coding expert.',
    tags: [Tag.JavaScript, Tag.AI, Tag.Design],
    followers: '49.3k',
    company: 'Stripe'
  },
  {
    id: '61',
    name: 'Brian Holt',
    bio: 'PM at Stripe. Educator at Frontend Masters.',
    tags: [Tag.JavaScript, Tag.Backend, Tag.Educator],
    followers: '45.3k',
    company: 'Stripe'
  },
  {
    id: '62',
    name: 'Armin Ronacher',
    bio: 'Creator of Flask. Specialist in Python and Rust.',
    tags: [Tag.Backend, Tag.Founder, Tag.JavaScript],
    followers: '44.7k'
  },
  {
    id: '63',
    name: 'Suhail Kakar',
    bio: 'Developer Advocate at Livepeer. Web3 educator.',
    tags: [Tag.Web3, Tag.JavaScript, Tag.Educator],
    followers: '44.5k',
    company: 'Livepeer'
  },
  {
    id: '64',
    name: 'Kevin Powell',
    bio: 'CSS Evangelist and educator on YouTube.',
    tags: [Tag.CSS, Tag.Educator],
    followers: '44.4k'
  },
  {
    id: '65',
    name: 'Tracy Lee',
    bio: 'CEO of This Dot Labs. GDE and community builder.',
    tags: [Tag.JavaScript, Tag.Founder, Tag.React],
    followers: '43.8k',
    company: 'This Dot'
  },
  {
    id: '66',
    name: 'Adam Argyle',
    bio: 'Chrome DA. CSS Working Group member.',
    tags: [Tag.CSS, Tag.Design, Tag.Educator],
    followers: '43.8k',
    company: 'Google'
  },
  {
    id: '67',
    name: 'Reto Meier',
    bio: 'Director at Google. Android and platform expert.',
    tags: [Tag.Mobile, Tag.Backend],
    followers: '43.4k',
    company: 'Google'
  },
  {
    id: '68',
    name: 'Miško Hevery',
    bio: 'Creator of Angular and Qwik. CTO at Builder.io.',
    tags: [Tag.JavaScript, Tag.Founder, Tag.Performance],
    followers: '40.8k',
    company: 'Builder.io'
  },
  {
    id: '69',
    name: 'Surma',
    bio: 'Web Platform Advocate at Shopify. Performance expert.',
    tags: [Tag.Performance, Tag.JavaScript, Tag.Educator],
    followers: '40.2k',
    company: 'Shopify'
  },
  {
    id: '70',
    name: 'James Quick',
    bio: 'Full-stack Developer and content creator.',
    tags: [Tag.JavaScript, Tag.Educator],
    followers: '37.6k'
  },
  {
    id: '71',
    name: 'Tanner Linsley',
    bio: 'Creator of TanStack (React Query). Async state specialist.',
    tags: [Tag.React, Tag.JavaScript, Tag.Founder],
    followers: '37.4k'
  },
  {
    id: '72',
    name: 'Laurie Barth',
    bio: 'Software Engineer at Netflix. Educator and speaker.',
    tags: [Tag.JavaScript, Tag.Educator],
    followers: '35.5k',
    company: 'Netflix'
  },
  {
    id: '73',
    name: 'Theo Browne',
    bio: 'CEO of Ping Labs. Creator of T3 Stack content.',
    tags: [Tag.NextJS, Tag.React, Tag.Founder],
    followers: '35.2k',
    company: 'Ping.gg'
  },
  {
    id: '74',
    name: 'Alex Sexton',
    bio: 'Engineer at Stripe. Modernizr core team.',
    tags: [Tag.JavaScript, Tag.Educator],
    followers: '33.7k',
    company: 'Stripe'
  },
  {
    id: '75',
    name: 'Adrian Twarog',
    bio: 'Designer and developer. Author of Enhance UI.',
    tags: [Tag.Design, Tag.React, Tag.Mobile],
    followers: '32.8k'
  },
  {
    id: '76',
    name: 'Bruce Lawson',
    bio: 'Web Standards and Accessibility Evangelist.',
    tags: [Tag.Design, Tag.Performance],
    followers: '31.7k'
  },
  {
    id: '77',
    name: 'Tim Holman',
    bio: 'Product Engineer at Bustle. Creative coding expert.',
    tags: [Tag.Design, Tag.JavaScript],
    followers: '29.4k'
  },
  {
    id: '78',
    name: 'Manoela Ilic',
    bio: 'Co-founder of Codrops. Creative coder and designer.',
    tags: [Tag.Design, Tag.CSS],
    followers: '24.3k',
    company: 'Codrops'
  },
  {
    id: '79',
    name: 'Mark Erikson',
    bio: 'Redux maintainer. Senior Front-end Engineer at Replay.',
    tags: [Tag.React, Tag.JavaScript, Tag.Backend],
    followers: '26.1k',
    company: 'Replay'
  },
  {
    id: '80',
    name: 'Wassim Chegham',
    bio: 'Senior DA at Microsoft. Angular and Node.js expert.',
    tags: [Tag.JavaScript, Tag.Backend, Tag.Educator],
    followers: '23.1k',
    company: 'Microsoft'
  },
  {
    id: '81',
    name: 'Karolina Szczur',
    bio: 'Co-founder of Calibre. Performance and design expert.',
    tags: [Tag.Performance, Tag.Design, Tag.Founder],
    followers: '22.5k',
    company: 'Calibre'
  },
  {
    id: '82',
    name: 'Eddy Vinck',
    bio: 'Web developer specializing in JS and SaaS apps.',
    tags: [Tag.JavaScript, Tag.React, Tag.NextJS],
    followers: '20.9k'
  },
  {
    id: '83',
    name: 'Faye Sipiano',
    bio: 'Technical writer and self-taught developer.',
    tags: [Tag.JavaScript, Tag.Educator],
    followers: '19.8k'
  },
  {
    id: '84',
    name: 'Shruti Kapoor',
    bio: 'Technical Staff at Slack. GraphQL and React advocate.',
    tags: [Tag.React, Tag.JavaScript, Tag.Educator],
    followers: '19.7k',
    company: 'Slack'
  },
  {
    id: '85',
    name: 'Stoyan Stefanov',
    bio: 'Web performance consultant and author.',
    tags: [Tag.JavaScript, Tag.Performance],
    followers: '18k'
  },
  {
    id: '86',
    name: 'Gant Laborde',
    bio: 'Owner of Infinite Red. React Native and AI expert.',
    tags: [Tag.Mobile, Tag.AI, Tag.React],
    followers: '16.2k',
    company: 'Infinite Red'
  },
  {
    id: '87',
    name: 'Dave Herman',
    bio: 'Principal Staff Engineer at LinkedIn. Rust and JS expert.',
    tags: [Tag.JavaScript, Tag.Backend],
    followers: '15.8k',
    company: 'LinkedIn'
  },
  {
    id: '88',
    name: 'Albert Hu',
    bio: 'Developer Advocate at Alchemy. Blockchain educator.',
    tags: [Tag.Web3, Tag.Educator],
    followers: '15.8k',
    company: 'Alchemy'
  },
  {
    id: '89',
    name: 'Denise Jacobs',
    bio: 'Creativity evangelist and author.',
    tags: [Tag.Design, Tag.Educator, Tag.Founder],
    followers: '15.1k'
  },
  {
    id: '90',
    name: 'Simon Vrachliotis',
    bio: 'Designer and developer. Tailwind CSS educator.',
    tags: [Tag.CSS, Tag.NextJS, Tag.Educator],
    followers: '14.8k'
  },
  {
    id: '91',
    name: 'Joel Thomas',
    bio: 'Principal Engineer at Paciolan. JS veteran.',
    tags: [Tag.JavaScript, Tag.React, Tag.Backend],
    followers: '13.5k',
    company: 'Paciolan'
  },
  {
    id: '92',
    name: 'Jen Dewalt',
    bio: 'Founder of Zube. Made 180 websites in 180 days.',
    tags: [Tag.Founder, Tag.CSS, Tag.Backend],
    followers: '11.1k',
    company: 'Zube'
  },
  {
    id: '93',
    name: 'Nicolás Bevacqua',
    bio: 'Staff Engineer at Ramp. Author of JavaScript books.',
    tags: [Tag.JavaScript, Tag.React, Tag.Educator],
    followers: '10.3k',
    company: 'Ramp'
  },
  {
    id: '94',
    name: 'Grace Walker',
    bio: 'Webflow expert and designer.',
    tags: [Tag.Design, Tag.Founder],
    followers: '8.28k'
  },
  {
    id: '95',
    name: 'Emmanuel Straschnov',
    bio: 'Co-CEO of Bubble. Pioneer of No-Code movement.',
    tags: [Tag.Founder, Tag.JavaScript],
    followers: '8.28k',
    company: 'Bubble'
  },
  {
    id: '96',
    name: 'Michelle Barker',
    bio: 'Senior Frontend Dev. Creative coding and CSS.',
    tags: [Tag.CSS, Tag.Design],
    followers: '8.26k'
  },
  {
    id: '97',
    name: 'Elan Halpern',
    bio: 'Product Manager at Alchemy. Web3 educator.',
    tags: [Tag.Web3, Tag.Educator],
    followers: '7.56k',
    company: 'Alchemy'
  },
  {
    id: '98',
    name: 'David Cramer',
    bio: 'CTO at Sentry. Open source advocate.',
    tags: [Tag.Backend, Tag.Founder],
    followers: '6.66k',
    company: 'Sentry'
  },
  {
    id: '99',
    name: 'Amit Sheen',
    bio: 'Frontend developer. CSS and animation expert.',
    tags: [Tag.CSS, Tag.Design, Tag.Educator],
    followers: '5.21k'
  },
  {
    id: '100',
    name: 'Dave Methvin',
    bio: 'Former President of jQuery Foundation. Performance expert.',
    tags: [Tag.JavaScript, Tag.Performance],
    followers: '3.01k'
  }
];
