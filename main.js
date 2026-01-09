// 1. DATA
const companyData = {
    'EL Metals': { industry: 'Minerals', ops: 'Refined Copper Export', region: 'DRC to SA', hq: 'Lubumbashi', desc: 'Key partner in refining and transport of high-grade minerals.' },
    'CDM Mining': { industry: 'Mining Resources', ops: 'Industrial Excavation', region: 'Kolwezi', hq: 'Lualaba Province', desc: 'Provides heavy machinery logistics support.' },
    'Sicomine': { industry: 'Infrastructure', ops: 'Multi-modal transport', region: 'SADC', hq: 'Kinshasa', desc: 'A major contributor to DRC-China infrastructure projects.' },
    'Astone': { industry: 'Construction', ops: 'Civil Engineering Fleet', region: 'South Africa', hq: 'Sandton', desc: 'Partnership focused on machinery supply chain.' },
    'CMB': { industry: 'Cargo Handling', ops: 'Warehousing', region: 'Zimbabwe/DRC', hq: 'Beitbridge', desc: 'Strategically located for border transit storage.' },
    'E-Met Logistic': { industry: 'Supply Chain', ops: 'Cold Chain & Logistics', region: 'Central Africa', hq: 'Lubumbashi', desc: 'Specialized in sensitive cargo transport.' }
};

const leaderData = {
    'Eric Kitenge': { role: 'Founder & CEO', expertise: 'Strategic Logistics', tenure: '10+ Years', bio: 'Pioneered cross-border mineral logistics routes through the SADC region.' },
    'Gracia Nehema': { role: 'Logistics Manager', expertise: 'Customs Compliance', tenure: '8 Years', bio: 'Specialist in South African and DRC border regulations.' },
    'Pascal Kalala': { role: 'Logistics Manager', expertise: 'Fleet Management', tenure: '6 Years', bio: 'Expert in maintaining heavy-lift transport schedules for mining.' }
};

// 2. MAIN LOGIC
document.addEventListener('DOMContentLoaded', () => {
    
    // --- HAMBURGER MENU ---
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.onclick = (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
        };
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.onclick = () => navMenu.classList.remove('active');
        });
    }

    // --- SUBMIT REQUEST FORM ---
    const contactForm = document.getElementById('contactForm');
    const chatWindow = document.getElementById('chat-window');

    if (contactForm) {
        contactForm.onsubmit = (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const intent = document.getElementById('intent').value;
            const btn = contactForm.querySelector('button');

            btn.innerText = "Sending...";
            btn.disabled = true;

            setTimeout(() => {
                chatWindow.style.display = 'flex';
                let reply = `<strong>Request Received!</strong><br>Hello ${name}, we have logged your ${intent} request. Our SADC dispatch team will contact you shortly.`;
                appendChat(reply, 'ai-msg', true);
                
                contactForm.reset();
                btn.innerText = "Request Sent ✓";
                btn.style.background = "#22c55e";

                setTimeout(() => {
                    btn.innerText = "Submit Request";
                    btn.disabled = false;
                    btn.style.background = "";
                }, 3000);
            }, 1000);
        };
    }

    // --- AI CHAT LOGIC ---
    const chatT = document.getElementById('chat-toggle');
    const chatW = document.getElementById('chat-window');
    const chatF = document.getElementById('chat-form');
    const chatI = document.getElementById('chat-input');

    if (chatT) {
        chatT.onclick = () => chatW.style.display = (chatW.style.display === 'flex' ? 'none' : 'flex');
        document.getElementById('close-chat').onclick = () => chatW.style.display = 'none';
    }

    if (chatF) {
        chatF.onsubmit = (e) => {
            e.preventDefault();
            const msg = chatI.value.trim();
            if (!msg) return;

            appendChat(msg, 'user-msg');
            chatI.value = '';

            setTimeout(() => {
                const low = msg.toLowerCase();
                let reply = "I'm the Uriyah Assistant. Try asking about **tracking** or **pricing**.";

                if (low.includes("track") || low.includes("ury-") || low.includes("route")) {
                    reply = `
                        <div class="track-card">
                            <p><strong>Corridor Status:</strong> <span style="color: #22c55e;">● Active</span></p>
                            <p><strong>Path:</strong> JHB <i class="fas fa-arrow-right"></i> Lubumbashi</p>
                            <p><strong>Distance:</strong> 2,117 km</p>
                            <a href="https://www.google.com/maps/dir/Johannesburg,+South+Africa/Lubumbashi,+Democratic+Republic+of+the+Congo/data=!4m14!4m13!1m5!1m1!19sChIJUWpA8GgMlR4RQUDTsdnJiiM!2m2!1d28.0337185!2d-26.205647!1m5!1m1!19sChIJ2ct0SKM-chkRL1uAT6f1xqE!2m2!1d27.5026174!2d-11.6876026!3e0" target="_blank" class="map-link-btn">
                                <i class="fas fa-location-dot"></i> Open Live Route Map
                            </a>
                        </div>`;
                } else if (low.includes("hi") || low.includes("hello")) {
                    reply = "Hello! How can I assist with your logistics today?";
                } else if (low.includes("price") || low.includes("quote")) {
                    reply = "For pricing, please provide weight and destination or use the **Submit Request** form above.";
                }

                appendChat(reply, 'ai-msg', true);
            }, 600);
        };
    }
});

function appendChat(content, type, isHTML = false) {
    const chatM = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = `message ${type}`;
    isHTML ? div.innerHTML = content : div.innerText = content;
    chatM.appendChild(div);
    chatM.scrollTop = chatM.scrollHeight;
}

// MODAL CONTROLS
function openPartner(n) {
    const d = companyData[n];
    document.getElementById('wikiTitle').innerText = n;
    document.getElementById('wikiIndustry').innerText = d.industry;
    document.getElementById('wikiOps').innerText = d.ops;
    document.getElementById('wikiRegion').innerText = d.region;
    document.getElementById('wikiHQ').innerText = d.hq;
    document.getElementById('wikiDesc').innerText = d.desc;
    document.getElementById('partnerModal').style.display = 'block';
}

function openLeaderWiki(n) {
    const p = leaderData[n];
    document.getElementById('l-Title').innerText = n;
    document.getElementById('l-Role').innerText = p.role;
    document.getElementById('l-Expertise').innerText = p.expertise;
    document.getElementById('l-Tenure').innerText = p.tenure;
    document.getElementById('l-Bio').innerText = p.bio;
    document.getElementById('leaderModal').style.display = 'block';
}

function closePartner() { document.getElementById('partnerModal').style.display = 'none'; }
function closeLeaderWiki() { document.getElementById('leaderModal').style.display = 'none'; }