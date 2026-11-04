/* MountScale — Industry detail pages (opens on "View details") */
(() => {
  const ICON = {
    warn:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
    check:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>',
    x:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    arrow:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
    mic:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/></svg>',
    layers:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/></svg>',
    bell:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    funnel:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 3H2l8 9.5V19l4 2v-8.5z"/></svg>',
    heart:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/></svg>',
    eye:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  const DATA = {
    fin:{
      image:'',
      visual:{title:"Loan & insurance pipeline",rows:[["New enquiry",92],["Application follow-up",74],["Negotiation",52],["Policy / loan closed",34]],voice:"Show me today’s pending follow-ups"},
      pill:'Financial Services',
      title:'Improving Customer Acquisition and Relationship Management',
      intro:'MountSAS keeps every loan, insurance and financial-product enquiry organized, followed up and moving toward conversion.',
      challenges:[
        'Handling large volumes of customer enquiries for different financial products.',
        'Tracking loan prospects, insurance enquiries and application follow-ups.',
        'Missing potential conversions due to delayed customer communication.',
        'Managing customer relationships, renewals and service-related queries.'],
      solutions:[
        'Centralizes customer enquiries, contact details and financial product opportunities.',
        'Automates lead assignment, follow-up reminders and scheduled communication.',
        'Tracks prospects, negotiations and conversion progress through the sales pipeline.',
        'Uses AI Voice Agent to retrieve customer and sales information and simplify platform operations.',
        'Supports customer onboarding, service queries, relationship management and renewal follow-ups.'],
      conclusion:'MountSAS helps financial service providers improve customer engagement, organize sales activities and maintain consistent relationships throughout the customer lifecycle.'
    },
    mkt:{
      image:'',
      visual:{title:"Client acquisition pipeline",rows:[["Campaign enquiry",92],["Proposal sent",70],["Negotiation",48],["Client onboarded",30]],voice:"Which proposals need follow-up today?"},
      pill:'Digital Marketing Agencies',
      title:'Managing More Clients Without Increasing Operational Complexity',
      intro:'From campaign enquiries to long-term retainers, MountSAS keeps every prospect and client conversation in one place.',
      challenges:[
        'Handling enquiries from multiple marketing campaigns and channels.',
        'Managing several client conversations, proposals and follow-ups simultaneously.',
        'Losing potential clients due to inconsistent communication.',
        'Difficulty tracking client requirements, renewals and long-term relationships.'],
      solutions:[
        'Centralizes incoming leads and organizes potential clients.',
        'Automates lead distribution, follow-up reminders and meeting scheduling.',
        'Tracks proposals, negotiations and deal closures in one place.',
        'Uses AI Voice Agent to access client information and simplify daily sales activities.',
        'Streamlines client onboarding, support queries, communication and renewal tracking.'],
      conclusion:'MountSAS empowers marketing agencies to manage their sales pipeline, improve client acquisition and maintain long-term client relationships while reducing repetitive administrative work.'
    },
    log:{
      image:'',
      visual:{title:"Quotation pipeline",rows:[["Business enquiry",90],["Quotation shared",72],["Commercial talks",50],["Contract won",32]],voice:"List quotations awaiting reply"},
      pill:'Logistics & Supply Chain',
      title:'Connecting Business Enquiries with Better Customer Management',
      intro:'MountSAS gives logistics teams one organized view of enquiries, quotations and recurring business accounts.',
      challenges:[
        'Managing enquiries from multiple business clients and supply chain partners.',
        'Tracking transportation service requests, quotations and commercial negotiations.',
        'Delayed follow-ups affecting business opportunities and client relationships.',
        'Difficulty maintaining communication with recurring customers and business accounts.'],
      solutions:[
        'Organizes business enquiries, customer accounts and partner information.',
        'Automates lead assignments, quotation follow-ups and meeting reminders.',
        'Tracks commercial opportunities and deal progress through the sales pipeline.',
        'Provides centralized customer information and sales performance visibility.',
        'Simplifies post-sales communication, customer queries and recurring business relationship management.'],
      labels:['Organized Enquiries','Quotation Follow-ups','Pipeline Tracking','Sales Visibility','Post-Sales Support'],
      conclusion:'MountSAS helps logistics and supply chain businesses improve sales coordination, manage customer relationships and create a more organized approach to business growth.'
    },
    it:{
      image:'',
      visual:{title:"B2B software pipeline",rows:[["New lead",94],["Product demo",72],["Proposal / quote",50],["Deal closed",30]],voice:"Schedule demo reminders for tomorrow"},
      pill:'IT & Software Companies',
      title:'Simplifying the Complete B2B Sales Journey',
      intro:'Demos, proposals and long sales cycles stay on track while your reps spend less time updating records.',
      challenges:[
        'Managing multiple business enquiries and potential software clients.',
        'Tracking product demonstrations, proposals and lengthy sales cycles.',
        'Sales representatives spending excessive time updating CRM records.',
        'Difficulty maintaining communication after deal closure and during client onboarding.'],
      solutions:[
        'Centralizes leads, accounts, contacts and sales opportunities.',
        'Automates lead assignments, meeting reminders and follow-up communication.',
        'Tracks product demos, quotations and deal progress through the sales pipeline.',
        'Uses AI Voice Agent to simplify CRM operations and retrieve business information.',
        'Supports client onboarding, query management, renewals and ongoing customer engagement.'],
      conclusion:'MountSAS helps IT and software companies reduce administrative workloads, improve sales productivity and manage the entire customer lifecycle from prospecting to post-sales support.'
    },
    con:{
      image:'',
      visual:{title:"Consulting pipeline",rows:[["Client enquiry",90],["Consultation booked",70],["Proposal review",48],["Engagement signed",32]],voice:"Show clients due for renewal"},
      pill:'Business Consulting',
      title:'Streamlining Client Acquisition and Engagement for Consulting Firms',
      intro:'MountSAS helps consulting firms stay on top of every enquiry, consultation, proposal and renewal.',
      challenges:[
        'Managing enquiries from multiple businesses and potential clients.',
        'Difficulty tracking client requirements, consultation meetings and proposals.',
        'Long decision-making cycles and missed follow-ups with prospective clients.',
        'Maintaining consistent communication and relationships with existing clients.',
        'Managing repeat engagements, contract renewals and ongoing client support.'],
      solutions:[
        'Centralizes client enquiries, contact information and business opportunities.',
        'Automates lead assignments, consultation scheduling and follow-up reminders.',
        'Tracks proposals, negotiations and deal progress through a structured sales pipeline.',
        'Uses the AI Voice Agent to retrieve client information, manage sales activities and simplify daily operations.',
        'Streamlines client onboarding, query management, ongoing communication and renewal tracking.'],
      conclusion:'MountSAS helps business consulting firms simplify client acquisition, improve engagement, manage consulting opportunities and build lasting client relationships through one connected platform.'
    }
  };

  Object.keys(DATA).forEach(k => { DATA[k].key = k; });
  const LABELS = ['Centralized Enquiries','Automated Follow-ups','Pipeline Tracking','AI Voice Agent','Post-Sales Support'];
  const PICONS = [ICON.layers, ICON.bell, ICON.funnel, ICON.mic, ICON.heart];
  const pad = n => String(n + 1).padStart(2, '0');

  const BEFORE = [
    'Enquiries scattered across inboxes, calls and spreadsheets.',
    'Follow-ups delayed, forgotten or done inconsistently.',
    'No clear view of where each deal stands.',
    'Reps lose hours updating records by hand.'];
  const AFTER = [
    'Every enquiry captured and organized in one place.',
    'Automated reminders and scheduled communication.',
    'Live sales pipeline from first enquiry to closure.',
    'AI Voice Agent performs tasks on voice command.'];


  const FOOTER = `
<footer class="id-footer">
  <div class="footer-watermark" aria-hidden="true"><img src="mountscale-logo.png" alt=""/></div>

  <div class="footer-inner">
    <div class="footer-social">
      <h4>Find Us</h4>
      <div class="social-row">
        <a href="https://x.com/MountScale/" target="_blank" rel="noopener" aria-label="Twitter">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.24-8.28L2.94 2h6.4l4.42 5.84L18.9 2Zm-1.1 18h1.73L8.4 3.9H6.54L17.8 20Z"/></svg>
        </a>
        <a href="https://linkedin.com/company/mountscale" target="_blank" rel="noopener" aria-label="LinkedIn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
        </a>
        <a href="https://instagram.com/mountscale" target="_blank" rel="noopener" aria-label="Instagram">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
        </a>
      </div>
    </div>

    <div class="footer-links">
      <h4>Quick Links</h4>
      <a href="index.html#home">Home</a>
      <a href="products.html">Products</a>
      <a href="pricing.html">Pricing</a>
      <a href="blog.html">Blog</a>
      <a href="career.html">Career</a>
      <a href="about.html">About Us</a>
    </div>

    <div class="footer-contact">
      <h4>Contact Us</h4>

      <div class="contact-row">
        <span class="contact-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </span>
        <p>+91 63668 67237</p>
      </div>

      <div class="contact-row">
        <span class="contact-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        </span>
        <p>contact@mountscale.in / sales@mountscale.in</p>
      </div>

      <div class="contact-row contact-row-address">
        <span class="contact-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        </span>
        <p><span class="addr-label">Work Address</span>2nd floor, Orchid Oasis Tower, Plot no-1986, Patharagadia, Bhubaneswar, Odisha 751024</p>
      </div>

      <div class="contact-row contact-row-address">
        <span class="contact-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5z"/></svg>
        </span>
        <p><span class="addr-label">Registered Address</span>Plot - 695, Sikharchandi Nagar, Bhubaneswar, Odisha, 751024</p>
      </div>
    </div>
  </div>

  <!-- <div class="footer-tagline-row">Scaling Without Limits</div> -->

  <div class="footer-bottom">© 2026 MountScale. All rights reserved.</div>
</footer>`;


  const TICK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M20 6 9 17l-5-5"/></svg>';
  const TRUCK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="8" width="14" height="10" rx="1"/><path d="M15 11h3l4 4v3h-7z"/><circle cx="6" cy="20" r="1.8"/><circle cx="18" cy="20" r="1.8"/></svg>';

  const HERO = {
    /* Financial: application progress ring + checklist */
    fin: () => `<div class="hv hv-fin">
      <div class="hv-head"><span>Customer enquiry</span><em>In pipeline</em></div>
      <div class="hv-fin-body">
        <div class="hv-ring" style="--p:72"><b>72%</b><small>To closure</small></div>
        <ul class="hv-check">
          <li class="done"><i>${TICK}</i>Lead captured &amp; assigned</li>
          <li class="done"><i>${TICK}</i>Details added to CRM</li>
          <li class="done"><i>${TICK}</i>Follow-up scheduled</li>
          <li><i></i>Deal closure</li>
        </ul>
      </div>
      <div class="hv-foot"><span>Next follow-up</span><b>Reminder set automatically</b></div>
    </div>`,
    /* Marketing: channel bar chart */
    mkt: () => `<div class="hv hv-mkt">
      <div class="hv-head"><span>Leads by channel</span><em>This month</em></div>
      <div class="hv-cols">
        ${[['Search',82],['Social',64],['Email',48],['Ads',90],['Referral',36]].map(c=>`<div><i style="height:${c[1]}%"></i><span>${c[0]}</span></div>`).join('')}
      </div>
      <div class="hv-foot"><span>New leads</span><b>Auto-assigned to the right owner</b></div>
    </div>`,
    /* Logistics: route tracker */
    log: () => `<div class="hv hv-log">
      <div class="hv-head"><span>Business enquiry</span><em>In pipeline</em></div>
      <div class="hv-route">
        <div class="hv-line"><i></i><span class="hv-truck">${TRUCK}</span></div>
        ${['Enquiry','Quotation','Negotiation','Deal won'].map((n,i)=>`<div class="hv-node ${i<3?'on':''}"><i></i><span>${n}</span></div>`).join('')}
      </div>
      <div class="hv-two"><div><small>Quotation</small><b>Follow-up sent</b></div><div><small>Account</small><b>Recurring client</b></div></div>
    </div>`,
    /* IT: kanban */
    it: () => `<div class="hv hv-it">
      <div class="hv-head"><span>Deal board</span><em>B2B pipeline</em></div>
      <div class="hv-kan">
        ${[['Demo',['Product demo booked','Trial requested']],['Proposal',['Quotation shared','Review call set']],['Won',['Onboarding started']]].map(c=>`
        <div><h6>${c[0]}</h6>${c[1].map(t=>`<p>${t}</p>`).join('')}</div>`).join('')}
      </div>
      <div class="hv-foot"><span>CRM updates</span><b>Logged automatically</b></div>
    </div>`,
    /* Consulting: calendar */
    con: () => `<div class="hv hv-con">
      <div class="hv-head"><span>Consultation calendar</span><em>This week</em></div>
      <div class="hv-days">
        ${['Mon','Tue','Wed','Thu','Fri'].map((d,i)=>`<div class="${i==2?'on':''}${i==0||i==3?' has':''}"><small>${d}</small><b>${12+i}</b></div>`).join('')}
      </div>
      <div class="hv-meet"><i></i><div><b>Client consultation</b><span>Reminder sent automatically</span></div></div>
      <div class="hv-meet"><i class="alt"></i><div><b>Proposal review</b><span>Follow-up scheduled</span></div></div>
    </div>`
  };
  const INSIGHT = {fin:'Faster enquiry follow-ups',mkt:'No campaign lead missed',log:'Quotations never go cold',it:'Demos to deals, tracked',con:'Every renewal remembered'};

  function render(d) {
    const labels = d.labels || LABELS;
    const rows = d.visual.rows;
    const Q = '\u201c', QE = '\u201d';
    const mini = [
      /* 01 live queue */
      `<div class="id-mini"><div class="id-mini-h"><span class="id-live"></span>Live enquiry queue</div>
        ${rows.slice(0,3).map((r,i)=>`<div class="id-q"><span>${r[0]}</span><em class="${i==0?'is-new':''}">${['New','Assigned','Tracked'][i]}</em></div>`).join('')}</div>`,
      /* 02 automation chain */
      `<div class="id-mini"><div class="id-mini-h">Automation sequence</div>
        <div class="id-chain"><span>Lead assigned</span><i></i><span>Reminder set</span><i></i><span>Follow-up sent</span></div>
        <div class="id-bar id-bar-lg"><i style="width:86%"></i></div><small class="id-cap">Follow-ups running on schedule</small></div>`,
      /* 03 pipeline */
      `<div class="id-mini id-mini-wide"><div class="id-mini-h">Pipeline progress</div>
        <div class="id-pipe">${rows.map(r=>`<div><span>${r[0]}</span><div class="id-bar id-bar-lg"><i style="width:${r[1]}%"></i></div></div>`).join('')}</div></div>`,
      /* 04 voice */
      `<div class="id-term"><div class="id-term-h"><i></i><i></i><i></i><span>Voice command</span></div>
        <p><b>&gt; Agent heard:</b> ${Q}${d.visual.voice}${QE}</p>
        <p class="ok"><b>&gt; Response:</b> Records fetched. Opening the matching list now.</p>
        <div class="id-wave">${Array.from({length:28},(_,i)=>`<i style="height:${6+Math.abs(Math.sin(i*1.3))*22}px"></i>`).join('')}</div></div>`,
      /* 05 post-sales chips */
      `<div class="id-chips"><div><b>Automated onboarding</b><span>Welcome steps start the moment a deal closes.</span></div>
        <div><b>Smart renewal triggers</b><span>Reminders go out before renewals are due.</span></div></div>`
    ];
    if (d.labels) {
      mini[3] = `<div class="id-mini"><div class="id-mini-h">Sales performance view</div>
        <div class="id-pipe id-pipe-2">${[['Account coverage',88],['Quotation response',76],['Deal progress',58]].map(r=>`<div><span>${r[0]}</span><div class="id-bar id-bar-lg"><i style="width:${r[1]}%"></i></div></div>`).join('')}</div></div>`;
    }
    const pic = i => (i === 3 && d.labels) ? ICON.eye : PICONS[i];
    return `
    <section class="id-hero">
      <div class="id-hero-text">
        <span class="id-eyebrow"><i></i>${d.pill}</span>
        <h3>${d.title}</h3>
        <p>${d.intro}</p>
        <div class="id-actions">
          <a class="id-btn id-btn-primary" href="get-started.html">Book a Demo ${ICON.arrow}</a>
          <a class="id-btn id-btn-ghost" href="products.html#ai-voice">${ICON.mic.replace('width="22" height="22"','width="16" height="16"')} Explore AI Voice Agent</a>
        </div>
        <div class="id-stats">
          <div><b>3x</b><span>Faster follow-ups</span></div>
          <div><b>40%</b><span>More conversions</span></div>
          <div><b>0</b><span>Missed leads</span></div>
        </div>
      </div>
      <div class="id-hero-visual">
        ${d.image ? `<img class="id-hero-img" src="${d.image}" alt="${d.pill}">` : HERO[d.key]()}
        <div class="id-float id-float-a"><small>MountSAS Insight</small><b>${INSIGHT[d.key]}</b></div>
        <div class="id-float id-float-b"><span class="id-live"></span><div><small>AI Voice Agent active</small><b>${Q}${d.visual.voice}${QE}</b></div></div>
      </div>
    </section>

    <section class="id-sec">
      <div class="id-tag id-tag-warn">Industry Challenges</div>
      <h4 class="id-h">The friction in everyday ${d.pill.toLowerCase()} operations</h4>
      <div class="id-grid id-grid-ch">
        ${d.challenges.map((c, i) => `
        <div class="id-card id-card-ch">
          <div class="id-card-top"><span class="id-ico id-ico-warn">${ICON.warn}</span><small>Challenge ${pad(i)}</small></div>
          <p>${c}</p>
        </div>`).join('')}
      </div>
    </section>

    <section class="id-sec">
      <div class="id-tag">The MountSAS Solution</div>
      <h4 class="id-h">How MountSAS solves these challenges</h4>
      <div class="id-bento">
        ${d.solutions.map((s, i) => `
        <div class="id-card id-card-so id-so-${i+1}">
          <div class="id-card-top"><span class="id-ico">${pic(i)}</span><span class="id-pillar">Core Pillar ${pad(i)}</span></div>
          <h5>${labels[i]}</h5>
          <p>${s}</p>
          ${mini[i]}
        </div>`).join('')}
      </div>
    </section>

    <section class="id-sec">
      <div class="id-tag">Transformation</div>
      <h4 class="id-h">Manual chaos vs. MountSAS workflow</h4>
      <div class="id-compare">
        <div class="id-cmp id-cmp-bad">
          <div class="id-cmp-h"><h5>Without MountSAS</h5><em>Manual</em></div>
          <ul>${BEFORE.map(t => `<li><span>${ICON.x}</span>${t}</li>`).join('')}</ul>
        </div>
        <div class="id-cmp id-cmp-good">
          <div class="id-cmp-h"><h5>With MountSAS</h5><em>Intelligent</em></div>
          <ul>${AFTER.map(t => `<li><span>${ICON.check}</span>${t}</li>`).join('')}</ul>
        </div>
      </div>
    </section>

    <section class="id-band">
      <div><b>3x</b><strong>Faster Follow-ups</strong><span>Every lead is contacted in minutes, not days.</span></div>
      <div><b>40%</b><strong>More Conversions</strong><span>Automated nurturing turns more leads into deals.</span></div>
      <div><b>10+ hrs</b><strong>Saved Per Week</strong><span>Per sales rep, freed from manual admin work.</span></div>
    </section>

    <section class="id-final">
      <span class="id-eyebrow"><i></i>Conclusion</span>
      <h4>${d.conclusion}</h4>
      <div class="id-actions id-actions-center">
        <a class="id-btn id-btn-white" href="get-started.html">Book a Demo ${ICON.arrow}</a>
        <a class="id-btn id-btn-outline" href="products.html">Explore Products</a>
      </div>
    </section>`;
  }

  const start = () => {
  const cards = document.querySelectorAll('.ind-card[data-ind]');
  if (!cards.length) { console.warn('[industry-detail] .ind-card[data-ind] not found'); return; }

  // Always build a fresh modal so the old markup can never interfere
  const old = document.getElementById('indModal');
  if (old) old.remove();
  const modal = document.createElement('div');
  modal.className = 'ind-modal';
  modal.id = 'indModal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = '<div class="ind-detail" id="indDetail" role="dialog" aria-modal="true">' +
    '<button class="ind-close" type="button" aria-label="Close" data-close>' +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>' +
    '<div class="ind-detail-inner" id="indInner"></div></div>';
  document.body.appendChild(modal);
  const detail = modal.querySelector('#indDetail');
  const inner  = modal.querySelector('#indInner');
  detail.insertAdjacentHTML('beforeend', FOOTER);
  let lastCard = null;

  const open = (id, card) => {
    inner.innerHTML = render(DATA[id]);
    lastCard = card;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('ind-lock');
    detail.scrollTop = 0;
  };
  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('ind-lock');
    if (lastCard) lastCard.focus();
  };

  cards.forEach(card => {
    card.addEventListener('click', () => open(card.dataset.ind, card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card.dataset.ind, card); }
    });
  });
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });
  // close the overlay when a CTA inside it that points to an on-page anchor is used
  detail.addEventListener('click', e => { if (e.target.closest('a[href^="#"], a[href^="index.html#"]')) close(); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();