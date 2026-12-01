/* BTDT Mock Backend & Store — faithfully ported from Models.swift & PeersView.swift */
(function (global) {
  const STORAGE_KEY = 'btdt_ios_store_v1';

  const KitPhase = {
    preArrival: '1. Pre-Arrival & Applying',
    essentials: '2. Essentials & Packing',
    dayOne: '3. Post-Landing Setup',
    postArrival: '4. Post-Arrival Essentials'
  };
  const KitPhaseList = [
    KitPhase.preArrival,
    KitPhase.essentials,
    KitPhase.dayOne,
    KitPhase.postArrival
  ];

  const UniversityCatalog = {
    all: [
      { id: 'tum', name: 'TU Munich', country: 'Germany' },
      { id: 'lmu', name: 'LMU Munich', country: 'Germany' },
      { id: 'rwth', name: 'RWTH Aachen', country: 'Germany' },
      { id: 'ethz', name: 'ETH Zürich', country: 'Switzerland' },
      { id: 'epfl', name: 'EPFL Lausanne', country: 'Switzerland' },
      { id: 'oxford', name: 'University of Oxford', country: 'United Kingdom' },
      { id: 'cambridge', name: 'University of Cambridge', country: 'United Kingdom' },
      { id: 'imperial', name: 'Imperial College London', country: 'United Kingdom' },
      { id: 'lse', name: 'LSE London', country: 'United Kingdom' },
      { id: 'edinburgh', name: 'University of Edinburgh', country: 'United Kingdom' },
      { id: 'manchester', name: 'University of Manchester', country: 'United Kingdom' },
      { id: 'mit', name: 'MIT', country: 'United States' },
      { id: 'stanford', name: 'Stanford University', country: 'United States' },
      { id: 'harvard', name: 'Harvard University', country: 'United States' },
      { id: 'columbia', name: 'Columbia University', country: 'United States' },
      { id: 'berkeley', name: 'UC Berkeley', country: 'United States' },
      { id: 'princeton', name: 'Princeton University', country: 'United States' },
      { id: 'yale', name: 'Yale University', country: 'United States' },
      { id: 'asu', name: 'Arizona State University', country: 'United States' },
      { id: 'uoft', name: 'University of Toronto', country: 'Canada' },
      { id: 'mcgill', name: 'McGill University', country: 'Canada' },
      { id: 'ubc', name: 'UBC Vancouver', country: 'Canada' },
      { id: 'melbourne', name: 'University of Melbourne', country: 'Australia' },
      { id: 'delft', name: 'TU Delft', country: 'Netherlands' },
      { id: 'uva', name: 'University of Amsterdam', country: 'Netherlands' },
      { id: 'unibo', name: 'University of Bologna', country: 'Italy' },
      { id: 'tcd', name: 'Trinity College Dublin', country: 'Ireland' },
      { id: 'uwr', name: 'University of Wrocław', country: 'Poland' },
      { id: 'uw', name: 'University of Warsaw', country: 'Poland' },
      { id: 'kuleuven', name: 'KU Leuven', country: 'Belgium' }
    ],
    countries: [
      'Germany', 'United Kingdom', 'United States', 'Canada',
      'Switzerland', 'Netherlands', 'Italy', 'Ireland',
      'Poland', 'Australia', 'Belgium'
    ],
    universities(country) {
      return this.all.filter(u => u.country === country);
    },
    assetPath(universityName) {
      const match = this.all.find(u => u.name === universityName);
      const id = match ? match.id : 'tum';
      return `./app-demo/assets/${id}.png`;
    }
  };

  function defaultKitTasks(origin, destination) {
    let localBank = 'Local Student Bank Account';
    let registration = 'City Hall / Residence Registration';
    let insurance = 'Public Student Health Insurance';
    if (destination === 'Poland') {
      localBank = 'PKO BP / Millennium Bank Account';
      registration = 'PESEL & City Address Registration (Meldunek)';
      insurance = 'NFZ / Student Health Insurance';
    } else if (destination === 'United Kingdom') {
      localBank = 'Monzo / Starling / Barclays Account';
      registration = 'BRP / eVisa & University Enrollment';
      insurance = 'NHS GP Registration';
    } else if (destination === 'United States') {
      localBank = 'Chase / Bank of America Student Account';
      registration = 'SEVIS / I-20 International Check-In';
      insurance = 'University Health Insurance Waiver';
    } else if (destination === 'Netherlands') {
      localBank = 'ING / Bunq / ABN AMRO Account';
      registration = 'BSN & Municipality Registration';
      insurance = 'Dutch Student Health Insurance';
    }

    return [
      { id: 'kt-1', phase: KitPhase.preArrival, title: `Documents to Bring from ${origin}`, subtitle: 'Passport, offer letter, apostilled transcripts & visa docs', updatedByMentor: 'Not updated by mentor yet', mentorNote: `Your mentor will confirm exact originals & copies needed for ${destination}.`, isDone: false },
      { id: 'kt-2', phase: KitPhase.essentials, title: 'Essentials & Packing Shopping List', subtitle: 'Universal adapter, weather-ready coat, basic meds, unlocked phone', updatedByMentor: 'Not updated by mentor yet', mentorNote: `Tailored to ${destination} weather & your budget after your mentor talk.`, isDone: false },
      { id: 'kt-3', phase: KitPhase.dayOne, title: 'eSIM & Local SIM Network', subtitle: `Best local carrier & student data plan in ${destination}`, updatedByMentor: 'Not updated by mentor yet', mentorNote: `Your mentor will recommend the best SIM & plan for ${destination} after your talk.`, isDone: false },
      { id: 'kt-4', phase: KitPhase.dayOne, title: 'Airport to Campus Transit', subtitle: `Best train/bus pass from airport to campus`, updatedByMentor: 'Not updated by mentor yet', mentorNote: `Your mentor will share the cheapest transit pass for ${destination}.`, isDone: false },
      { id: 'kt-5', phase: KitPhase.postArrival, title: insurance, subtitle: `Mandatory student coverage in ${destination}`, updatedByMentor: 'Not updated by mentor yet', mentorNote: `Your mentor will guide you through ${destination} enrollment.`, isDone: false },
      { id: 'kt-6', phase: KitPhase.postArrival, title: registration, subtitle: 'Local address & student permit setup', updatedByMentor: 'Not updated by mentor yet', mentorNote: `Required within your first 14 days in ${destination}.`, isDone: false },
      { id: 'kt-7', phase: KitPhase.postArrival, title: localBank, subtitle: 'Opening your local student bank account', updatedByMentor: 'Not updated by mentor yet', mentorNote: `Your mentor will share which bank has zero student fees in ${destination}.`, isDone: false }
    ];
  }

  function createInitialState() {
    const peers = [
      { id: 'p-1', name: 'Aarav Sharma', degree: 'M.Sc. Informatics', year: 'Year 2', languages: ['Hindi', 'English', 'German'], replyMinutes: 11, aura: 99, isOnline: true, bio: 'Helped 24 incoming students settle in Munich.' },
      { id: 'p-2', name: 'Ananya Iyer', degree: 'M.Sc. Data Engineering', year: 'Year 2', languages: ['Tamil', 'English', 'German'], replyMinutes: 14, aura: 97, isOnline: true, bio: 'Happy to review your blocked account & dorm shortlist.' },
      { id: 'p-3', name: 'Rohan Kulkarni', degree: 'B.Sc. Mechanical Eng.', year: 'Year 3', languages: ['Marathi', 'Hindi', 'English'], replyMinutes: 18, aura: 95, isOnline: false, bio: 'Ask me about TUM Garching commute & student jobs.' }
    ];

    const mentees = [
      { id: 'm-1', name: 'Priya Deshmukh', degree: 'Incoming M.Sc. Informatics', year: 'Fall Intake', languages: ['Hindi', 'English'], replyMinutes: 5, aura: 92, isOnline: true, bio: 'Moving from Pune to Munich.' },
      { id: 'm-2', name: 'Karthik Nair', degree: 'Incoming B.Sc. Mechanical', year: 'Fall Intake', languages: ['Malayalam', 'English'], replyMinutes: 8, aura: 90, isOnline: true, bio: 'Looking for Garching dorms.' },
      { id: 'm-3', name: 'Riya Verma', degree: 'Incoming M.Sc. Data Eng.', year: 'Fall Intake', languages: ['Hindi', 'English'], replyMinutes: 12, aura: 94, isOnline: false, bio: 'Arriving Oct 12.' }
    ];

    return {
      isSignedIn: false,
      isAdmin: false,
      safeProtocolAccepted: false,
      userName: '',
      userEmail: '',
      userRole: '',
      mentorVerified: false,
      mentorEduEmail: '',
      mentorHomeCountry: 'India',
      mentorHostCountry: 'Germany',
      mentorUniversity: 'TU Munich',
      mentorDegree: 'M.Sc. Informatics · Year 2',
      mentorBio: 'Helped 24 incoming students settle in Munich — visa prep, blocked accounts, dorms & TK insurance.',
      mentorLanguages: ['English', 'German', 'Hindi'],
      mentorPhotoData: null,
      homeCountry: 'India',
      targetCountry: 'Germany',
      targetUniversity: 'TU Munich',
      universityUndecided: false,
      studentStage: 'Applying',
      studentBio: '',
      studentOnboarded: false,
      studentPhotoData: null,
      selectedTab: 0,
      mentorTab: 0,
      isInChatThread: false,
      registeredEmails: [],
      mentorRequests: [
        { id: 'mr-1', studentName: 'Priya Deshmukh', route: 'India → TU Munich', tier: '€25 Call', topic: 'Need help reviewing my TUM transcript & VPD.', status: 'pending' },
        { id: 'mr-2', studentName: 'Karthik Nair', route: 'India → TU Munich', tier: '€15 Async', topic: 'Which dorm hall is closest to Garching campus?', status: 'pending' },
        { id: 'mr-3', studentName: 'Riya Verma', route: 'India → TU Munich', tier: '€80 Concierge', topic: 'Arriving Oct 12 — need airport pickup + TK insurance help.', status: 'pending' }
      ],
      acceptAsync: true,
      acceptCalls: true,
      acceptPickup: true,
      isMentorOnline: true,
      calendarConnected: true,
      availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      mentorStartTime: '10:30',
      mentorEndTime: '18:00',
      lastOnlineTs: Date.now(),
      peers,
      threads: peers.map((peer, idx) => ({
        id: `t-${idx}`,
        peer,
        messages: [
          { id: `msg-${idx}-0`, text: idx === 0 ? 'Checked your transcript scan — looks good!' : 'Happy to help with TU Munich prep.', isFromMe: false, timestamp: '9:41 AM', imageData: null, pdfName: null }
        ],
        unread: idx === 0
      })),
      mentorThreads: [
        { id: 'mt-0', peer: mentees[0], messages: [{ id: 'mm-0', text: 'Hi! Can I share my TUM transcript & VPD draft before my VFS slot?', isFromMe: false, timestamp: '9:41 AM', imageData: null, pdfName: null }], unread: true },
        { id: 'mt-1', peer: mentees[1], messages: [{ id: 'mm-1', text: 'Which dorm hall is closest to the Garching campus?', isFromMe: false, timestamp: 'Yesterday', imageData: null, pdfName: null }], unread: false },
        { id: 'mt-2', peer: mentees[2], messages: [{ id: 'mm-2', text: 'I land on Oct 12 at 08:30 — is airport pickup available?', isFromMe: false, timestamp: 'Mon', imageData: null, pdfName: null }], unread: false }
      ],
      kitTasks: defaultKitTasks('India', 'Germany'),
      sessions: [
        { id: 's-1', peerName: 'Aarav Sharma', type: '1-on-1 Video Call', dateLabel: 'Tomorrow · 18:00 CET', status: 'Confirmed' },
        { id: 's-2', peerName: 'Ananya Iyer', type: 'Async Visa Q&A', dateLabel: 'Active Thread', status: 'In Progress' }
      ]
    };
  }

  class BTDTStore {
    constructor() {
      this.state = this.load();
      this.listeners = [];
    }

    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const merged = Object.assign(createInitialState(), parsed);
          merged.isSignedIn = false;
          merged.isInChatThread = false;
          return merged;
        }
      } catch (e) {}
      return createInitialState();
    }

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (e) {}
    }

    subscribe(fn) {
      this.listeners.push(fn);
    }

    notify() {
      this.save();
      this.listeners.forEach(fn => fn(this.state));
    }

    completeAuth(name, email, admin = false) {
      this.state.userName = name.trim();
      this.state.userEmail = email.trim();
      this.state.isAdmin = admin;
      if (admin) this.state.mentorVerified = true;
      this.state.isSignedIn = true;
      this.notify();
    }

    selectRole(role) {
      this.state.userRole = role;
      this.notify();
    }

    completeMentorVerification(eduEmail) {
      this.state.mentorEduEmail = eduEmail.trim();
      this.state.mentorVerified = true;
      this.notify();
    }

    signOut() {
      this.state.isSignedIn = false;
      this.state.isAdmin = false;
      this.state.userRole = '';
      this.state.mentorVerified = false;
      this.state.isInChatThread = false;
      this.notify();
    }

    addMentorChecklistTask(phase, title, subtitle, note, recipientEmail = '') {
      const task = {
        id: 'kt-' + Date.now(),
        phase,
        title,
        subtitle,
        updatedByMentor: `Added by ${this.state.userName || 'Mentor'} · Just now`,
        mentorNote: note,
        isDone: false,
        decision: 'pending',
        recipientEmail
      };
      this.state.kitTasks.unshift(task);
      this.notify();
    }

    getRoutePeers() {
      const uni = this.state.universityUndecided ? this.state.targetCountry : this.state.targetUniversity;
      const from = this.state.homeCountry;
      const namesByOrigin = {
        'Hong Kong': ['Chloe Cheung', 'Jason Wong', 'Tiffany Leung'],
        'India': ['Aarav Sharma', 'Ananya Iyer', 'Rohan Kulkarni'],
        'China': ['Wei Zhang', 'Mei Lin', 'Lucas Chen'],
        'Vietnam': ['Minh Nguyen', 'Linh Tran', 'Duc Pham'],
        'Brazil': ['Lucas Silva', 'Mariana Costa', 'Gabriel Santos'],
        'Turkey': ['Emre Yilmaz', 'Zeynep Kaya', 'Can Demir'],
        'Nigeria': ['Chidi Okafor', 'Amaka Eze', 'Tunde Adeyemi']
      };
      const trio = namesByOrigin[from] || ['Alex Chen', 'Maya Lin', 'Daniel Park'];
      return [
        { id: 'rp-1', name: trio[0], degree: 'M.Sc. Computer Science', year: `Year 2 · ${uni}`, languages: ['English', from === 'Hong Kong' ? 'Cantonese' : 'Native'], replyMinutes: 9, aura: 99, isOnline: true, bio: `From ${from}, now at ${uni}. Happy to help with housing, visa prep & course selection.` },
        { id: 'rp-2', name: trio[1], degree: 'M.Sc. Data & Analytics', year: `Year 2 · ${uni}`, languages: ['English', from === 'Hong Kong' ? 'Cantonese' : 'Mandarin'], replyMinutes: 14, aura: 97, isOnline: true, bio: `Moved from ${from} to ${this.state.targetCountry}. Ask me about banking, SIMs & part-time jobs.` },
        { id: 'rp-3', name: trio[2], degree: 'B.Sc. Engineering', year: `Year 3 · ${uni}`, languages: ['English'], replyMinutes: 18, aura: 95, isOnline: false, bio: `3rd-year mentor from ${from} at ${uni}. Can review your application & SOP.` }
      ];
    }

    getLastSeenLabel() {
      if (this.state.isMentorOnline) return 'Online now';
      const mins = Math.max(1, Math.floor((Date.now() - this.state.lastOnlineTs) / 60000));
      return `Last online ${mins}m ago`;
    }
  }

  global.BTDTBackend = {
    KitPhase,
    KitPhaseList,
    UniversityCatalog,
    defaultKitTasks,
    store: new BTDTStore()
  };
})(window);
