export type PostCategory = "Awards & Expos" | "Product Launches" | "Industry & Events";

export interface LinkedInPostMedia {
  src: string;
  caption: string;
}

export interface LinkedInPost {
  id: string;
  order: number;
  title: string;
  category: PostCategory;
  badge: string;
  tag: string;
  periodLabel: string;
  accentGradient: string;
  accentColor: string;
  permalink: string;
  summary: string;
  fullText: string;
  externalLink?: {
    label: string;
    url: string;
  };
  images: LinkedInPostMedia[];
}

export const LINKEDIN_COMPANY_URL =
  "https://www.linkedin.com/company/iq-and-innovation-pvt-ltd/posts/?feedView=all";

export const linkedInPosts: LinkedInPost[] = [
  {
    id: "tata-sec-2026",
    order: 1,
    title: "Winner — Tata Young Innovator, Tata Social Enterprise Challenge 2026",
    category: "Awards & Expos",
    badge: "National Winner",
    tag: "Product: AsPER • ₹20,000 Award",
    periodLabel: "Latest • 2026",
    accentGradient: "linear-gradient(90deg, #7c3aed, #d97706)",
    accentColor: "#7c3aed",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7536023506065526786/",
    summary:
      "AsPER from IQ AND INNOVATION was crowned Winner in the Young Innovators category at the Tata Social Enterprise Challenge 2026 — a joint initiative of Tata and IIM Calcutta Innovation Park — earning the national title and a ₹20,000 Tata Young Innovator award.",
    fullText: `🏆 WE WON! Tata Young Innovator, Tata Social Enterprise Challenge 2026 🏆

We are thrilled to announce that AsPER from IQ AND INNOVATION has been crowned the Winner in the Young Innovators category at the Tata Social Enterprise Challenge 2026, a joint initiative of Tata and IIM Calcutta Innovation Park! 🎉

Representing our startup IQ AND INNOVATION and our institute, the Institute of Engineering & Management (IEM), Kolkata, our team took on a national-level stage and came back with the title, and a ₹20,000 Tata Young Innovator award. 💜

This is a huge milestone for our young startup, and proof of what student innovators can achieve when they dream big and build boldly. 🚀

Congratulations to our team:
Punarbosu Panja (Team Lead)
Ahana Halder
Tapas Dutta

Also Thanks who have Worked Behind The scenes:
Swarnavo De
Rishin Mukherjee
Paridhi Khandelwal
Iman Das
Rajarshi Dhara
Swaralipi Mukherjee

We sincerely thank Prof. Dr. Satyajit Chakrabarti, Vice Chancellor, University of Engineering and Management, and Prof. Dr. Subhabrata Banerjee, Coordinator Faculty, IEDC IEM Lab, and the Institute of Engineering & Management (IEM), Kolkata, for their constant support and for giving us access to their resources.

We are also grateful to Prof. Dr. Malay Gangopadhyay, HOD, Electronics and Communication Department and Dean Academics, UEM Kolkata and Prof. Dr. Sanghamitra Poddar, Dean Of Student Affairs and Alumni Relationship, UEM Kolkata for always supporting us.

A big thank you to Tata and IIM Calcutta Innovation Park (IIMCIP Technology Innovation Council), Sankha Ray and Aparup Banerjee for this wonderful platform.

This is only the beginning. Dream. Innovate. Build.

#iem #AsPER #TataSocialEnterpriseChallenge #TataYoungInnovators #TataSEC2026`,
    images: [
      {
        src: "/linkedin/tata-sec-2026-1.jpg",
        caption: "Tata Young Innovator Winner — Tata Social Enterprise Challenge 2026 (1/4)",
      },
      {
        src: "/linkedin/tata-sec-2026-2.jpg",
        caption: "AsPER Team at Tata Social Enterprise Challenge 2026 (2/4)",
      },
      {
        src: "/linkedin/tata-sec-2026-3.jpg",
        caption: "Tata & IIM Calcutta Innovation Park Award Ceremony (3/4)",
      },
      {
        src: "/linkedin/tata-sec-2026-4.jpg",
        caption: "₹20,000 Tata Young Innovator Recognition (4/4)",
      },
    ],
  },
  {
    id: "bengal-esummit-2026",
    order: 2,
    title: "Triple Podium at Startup Expo, Bengal eSummit 2026",
    category: "Awards & Expos",
    badge: "Triple Podium Sweep",
    tag: "AsPER (1st) • Hex 7 (2nd) • Gestravya (3rd)",
    periodLabel: "2026",
    accentGradient: "linear-gradient(90deg, #d97706, #f59e0b)",
    accentColor: "#d97706",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7521417052528668672/",
    summary:
      "All three IQ AND INNOVATION products swept the podium at the Startup Expo, Bengal eSummit 2026 hosted by IEM and UEM: AsPER won 1st Prize, Hex 7 finished Runner-up, and Gestravya secured Second Runner-up.",
    fullText: `Triple Podium at the Startup Expo, Bengal eSummit 2026!

We are proud to share that all three of our products from IQ AND INNOVATION secured top positions at the Startup Expo, Bengal eSummit 2026, hosted by IEM and UEM.

Our winners:
• 1st Prize (Winner): AsPER
• Runner-up: Hex 7
• Second Runner-up: Gestravya

Three products, three podium finishes. This recognition reflects the creativity, hard work, and persistence of our teams, who turned bold ideas into working innovations and showed them with confidence on a competitive stage.

Heartfelt congratulations to every member of the AsPER, Hex 7, and Gestravya teams for this outstanding achievement. 👏

Created by: The IQ AND INNOVATION Team
Punarbosu Panja, Swarnavo De, Rishin Mukherjee, Iman Das, Paridhi Khandelwal, Rajarshi Dhara, Satyam Kumar, Arunangshu Barik, Soham Mondal, Mayank Choubey, Md. Zeeshan, Srijeeta Dhar, Tapas Dutta, Ahana Halder, Ashmit Bhadra

We sincerely thank Prof. Dr. Satyajit Chakrabarti, Vice Chancellor, University of Engineering and Management, and Prof. Dr. Subhabrata Banerjee, Coordinator Faculty, IEDC IEM Lab, and the Institute of Engineering & Management (IEM), Kolkata, for their constant support and for giving us access to their resources.

We also thank the organisers of Bengal eSummit 2026 for providing such a valuable platform for young innovators.

This is only the beginning. Dream. Innovate. Build. 🏆🚀
#IQANDINNOVATION #BengalESummit2026 #StartupExpo #AsPER #Hex7 #Gestravya #Robotics #Innovation #StudentInnovators #StartupIndia #IEMKolkata #UEM #IEDC #ProudMoment #Achievement`,
    images: [
      {
        src: "/linkedin/bengal-esummit-1.jpg",
        caption: "Startup Expo, Bengal eSummit 2026 — Triple Podium (1/8)",
      },
      {
        src: "/linkedin/bengal-esummit-2.jpg",
        caption: "Bengal eSummit 2026 Showcase & Team (2/8)",
      },
      {
        src: "/linkedin/bengal-esummit-3.jpg",
        caption: "Bengal eSummit 2026 Product Demonstration (3/8)",
      },
      {
        src: "/linkedin/bengal-esummit-4.jpg",
        caption: "Bengal eSummit 2026 Exhibition Booth (4/8)",
      },
      {
        src: "/linkedin/bengal-esummit-5.jpg",
        caption: "Bengal eSummit 2026 Winners Moment (5/8)",
      },
      {
        src: "/linkedin/bengal-esummit-6.jpg",
        caption: "Bengal eSummit 2026 Hardware Display (6/8)",
      },
      {
        src: "/linkedin/bengal-esummit-7.jpg",
        caption: "Bengal eSummit 2026 Judging Session (7/8)",
      },
      {
        src: "/linkedin/bengal-esummit-8.jpg",
        caption: "Bengal eSummit 2026 Group Celebration (8/8)",
      },
    ],
  },
  {
    id: "rise-conclave-2026",
    order: 3,
    title: "RISE Conclave 2026 — Four CSIR Laboratories Showcase",
    category: "Industry & Events",
    badge: "CSIR Conclave",
    tag: "AsPER & ARGUS • 6–7 Sept 2026",
    periodLabel: "6–7 Sept 2026",
    accentGradient: "linear-gradient(90deg, #7c3aed, #a855f7)",
    accentColor: "#7c3aed",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7517806877334831104/",
    summary:
      "Showcased AsPER and ARGUS at the RISE Conclave 2026 in Kolkata, jointly organised by CSIR-IICB, CSIR-IMMT, CSIR-CGCRI, and CSIR-CMERI — generating strong industry leads with Robozonix and SRMB Steel.",
    fullText: `We are proud to share that IQ AND INNOVATION showcased two of our major products, AsPER and ARGUS, at the RISE (Research, Industry, Startup, Entrepreneurship) Conclave 2026, held on 6-7 September 2026 in Kolkata. The conclave was jointly organised by four CSIR laboratories: CSIR-IICB (Indian Institute of Chemical Biology), CSIR-IMMT (Institute of Minerals and Materials Technology), CSIR-CGCRI (Central Glass & Ceramic Research Institute), and CSIR-CMERI (Central Mechanical Engineering Research Institute).

The response was beyond what we hoped for. We came away with strong leads, new market channels, and genuine interest from innovation hubs like Robozonix and industry leaders like Mr. Aninda Ghosh, CA, SRMB Steel, which has opened the door to future collaboration. For a small startup like ours, this is a major milestone.

Thumbs up to Team ARGUS and AsPER: Punarbosu Panja, Richi Paul, Shreyasi Samui, and Archisman Nebu, for taking this responsibility on their shoulders and opening up these major opportunities. 👍👏

We sincerely thank Prof. Dr. Satyajit Chakrabarti, Vice Chancellor, and Prof. Dr. Subhabrata Banerjee, Coordinator Faculty, IEDC ECE, and the Institute of Engineering & Management (IEM), Kolkata, for their constant guidance and support. We also thank the organisers of RISE Conclave 2026 for providing such a valuable platform for students and young innovators.

This is only the beginning. Dream. Innovate. Build. 🚀
#IQANDINNOVATION #RISEConclave #RISEConclave2026 #CSIR #AsPER #ARGUS #Robozonix #SRMBSteel #IEMKolkata #IEDC #StartupIndia #ViksitBharat2047 #Innovation #StudentInnovators #ProudMoment`,
    images: [
      {
        src: "/linkedin/rise-conclave-1.jpg",
        caption: "RISE Conclave 2026 at CSIR — AsPER & ARGUS Showcase (1/7)",
      },
      {
        src: "/linkedin/rise-conclave-2.jpg",
        caption: "Team ARGUS & AsPER at CSIR Conclave (2/7)",
      },
      {
        src: "/linkedin/rise-conclave-3.jpg",
        caption: "Industry & Innovation Hub Interaction (3/7)",
      },
      {
        src: "/linkedin/rise-conclave-4.jpg",
        caption: "Prototype Demonstration at CSIR Labs Conclave (4/7)",
      },
      {
        src: "/linkedin/rise-conclave-5.jpg",
        caption: "Visitors Inspecting Live Hardware Systems (5/7)",
      },
      {
        src: "/linkedin/rise-conclave-6.jpg",
        caption: "RISE Conclave Exhibition Booth (6/7)",
      },
      {
        src: "/linkedin/rise-conclave-7.jpg",
        caption: "CSIR Research & Startup Collaboration Discussions (7/7)",
      },
    ],
  },
  {
    id: "durga-maa-3d",
    order: 4,
    title: "3D Printed Durga Maa Merchandise Launch",
    category: "Product Launches",
    badge: "Product Launch",
    tag: "3D Printing • Bambu Lab & eSUN",
    periodLabel: "Durga Puja 2026",
    accentGradient: "linear-gradient(90deg, #e11d48, #f59e0b)",
    accentColor: "#e11d48",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7517399133683429376/",
    summary:
      "Launched a vibrant multi-color 3D printed Durga Maa chalchitra merchandise piece crafted in collaboration with IEDC ECE, Bambu Lab, and eSUN 3D Printing.",
    fullText: `This festive season, IQ AND INNOVATION PVT. LTD. is proud to launch a 3D printed Durga Maa merchandise piece, inspired by the timeless art of Bengal’s Durga Puja.

Designed with intricate detailing and vibrant colours, it brings together Maa Durga, Lakshmi, Saraswati, Ganesha, and Kartik, along with the lion, set within a traditional chalchitra-style frame. It shows how modern technology can carry cultural heritage into new forms.

Created by: Ruparna Dey, Srijani Bhowmick, and Arkadeep Roy
In collaboration with: IEDC ECE, Bambu Lab, and eSUN 3D Printing

We sincerely thank Prof. Dr. Satyajit Chakrabarti, Vice Chancellor, and Prof. Dr. Subhabrata Banerjee, Coordinator Faculty, IEDC IEM Lab, and the Institute of Engineering & Management (IEM), Kolkata, for their constant support and for giving us access to their resources.

Special thanks to Punarbosu Panja, Founder of IQ AND INNOVATION, for his constant guidance.

Want to bring Maa Durga home? Message us or drop a comment below to know more.

#IQANDINNOVATION #DurgaMaa #DurgaPuja #DurgaPuja2026 #3DPrinting #3DPrinted #BambuLab #eSUN #PLAPRO #Merchandise #BengalArt #IEDC #IEMKolkata #GodrejGenesis #NewLaunch #StartupIndia`,
    externalLink: {
      label: "Watch Build Process",
      url: "https://lnkd.in/dsEYCfXH",
    },
    images: [
      {
        src: "/linkedin/durga-maa-3d-1.jpg",
        caption: "3D Printed Durga Maa Chalchitra Merchandise (1/2)",
      },
      {
        src: "/linkedin/durga-maa-3d-2.jpg",
        caption: "Intricate Multi-Color 3D Print Detailing (2/2)",
      },
    ],
  },
  {
    id: "sur-sathi-launch",
    order: 5,
    title: "Introducing SUR-SATHI: Portable Indigenous Internet Radio",
    category: "Product Launches",
    badge: "Hardware Launch",
    tag: "SUR-SATHI • IoT & Embedded",
    periodLabel: "2026",
    accentGradient: "linear-gradient(90deg, #0e7c6b, #12a88f)",
    accentColor: "#0e7c6b",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7515008522451996672/",
    summary:
      "Unveiled SUR-SATHI — a 100% indigenous, compact, low-power portable internet radio featuring global stations, religious music, 3,000+ pre-recorded songs, podcasts, live weather, and local time.",
    fullText: `Introducing SUR-SATHI: Your World. Your Radio.
More than just a radio, it’s your companion, anywhere.
SUR-SATHI is a compact, portable internet radio, designed and built from scratch by IQ AND INNOVATION.

What it offers:
1. Worldwide internet radio stations
2. Religious songs
3. Current weather report
4. Current location time
5. Podcasts
6. 3000+ Pre-recorded songs

Low power | Portable & modular | 100% indigenous design
Small Device. Big World.

Proud of the creators: Tapas Dutta, Ahana Halder, and Punarbosu Panja, for turning an idea into a working product.

We sincerely thank our mentor, Prof. Dr. Subhabrata Banerjee, and Institute of Engineering & Management (IEM) for their guidance, support, and encouragement.

Because every voice matters.
#IQANDINNOVATION #SurSathi #InternetRadio #MadeInIndia #IndigenousDesign #Innovation #StartupIndia #EmbeddedSystems #IoT #DreamInnovateBuild #IEMKolkata`,
    externalLink: {
      label: "Watch SUR-SATHI in Action",
      url: "https://lnkd.in/diNSxveS",
    },
    images: [
      {
        src: "/linkedin/sur-sathi-1.jpg",
        caption: "SUR-SATHI Portable Internet Radio Device",
      },
    ],
  },
  {
    id: "hex7-spyder",
    order: 6,
    title: "Celebrating SPYDER by HEX7 Technologies — 18-DOF Surveillance Robot",
    category: "Product Launches",
    badge: "Partner Spotlight",
    tag: "HEX7 Technologies • Edge AI",
    periodLabel: "2026",
    accentGradient: "linear-gradient(90deg, #0a1a2f, #1a5fa8)",
    accentColor: "#1a5fa8",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7513290599060549632/",
    summary:
      "Celebrated the unveiling of SPYDER from Hex 7 Technologies — a TRL-4 18-DOF multi-terrain autonomous surveillance robot powered by terrain-adaptive legged kinematics, dynamic IMU auto-leveling, and YOLO Edge AI on Raspberry Pi 5.",
    fullText: `🕷️ Congratulations, HEX7 Technologies, on unveiling SPYDER! 🚀
At IQ AND INNOVATION, we love seeing young engineers turn bold ideas into real, working technology. Today we're proud to celebrate SPYDER, the latest breakthrough from our friends at Hex 7 Technologies.

SPYDER is an 18-DOF Multi-Terrain Autonomous Surveillance Platform built for intelligence gathering in hazardous and complex environments. Instead of conventional wheeled or tracked rovers, it uses:
⚙️ Terrain-adaptive legged kinematics
⚖️ Dynamic IMU auto-leveling
🧠 YOLO-driven Edge AI on a Raspberry Pi 5

Together, these let SPYDER navigate unstructured debris, climb obstacles, and deliver stable, covert live-feed intelligence. That makes it a promising tool for disaster relief and tactical surveillance. Turning complex kinematic models into a working TRL-4 prototype takes serious mechanical design, embedded programming, experimentation, and countless hours of hard work. 👏

Hearty congratulations to the team: Satyam Kumar, Soham Mondal, Mayank Choubey, Arunangshu Barik, Srijeeta Dhar, Md. Zeeshan, and Prayod Sankar Mitra, for stepping beyond conventional robotics and building something with real-world impact.

A special mention to their mentor and Principal Investigator, Prof. Dr. Subhabrata Banerjee of Institute of Engineering & Management (IEM), for his guidance and support in shaping this project. 🙏

📩 Interested in collaborations, deployment, or learning more about their mechatronic systems? Reach out to Hex 7 Technologies at hex7tech@gmail.com or iqandinnovation@gmail.com.

Wishing the team the very best for what comes next! 🏆
#IQANDINNOVATION #Hex7Technologies #SPYDER #Robotics #EdgeAI #Innovation #Mechatronics #SurveillanceTech #AutonomousRobots #RaspberryPi5 #YOLO #IEMKolkata #StudentInnovators #FutureTech #ProudMoment`,
    images: [
      {
        src: "/linkedin/hex7-spyder-1.jpg",
        caption: "SPYDER 18-DOF Autonomous Surveillance Platform (1/3)",
      },
      {
        src: "/linkedin/hex7-spyder-2.jpg",
        caption: "Hex 7 Technologies SPYDER Legged Prototype (2/3)",
      },
      {
        src: "/linkedin/hex7-spyder-3.jpg",
        caption: "HEX7 Team with SPYDER TRL-4 Prototype (3/3)",
      },
    ],
  },
  {
    id: "rmbf-aerify-innair",
    order: 7,
    title: "Aerify & Innair Recognized at RMBF Kolkata East India Summit 2.0",
    category: "Awards & Expos",
    badge: "Summit Recognition",
    tag: "Aerify & Innair • CleanTech",
    periodLabel: "2026",
    accentGradient: "linear-gradient(90deg, #059669, #10b981)",
    accentColor: "#059669",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7512212730423054336/",
    summary:
      "Two sustainability-focused projects — Aerify (Spirulina-based microalgae air purification) and Innair (integrated air purifier cum humidifier) — were recognized at the RMBF Kolkata East India Summit 2.0 at The Saturday Club, Kolkata.",
    fullText: `We’re thrilled to announce that Aerify and Innair, two of our projects, have been recognized at the RMBF Kolkata East India Summit 2.0, held at The Saturday Club, Kolkata! 🌱🚀

Aerify, our Spirulina-based air purification solution, explores an innovative approach to improving air quality by harnessing the natural capabilities of microalgae. Alongside it, Innair, an air purifier cum humidifier, aims to create a more comfortable and healthier indoor environment through an integrated air purification and humidity management system.

Interested in pre-ordering? Reach out via Email: iqandinnovation@gmail.com

This recognition is a proud moment for our team and a testament to the creativity, innovation, experimentation, and countless hours of hard work that went into turning these ideas into working solutions. 👏

Hearty congratulations to the team: Dipan Guha, Arkadeep Roy, Pathikrit Pal, Vineet Sarkar, and Shubhranil Ghosh for taking the initiative, stepping beyond conventional approaches, and transforming ambitious ideas into innovations with real-world applications.

A special thank you to their mentors, Prof. Dr. Subhabrata Banerjee and Prof. Dr. Gobinda Sen, for their constant guidance, encouragement, and invaluable support in shaping these projects and helping us turn our ideas into reality.

This is exactly what IQ AND INNOVATION PVT. LTD. stands for: empowering young minds to think differently, build boldly, and create solutions for the challenges of tomorrow. 💡

#IQANDINNOVATION #RMBF #Kolkata #EastIndiaSummit #EastIndiaSummit2 #Aerify #Innair #Innovation #AirPurification #Spirulina #AirQuality #Sustainability #YoungInnovators #Technology #ProudMoment #Achievement`,
    images: [
      {
        src: "/linkedin/rmbf-aerify-innair-1.jpg",
        caption: "Aerify & Innair at RMBF Kolkata East India Summit 2.0 (1/3)",
      },
      {
        src: "/linkedin/rmbf-aerify-innair-2.jpg",
        caption: "RMBF East India Summit 2.0 — The Saturday Club, Kolkata (2/3)",
      },
      {
        src: "/linkedin/rmbf-aerify-innair-3.jpg",
        caption: "Team Presenting CleanTech Air Purification Solutions (3/3)",
      },
    ],
  },
  {
    id: "srmb-steel-argus",
    order: 8,
    title: "Team ARGUS Industry Collaboration Meeting at SRMB Steel",
    category: "Industry & Events",
    badge: "Industry Collaboration",
    tag: "Product: ARGUS • SRMB Srijan",
    periodLabel: "2026",
    accentGradient: "linear-gradient(90deg, #1a5fa8, #0e7c6b)",
    accentColor: "#1a5fa8",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7511821353235218432/",
    summary:
      "Team ARGUS met Mr. Aninda Ghosh, CA, SRMB Steel at SRMB Srijan Private Ltd. to align ARGUS engineering capabilities with real-world industrial requirements and explore industry-academia-startup collaboration.",
    fullText: `Team ARGUS from IQ AND INNOVATION PVT. LTD., a startup run by students of the Institute of Engineering & Management (IEM), Kolkata, had the privilege of meeting Mr. Aninda Ghosh, CA, SRMB Steel at SRMB Srijan Private Ltd. for an insightful discussion about our upcoming project, ARGUS.

The conversation gave us a clearer view of real industry requirements and how engineering ideas can be shaped to meet practical industrial needs. It also opened up possibilities for collaboration between academia, startups, and industry.

Heartfelt thanks to Mr. Ghosh and the SRMB Steel team for their time, openness, and encouragement. 🙏

Team ARGUS: Punarbosu Panja, Richi Paul, Shreyasi Samui, and Archisman Nebu

Grateful to our mentors, Prof. Dr. Samiran Chattopadhyay and Prof. Dr. Subhabrata Banerjee, for their constant guidance and support.

Excited to take this forward and see where ARGUS goes next! 🚀
#ARGUS #IQANDINNOVATION #IEMKolkata #IndustryAcademia #SRMB #SRMBSteel #StartupIndia #EngineeringInnovation #Collaboration #FutureProject #IndustrialInnovation #EngineeringStudents`,
    images: [
      {
        src: "/linkedin/srmb-argus-1.jpg",
        caption: "Team ARGUS Meeting at SRMB Srijan Private Ltd. (1/4)",
      },
      {
        src: "/linkedin/srmb-argus-2.jpg",
        caption: "Industry Discussion with Mr. Aninda Ghosh, SRMB Steel (2/4)",
      },
      {
        src: "/linkedin/srmb-argus-3.jpg",
        caption: "Aligning ARGUS with Real Industrial Requirements (3/4)",
      },
      {
        src: "/linkedin/srmb-argus-4.jpg",
        caption: "IQ & INNOVATION & SRMB Steel Collaboration Session (4/4)",
      },
    ],
  },
  {
    id: "yesist12-2026",
    order: 9,
    title: "Selected for IEEE YESIST12 2026 Grand Finale — Jakarta, Indonesia",
    category: "Awards & Expos",
    badge: "International Finale",
    tag: "AsPER (Holo-Companion) • Maker Fair",
    periodLabel: "2026",
    accentGradient: "linear-gradient(90deg, #1a5fa8, #38bdf8)",
    accentColor: "#1a5fa8",
    permalink: "https://www.linkedin.com/feed/update/urn:li:activity:7511488423791144960/",
    summary:
      "Out of 2,000+ global submissions, AsPER's 'Holo-Companion: A Multi-Modal Autonomous Robotic Assistant with Holographic Emotive Interface and Edge-AI Reasoning' was selected for the Maker Fair Grand Finale in Jakarta, Indonesia.",
    fullText: `🎉 Proud Moment for IQ AND INNOVATION! 🎉
We're thrilled to announce that AsPER, one of our projects, has been selected for the Grand Finale of IEEE YESIST12 2026! 🌏🚀

Out of 2,000+ submissions from around the world, the team's project "Holo-Companion: A Multi-Modal Autonomous Robotic Assistant with Holographic Emotive Interface and Edge-AI Reasoning" stood out for its creativity, innovation, and scholarly merit, earning a place in the Maker Fair category and an invitation to the finale in Jakarta, Indonesia 🇮🇩.

Hearty congratulations to our brilliant members: Punarbosu Panja, Rishin Mukherjee, Swarnavo De, Ahana Halder, Tapas Dutta, and Paridhi Khandelwal for taking the initiative, turning an ambitious idea into a working innovation, and putting in the hard work, late nights, and persistence it takes to reach an international stage. 👏

A special thank you to their mentor, Dr. Subhabrata Banerjee, for his guidance in shaping this project and also our Institute for continuous support, Institute of Engineering & Management (IEM).

This is exactly what IQ AND INNOVATION stands for: backing young innovators who dare to build what's next. This is only the beginning, and we can't wait to see where you go from here! 💡

Wishing the team the very best for the Grand Finale! 🏆
#IQANDINNOVATION #IEEE #YESIST12 #IEEEYESIST12 #Innovation #Robotics #EdgeAI #MakerFair #StudentInnovators #AI #Startup #ProudMoment #GrandFinale`,
    externalLink: {
      label: "IEEE YESIST12 Post Link",
      url: "https://lnkd.in/dp5xdMQq",
    },
    images: [
      {
        src: "/linkedin/yesist12-2026-1.jpg",
        caption: "IEEE YESIST12 2026 Grand Finale Selection — Jakarta, Indonesia (1/3)",
      },
      {
        src: "/linkedin/yesist12-2026-2.jpg",
        caption: "AsPER Holo-Companion Qualification Showcase (2/3)",
      },
      {
        src: "/linkedin/yesist12-2026-3.jpg",
        caption: "Team AsPER — IEEE YESIST12 Maker Fair Finalists (3/3)",
      },
    ],
  },
];
