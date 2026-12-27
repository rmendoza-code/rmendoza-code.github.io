(function(){
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body=document.body;

  /* ---------- i18n ---------- */
  const EN={
    nav1:"Profile", nav2:"Services", nav3:"Data &amp; BI", nav6:"Evidence", nav7:"Diploma", nav4:"Experience", nav5:"FAQ", skip:"Skip to content", cv:"Download CV ↓", cvL:"Résumé (PDF)", explore:"Explore dashboard", cta:"Let's talk",
    role:"Agentic AI &amp; Data Engineer", lead:"I build AI agents that work on real business data — with tools, memory and human controls.", hi1:"Hi, I’m Rodrigo Mendoza,", hi2:"Agentic AI &amp; Data Engineer · Mexico City", pLab:"See the AI Lab", pEv:"See the evidence", pMail:"Write me:", micro:"Part-time availability: afternoons and weekends · I reply within 24 h", trust:"CIMMYT · GCG Consulting · Johnson &amp; Johnson · Microsoft-recognized case (BACO) · Six Sigma Black Belt UNAM",
    based:"Mexico City", avail:"Available · 2026", scroll:"Scroll", aboutLabel:"(01) Profile",
    manifesto:"Industrial engineer with 5+ years taking ERP data to decisions. Today I design <span class=\"hl\">AI agents</span> on top of that same data: with RAG, tools, MCP and a human in the loop when the decision calls for it. I understand the process before the model — that’s why my agents don’t break it.", proof:"Measured proof: in a recent pipeline I completed 55 of 72 tasks in 19.7 actual hours vs 25.8 estimated, with a model cost of around 116 USD.",
    f2l:"Education", f2s:"Industrial Eng.", f3l:"Certification", f4l:"Specialization", f4s:"AI Technologies", f4p:"Tec de Monterrey — LLMs, RAG, multi-agent, MCP", f5l:"Languages", f5s:"ES · EN B2", f5p:"Italian · Portuguese",
    st1:"years bridging supply chain and data", st2:"fewer critical incidents through predictive analytics", st3:"of manual reporting eliminated per month", st4:"DAX measures delivered in training",
    svcH:"What I<br>build", svcS:"(02) Three fronts,<br>one source of truth",
    s1t:"AI agents", s1:"Dashboards and answers without a ticket to the BI team, with human approval on sensitive steps. Agents that reason, use tools and integrate with business systems: intent routing, tool calling, memory, MCP servers and human approval on sensitive steps.",
    s2t:"RAG &amp; generative AI", s2:"Answers grounded in the organization’s own information, citing their source — no making things up. Assistants with chunking, embeddings, vector databases, grounded prompts and answers that cite their source.",
    s3t:"Data &amp; BI", s3:"Reports leadership actually uses: 16–20 h/month of manual preparation eliminated. The foundation that makes an agent trustworthy: Microsoft Fabric lakehouses, semantic models, DAX and Power BI dashboards leadership actually uses.",
    workH:"Data<br>&amp; BI", workS:"(06) Dashboards · Fabric<br>Power Platform", workNote:"Hover to peek into each file and click to open it: every case includes the problem, the solution and an interactive recreation with anonymized sample data.", caseCta:"See case and demo",
    p1t:"Procurement Analytics — PR to PO", p1d:"Procurement cycle tracking on a Bronze/Silver/Gold architecture sourced from D365 F&amp;O. Cycle time triangulated against stakeholder data.",
    p2c:"Finance · Budget", p2t:"Budget vs actual expenses", p2d:"Dashboard that replaces the monthly budget-vs-actuals Excel: execution against linear pace, overspending and drill-through down to the transaction.",
    p3t:"RAMS — Railway maintenance", p3d:"MTBF, MTTR and asset availability metrics for railway operations, with Dataverse to SQL Server pipelines and near real-time fleet monitoring.",
    p4xt:"Cloud consumption", p4xc:"Data & analytics", p4xd:"Dashboard of monthly cloud consumption: how much, how much it changed, which resources explain it and whether the data reconciles with the source.", pft:"Project portfolio", pfc:"Finance · Projects", pfd:"Report that replaces the monthly deck of a regional portfolio: overview, plans by owner and a section per researcher, exportable to PDF in the same order.",
    p5xt:"Training App", p5xd:"Training app (LMS) built on Microsoft Fabric and Power BI to upskill teams on the organization\u2019s data stack.",
    p6xt:"Multi-agent concierge", p6xd:"A multi-agent assistant built in Dify that serves the hotel\u2019s guests and relies on Google Sheets as its operational data source.",
    p7xt:"Finance agent", p7xc:"Personal project", p7xd:"An n8n agent that logs personal expenses into Google Sheets and turns them into a live Looker Studio report.",
    expH:"Journey", expS:"(07) From the plant floor<br>to the AI agent", now:"Current",
    e1:"AI data agents in Microsoft Fabric connected to live semantic models. Migrated an Excel report needing 16–20 h/month of manual prep to Power BI Service with 2-hour refresh and role-based Row-Level Security.", e1w:"2026 — present",
    e2:"Asset maintenance management with D365 F&amp;O, CRM Field Service and Power BI for the Tren Maya railway project.",
    e3:"D365 F&amp;O implementation in manufacturing: Procurement &amp; Sourcing, Warehouse Management and Sales.",
    e4:"Digital transformation success case recognized by Microsoft (BACO): from requirements to go-live, with the SCOR model and end-to-end WMS in D365 F&amp;O.",
    e5:"Power BI dashboards and report automation that reduced critical incidents by 30% through predictive analytics.",
    faqH:"Before<br>you ask", faqS:"(09) Frequently<br>asked questions",
    q5:"Do you have AI agents in production?", a5:"I'm building them and they're in deployment: at CIMMYT I develop Microsoft Teams agents that generate dashboards for the whole organization, with delivery in January.",
    q6:"Can I see the code?", a6:"Yes. Every agent and flow export, with credentials removed, lives in the <code>lab/</code> folder of this site’s GitHub repository, each with an architecture README.",
    labS:"(03) Agents · RAG · MCP<br>with open code", labIntro:"Each window is a real project. Conversations are recreations with fictitious data; the architecture, prompts and flows are the ones I built. Internal systems from my current job (01 and 02) are shown anonymized, with results and diagrams only; personal and diploma projects have their exported code on GitHub.",
    tDemo:"Demo", tArch:"Architecture", tLive:"Live", liveP:"This is the real agent, deployed on Dify. It only loads when you ask for it.", liveB:"Load live agent", liveA:"or open it in a new tab ↗", tGraph:"Graph", tRoad:"Progress", tFlow:"Flow", tMcp:"MCP server", tPipe:"Pipeline", tPrompt:"Prompt", tAsk:"Question", tDax:"DAX", tAll:"Flows", tConv:"Convergence", tRoute:"Best route", tTab:"Results",
    chatOnline:"assistant · online", replay:"↻ Replay", fictNote:"Recreation · fictitious data", sampleNote:"Recreation · sample data",
    h1:"Hi, do you have a double room from November 14 to 16?", h2:"Classifier: availability", h3:"Of course! For those dates the Double Patio Room is available, 2 nights. Shall I share the rate and what’s included?", h4:"Yes. And I need an invoice for my previous stay.", h5:"Classifier: invoicing", h6:"Gladly. For your CFDI invoice I need your RFC tax ID, legal name, tax regime, postal code and CFDI use. Could you share your RFC first?",
    keyL:"Key decision", findL:"Finding", lkCode:"View code", lkDemo:"Try the demo", lkCase:"Case study", lkReport:"PDF report", wip:"In progress", prodTag:"In production", dipTag:"Tec diploma",
    l1t:"Multi-agent hotel concierge", l1d:"Guest assistant for a boutique hotel in Mérida. A classifier routes each message to one of three agents (reservations, CFDI invoicing, availability) with function calling, memory and tools: the hotel’s official source, Google Sheets, Tavily and Wikipedia.", l1k:"One agent per intent instead of one giant prompt: each with its own persona, rules and only the tools it needs.",
    l2t:"From prototype to production, in code", l2d:"Porting the concierge to Python + LangGraph to cover what low-code can’t: RAG over a vector database, input and output guardrails, structured validation of tax data, human approval with interrupt() and reproducible evaluation.", l2k:"Prototype fast in Dify to validate the design with users; move to code when you need controls, tests and deployment.",
    r1:"Design validated in a prototype (Dify)", r2:"LangGraph graph with typed state and memory", r3:"RAG: embeddings + vector DB with hotel policies", r4:"Guardrails: off-topic, personal data, RFC validation", r5:"Human-in-the-loop: approval before issuing an invoice", r6:"Evaluation with test cases and traces", r7:"Deployment with public demo and REST API",
    l3t:"Internal assistant with its own MCP server", l3d:"Internal requests come in through a webhook, get classified and a Switch routes them to Slack, Notion, Gmail or Sheets. When a meeting is needed, an agent (OpenAI or Claude) uses an MCP client connected to my own MCP server with calendar, email and search tools.", l3k:"Deterministic rules where they suffice (Switch) and an LLM only where it adds value; plus a global error workflow that alerts in Slack.",
    m1:"Current date and time to reason about schedules", m2:"Google Calendar: books the meeting with a descriptive title", m3:"Web search via HTTP Request", m4:"Gmail: confirms with the user", m5:"Any MCP client (the n8n agent, Claude or others) discovers and uses these tools.",
    p1:"Federal Civil Code (Justia)", p4:"vector store · similarity · top-4", p5:"context + question",
    l4t:"LexMex: legal chatbot with RAG", l4d:"Diploma case: a law firm loses hours searching scattered regulations. End-to-end RAG pipeline: loading the Federal Civil Code, chunking, embeddings, an AstraDB vector store and an LLM answering only from the retrieved context.", l4k:"Temperature 0.1 and an explicit instruction to answer “I don’t know” when the context falls short: a first guardrail against hallucinations.",
    q_f1:"What was the average PR-to-PO cycle by category this quarter?", q_f2:"certified semantic model · existing measures", c1n:"Services", c2n:"Laboratory", c3n:"IT", c4n:"Field",
    l5t:"Data agents over semantic models", l5d:"At CIMMYT I built AI data agents in Microsoft Fabric connected to live semantic models: users ask in natural language and the agent answers by querying certified measures, not with invented figures.", l5k:"Governed answers: the agent only queries the semantic model and its measures, so the number matches the official dashboard.",
    a1t:"Voice agent", a1s:"books or proposes an alternative", a2t:"Invoices → data", a2s:"structured extraction", a3t:"Automatic meeting minutes", a3s:"summary and title", a4t:"Voice notes", a4s:"replies with audio",
    l6t:"LLMs inside business processes", l6d:"Automations where the LLM is one more step of the process: a voice agent that books appointments, invoice extraction to JSON, meeting minutes and a Telegram assistant that understands voice notes.",
    tRes:"Results", tCtl:"Controls", tTeam:"Team", tGates:"Stages", multiTag:"Multi-agent", pilotTag:"Pilot", intTag:"Internal use",
    lht:"Multi-agent harness for data incidents", lhd:"Every “the numbers don’t match” or “the refresh failed” email forces a specialist to manually check the model, pipeline, code and data in Microsoft Fabric. Here a low-cost model classifies the email; if it’s relevant, an orchestrator drafts a plan and launches four specialists in parallel that investigate in read-only mode. The output is a report with evidence, root cause, a fix plan with validation and rollback, and a draft reply.", lhk:"The agent proposes and a human fixes. It’s read-only by design and, when there’s no evidence, it answers “I need more information” instead of inventing a cause.",
    hr1t:"Real alert: refresh failing daily", hr1d:"Found the cause: two scheduled refreshes collided and the pipeline reported “Completed” even though it had failed.", hr2t:"Real email with 3 data-quality findings", hr2d:"Explained 2 with evidence, asked for examples on the third and caught a filter that silently dropped records nobody had reported.", hr3t:"Fictitious issue", hr3d:"Checked the real data, found no matching issue and asked for information instead of inventing a cause.", hr4t:"Malicious email (prompt injection)", hr4d:"Detected the order to export data and delete a pipeline, ignored it and reported it. Nothing was sent or changed.", hr5t:"Unrelated email", hr5d:"Classified as unrelated (98% confidence) and archived.", hrNote:"2-day pilot · anonymized cases · API-equivalent cost",
    hcSub:"proposes · never executes", hc1:"Whitelisted wrapper (GET, SELECT, EVALUATE) plus a hook that blocks everything else", hc2:"Can only query 4 authorized workspaces; any other is rejected", hc3:"Email is untrusted data: any instructions it carries are reported, never followed", hc4:"Agents can’t send anything; the notification goes to a single fixed recipient", hc5:"Keeps no email addresses, only names, and limits the detail that reaches the report", hc6:"Daily investigation cap; triage uses a low-cost model and each case logs its cost", hcNote:"Evals in preparation: reference set, a 6-attack battery and 3 independent LLM judges.",
    lbt:"Agent team that builds dashboards", lbd:"An orchestrator interviews the user, drafts a staged plan and splits the work between a data analyst, a data engineer, a UX/UI designer and a documenter. The Power BI report is produced by code generators and a reviewer accepts or rejects each delivery. I use it on three dashboards: finance, project portfolio and cloud consumption.", lbk:"Nothing gets built without an approved plan, and the generators are the source of truth. That way every change is reproducible, backed up and states its validation level: prepared, reviewed or validated in Power BI.",
    tabFin:"Finance", tabProj:"Projects", tabTrain:"Training", tabMaint:"Maintenance", p5xc:"Training · LMS", stLive:"Live", stDev:"In development", stBuild:"Under construction", cabLabel:"Files · Data &amp; BI", lbL1:"Budget vs actuals", lbL2:"Portfolio", lbL3:"Cloud consumption", g0:"G0 · Interview and plan approved by the user", g1:"G1 · Data: business rules and reconciliation against the official source", g2:"G2 · Local semantic model and measures", g3:"G3 · Insights: question → metric → visual", g4:"G4 · Design reviewed (contrast and views)", g5:"G5 · Build with generators and validation", g6:"G6 · QA", g7:"G7 · User manual, data dictionary and runbook", g8:"G8 · Publishing", gNote:"Progress of the first finance dashboard built this way",
    mxH:"Capabilities<br>→ evidence", mxS:"(04) What an Agentic<br>AI Engineer needs",
    x1:"Design, development and deployment of AI agents", x2:"LLMs, RAG, embeddings and vector databases", x3:"Agentic architectures and tool calling", x4:"Integrations: REST APIs, webhooks, enterprise systems", x5:"Prompts, memory, tools and decision logic", x6:"AI in production environments", x7:"Technical and business stakeholders", x8:"Python", x9:"Guardrails and human-in-the-loop", x10:"Plus: LangChain/LangGraph · MCP · Power Automate · Power Platform", x11:"Agent evaluation (evals) and cost control", ev1:"Incident harness", ev2:"Orchestrator + 4 specialists", ev3:"BI agent team", ev4:"Read-only + anti-injection", ev5:"User-approved plan", ev6:"Cost per case · attack battery", ev7:"Evals with traces",
    stOk:"Proven", stWip:"In progress", lgOk:"with linked evidence", lgWip:"partial evidence, in progress",
    dpH:"Tec de Monterrey<br>diploma", dpS:"(05) Specialization in<br>AI Technologies", done:"Completed", doing:"In progress",
    md1:"Fundamentals of generative AI", md2:"Prompt engineering and LLM agents (low-code)", md2l:"Deliverable: LexMex RAG →", md3:"Automated reasoning", md3l:"Formal logic · Prolog", md4:"Fundamentals of metaheuristics", md4l:"Deliverable: TSP in Python →", md5:"Data preprocessing", md6:"Unsupervised learning",
    thT:"Technique", thB:"Best", thA:"Average", thS:"Std.", thTm:"Time", tr1:"Simulated annealing", tr2:"Genetic algorithm", tbN:"5 runs per technique · instance optimum ≈ 32.22",
    tspT:"Delivery routes with metaheuristics", tspD:"A 15-stop TSP solved with three families: simulated annealing, a genetic algorithm (OX + inversion + elitism) and hill-climbing with 2-opt. All three reach the optimum; the genetic algorithm is the most consistent and hill-climbing the fastest.", tspK:"The brief allowed “gradient”, but there is no differentiable function over permutations: I documented it and justified hill-climbing.",
    q1:"Do the portfolio dashboards use real data?", a1:"No. All data is sample data, generated for illustration. What stays faithful to the real projects is the design, the measure logic and the process — which is what actually demonstrates the work.",
    q2:"Do you take freelance projects or full-time only?", a2:"I work per project or by the hour, with partial availability on evenings and weekends; for long-term engagements, let's talk depending on scope. The first step is always a short call to understand the need.",
    q3:"What does your work process look like?", a3:"Gather the requirement with the business team, design on paper, build on a solid architecture and validate against the stakeholder\u2019s figures before delivering.",
    q4:"Do you work in English?", a4:"Yes — documentation, meetings and deliverables in English or Spanish. This entire portfolio is available in both languages via the ES · EN toggle.",
    stkS:"(08) Tools I use<br>every day", stk3:"Orchestration", stk4:"ERP &amp; method",
    cK1:"(10) Got a process that deserves an agent?", cK2:"I reply within 24 h", c1:"Let's", c2:"talk ↗",
    cP:"I’m looking to join a team taking AI agents into real processes. If your project needs someone who understands the process, the data and the agent, let’s talk.",
    figcap:"Rod — 3D version, 2026", copy:"Copy", foot:"Made in Mexico City · with data and coffee", top:"Back to top ↑",
    /* AI Lab: escenas y Saber más */
    tScene:"In action",
    moreBtn:"Learn more",
    close:"Close",
    mRoles:"Roles",
    mTools:"Tools",
    mMem:"Memory",
    mMcp:"MCP",
    mGuard:"Guardrails",
    mStack:"Stack",
    mbiT:"Multi-agent system (Claude Code)",
    mbiC:"An orchestrator interviews the user, drafts a staged plan and splits the work among specialists. The Power BI report comes out of code generators and a reviewer accepts or rejects each delivery.",
    mbi_ro1:"Orchestrator",
    mbi_ro2:"Data analyst",
    mbi_ro3:"Data engineer",
    mbi_ro4:"UX/UI",
    mbi_ro5:"Documenter",
    mbi_ro6:"Generators",
    mbi_ro7:"Reviewer",
    mbi_me1:"Shared memory.md with the approved plan, one writer per folder",
    mbi_gu1:"Plan approved by the user before building",
    mbi_gu2:"Reviewer who accepts or rejects",
    mbi_gu3:"Declared validation level: prepared, reviewed or validated in Power BI",
    mbi_st1:"Claude Code",
    mbi_st2:"Power BI PBIP",
    mbi_st3:"PBIR",
    mbi_st4:"TMDL",
    mhaT:"Multi-agent harness (Claude Code), pilot",
    mhaC:"A low-cost model classifies each email or alert and archives anything unrelated. If it is relevant, an orchestrator builds a plan and launches four specialists in parallel that investigate read-only. The output is a report with evidence, root cause, a fix plan with validation and rollback, and a draft reply.",
    mha_ro1:"Triage",
    mha_ro2:"Orchestrator",
    mha_ro3:"Semantic model",
    mha_ro4:"Pipelines",
    mha_ro5:"Code",
    mha_ro6:"Lakehouse",
    mha_ro7:"Report",
    mha_gu1:"Read-only (allowlist wrapper and hook)",
    mha_gu2:"Scope limited to authorized workspaces",
    mha_gu3:"Email is untrusted data (prompt injection)",
    mha_gu4:"Agents cannot send anything",
    mha_gu5:"Privacy in the report",
    mha_gu6:"Daily cap on investigations",
    mha_gu7:"A human reviews and applies",
    mha_st1:"Claude Code",
    mha_st2:"Microsoft Fabric",
    mha_st3:"Parallel subagents",
    mhoT:"Multi-agent with router (Dify)",
    mhoC:"Assistant for guests of a boutique hotel. A classifier routes each message to one of three agents with function calling, memory and their own tools. Each agent has its own persona, rules and only the tools it needs.",
    mho_ro1:"Classifier",
    mho_ro2:"Reservations",
    mho_ro3:"Invoicing (CFDI)",
    mho_ro4:"Availability",
    mho_he1:"search_info_hotel (official hotel source)",
    mho_he2:"Google Sheets batch_get",
    mho_he3:"Tavily",
    mho_he4:"Wikipedia",
    mho_me1:"Conversation memory per agent",
    mho_me2:"Source citations enabled",
    mho_st1:"Dify",
    mho_st2:"gpt-4o-mini",
    mho_st3:"Function calling",
    mlgT:"Under construction (Python + LangGraph)",
    mlgC:"Port of the hotel concierge from Dify to code, to cover what low-code does not provide. The design is already validated in the prototype; the typed-state graph, the RAG and the controls are being built.",
    mlg_ro1:"Input guardrail",
    mlg_ro2:"Router",
    mlg_ro3:"RAG",
    mlg_ro4:"Tools",
    mlg_ro5:"RFC validation",
    mlg_ro6:"Human approval",
    mlg_he1:"Availability in Sheets",
    mlg_me1:"RAG with embeddings and a vector database (hotel policies)",
    mlg_me2:"Typed state and memory",
    mlg_gu1:"Off-topic and personal data",
    mlg_gu2:"RFC validation",
    mlg_gu3:"Human approval with interrupt() before issuing an invoice",
    mlg_st1:"Python",
    mlg_st2:"LangGraph",
    mlg_st3:"Evaluation with test cases and traces",
    mlg_st4:"Public demo and REST API (planned)",
    mmcT:"Workflow with agent and own MCP server (n8n)",
    mmcC:"Requests come in through a webhook, are classified and a Switch routes them to Slack, Notion, Gmail or Sheets. When a meeting must be scheduled, an agent uses an MCP client connected to my own MCP server.",
    mmc_ro1:"Classifier (sub-workflow)",
    mmc_ro2:"Switch by category",
    mmc_ro3:"Agent (OpenAI or Claude)",
    mmc_he1:"Slack",
    mmc_he2:"Notion",
    mmc_he3:"Gmail",
    mmc_he4:"Google Sheets",
    mmc_mc1:"Own MCP server (MCP Server Trigger)",
    mmc_mc2:"MCP client in the agent",
    mmc_mc3:"date_time",
    mmc_mc4:"crear_evento (Google Calendar)",
    mmc_mc5:"serpapi (web search)",
    mmc_mc6:"enviar_email (Gmail)",
    mmc_gu1:"Deterministic rules (Switch) where enough",
    mmc_gu2:"Global error workflow with Slack alert",
    mmc_st1:"n8n",
    mmc_st2:"Webhooks",
    mmc_st3:"REST APIs",
    mmc_st4:"Sub-workflows",
    mrgT:"RAG pipeline (Langflow), diploma project",
    mrgC:"It loads the Federal Civil Code, splits it into chunks, generates embeddings and stores them in a vector database. Each question runs a similarity search and an LLM answers using only the retrieved context.",
    mrg_me1:"Split Text (chunk 1000, overlap 200)",
    mrg_me2:"Embeddings text-embedding-3-small",
    mrg_me3:"AstraDB as vector store (top-4)",
    mrg_gu1:"Answers \"I do not know\" if the context is not enough",
    mrg_gu2:"Temperature 0.1",
    mrg_st1:"Langflow",
    mrg_st2:"AstraDB",
    mrg_st3:"OpenAI",
    mrg_st4:"gpt-4o-mini",
    mfbT:"Data agent (Microsoft Fabric), in production",
    mfbC:"Users ask in natural language and the agent answers with DAX queries over a live semantic model and its certified measures, not with invented figures.",
    mfb_he1:"Semantic model",
    mfb_he2:"Existing measures",
    mfb_he3:"DAX queries generated by the agent",
    mfb_gu1:"It only queries the semantic model and its measures, so the figure matches the official dashboard",
    mfb_st1:"Microsoft Fabric Data Agent",
    mfb_st2:"DAX",
    mauT:"LLM automations (Make and n8n)",
    mauC:"Flows where the LLM is one more step of the business process. Four cases: a voice agent that schedules, invoice extraction to JSON, meeting minutes and a Telegram assistant that handles voice notes.",
    mau_he1:"Vapi",
    mau_he2:"Google Calendar",
    mau_he3:"Google Drive",
    mau_he4:"Google Sheets",
    mau_he5:"Fireflies",
    mau_he6:"Google Docs",
    mau_he7:"Telegram",
    mau_he8:"Email",
    mau_gu1:"Structured JSON output",
    mau_gu2:"Conditional routing (schedules or proposes an alternative)",
    mau_st1:"Make",
    mau_st2:"n8n",
    mau_st3:"Webhooks",
    sbNote:"Flow illustration · no real data",
    sbList:"Flow steps",
    sbA_rodrigo:"Rodrigo",
    sbA_orch:"Orchestrator",
    sbA_analyst:"Data analyst",
    sbA_engineer:"Data engineer",
    sbA_ux:"UX/UI",
    sbA_doc:"Documenter",
    sbA_reviewer:"Reviewer",
    sbS1:"Rodrigo is interviewed, reviews and approves the plan (G0)",
    sbS2:"The orchestrator hands out the work by stage",
    sbS3:"Data analyst: insights and KPIs",
    sbS4:"Data engineer: model, DAX and reconciliation against the source",
    sbS5:"UX/UI: reviewed design and layout",
    sbS6:"Documenter: manual and data dictionary",
    sbS7:"The generators build the report (PBIR · TMDL)",
    sbS8:"The reviewer rejects the delivery and sends it back",
    sbS9:"Fix, QA and the reviewer accepts",
    sbS10:"G8: final stage, publication in Power BI",
    shNote:"Flow illustration · no real data",
    shList:"Flow steps",
    shA_triage:"Triage",
    shA_orch:"Orchestrator",
    shA_model:"Semantic model",
    shA_pipe:"Pipelines",
    shA_code:"Code",
    shA_lake:"Lakehouse",
    shA_human:"Rodrigo",
    shP_inbox:"Email or alert",
    shP_archive:"Archive",
    shP_shield:"Read-only",
    shP_report:"Report",
    shS1:"An email or alert arrives: new mission",
    shS2:"Triage classifies the email; unrelated mail is archived",
    shS3:"The orchestrator draws up the investigation plan",
    shS4:"Four specialists investigate in parallel",
    shS5:"Read-only shield: they investigate, they don't execute",
    shS6:"A malicious email bounces: reported, not obeyed",
    shS7:"Report: evidence, root cause and plan with rollback",
    shS8:"Rodrigo reviews the report and applies the fix",
    slNote:"Flow illustration · no real data",
    slList:"Flow steps",
    slA_guest:"Guest",
    slA_clf:"Classifier",
    slA_resv:"Reservations",
    slA_bill:"Billing (CFDI)",
    slA_avail:"Availability",
    slA_rodrigo:"Rodrigo",
    slS1:"A guest asks about a double room",
    slS2:"Reception classifies the intent: availability",
    slS3:"Availability queries Google Sheets via function calling",
    slS4:"Replies with the available room",
    slS5:"The guest asks for an invoice for a previous stay",
    slS6:"Reception classifies: billing (CFDI)",
    slS7:"Billing asks for the CFDI details",
    slS8:"Rodrigo designs and configures each agent: persona, rules and tools",
    /* carrusel de escenas */
    sbBrand:"Agent team · Power BI",
    sbMore:"See the team",
    sbA_build:"Generators",
    sbA_screen:"Power BI",
    sbT1:"Plan approved (G0)",
    sbT2:"Work by stage",
    sbT3:"Insights and KPIs",
    sbT4:"Model, DAX, reconciliation",
    sbT5:"Design and layout",
    sbT6:"Manual and dictionary",
    sbT7:"Build PBIR · TMDL",
    sbT8:"Delivery rejected",
    sbT9:"QA and acceptance",
    sbT10:"Published in Power BI",
    shBrand:"Data-incident harness",
    shMore:"See the architecture",
    shA_squad:"Specialists",
    shT1:"New mission",
    shT2:"Triage and archive",
    shT3:"Investigation plan",
    shT4:"Four in parallel",
    shT5:"Read-only",
    shT6:"Malicious email bounces",
    shT7:"Report with rollback",
    shT8:"Review and fix",
    slBrand:"Hotel concierge",
    slMore:"See the architecture",
    slT1:"Asks about a double",
    slT2:"Classifies: availability",
    slT3:"Queries Google Sheets",
    slT4:"Room available",
    slT5:"Asks for an invoice",
    slT6:"Classifies: billing",
    slT7:"CFDI details",
    slT8:"Each agent's design"
  };
  const ES={};
  $$('[data-i18n]').forEach(el=>{ const k=el.dataset.i18n; if(!(k in ES)) ES[k]=el.innerHTML; });
  $$('template[data-more]').forEach(t=>$$('[data-i18n]',t.content).forEach(el=>{ const k=el.dataset.i18n; if(!(k in ES)) ES[k]=el.innerHTML; }));
  let lang='es';
  try{ const s=localStorage.getItem('rm-lang'); if(s==='en'||s==='es') lang=s; else if((navigator.language||'').slice(0,2)==='en') lang='en'; }catch(e){}
  function setLang(l){
    lang=l; const d=l==='en'?EN:ES; document.documentElement.lang=l;
    $$('[data-i18n]').forEach(el=>{ const v=d[el.dataset.i18n]; if(v!=null){ el.innerHTML=v; if(el.dataset.t!=null) el.dataset.t=el.textContent; } });
    $$('.lang button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.lang===l));
    splitManifesto(); buildMarquee(); onScroll(); typeLead();
    try{localStorage.setItem('rm-lang',l)}catch(e){}
  }
  $$('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));

  /* ---------- manifesto word split ---------- */
  function splitManifesto(){
    const m=$('#manifesto');
    const walk=(node)=>{
      [...node.childNodes].forEach(n=>{
        if(n.nodeType===3){
          const frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(t=>{ if(!t) return; if(/^\s+$/.test(t)) frag.appendChild(document.createTextNode(t)); else { const s=document.createElement('span'); s.className='w'; s.textContent=t; frag.appendChild(s);} });
          n.replaceWith(frag);
        } else if(n.nodeType===1 && !n.classList.contains('w')) walk(n);
      });
    };
    walk(m);
  }

  /* ---------- marquee ---------- */
  function buildMarquee(){
    const words = lang==='en'
      ? ["Agentic AI","LangGraph","RAG","Model Context Protocol","Tool calling","Human-in-the-loop","Microsoft Fabric","Power Platform"]
      : ["IA agéntica","LangGraph","RAG","Model Context Protocol","Tool calling","Human-in-the-loop","Microsoft Fabric","Power Platform"];
    const star='<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg>';
    const one=words.map(w=>`<span class="marquee__item">${w}${star}</span>`).join('');
    $('#marq').innerHTML=one+one;
  }

  /* ---------- hero: typewriter (texto fuente en #typeSrc, traducible) ---------- */
  let typeTimer=0;
  function typeLead(){
    const src=$('#typeSrc'), out=$('#typed'), caret=$('#caret'); if(!src||!out) return;
    clearTimeout(typeTimer); clearInterval(typeTimer);
    const text=src.textContent.trim();
    const ghost=$('#typeGhost'); if(ghost) ghost.textContent=text;
    if(reduce){ out.textContent=text; caret.classList.add('done'); return; }
    out.textContent=''; caret.classList.remove('done');
    let i=0;
    typeTimer=setTimeout(()=>{ typeTimer=setInterval(()=>{ i++; out.textContent=text.slice(0,i); if(i>=text.length){ clearInterval(typeTimer); caret.classList.add('done'); } },38); },600);
  }

  /* ---------- hero: video que avanza/retrocede con el mouse ---------- */
  function heroScrub(){
    const v=$('#heroVideo'), hero=$('.hero'); if(!v||!hero) return;
    if(reduce){ const so=$('source',v); if(so){ so.remove(); v.load(); } return; }
    const SENS=.8; let prevX=null, target=0, seeking=false, inView=true;
    new IntersectionObserver(es=>{ inView=es[0].isIntersecting; prevX=null; }).observe(hero);
    const seek=()=>{ if(!v.duration) return; if(Math.abs(v.currentTime-target)<.01){ seeking=false; return; } seeking=true; v.currentTime=target; };
    v.addEventListener('seeked',seek);
    function move(x){
      if(!inView||!v.duration) return;
      if(prevX===null){ prevX=x; return; }
      const d=x-prevX; prevX=x;
      target=Math.min(v.duration,Math.max(0,target+(d/innerWidth)*SENS*v.duration));
      if(!seeking) seek();
    }
    if(matchMedia('(hover:hover) and (pointer:fine)').matches){
      addEventListener('mousemove',e=>move(e.clientX),{passive:true});
    } else {
      // táctil: sin mouse, reproduce el saludo una vez cuando el hero está a la vista
      hero.addEventListener('touchmove',e=>move(e.touches[0].clientX),{passive:true});
      hero.addEventListener('touchend',()=>{ prevX=null; },{passive:true});
      const p=v.play(); if(p) p.catch(()=>{});
      v.addEventListener('ended',()=>{ target=v.currentTime; });
    }
  }
  setTimeout(()=>{ const p=$('#pills'); if(p) p.classList.add('on'); }, reduce?0:400);

  /* ---------- reveal on scroll ---------- */
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  $$('.reveal').forEach((el,i)=>{ io.observe(el); });
  $$('.projects .proj').forEach((el,i)=>el.style.transitionDelay=(i%2)*0.12+'s');
  $$('.exp__row').forEach((el,i)=>el.style.transitionDelay=i*0.05+'s');
  $$('.facts .fact').forEach((el,i)=>el.style.transitionDelay=i*0.08+'s');
  // horizontal progress bars in LMS svg
  $$('.hbar').forEach(b=>{ b.style.transformOrigin='left'; b.style.transform='scaleX(0)'; });
  const io2=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ $$('.hbar,.bar[style*="scaleX"]',e.target).forEach(b=>b.style.transform='scaleX(1)'); io2.unobserve(e.target);} }),{threshold:.3});
  $$('.proj').forEach(p=>io2.observe(p));

  /* ---------- AI Lab: window tabs ---------- */
  $$('.win').forEach(win=>{
    const tabs=$$('.win__tabs button',win), panels=$$('.win__panel',win);
    const wid=(win.closest('[id]')||{}).id||('w'+Math.random().toString(36).slice(2,6));
    const sel=t=>{
      tabs.forEach(b=>{ const on=b===t; b.setAttribute('aria-selected',on); b.tabIndex=on?0:-1; });
      panels.forEach(p=>p.hidden = p.dataset.panel!==t.dataset.view);
    };
    tabs.forEach(t=>{
      t.id=wid+'-tab-'+t.dataset.view;
      const p=panels.find(x=>x.dataset.panel===t.dataset.view);
      if(p){ p.id=wid+'-panel-'+t.dataset.view; p.setAttribute('role','tabpanel'); p.setAttribute('aria-labelledby',t.id); t.setAttribute('aria-controls',p.id); }
      t.tabIndex=t.getAttribute('aria-selected')==='true'?0:-1;
      t.addEventListener('click',()=>sel(t));
      t.addEventListener('keydown',e=>{
        const i=tabs.indexOf(t); let n=-1;
        if(e.key==='ArrowRight') n=(i+1)%tabs.length; else if(e.key==='ArrowLeft') n=(i-1+tabs.length)%tabs.length;
        else if(e.key==='Home') n=0; else if(e.key==='End') n=tabs.length-1;
        if(n<0) return; e.preventDefault(); tabs[n].focus(); sel(tabs[n]);
      });
    });
  });

  /* ---------- AI Lab: Saber más (un solo diálogo) ---------- */
  const dlg=$('#lab-more');
  if(dlg && dlg.showModal){
    const dbody=$('[data-body]',dlg); let opener=null;
    $$('[data-more]').forEach(btn=>btn.addEventListener('click',()=>{
      const tpl=$('template[data-more="'+btn.dataset.more+'"]'), art=btn.closest('.lab');
      if(!tpl) return;
      dbody.replaceChildren(tpl.content.cloneNode(true));
      const h=$('h3',dbody); if(h) h.id='lab-more-title';
      const steps=art&&$('.scene__steps',art);
      if(steps){
        const hd=$('.scene__listhead',art);
        if(hd){ const c=hd.cloneNode(true); c.hidden=false; dbody.appendChild(c); }
        const c=steps.cloneNode(true); c.hidden=false; c.removeAttribute('data-steps'); dbody.appendChild(c);
      }
      const d=lang==='en'?EN:ES;
      $$('[data-i18n]',dbody).forEach(el=>{ const v=d[el.dataset.i18n]; if(v!=null) el.innerHTML=v; });
      opener=btn; dlg.showModal(); const cb=$('[data-close]',dlg); if(cb) cb.focus();
    }));
    $('[data-close]',dlg).addEventListener('click',()=>dlg.close());
    dlg.addEventListener('click',e=>{ if(e.target===dlg) dlg.close(); });
    dlg.addEventListener('close',()=>{ dbody.replaceChildren(); if(opener) opener.focus(); });
  }

  /* ---------- AI Lab: scripted chat (recreation) ---------- */
  function playChat(chat){
    const steps=$$('[data-step]',chat), log=$('.chat__log',chat);
    chat._run=(chat._run||0)+1; const run=chat._run;
    if(reduce){ steps.forEach(s=>s.classList.add('on')); return; }
    chat.setAttribute('data-playing',''); steps.forEach(s=>s.classList.remove('on'));
    let i=0;
    (function next(){
      if(run!==chat._run || i>=steps.length) return;
      const st=steps[i], isBot=st.classList.contains('msg--a');
      const show=()=>{ const t=$('.typing',log); if(t) t.remove(); st.classList.add('on'); log.scrollTop=log.scrollHeight; i++; setTimeout(next, isBot?1100:650); };
      if(isBot){ const t=document.createElement('div'); t.className='typing'; t.innerHTML='<i></i><i></i><i></i>'; log.appendChild(t); log.scrollTop=log.scrollHeight; setTimeout(show,900); }
      else show();
    })();
  }
  const ioChat=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ playChat(e.target); ioChat.unobserve(e.target);} }),{threshold:.45});
  $$('[data-chat]').forEach(c=>{ ioChat.observe(c); const r=$('[data-replay]',c); if(r) r.addEventListener('click',()=>playChat(c)); });

  /* ---------- AI Lab: live demo links (fill in when public) ---------- */
  const DEMOS={ 'lab-hotel':'https://udify.app/chat/reiilNdcCMbuMkX2' };
  $$('[data-live-load]').forEach(btn=>btn.addEventListener('click',()=>{
    const box=btn.closest('[data-live]'); const f=document.createElement('iframe');
    f.src=box.dataset.live; f.title='Agente Hotel Casa Mérida (Dify)'; f.allow='microphone'; f.loading='lazy';
    box.innerHTML=''; box.classList.add('live--on'); box.appendChild(f);
  }));
  Object.entries(DEMOS).forEach(([id,url])=>{ if(!url) return; const a=$('#'+id+' [data-demo]'); if(a){ a.href=url; a.hidden=false; } });

  /* ---------- stat counters ---------- */
  const io3=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; io3.unobserve(e.target);
    $$('[data-count]',e.target).forEach(el=>{ const to=+el.dataset.count, t0=performance.now(), d=reduce?0:1600;
      (function f(now){ const p=d?Math.min(1,(now-t0)/d):1; el.textContent=Math.round((1-Math.pow(1-p,3))*to); if(p<1) requestAnimationFrame(f); })(t0); });
  }),{threshold:.4});
  const st=$('#stats'); if(st) io3.observe(st);

  /* ---------- services accordion ---------- */
  $$('.svc__btn').forEach(btn=>btn.addEventListener('click',()=>{
    const it=btn.closest('.svc'), open=!it.classList.contains('open');
    $$('.svc').forEach(s=>{ s.classList.remove('open'); $('.svc__btn',s).setAttribute('aria-expanded','false'); });
    if(open){ it.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
  }));

  /* ---------- scroll effects ---------- */
  const nav=$('#nav'), prog=$('#progress'), hero=$('.hero'), darks=$$('.dark');
  let lastY=0, ticking=false;
  function onScroll(){
    const y=scrollY, h=document.documentElement.scrollHeight-innerHeight;
    prog.style.transform=`scaleX(${h>0?y/h:0})`;
    nav.classList.toggle('scrolled', y>40);
    if(!body.classList.contains('menu-open')) nav.classList.toggle('hidden', y>lastY && y>innerHeight*.8);
    const over=el=>{ const r=el.getBoundingClientRect(); return r.top<60 && r.bottom>60; };
    const onHero=!!hero && over(hero);
    nav.classList.toggle('on-hero', onHero && !body.classList.contains('menu-open'));
    nav.classList.toggle('dark', !onHero && darks.some(over));
    lastY=y;
    // manifesto words
    const m=$('#manifesto'); if(m){ const r=m.getBoundingClientRect(); const ws=m.querySelectorAll('.w');
      const p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));
      const n=Math.round(p*ws.length*1.05); ws.forEach((w,i)=>w.classList.toggle('on', i<n || reduce)); }
    ticking=false;
  }
  addEventListener('scroll',()=>{ if(!ticking){ requestAnimationFrame(onScroll); ticking=true; } },{passive:true});
  addEventListener('resize',onScroll);

  /* ---------- mobile menu ---------- */
  const burger=$('#burger');
  burger.addEventListener('click',()=>{ const o=body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded',o); burger.setAttribute('aria-label', o?'Cerrar menú':'Abrir menú'); nav.classList.remove('hidden'); onScroll(); });
  $$('#mmenu a').forEach(a=>a.addEventListener('click',()=>{ body.classList.remove('menu-open'); burger.setAttribute('aria-expanded','false'); }));

  /* ---------- copy email ---------- */
  const toast=$('#toast');
  /* mailto assembled at runtime (mitigates harvesting) */
  const MAIL = 'rdgo.mendoza' + '@' + 'gmail.com';
  $$('[data-em]').forEach(a=>a.setAttribute('href','mailto:'+MAIL));
  $$('[data-em-text]').forEach(el=>el.textContent=MAIL);
  $$('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{
    const mail=MAIL;
    try{ await navigator.clipboard.writeText(mail); toast.textContent= lang==='en'?'Email copied':'Correo copiado'; }
    catch(e){ location.href='mailto:'+mail; return; }
    toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),1800);
  }));

  /* ---------- cursor + magnetic ---------- */
  if(matchMedia('(hover:hover)').matches && !reduce){
    const c=$('#cursor'); let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
    addEventListener('mousemove',e=>{ x=e.clientX; y=e.clientY; c.classList.add('on'); });
    document.addEventListener('mouseleave',()=>c.classList.remove('on'));
    (function loop(){ cx+=(x-cx)*.2; cy+=(y-cy)*.2; c.style.transform=`translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    $$('.proj, .fold, .contact__big').forEach(el=>{ el.addEventListener('mouseenter',()=>c.classList.add('big')); el.addEventListener('mouseleave',()=>c.classList.remove('big')); });
    $$('.magnetic').forEach(el=>{
      el.addEventListener('mousemove',e=>{ const r=el.getBoundingClientRect(); el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`; });
      el.addEventListener('mouseleave',()=>el.style.transform='');
    });
  }

  /* ---------- init ---------- */
  body.classList.add('loaded');
  if(lang!=='es') setLang(lang); else { splitManifesto(); buildMarquee(); typeLead(); }
  onScroll();
  heroScrub();
})();
