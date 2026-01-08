/* URIYAH LOGISTICS - COMMAND CENTER CORE LOGIC
   Features: Wikipedia Modals, Chevron Workflow, & Local Intent Routing
*/

// --- 1. DATA OBJECTS (Wikipedia Content) ---
const companyData = {
    'EL Metals': {
        industry: 'Mineral Extraction & Export',
        ops: 'Refining and transport of rare earth metals.',
        region: 'SADC Corridor (DRC to South Africa)',
        hq: 'Lubumbashi, DRC',
        desc: 'EL Metals is a primary supplier of copper and cobalt concentrates. They utilize Uriyah Logistics for secure cross-border transit to Durban ports.'
    },
    'CDM Mining': {
        industry: 'Mining & Logistics',
        ops: 'Industrial-scale copper and cobalt mining.',
        region: 'Lualaba Province, DRC',
        hq: 'Kolwezi, DRC',
        desc: 'CDM is a major player in the Congolese mining sector. Our partnership ensures seamless fleet management and heavy machinery transport.'
    },
    'Sicomine': {
        industry: 'Infrastructure & Mining JV',
        ops: 'Mineral production and public infrastructure development.',
        region: 'Pan-African Trade Routes',
        hq: 'Kinshasa, DRC',
        desc: 'Sicomines is a Sino-Congolese joint venture. Uriyah Logistics facilitates their high-volume logistical requirements across the continent.'
    },
    'Astone': {
        industry: 'Civil Engineering & Construction',
        ops: 'Heavy equipment supply and infrastructure projects.',
        region: 'Southern Africa',
        hq: 'Johannesburg, South Africa',
        desc: 'Astone specializes in large-scale civil engineering. We provide specialized logistics for their yellow metal fleets and specialized construction equipment.'
    }
};

const leaderData = {
    'Eric Kitenge': {
        role: 'Founder & Chief Executive Officer',
        expertise: 'SADC Trade Routes & Strategic Management',
        tenure: 'Founding Member (2013)',
        bio: 'Eric Kitenge has spent over a decade optimizing supply chain corridors between South Africa and the DRC. His leadership focuses on surgical precision in mineral logistics.'
    },
    'Gracia Nehema': {
        role: 'Logistics Manager',
        expertise: 'Fleet Coordination & Border Compliance',
        tenure: '8 Years',
        bio: 'Gracia manages the daily operational flow of essential goods. She is an expert in SADC customs regulations, ensuring zero-delay crossings.'
    },
    'Pascal Kalala': {
        role: 'Logistics Manager',
        expertise: 'Heavy Industrial Transit',
        tenure: '6 Years',
        bio: 'Pascal oversees the transportation of oversized mining equipment. He specializes in route safety and specialized load securing for the mining heartlands.'
    }
};

// --- 2. MODAL CONTROL FUNCTIONS ---

function openPartner(name) {
    const data = companyData[name];
    if(!data) return;
    document.getElementById('wikiTitle').innerText = name;
    document.getElementById('wikiIndustry').innerText = data.industry;
    document.getElementById('wikiOps').innerText = data.ops;
    document.getElementById('wikiRegion').innerText = data.region;
    document.getElementById('wikiHQ').innerText = data.hq;
    document.getElementById('wikiDesc').innerText = data.desc;
    document.getElementById('partnerModal').style.display = "block";
}

function openLeaderWiki(name) {
    const person = leaderData[name];
    if(!person) return;
    document.getElementById('l-Title').innerText = name;
    document.getElementById('l-Role').innerText = person.role;
    document.getElementById('l-Expertise').innerText = person.expertise;
    document.getElementById('l-Tenure').innerText = person.tenure;
    document.getElementById('l-Bio').innerText = person.bio;
    document.getElementById('leaderModal').style.display = "block";
}

function closePartner() { document.getElementById('partnerModal').style.display = "none"; }
function closeLeaderWiki() { document.getElementById('leaderModal').style.display = "none"; }

// --- 3. LOCAL FORM ROUTING ---

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = e.target.querySelector('button');
    btn.innerText = "PROCESSING...";
    btn.disabled = true;

    // Capture Local Data
    const submission = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        intent: document.getElementById('intent').value,
        message: document.getElementById('message').value,
        id: "URIYAH-" + Math.floor(Math.random() * 10000)
    };

    // Simulate a brief network delay for realism
    setTimeout(() => {
        displayLocalSuccess(submission);
        console.log("Internal Manifest Logged:", submission);
    }, 800);
});

function displayLocalSuccess(data) {
    let responseTitle = "";
    let responseBody = "";

    // Routing Logic based on Intent Selection
    switch (data.intent) {
        case 'Booking':
            responseTitle = "✅ Cargo Booking Initiated";
            responseBody = `Manifest ID ${data.id} has been created for ${data.name}. Our dispatch team will review the cargo details and contact you at ${data.email}.`;
            break;
        case 'Complaints':
            responseTitle = "⚠️ Escalation Protocol Active";
            responseBody = `Report ID ${data.id} has been logged. Our Quality assurance department is reviewing your feedback regarding our regional services.`;
            break;
        default:
            responseTitle = "ℹ️ Information Request Logged";
            responseBody = `Thank you for your inquiry, ${data.name}. A representative from our regional office will respond to your query shortly. Reference: ${data.id}`;
    }

    const formContainer = document.getElementById('contactForm');
    formContainer.innerHTML = `
        <div style="text-align: center; padding: 40px; background: rgba(0, 102, 204, 0.1); border-radius: 8px; border: 1px solid #0066cc;">
            <h3 style="color: #fff; margin-bottom: 15px; font-family: 'Plus Jakarta Sans', sans-serif;">${responseTitle}</h3>
            <p style="color: #94a3b8; font-size: 0.9rem; line-height: 1.6;">${responseBody}</p>
            <button onclick="location.reload()" class="btn-primary" style="margin-top: 20px; font-size: 0.8rem; padding: 10px 20px;">Return to Terminal</button>
        </div>
    `;
}

// --- 4. GLOBAL CLICK HANDLER ---
window.onclick = function(event) {
    const pModal = document.getElementById('partnerModal');
    const lModal = document.getElementById('leaderModal');
    if (event.target == pModal) pModal.style.display = "none";
    if (event.target == lModal) lModal.style.display = "none";
};