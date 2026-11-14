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
        subtitle        → (optional) line shown under the title on the article page
        seoTitle        → (optional) browser-tab / search-engine title
        metaDescription → (optional) search-engine description
        keywords        → (optional) SEO keywords
        content   → the article, written in simple HTML:
                    <p>, <h2>, <h3>, <ul><li>, <ol><li>, <blockquote>,
                    <img src="..." alt="...">, <a href="...">, <strong>,
                    <div class="post-table"><table>…</table></div>
   4. Save. The post appears on blog.html and opens at
      post.html?slug=your-slug automatically.

   NOTE: the first post is a real article. The posts after it are
   SAMPLE content — edit or replace them.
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
    slug: 'ai-voice-assistants-changing-sales-teams',
    title: 'How AI Voice Assistants Are Changing the Way Sales Teams Work',
    subtitle: 'Using Everyday Voice Commands to Access and Manage Sales Workflows',
    excerpt: 'Discover how AI voice assistants simplify sales workflows, manage leads, automate follow-ups and help sales teams improve productivity with MountSAS.',
    seoTitle: 'How AI Voice Assistants Are Transforming Sales Teams | MountScale',
    metaDescription: 'Discover how AI voice assistants simplify sales workflows, manage leads, automate follow-ups and help sales teams improve productivity with MountSAS.',
    keywords: ['AI Voice Assistants for Sales Teams', 'AI voice assistant', 'Voice-controlled CRM', 'Sales automation software', 'AI sales assistant', 'Sales productivity tools', 'MountSAS sales automation'],
    category: 'AI & Voice',
    date: '2026-11-14',
    author: { name: 'MountScale Team', role: 'Product & Growth' },
    cover: 'blog/ai-voice-assistants-sales-teams.jpg',
    featured: true,
    tags: ['AI voice assistant', 'Voice-controlled CRM', 'Sales automation', 'MountSAS'],
    content: `
      <h2>A simpler way to work with sales software</h2>
      <p>A sales representative’s day rarely follows a neat, uninterrupted plan. One moment they are checking a new enquiry; the next, they are updating a lead, preparing for a meeting, or trying to remember which customer needs a follow-up.</p>
      <p>Sales platforms bring many of these activities together, but using them can still mean opening different screens, searching for records, and moving from one module to another. Those small steps add up, especially when a team is handling a large number of prospects.</p>
      <p>A voice-controlled assistant offers another way to work. Instead of navigating the platform for every task, a user can simply speak a request—such as asking to see today’s follow-ups or find a particular lead. The assistant interprets the request and connects it to the relevant function in the platform.</p>
      <p>That is the idea behind MountSAS voice experience: voice is not just for phone conversations. It can also become a more natural way to access sales software and carry out everyday sales activities.</p>

      <h2>What is a voice-controlled sales assistant?</h2>
      <p>A voice-controlled sales assistant lets people interact with a sales platform by speaking to it. A user can ask a question, request information, or give an instruction in everyday language. The system then works out what the user is asking and routes the request to the appropriate platform feature.</p>
      <p>For example, a representative might say, “Show me all the leads assigned to me,” “What follow-ups are due today?” or “Change this lead’s status to Hot.” Instead of finding the right screen and carrying out each step manually, the user starts with a spoken instruction.</p>
      <p>The assistant does not replace the sales platform or the people using it. It provides another way to access the platform. The actions it can perform depend on the features that have been implemented, the user’s permissions, and the information available.</p>

      <h2>From a spoken request to a platform action</h2>
      <p>A voice command may sound simple to the user, but the platform needs to work through a few steps before it can respond:</p>
      <ol>
        <li><strong>Capture the request —</strong> The user speaks naturally, for example: “Show my pending follow-ups for today.”</li>
        <li><strong>Recognise the speech —</strong> Speech recognition converts the spoken words into a form the software can process.</li>
        <li><strong>Understand the intent —</strong> The assistant identifies the requested action and picks out important details, such as a lead name, date, status, or reporting period.</li>
        <li><strong>Check details and permissions —</strong> The platform checks whether the request is clear, whether the required information is present, and whether the user has permission to carry it out. It may ask a follow-up question or request confirmation.</li>
        <li><strong>Complete the action and respond —</strong> The platform retrieves the information or performs the supported action, then tells the user what happened. If it cannot complete the request, it should explain why.</li>
      </ol>

      <h2>Five ways voice can make sales work easier</h2>
      <h3>1. Accessing different parts of the platform</h3>
      <p>Salespeople often move between leads, pipelines, tasks, and reports throughout the day. Voice commands can make it quicker to reach the information they need. A user could ask to see their leads or request a sales overview without manually searching through the relevant menus.</p>
      <h3>2. Creating and updating sales records</h3>
      <p>Keeping records current is important, but it can become repetitive when every update requires several clicks. Where the relevant functions are available, a user could ask the assistant to create a lead, retrieve an existing record, or request a change to a field such as lead status. Before saving an important change, the assistant should make sure it has identified the right record and understood the instruction.</p>
      <h3>3. Managing tasks and follow-ups</h3>
      <p>A missed follow-up can mean a missed opportunity. A voice assistant can help users check what is due, review pending tasks, or start a reminder workflow. For example, a representative could ask, “What follow-ups do I have today?” or “Create a reminder to contact this prospect tomorrow.”</p>
      <h3>4. Finding sales information and insights</h3>
      <p>Representatives and managers regularly need to check pipeline progress, lead activity, and team performance. Instead of opening several screens or reports, they could ask a direct question and have the assistant retrieve the information available to them. The usefulness of this depends on the quality and accessibility of the platform’s data.</p>
      <h3>5. Connecting related sales activities</h3>
      <p>The real opportunity is not limited to one command at a time. A user might find a lead, review its current status, and then request a follow-up action in the same conversation. When the platform’s modules and workflow rules support it, voice can provide a single point of access to several connected activities.</p>

      <h2>What might a user say?</h2>
      <p>The examples below show how everyday instructions could translate into sales-platform actions. They are illustrative examples; the exact commands available in MountSAS depend on the functions implemented in the product.</p>
      <div class="post-table">
        <table>
          <thead>
            <tr><th>Voice command</th><th>Possible platform response</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>“Show me all my leads.”</strong></td><td>Displays the lead records the user is permitted to view.</td></tr>
            <tr><td><strong>“Create a new lead for ABC Technologies.”</strong></td><td>Starts a new lead record and asks for any required details that are missing.</td></tr>
            <tr><td><strong>“Show today’s pending follow-ups.”</strong></td><td>Retrieves the user’s follow-up tasks due today.</td></tr>
            <tr><td><strong>“Schedule a meeting with this customer tomorrow.”</strong></td><td>Starts the meeting-scheduling process using available calendar details; confirmation may be required.</td></tr>
            <tr><td><strong>“Update this lead’s status to Hot.”</strong></td><td>Identifies the relevant lead and requests or confirms the status change before saving, where required.</td></tr>
            <tr><td><strong>“Show my team’s sales performance.”</strong></td><td>Retrieves the team-performance information available to that user.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>A day in sales, with fewer manual steps</h2>
      <p>Imagine a representative starting the morning by asking, “What follow-ups do I have today?” The assistant brings up the pending tasks. The representative then asks for the details of one customer, checks the lead’s current status, and requests an update.</p>
      <p>After that, the representative asks to arrange a meeting with the customer for the following day. If meeting scheduling is connected and enabled, the assistant can guide the user through the required details and confirmation.</p>
      <p>The benefit is not that the salesperson stops managing the relationship. It is that they can spend less time finding screens and entering routine instructions, and more time preparing for useful conversations with customers. The platform must still identify the correct record, respect access permissions, and make important changes clear to the user.</p>

      <h2>What businesses can gain</h2>
      <ul>
        <li><strong>Less time navigating the software:</strong> Common requests can be made directly instead of searching through multiple modules.</li>
        <li><strong>A more natural experience:</strong> Users can describe what they need in everyday language rather than remembering where every feature sits.</li>
        <li><strong>Quicker access to information:</strong> Leads, tasks, and available performance data can be retrieved through conversational requests.</li>
        <li><strong>More convenient task handling:</strong> Supported reminders, follow-ups, and meeting workflows can be initiated by voice.</li>
        <li><strong>A more connected sales process:</strong> One voice interface can provide access to related modules when the platform’s integrations and workflow rules allow it.</li>
      </ul>

      <h2>What a reliable voice assistant needs to get right</h2>
      <p>A voice interface is only useful when people can trust what it hears and what it does. A few practical considerations matter:</p>
      <ul>
        <li><strong>Clear recognition:</strong> Background noise, accents, unclear speech, and similar-sounding names can lead to mistakes. When a request is unclear, the assistant should ask the user to repeat or clarify it.</li>
        <li><strong>The right permissions:</strong> Voice commands must follow the same role-based access rules as the normal platform. Speaking a command should never give someone access to information or actions they are not authorised to use.</li>
        <li><strong>Confirmation before important changes:</strong> Creating, editing, assigning, or deleting records can have consequences. The assistant should confirm the target record and requested change when needed, then clearly report whether the action succeeded.</li>
        <li><strong>Privacy and security:</strong> Voice inputs and any stored transcripts should be handled under clear data-protection, access, and retention policies. Sensitive business information should only be available to authorised users.</li>
        <li><strong>Useful error messages and traceability:</strong> If information is missing or an action fails, the assistant should explain what happened and suggest a safe next step. Where appropriate, changes should be traceable.</li>
        <li><strong>Human oversight:</strong> The assistant should support the user, not take away their control. Users need a way to review information, confirm important actions, and correct mistakes.</li>
      </ul>

      <h2>How to introduce voice commands into a sales team</h2>
      <ol>
        <li><strong>Start with frequent tasks:</strong> Identify the actions people perform most often, such as checking leads, reviewing follow-ups, and viewing reports.</li>
        <li><strong>Begin with straightforward requests:</strong> Start with information retrieval and simple tasks. Introduce record creation and updates with suitable checks and confirmation.</li>
        <li><strong>Respect existing roles and permissions:</strong> Make sure each voice command follows the user’s access rights and data visibility settings.</li>
        <li><strong>Test with real users:</strong> Try different accents, speaking styles, names, and incomplete requests. Record where the assistant misunderstands or fails.</li>
        <li><strong>Measure before expanding:</strong> Track successful task completion, corrections, response time, and user feedback before adding more commands.</li>
      </ol>

      <h2>How to measure whether it is working</h2>
      <p>It is easy to assume that voice commands save time, but a business should check the results rather than rely on assumptions. A pilot can compare the same tasks with and without voice commands and track:</p>
      <ul>
        <li>How long common platform actions take compared with manual navigation.</li>
        <li>The percentage of commands completed successfully without correction.</li>
        <li>How often the assistant needs clarification or an action fails or is cancelled.</li>
        <li>Whether the correct records are retrieved and updates are saved accurately.</li>
        <li>How often employees use the assistant and whether they choose to use it again.</li>
        <li>The time saved across a representative set of workflows.</li>
      </ul>
      <p>The evaluation should also account for setup, maintenance, and any human review needed. That gives the business a more realistic view of the value the feature provides.</p>

      <h2>Making sales automation easier to access</h2>
      <p>Sales teams do not need another complicated way to manage their work. They need tools that help them find information, keep records up to date, and stay on top of customer conversations without adding unnecessary steps.</p>
      <p>A voice-controlled assistant can make a sales platform easier to use by letting people ask for leads, follow-ups, meetings, updates, and sales information in natural language. Its value comes from more than recognising speech: it must connect each request to the correct platform function, respect permissions, handle uncertainty, and clearly explain the result.</p>
      <p>MountSAS is built around the broader idea of using voice to interact with sales automation workflows—not simply treating voice technology as an automated phone-call feature. As the product evolves, its published examples should reflect the commands and actions that are actually available in the platform.</p>
    `
  },
  {
    slug: 'why-leads-go-cold',
    title: 'Why Leads Go Cold — and How Automated Follow-ups Fix It',
    excerpt: 'Most deals aren’t lost to competitors. They’re lost to silence. Here’s how automated follow-ups keep every interested lead warm until they’re ready to buy.',
    category: 'Sales Automation',
    date: '2026-10-28',
    author: { name: 'MountScale Team', role: 'Product & Growth' },
    cover: 'blog/why-leads-go-cold.jpg',
    featured: false,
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
    cover: 'blog/ai-voice-agent-for-sales-teams.jpg',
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
    cover: 'blog/post-sales-playbook.jpg',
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
    cover: 'blog/crm-hygiene-without-busywork.jpg',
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
    cover: 'blog/agencies-manage-more-clients.jpg',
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
    cover: 'blog/signs-you-outgrew-spreadsheets.jpg',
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