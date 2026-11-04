/* =========================================================
   MountScale — Blog posts
   ---------------------------------------------------------
   HOW TO ADD A NEW BLOG POST
   1. Copy one of the { ... } blocks below (including the comma).
   2. Paste it at the TOP of the list (newest first is easiest).
   3. Change the fields:
        slug      → unique, lowercase, words-with-dashes (used in the URL)
        title     → the post headline
        excerpt   → 1–2 sentence summary shown on the card
        category  → one of the CATEGORIES below (or add a new one there)
        date      → 'YYYY-MM-DD'
        author    → name + role
        cover     → image path like 'blog/my-image.jpg'
                    (leave '' and a branded cover is drawn for you)
        featured  → true for the ONE post shown big at the top
        tags      → small keywords
        content   → the article, written in simple HTML:
                    <p>, <h2>, <h3>, <ul><li>, <ol><li>, <blockquote>,
                    <img src="..." alt="...">, <a href="...">, <strong>
   4. Save. The post appears on blog.html and opens at
      post.html?slug=your-slug automatically.

   NOTE: the posts below are SAMPLE content — edit or replace them.
   ========================================================= */

window.MS_BLOG_CATEGORIES = [
  'Sales Automation',
  'AI & Voice',
  'Post-Sales',
  'Industry Insights',
  'Growth Tips'
];

window.MS_BLOG_POSTS = [
  {
    slug: 'why-leads-go-cold',
    title: 'Why Leads Go Cold — and How Automated Follow-ups Fix It',
    excerpt: 'Most deals aren’t lost to competitors. They’re lost to silence. Here’s how automated follow-ups keep every interested lead warm until they’re ready to buy.',
    category: 'Sales Automation',
    date: '2026-10-28',
    author: { name: 'MountScale Team', role: 'Product & Growth' },
    cover: '',
    featured: true,
    tags: ['Follow-ups', 'Lead management', 'MountSAS'],
    content: `
      <p>A lead fills a form, asks for pricing, or replies to a campaign. Your team is interested, the lead is interested — and then a week goes by. Nobody follows up, and the conversation quietly dies.</p>
      <p>This is one of the most common ways sales teams lose revenue. Not because the product wasn’t right, but because the next step depended on someone remembering to take it.</p>

      <h2>Why follow-ups slip</h2>
      <p>Follow-ups usually fail for simple, human reasons:</p>
      <ul>
        <li><strong>Too many open conversations.</strong> A busy rep can’t hold fifty next-steps in their head.</li>
        <li><strong>Scattered information.</strong> Notes live in inboxes, chats and spreadsheets.</li>
        <li><strong>No clear owner.</strong> When a lead isn’t assigned, everyone assumes someone else has it.</li>
      </ul>

      <h2>What automated follow-ups change</h2>
      <p>Automation doesn’t replace the salesperson — it removes the need to remember. Once a lead enters the system, the next steps are already scheduled.</p>
      <ol>
        <li>The lead is <strong>assigned to an owner</strong> the moment it arrives.</li>
        <li>An <strong>instant intro message</strong> goes out on email or WhatsApp.</li>
        <li><strong>Reminders</strong> tell the rep exactly when to call next.</li>
        <li>If there’s no reply, a <strong>follow-up sequence</strong> keeps the conversation alive.</li>
      </ol>

      <blockquote>Every lead matters. Every follow-up is automated.</blockquote>

      <h2>Where to start</h2>
      <p>You don’t have to automate everything on day one. Start with the step that slips most often — usually the second or third follow-up — and let the system handle it. Once your team trusts it, expand from there.</p>
      <p>MountSAS was built around exactly this idea: capture every lead, follow up on time, and give your team a clear view of where each deal stands.</p>
    `
  },
  {
    slug: 'ai-voice-agent-for-sales-teams',
    title: 'Talk to Your CRM: How an AI Voice Agent Saves Reps Hours',
    excerpt: 'What if your sales team could just say “show me today’s hot leads” and get them? A look at voice-first selling and where it actually helps.',
    category: 'AI & Voice',
    date: '2026-10-20',
    author: { name: 'MountScale Team', role: 'Product & Growth' },
    cover: '',
    featured: false,
    tags: ['AI Voice Agent', 'Productivity'],
    content: `
      <p>Most CRMs already hold the right data. The problem is getting to it: open a screen, search, filter, click into a record, update a field, save. Repeat that forty times a day and selling time disappears.</p>

      <h2>Voice-first, not voice-only</h2>
      <p>An AI voice agent lets a salesperson perform supported actions with natural language. Instead of navigating, they ask:</p>
      <ul>
        <li>“Show me today’s pending follow-ups.”</li>
        <li>“Which proposals need a reply this week?”</li>
        <li>“Log a call with Rohan — interested, wants pricing.”</li>
      </ul>
      <p>The screen is still there when you need it. Voice simply removes the steps in between.</p>

      <h2>Where it helps most</h2>
      <h3>Between meetings</h3>
      <p>Right after a call is when notes are freshest — and when reps are least likely to sit down and type them. Speaking an update takes seconds.</p>
      <h3>On the move</h3>
      <p>Field sales teams can check their pipeline or set a reminder without opening a laptop.</p>

      <blockquote>The best CRM update is the one your team actually makes.</blockquote>

      <h2>The takeaway</h2>
      <p>Voice isn’t a gimmick when it’s tied to real workflows. Used well, it turns record-keeping from a chore into a quick sentence — and gives reps their time back for customers.</p>
    `
  },
  {
    slug: 'post-sales-playbook',
    title: 'The Sale Is Just the Beginning: A Practical Post-Sales Playbook',
    excerpt: 'Closing a deal is the start of the relationship, not the end. A simple playbook for onboarding, support and renewals that keeps customers coming back.',
    category: 'Post-Sales',
    date: '2026-10-12',
    author: { name: 'MountScale Team', role: 'Customer Success' },
    cover: '',
    featured: false,
    tags: ['Onboarding', 'Retention', 'Upsell'],
    content: `
      <p>Many sales processes stop the moment a deal is marked “won.” Onboarding, support questions and renewals then get spread across different people and tools — and the customer feels the gap.</p>

      <h2>1. Onboard with a checklist</h2>
      <p>Every new customer should move through the same clear steps. Track them so nobody gets stuck after signing.</p>

      <h2>2. Keep one customer timeline</h2>
      <p>Deals, meetings, messages and support tickets belong on one timeline. When anyone on your team opens the customer, they see the full story.</p>

      <h2>3. Resolve issues fast</h2>
      <p>Log, assign and close support requests in one place so nothing falls through the cracks.</p>

      <h2>4. Remember every renewal</h2>
      <p>Set reminders well before a renewal is due. A renewal conversation that starts early feels like service; one that starts late feels like a sales push.</p>

      <h2>5. Spot growth opportunities</h2>
      <p>Happy customers are your best source of upsell and cross-sell. When the relationship is organized, the right moment to offer more becomes obvious.</p>

      <blockquote>Customer care shouldn’t stop at purchase.</blockquote>
    `
  },
  {
    slug: 'crm-hygiene-without-busywork',
    title: 'CRM Hygiene Without the Busywork',
    excerpt: 'Clean data makes better decisions — but nobody joined sales to do data entry. Here’s how to keep records accurate without stealing selling time.',
    category: 'Sales Automation',
    date: '2026-10-04',
    author: { name: 'MountScale Team', role: 'Product & Growth' },
    cover: '',
    featured: false,
    tags: ['CRM', 'Data quality'],
    content: `
      <p>Managers want an accurate pipeline. Reps want to sell. Traditional CRMs put those two goals in conflict, because every update is manual.</p>

      <h2>Automate what can be automated</h2>
      <ul>
        <li><strong>Activity logging:</strong> emails, meetings and messages recorded automatically.</li>
        <li><strong>Status changes:</strong> stages that move when the right event happens.</li>
        <li><strong>Assignments:</strong> new leads routed to the right owner without anyone touching them.</li>
      </ul>

      <h2>Make the rest effortless</h2>
      <p>For the updates that still need a human — notes, next steps — make them quick. A spoken update or a one-tap status change is far more likely to happen than a five-field form.</p>

      <h2>Bring existing data along</h2>
      <p>Switching tools shouldn’t mean starting from zero. Import your existing records with a simple Excel upload and clean them up once, in one place.</p>
    `
  },
  {
    slug: 'agencies-manage-more-clients',
    title: 'How Marketing Agencies Can Manage More Clients Without More Chaos',
    excerpt: 'Campaign enquiries, proposals, retainers and renewals — agencies juggle it all. A clearer way to organize the client journey from first enquiry to long-term partner.',
    category: 'Industry Insights',
    date: '2026-09-26',
    author: { name: 'MountScale Team', role: 'Industry Research' },
    cover: '',
    featured: false,
    tags: ['Agencies', 'Client management'],
    content: `
      <p>Digital marketing agencies win new clients from many channels at once — search, social, referrals, events. Each enquiry starts a conversation, and each conversation needs a proposal, a follow-up and, eventually, a renewal.</p>

      <h2>The usual friction</h2>
      <ul>
        <li>Enquiries arriving across multiple campaigns and inboxes.</li>
        <li>Several proposals and negotiations running at the same time.</li>
        <li>Potential clients lost to inconsistent communication.</li>
        <li>Renewals remembered only when the client brings them up.</li>
      </ul>

      <h2>A more organized approach</h2>
      <p>Centralize every incoming lead, distribute it automatically, and track proposals through a clear pipeline. After the deal closes, keep onboarding, support and renewal tracking in the same place.</p>

      <blockquote>Manage your pipeline, keep long-term relationships — and spend less time on admin.</blockquote>
    `
  },
  {
    slug: 'signs-you-outgrew-spreadsheets',
    title: '5 Signs Your Sales Team Has Outgrown Spreadsheets',
    excerpt: 'Spreadsheets are a great start. But at some point they start costing you deals. Here are five signals it’s time for a real sales system.',
    category: 'Growth Tips',
    date: '2026-09-18',
    author: { name: 'MountScale Team', role: 'Product & Growth' },
    cover: '',
    featured: false,
    tags: ['Startups', 'Scaling'],
    content: `
      <p>Almost every sales team starts with a spreadsheet. It’s free, flexible and familiar. The trouble is that it doesn’t remind anyone, assign anything or follow up on its own.</p>

      <h2>1. Leads get missed</h2>
      <p>If you’ve ever found an enquiry weeks after it arrived, the sheet isn’t keeping up.</p>

      <h2>2. Nobody trusts the numbers</h2>
      <p>Multiple versions, outdated rows and missing updates make forecasting guesswork.</p>

      <h2>3. Follow-ups depend on memory</h2>
      <p>A cell can’t send a reminder. When follow-ups rely on people remembering, some will slip.</p>

      <h2>4. You can’t see the pipeline at a glance</h2>
      <p>Filtering and sorting is not the same as a live view of every deal and its stage.</p>

      <h2>5. Post-sales lives somewhere else</h2>
      <p>Once the deal is won, the customer moves to another sheet, another tool — and context is lost.</p>

      <p>If three or more of these sound familiar, it’s time to move to a system built for scaling without limits.</p>
    `
  }
];
