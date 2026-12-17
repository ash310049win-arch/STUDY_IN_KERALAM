type College = {
  name: string;
  type: "Government" | "Aided" | "Private" | "Autonomous";
  note?: string;
};

type Category = {
  name: string;
  colleges: College[];
};

export type DistrictData = {
  name: string;
  slug: string;
  tagline: string;
  institutions: number;
  courseCount: number;
  categories: Category[];
};

const baseDistricts: DistrictData[] = [
  {
    name: "Thiruvananthapuram",
    slug: "thiruvananthapuram",
    tagline:
      "Kerala's capital blends historic academic institutions with modern research campuses. Home to the state's oldest government colleges and a growing private sector.",
    institutions: 34,
    courseCount: 86,
    categories: [
      {
        name: "Engineering",
        colleges: [
          { name: "College of Engineering Trivandrum", type: "Government", note: "Established 1939" },
          { name: "TKM College of Engineering", type: "Aided", note: "NAAC A+ accredited" },
          { name: "Rajiv Gandhi Institute of Technology", type: "Government" },
          { name: "M.G. College of Engineering", type: "Private" },
          { name: "Mohandas College of Engineering", type: "Private" },
          { name: "Sree Chitra Thirunal College of Engineering", type: "Government" },
        ],
      },
      {
        name: "Medicine",
        colleges: [
          { name: "Government Medical College Thiruvananthapuram", type: "Government", note: "Est. 1951" },
          { name: "KIMS Hospital", type: "Private", note: "NAAC A+ accredited" },
          { name: "Sree Chitra Thirunal Institute", type: "Autonomous", note: "National importance" },
          { name: "Azeezia Medical College", type: "Private" },
          { name: "Karithas College of Nursing", type: "Private" },
        ],
      },
      {
        name: "Law",
        colleges: [
          { name: "Government Law College Thiruvananthapuram", type: "Government", note: "Est. 1875" },
          { name: "Kerala Law Academy Law College", type: "Private" },
          { name: "SPECS Law College", type: "Private" },
        ],
      },
      {
        name: "Commerce",
        colleges: [
          { name: "Mahatma Gandhi College", type: "Government", note: "NAAC A+ accredited" },
          { name: "University College Thiruvananthapuram", type: "Government", note: "Est. 1866" },
          { name: "St. Xavier's College", type: "Aided" },
          { name: "MM College of Arts and Science", type: "Private" },
        ],
      },
    ],
  },
  {
    name: "Kollam",
    slug: "kollam",
    tagline:
      "Quilon's educational hub spans engineering, nursing and commerce — anchored by TKM and SN College, with a strong aided-college network.",
    institutions: 41,
    courseCount: 94,
    categories: [
      {
        name: "Engineering",
        colleges: [
          { name: "TKM College of Engineering", type: "Aided", note: "NAAC A+ accredited" },
          { name: "SNM Institute of Management and Technology", type: "Private" },
          { name: "Federal Institute of Science and Technology", type: "Private", note: "Autonomous" },
          { name: "College of Engineering Perumon", type: "Government" },
          { name: "Meenakshi Institute of Technology", type: "Private" },
        ],
      },
      {
        name: "Nursing",
        colleges: [
          { name: "Amrita School of Nursing", type: "Private" },
          { name: "SN College of Nursing", type: "Aided" },
          { name: "KMCT College of Nursing", type: "Private" },
          { name: "Pushpagiri College of Nursing", type: "Private" },
          { name: "Barkathullah College of Nursing", type: "Private" },
        ],
      },
      {
        name: "Commerce",
        colleges: [
          { name: "SN College Kollam", type: "Aided", note: "NAAC A accredited" },
          { name: "Sree Narayana College", type: "Aided" },
          { name: "Mahatma Gandhi College", type: "Aided" },
          { name: "Fatima Matha National College", type: "Aided" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "SN College Kollam", type: "Aided", note: "NAAC A accredited" },
          { name: "Sree Narayana College for Women", type: "Aided" },
          { name: "T.K.M. College of Arts and Science", type: "Aided" },
          { name: "SD College", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Pathanamthitta",
    slug: "pathanamthitta",
    tagline:
      "A hilly, educationally underserved district where aided-college seats and nursing programmes dominate — we handle the quota mapping and hostel logistics families often struggle with.",
    institutions: 19,
    courseCount: 42,
    categories: [
      {
        name: "Nursing",
        colleges: [
          { name: "Pushpagiri College of Nursing", type: "Private", note: "NAAC A accredited" },
          { name: "Mount Zion College of Nursing", type: "Private" },
          { name: "Saint John's College of Nursing", type: "Private" },
          { name: "Buds College of Nursing", type: "Private" },
          { name: "Jyothi College of Nursing", type: "Private" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "St. Thomas College Ranni", type: "Aided" },
          { name: "N.S.S. College Pandalam", type: "Aided", note: "Est. 1950" },
          { name: "Mahathma Gandhi College Seethathode", type: "Aided" },
          { name: "MD College of Arts and Science", type: "Aided" },
          { name: "S.D. Vidyapeetham College", type: "Private" },
        ],
      },
      {
        name: "B.Ed",
        colleges: [
          { name: "N.S.S. Training College", type: "Aided" },
          { name: "St. Thomas College of Education", type: "Private" },
          { name: "B.M. College of Education", type: "Private" },
        ],
      },
      {
        name: "Commerce",
        colleges: [
          { name: "N.S.S. College Pandalam", type: "Aided" },
          { name: "St. Thomas College Ranni", type: "Aided" },
          { name: "MD College of Arts and Science", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Alappuzha",
    slug: "alappuzha",
    tagline:
      "Backwater-district campuses strong in medical, commerce and marine studies — we track paramedical seat releases and file on opening day.",
    institutions: 23,
    courseCount: 56,
    categories: [
      {
        name: "Medicine",
        colleges: [
          { name: "Government TD Medical College", type: "Government", note: "Est. 1963" },
          { name: "Pushpagiri Medical College", type: "Private" },
          { name: "SUT Academy of Medical Sciences", type: "Private" },
        ],
      },
      {
        name: "Commerce",
        colleges: [
          { name: "SN College Cherthala", type: "Aided" },
          { name: "Government College for Women", type: "Government" },
          { name: "S.D. College", type: "Aided" },
          { name: "M.G.M. College of Commerce", type: "Aided" },
        ],
      },
      {
        name: "Marine",
        colleges: [
          { name: "Cusat School of Marine Sciences", type: "Autonomous", note: "Under CUSAT" },
          { name: "Kerala University of Fisheries and Ocean Studies", type: "Autonomous" },
        ],
      },
      {
        name: "Engineering",
        colleges: [
          { name: "Government Engineering College Alappuzha", type: "Government" },
          { name: "Viswajyothi College of Engineering", type: "Private" },
          { name: "Toc-H Institute of Technology", type: "Private" },
        ],
      },
    ],
  },
  {
    name: "Kottayam",
    slug: "kottayam",
    tagline:
      "MG University's headquarters — equivalency certificates, affiliation checks and deadline reminders are our bread and butter here.",
    institutions: 31,
    courseCount: 78,
    categories: [
      {
        name: "Medicine",
        colleges: [
          { name: "Government Medical College Kottayam", type: "Government", note: "Est. 1962" },
          { name: "PDC Medical College", type: "Private" },
          { name: "Amala Institute of Medical Sciences", type: "Private", note: "NAAC A+ accredited" },
        ],
      },
      {
        name: "Law",
        colleges: [
          { name: "Government Law College Kottayam", type: "Government" },
          { name: "Baselius College", type: "Aided" },
          { name: "Bharath Matha College of Law", type: "Private" },
        ],
      },
      {
        name: "Management",
        colleges: [
          { name: "Bharathiar University School of Management", type: "Autonomous" },
          { name: "Rajagiri Centre for Business Studies", type: "Private", note: "NAAC A+ accredited" },
          { name: "Amal Jyothi College of Engineering", type: "Private" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "CMS College Kottayam", type: "Aided", note: "Est. 1817" },
          { name: "N.S.S. College Kottayam", type: "Aided" },
          { name: "Bishop Moore College", type: "Aided" },
          { name: "St. Albert's College", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Idukki",
    slug: "idukki",
    tagline:
      "Kerala's hill district has limited seats spread across agriculture, engineering and forestry — we shortlist realistically and confirm transport before you commit.",
    institutions: 12,
    courseCount: 28,
    categories: [
      {
        name: "Agriculture",
        colleges: [
          { name: "Kerala Agricultural University Idukki", type: "Autonomous", note: "KAU campus" },
          { name: "College of Agriculture Vannapuram", type: "Autonomous" },
        ],
      },
      {
        name: "Engineering",
        colleges: [
          { name: "Government Engineering College Idukki", type: "Government" },
          { name: "Rajiv Gandhi Institute of Technology Kottayam", type: "Government" },
          { name: "SCMS School of Engineering", type: "Private" },
        ],
      },
      {
        name: "Forestry",
        colleges: [
          { name: "College of Forestry Vannapuram", type: "Autonomous", note: "KAU affiliate" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "Mahatma Gandhi College Idukki", type: "Aided" },
          { name: "N.S.S. College for Women", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Ernakulam",
    slug: "ernakulam",
    tagline:
      "Kerala's widest academic landscape — CUSAT, major private universities and the state's densest college cluster. We compare fees and placements so you choose wisely.",
    institutions: 52,
    courseCount: 130,
    categories: [
      {
        name: "Engineering",
        colleges: [
          { name: "Cochin University of Science & Technology", type: "Autonomous", note: "NAAC A+ accredited" },
          { name: "Government Engineering College Thrissur", type: "Government" },
          { name: "M.A. College of Engineering", type: "Aided" },
          { name: "Rajagiri College of Engineering", type: "Private" },
          { name: "SCMS School of Engineering & Technology", type: "Private" },
          { name: "Saintgits College of Engineering", type: "Private" },
          { name: "MES College of Engineering", type: "Private" },
        ],
      },
      {
        name: "Management",
        colleges: [
          { name: "Indian Institute of Management Kozhikode", type: "Autonomous", note: "IIM" },
          { name: "Rajagiri Centre for Business Studies", type: "Private", note: "NAAC A+ accredited" },
          { name: "Toc-H Business School", type: "Private" },
          { name: "SCMS School of Business", type: "Private" },
        ],
      },
      {
        name: "Design",
        colleges: [
          { name: "National Institute of Design Calicut", type: "Autonomous", note: "NID campus" },
          { name: "LIMS College of Design", type: "Private" },
          { name: "Cochin College of Fine Arts", type: "Aided" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "Maharaja's College Ernakulam", type: "Government", note: "Est. 1875" },
          { name: "St. Albert's College", type: "Aided" },
          { name: "Loyola College of Social Sciences", type: "Aided" },
          { name: "Rajagiri College of Social Sciences", type: "Private", note: "NAAC A+ accredited" },
          { name: "Sree Sankaracharya University", type: "Autonomous" },
        ],
      },
    ],
  },
  {
    name: "Thrissur",
    slug: "thrissur",
    tagline:
      "The cultural capital — home to Kerala's top law and fine arts colleges, plus a strong medical cluster. We prepare KLEE portfolios and verify category documents.",
    institutions: 37,
    courseCount: 88,
    categories: [
      {
        name: "Law",
        colleges: [
          { name: "Government Law College Thrissur", type: "Government", note: "Est. 1894" },
          { name: "Kerala Law Academy", type: "Private" },
          { name: "Sree Narayana Guru College of Legal Studies", type: "Private" },
        ],
      },
      {
        name: "Medical",
        colleges: [
          { name: "Government Medical College Thrissur", type: "Government", note: "Est. 1982" },
          { name: "Amala Institute of Medical Sciences", type: "Private", note: "NAAC A+ accredited" },
          { name: "P.K. Das Institute of Medical Sciences", type: "Private" },
        ],
      },
      {
        name: "Fine Arts",
        colleges: [
          { name: "College of Fine Arts Thrissur", type: "Government" },
          { name: "Kerala Kalamandalam", type: "Autonomous", note: "Heritage institution" },
        ],
      },
      {
        name: "Engineering",
        colleges: [
          { name: "Government Engineering College Thrissur", type: "Government", note: "Est. 1957" },
          { name: "Vimal Jyothi Engineering College", type: "Private" },
          { name: "MES Institute of Technology", type: "Private" },
          { name: "Vidya Academy of Science and Technology", type: "Private" },
        ],
      },
    ],
  },
  {
    name: "Palakkad",
    slug: "palakkad",
    tagline:
      "Gateway to the Malabar — IIT Palakkad anchors the district's engineering cluster. We run parallel backup applications so no year is lost.",
    institutions: 26,
    courseCount: 62,
    categories: [
      {
        name: "Engineering",
        colleges: [
          { name: "IIT Palakkad", type: "Autonomous", note: "Institute of National Importance" },
          { name: "Government Engineering College Palakkad", type: "Government" },
          { name: "NSS College of Engineering", type: "Aided" },
          { name: "M.P. Narayanan Memorial National Institute", type: "Private" },
        ],
      },
      {
        name: "Agriculture",
        colleges: [
          { name: "Kerala Agricultural University Palakkad", type: "Autonomous", note: "KAU campus" },
          { name: "College of Agriculture Vellayani", type: "Autonomous" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "Victoria College Palakkad", type: "Aided", note: "Est. 1874" },
          { name: "NSS College Ottapalam", type: "Aided" },
          { name: "V.V. College of Arts and Science", type: "Aided" },
          { name: "M.E.S. Maramkalam College", type: "Aided" },
        ],
      },
      {
        name: "Commerce",
        colleges: [
          { name: "Victoria College Palakkad", type: "Aided" },
          { name: "St. Thomas College Thrissur", type: "Aided" },
          { name: "SN College Palakkad", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Malappuram",
    slug: "malappuram",
    tagline:
      "Calicut University's home — CAP registration, community quota paperwork and result-day follow-up handled on your behalf.",
    institutions: 29,
    courseCount: 72,
    categories: [
      {
        name: "Arts & Science",
        colleges: [
          { name: "University of Calicut", type: "Autonomous", note: "State university" },
          { name: "TKM College of Arts and Science", type: "Aided" },
          { name: "M.E.S. Asmabi College", type: "Aided" },
          { name: "Nehru Arts and Science College", type: "Private" },
          { name: "PSMO College Tirurangadi", type: "Aided" },
        ],
      },
      {
        name: "Management",
        colleges: [
          { name: "IMK Institute of Management", type: "Autonomous" },
          { name: "MES Maramkalam College", type: "Aided" },
          { name: "Don Bosco College", type: "Private" },
        ],
      },
      {
        name: "Nursing",
        colleges: [
          { name: "KMCT College of Nursing", type: "Private" },
          { name: "MES College of Nursing", type: "Private" },
          { name: "M.Y. College of Nursing", type: "Private" },
        ],
      },
      {
        name: "Commerce",
        colleges: [
          { name: "University of Calicut", type: "Autonomous" },
          { name: "P.K.M. College of Commerce", type: "Aided" },
          { name: "MD College", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Kozhikode",
    slug: "kozhikode",
    tagline:
      "Home to IIM Kozhikode and a strong medical-management cluster. We schedule interviews and certificate checks in one trip to save families repeated travel.",
    institutions: 33,
    courseCount: 82,
    categories: [
      {
        name: "Medical",
        colleges: [
          { name: "Government Medical College Kozhikode", type: "Government", note: "Est. 1957" },
          { name: "MIMS Hospital Kozhikode", type: "Private" },
          { name: "Azeezia Medical College", type: "Private" },
        ],
      },
      {
        name: "Management",
        colleges: [
          { name: "IIM Kozhikode", type: "Autonomous", note: "Institute of National Importance" },
          { name: "Indian Institute of Management Kozhikode", type: "Autonomous" },
          { name: "Vidyadhirja School of Business", type: "Private" },
        ],
      },
      {
        name: "Engineering",
        colleges: [
          { name: "Government Engineering College Kozhikode", type: "Government" },
          { name: "Model Engineering College", type: "Aided", note: "NAAC A accredited" },
          { name: "Meenchantha College of Engineering", type: "Private" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "Farook College", type: "Aided", note: "NAAC A+ accredited" },
          { name: "St. Joseph's College Devagiri", type: "Aided" },
          { name: "Malabar Christian College", type: "Aided" },
          { name: "SM College Kozhikode", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Wayanad",
    slug: "wayanad",
    tagline:
      "Kerala's tribal district — scholarship and tribal-quota assistance are our specialty here, plus direct coordination with campus admissions offices.",
    institutions: 9,
    courseCount: 22,
    categories: [
      {
        name: "Agriculture",
        colleges: [
          { name: "Kerala Agricultural University Wayanad", type: "Autonomous", note: "KAU campus" },
        ],
      },
      {
        name: "Veterinary",
        colleges: [
          { name: "Kerala Veterinary and Animal Sciences University", type: "Autonomous" },
        ],
      },
      {
        name: "B.Ed",
        colleges: [
          { name: "Govt. College of Teacher Education", type: "Government" },
          { name: "SNGM College of Education", type: "Private" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "Govt. Arts and Science College Mananthavady", type: "Government" },
          { name: "Mahatma Gandhi College Sulthan Bathery", type: "Aided" },
          { name: "NMSM College Kalpetta", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Kannur",
    slug: "kannur",
    tagline:
      "Strong in engineering, nursing and commerce — Kannur University portal filing and refund-rule explanations are core services we provide.",
    institutions: 21,
    courseCount: 54,
    categories: [
      {
        name: "Engineering",
        colleges: [
          { name: "Government Engineering College Kannur", type: "Government" },
          { name: "KNM College of Engineering", type: "Private" },
          { name: "LBS Institute of Technology", type: "Private" },
        ],
      },
      {
        name: "Nursing",
        colleges: [
          { name: "A.K. College of Nursing", type: "Private" },
          { name: "KMCT College of Nursing Kannur", type: "Private" },
          { name: "Kannur College of Nursing", type: "Private" },
        ],
      },
      {
        name: "Commerce",
        colleges: [
          { name: "St. Aloysius College", type: "Aided", note: "NAAC A accredited" },
          { name: "Govt. Brennen College", type: "Aided" },
          { name: "P.N.M. College", type: "Aided" },
        ],
      },
      {
        name: "Arts & Science",
        colleges: [
          { name: "St. Aloysius College", type: "Aided", note: "Est. 1968" },
          { name: "Govt. Brennen College Thalassery", type: "Aided" },
          { name: "D.E.S. College", type: "Aided" },
        ],
      },
    ],
  },
  {
    name: "Kasaragod",
    slug: "kasaragod",
    tagline:
      "Kerala's northernmost district — bilingual guidance for families, including inter-state options if a Kerala seat isn't the best fit.",
    institutions: 14,
    courseCount: 34,
    categories: [
      {
        name: "Arts & Science",
        colleges: [
          { name: "Government College Kasaragod", type: "Government" },
          { name: "Mahatma Gandhi College", type: "Aided" },
          { name: "Valspad Arts and Science College", type: "Private" },
          { name: "Kidderpur Arts and Science College", type: "Private" },
        ],
      },
      {
        name: "Nursing",
        colleges: [
          { name: "Yenepoya College of Nursing", type: "Private" },
          { name: "Al-Qameel College of Nursing", type: "Private" },
          { name: "MIMS College of Nursing", type: "Private" },
        ],
      },
      {
        name: "B.Ed",
        colleges: [
          { name: "Govt. College of Teacher Education", type: "Government" },
          { name: "Iqbal College of Education", type: "Private" },
        ],
      },
      {
        name: "Commerce",
        colleges: [
          { name: "Government College Kasaragod", type: "Government" },
          { name: "Mahatma Gandhi College", type: "Aided" },
        ],
      },
    ],
  },
];

// Updated Engineering and Arts & Science college lists for every district.
// They replace the older lists of those two categories on the district pages and on the map.
const collegeUpdates: Record<string, { engineering: College[]; arts: College[] }> = {
  thiruvananthapuram: {
    engineering: [
      { name: "College of Engineering Trivandrum", type: "Government", note: "Established 1939" },
      { name: "Government Engineering College Barton Hill", type: "Government" },
      { name: "Sree Chitra Thirunal College of Engineering", type: "Government" },
      { name: "LBS Institute of Technology for Women, Poojappura", type: "Government" },
      { name: "College of Engineering Attingal", type: "Government" },
      { name: "Indian Institute of Space Science and Technology (IIST)", type: "Autonomous", note: "Institute of National Importance" },
      { name: "Mar Baselios College of Engineering & Technology", type: "Private" },
      { name: "Marian Engineering College, Menamkulam", type: "Private" },
      { name: "Mohandas College of Engineering & Technology, Nedumangad", type: "Private" },
      { name: "S-VYASA Deemed to be University, Nedumangad", type: "Private", note: "NAAC A+" },
    ],
    arts: [
      { name: "University College Thiruvananthapuram", type: "Government", note: "Established 1866" },
      { name: "Government College for Women, Vazhuthacaud", type: "Government" },
      { name: "Government Arts College Thiruvananthapuram", type: "Government" },
      { name: "Mar Ivanios College, Nalanchira", type: "Aided" },
      { name: "All Saints' College", type: "Aided" },
      { name: "St. Xavier's College, Thumba", type: "Aided" },
      { name: "Loyola College of Social Sciences", type: "Aided" },
      { name: "NSS College for Women, Neeramankara", type: "Aided" },
      { name: "Sree Narayana College, Varkala", type: "Aided" },
    ],
  },
  kollam: {
    engineering: [
      { name: "TKM College of Engineering, Karicode", type: "Aided" },
      { name: "College of Engineering Karunagappally", type: "Government" },
      { name: "Baselios Mathews II College of Engineering, Sasthamcotta", type: "Private" },
      { name: "Travancore Engineering College, Oyoor", type: "Private" },
      { name: "Younus College of Engineering & Technology", type: "Private" },
      { name: "TKM Institute of Technology, Ezhukone", type: "Private" },
    ],
    arts: [
      { name: "Sree Narayana College Kollam", type: "Aided" },
      { name: "Fatima Mata National College", type: "Aided" },
      { name: "Sree Narayana College for Women, Kollam", type: "Aided" },
      { name: "TKM College of Arts & Science", type: "Aided" },
      { name: "Sree Narayana College, Chathannoor", type: "Aided" },
      { name: "Sree Narayana College, Punalur", type: "Aided" },
      { name: "St. Gregorios College, Kottarakara", type: "Aided" },
      { name: "Devaswom Board College, Sasthamcotta", type: "Aided" },
    ],
  },
  pathanamthitta: {
    engineering: [
      { name: "College of Engineering Adoor", type: "Government" },
      { name: "Mount Zion College of Engineering, Kadammanitta", type: "Private" },
      { name: "Musaliar College of Engineering & Technology", type: "Private" },
      { name: "Sree Narayana Institute of Technology, Adoor", type: "Private" },
    ],
    arts: [
      { name: "Catholicate College, Pathanamthitta", type: "Aided" },
      { name: "St. Thomas College, Ranni", type: "Aided" },
      { name: "NSS College, Pandalam", type: "Aided", note: "Established 1950" },
      { name: "St. Cyril's College, Adoor", type: "Aided" },
      { name: "Mar Thoma College, Thiruvalla", type: "Aided" },
    ],
  },
  alappuzha: {
    engineering: [
      { name: "College of Engineering Chengannur", type: "Government" },
      { name: "College of Engineering Cherthala", type: "Government" },
      { name: "Sree Buddha College of Engineering, Pattoor", type: "Private" },
    ],
    arts: [
      { name: "SD College Alappuzha", type: "Aided" },
      { name: "Sree Narayana College, Cherthala", type: "Aided" },
      { name: "Christian College, Chengannur", type: "Aided" },
      { name: "St. Michael's College, Cherthala", type: "Aided" },
      { name: "Bishop Moore College, Mavelikara", type: "Aided" },
    ],
  },
  kottayam: {
    engineering: [
      { name: "Rajiv Gandhi Institute of Technology, Pampady", type: "Government" },
      { name: "College of Engineering Kidangoor", type: "Government" },
      { name: "Saintgits College of Engineering, Pathamuttom", type: "Private" },
      { name: "Amal Jyothi College of Engineering, Koovappally", type: "Private" },
      { name: "Mangalam College of Engineering, Ettumanoor", type: "Private", note: "NAAC A Grade" },
      { name: "St. Joseph's College of Engineering & Technology, Palai", type: "Private" },
      { name: "Kottayam Institute of Technology & Science", type: "Private" },
    ],
    arts: [
      { name: "CMS College Kottayam", type: "Aided", note: "Established 1817" },
      { name: "Baselius College, Kottayam", type: "Aided" },
      { name: "St. Berchmans College, Changanassery", type: "Aided" },
      { name: "Assumption College, Changanassery", type: "Aided" },
      { name: "Deva Matha College, Kuravilangad", type: "Aided" },
      { name: "St. Thomas College, Palai", type: "Aided" },
      { name: "Alphonsa College, Palai", type: "Aided" },
      { name: "KE College, Mannanam", type: "Aided" },
      { name: "NSS Hindu College, Changanassery", type: "Aided" },
    ],
  },
  idukki: {
    engineering: [
      { name: "Government Engineering College Idukki, Painavu", type: "Government" },
      { name: "Mar Baselios Christian College of Engineering & Technology, Kuttikkanam", type: "Private" },
    ],
    arts: [
      { name: "Newman College, Thodupuzha", type: "Aided" },
      { name: "Marian College Kuttikkanam", type: "Autonomous" },
      { name: "Government College Kattappana", type: "Government" },
      { name: "Government College Munnar", type: "Government" },
    ],
  },
  ernakulam: {
    engineering: [
      { name: "Cochin University of Science & Technology (CUSAT)", type: "Autonomous" },
      { name: "Government Model Engineering College, Thrikkakara", type: "Government" },
      { name: "Mar Athanasius College of Engineering, Kothamangalam", type: "Aided" },
      { name: "Rajagiri School of Engineering & Technology", type: "Private" },
      { name: "Federal Institute of Science & Technology (FISAT), Angamaly", type: "Private" },
      { name: "SCMS School of Engineering & Technology, Karukutty", type: "Private" },
      { name: "Toc H Institute of Science & Technology, Arakunnam", type: "Private" },
      { name: "Viswajyothi College of Engineering & Technology, Muvattupuzha", type: "Private" },
    ],
    arts: [
      { name: "Maharaja's College, Ernakulam", type: "Government", note: "Established 1875" },
      { name: "St. Teresa's College, Ernakulam", type: "Aided" },
      { name: "St. Albert's College, Ernakulam", type: "Aided" },
      { name: "Sacred Heart College, Thevara", type: "Aided" },
      { name: "Union Christian College, Aluva", type: "Aided" },
      { name: "Bharata Mata College, Thrikkakara", type: "Aided" },
      { name: "Nirmala College, Muvattupuzha", type: "Aided" },
      { name: "Mar Athanasius College, Kothamangalam", type: "Aided" },
    ],
  },
  thrissur: {
    engineering: [
      { name: "Government Engineering College Thrissur", type: "Government", note: "Established 1957" },
      { name: "Jyothi Engineering College, Cheruthuruthy", type: "Private" },
      { name: "Sahrdaya College of Engineering & Technology, Kodakara", type: "Private" },
      { name: "Vidya Academy of Science & Technology, Thalakkottukara", type: "Private" },
      { name: "IES College of Engineering, Chittilappilly", type: "Private" },
      { name: "MET's School of Engineering, Mala", type: "Private" },
    ],
    arts: [
      { name: "St. Thomas College, Thrissur", type: "Aided" },
      { name: "Sree Kerala Varma College, Thrissur", type: "Aided" },
      { name: "Vimala College, Thrissur", type: "Aided" },
      { name: "St. Mary's College, Thrissur", type: "Aided" },
      { name: "Christ College, Irinjalakuda", type: "Aided" },
      { name: "St. Joseph's College, Irinjalakuda", type: "Aided" },
      { name: "Little Flower College, Guruvayur", type: "Aided" },
      { name: "Sree Narayana College, Nattika", type: "Aided" },
    ],
  },
  palakkad: {
    engineering: [
      { name: "IIT Palakkad", type: "Autonomous", note: "Institute of National Importance" },
      { name: "Government Engineering College Sreekrishnapuram", type: "Government" },
      { name: "NSS College of Engineering, Palakkad", type: "Aided" },
      { name: "Ahalia School of Engineering & Technology, Kozhippara", type: "Private" },
      { name: "Jawaharlal College of Engineering & Technology, Lakkidi", type: "Private" },
    ],
    arts: [
      { name: "Government Victoria College, Palakkad", type: "Government", note: "Established 1874" },
      { name: "Government College Chittur", type: "Government" },
      { name: "NSS College, Ottapalam", type: "Aided" },
      { name: "Mercy College, Palakkad", type: "Aided" },
      { name: "MES Kalladi College, Mannarkkad", type: "Aided" },
      { name: "Sree Neelakanta Government Sanskrit College, Pattambi", type: "Government" },
    ],
  },
  malappuram: {
    engineering: [
      { name: "MES College of Engineering, Kuttippuram", type: "Private" },
      { name: "MEA Engineering College, Perinthalmanna", type: "Private" },
      { name: "Calicut University Institute of Engineering & Technology, Thenhipalam", type: "Autonomous" },
    ],
    arts: [
      { name: "University of Calicut, Thenhipalam", type: "Autonomous", note: "State university" },
      { name: "Government College Malappuram", type: "Government" },
      { name: "Government College Kondotty", type: "Government" },
      { name: "PSMO College, Tirurangadi", type: "Aided" },
      { name: "MES Ponnani College", type: "Aided" },
      { name: "Sullamussalam Science College, Areekode", type: "Aided" },
    ],
  },
  kozhikode: {
    engineering: [
      { name: "National Institute of Technology Calicut (NIT Calicut)", type: "Autonomous", note: "Institute of National Importance" },
      { name: "Government Engineering College Kozhikode", type: "Government" },
      { name: "KMCT College of Engineering, Manassery", type: "Private" },
      { name: "AWH Engineering College, Kuttikkattoor", type: "Private" },
    ],
    arts: [
      { name: "Zamorin's Guruvayurappan College", type: "Aided" },
      { name: "Farook College, Feroke", type: "Aided" },
      { name: "Providence Women's College", type: "Aided" },
      { name: "Malabar Christian College", type: "Aided" },
      { name: "St. Joseph's College, Devagiri", type: "Aided" },
      { name: "Government Arts & Science College, Meenchanda", type: "Government" },
      { name: "Madappally College, Vatakara", type: "Government" },
    ],
  },
  wayanad: {
    engineering: [
      { name: "Government Engineering College Wayanad, Mananthavady", type: "Government" },
    ],
    arts: [
      { name: "Government College Mananthavady", type: "Government" },
      { name: "Mary Matha College, Mananthavady", type: "Aided" },
      { name: "NMSM Government College, Kalpetta", type: "Government" },
      { name: "St. Mary's College, Sulthan Bathery", type: "Aided" },
    ],
  },
  kannur: {
    engineering: [
      { name: "Government Engineering College Kannur", type: "Government" },
      { name: "College of Engineering Thalassery", type: "Government" },
      { name: "Vimal Jyothi Engineering College, Chemperi", type: "Private" },
    ],
    arts: [
      { name: "Government Brennen College, Thalassery", type: "Government" },
      { name: "Sir Syed College, Taliparamba", type: "Aided" },
      { name: "Payyanur College", type: "Aided" },
      { name: "Sree Narayana College, Kannur", type: "Aided" },
      { name: "Mahatma Gandhi College, Iritty", type: "Aided" },
    ],
  },
  kasaragod: {
    engineering: [
      { name: "LBS College of Engineering, Povval", type: "Government" },
    ],
    arts: [
      { name: "Government College Kasaragod", type: "Government" },
      { name: "Nehru Arts & Science College, Kanhangad", type: "Aided" },
      { name: "Central University of Kerala, Periye", type: "Autonomous" },
      { name: "St. Pius X College, Rajapuram", type: "Aided" },
      { name: "Government College Madikai", type: "Government" },
    ],
  },
};

// Nursing and Pharmacy colleges per district (replaces older Nursing / Pharmacy lists).
const healthColleges: Record<string, { nursing: College[]; pharmacy: College[] }> = {
  thiruvananthapuram: {
    nursing: [
      { name: "College of Nursing, Government Medical College Thiruvananthapuram", type: "Government" },
      { name: "Dr. Somervell Memorial CSI Medical College, Karakonam", type: "Private" },
      { name: "NIMS College of Nursing, Neyyattinkara", type: "Private" },
      { name: "Sree Gokulam Nursing College, Venjaramoodu", type: "Private" },
      { name: "SP Fort College of Nursing", type: "Private" },
    ],
    pharmacy: [
      { name: "College of Pharmaceutical Sciences, Government Medical College", type: "Government" },
      { name: "Mar Dioscorus College of Pharmacy, Sreekariyam", type: "Private" },
    ],
  },
  kollam: {
    nursing: [
      { name: "Government College of Nursing, Parippally", type: "Government" },
      { name: "Azeezia College of Nursing, Meeyannoor", type: "Private" },
      { name: "Bishop Benziger College of Nursing", type: "Private" },
      { name: "Holy Cross College of Nursing", type: "Private" },
      { name: "St. Joseph's College of Nursing, Anchal", type: "Private" },
      { name: "Travancore College of Nursing", type: "Private" },
      { name: "Parabrahma College of Nursing, Oachira", type: "Private" },
    ],
    pharmacy: [

    ],
  },
  pathanamthitta: {
    nursing: [
      { name: "Government College of Nursing, Pathanamthitta", type: "Government" },
      { name: "Archana College of Nursing, Pandalam", type: "Private" },
      { name: "St. Gregorios College of Nursing", type: "Private" },
    ],
    pharmacy: [
      { name: "Pushpagiri College of Pharmacy, Perumthuruthy, Thiruvalla", type: "Private" },
      { name: "Nazareth College of Pharmacy, Othera, Thiruvalla", type: "Private" },
    ],
  },
  alappuzha: {
    nursing: [
      { name: "Government College of Nursing, Alappuzha", type: "Government" },
    ],
    pharmacy: [
      { name: "St. Joseph's College of Pharmacy, Cherthala", type: "Private" },
    ],
  },
  kottayam: {
    nursing: [
      { name: "School of Medical Education (SME) College of Nursing, MG University", type: "Government" },
      { name: "St. Thomas College of Nursing", type: "Private" },
      { name: "BCF College of Nursing, Vaikom", type: "Private" },
    ],
    pharmacy: [
      { name: "School of Medical Education, Mahatma Gandhi University", type: "Government" },
    ],
  },
  idukki: {
    nursing: [
      { name: "Government College of Nursing, Idukki", type: "Government" },
      { name: "Holy Family College of Nursing", type: "Private" },
      { name: "St. John's College of Nursing", type: "Private" },
    ],
    pharmacy: [
      { name: "Al-Azhar College of Pharmacy, Thodupuzha", type: "Private" },
    ],
  },
  ernakulam: {
    nursing: [
      { name: "Government College of Nursing, Kalamassery", type: "Government" },
      { name: "MOSC Nursing College, Kolenchery", type: "Private" },
      { name: "St. Joseph's College of Nursing, Kothamangalam", type: "Private" },
    ],
    pharmacy: [
      { name: "Nirmala College of Pharmacy, Muvattupuzha", type: "Private" },
      { name: "KMP College of Pharmacy, Perumbavoor", type: "Private" },
    ],
  },
  thrissur: {
    nursing: [
      { name: "Jubilee Mission College of Nursing", type: "Private" },
      { name: "Elite College of Nursing", type: "Private" },
      { name: "Snehodaya College of Nursing", type: "Private" },
      { name: "St. James' College of Nursing, Chalakudy", type: "Private" },
      { name: "Amala College of Nursing", type: "Private" },
    ],
    pharmacy: [
      { name: "Nirmala College of Health Science, Chalakudy", type: "Private" },
      { name: "Kerala Academy of Pharmacy, Medical College", type: "Private" },
    ],
  },
  palakkad: {
    nursing: [
      { name: "Government College of Nursing, Palakkad", type: "Government" },
      { name: "Ahalia College of Nursing", type: "Private" },
      { name: "Crescent College of Nursing", type: "Private" },
    ],
    pharmacy: [
      { name: "KTN College of Pharmacy, Ottapalam", type: "Private" },
    ],
  },
  malappuram: {
    nursing: [
      { name: "Government College of Nursing, Manjeri", type: "Government" },
      { name: "MIMS College of Nursing, Puthukode", type: "Private" },
      { name: "Al-Shifa College of Nursing, Perinthalmanna", type: "Private" },
      { name: "Al Mas College of Nursing, Perinthalmanna", type: "Private" },
    ],
    pharmacy: [

    ],
  },
  kozhikode: {
    nursing: [
      { name: "Government College of Nursing, Kozhikode", type: "Government" },
      { name: "Nirmala College of Nursing, Calicut", type: "Private" },
      { name: "Baby Memorial College of Nursing", type: "Private" },
      { name: "Sree Anjaneya College of Nursing", type: "Private" },
    ],
    pharmacy: [
      { name: "College of Pharmaceutical Sciences, Government Medical College Kozhikode", type: "Government" },
      { name: "KMCT National College of Pharmacy, Mukkam", type: "Private" },
    ],
  },
  wayanad: {
    nursing: [
      { name: "Government College of Nursing, Wayanad", type: "Government" },
      { name: "Dr. Moopen's Nursing College, Meppadi", type: "Private" },
      { name: "Assumption College of Nursing", type: "Private" },
    ],
    pharmacy: [

    ],
  },
  kannur: {
    nursing: [
      { name: "Koyili College of Nursing", type: "Private" },
      { name: "Canossa College of Nursing, Cherukunnu", type: "Private" },
      { name: "AKG Memorial Co-operative College of Nursing", type: "Private" },
      { name: "Crescent College of Nursing", type: "Private" },
    ],
    pharmacy: [
      { name: "Academy of Pharmaceutical Sciences, Pariyaram", type: "Private" },
      { name: "MGM College of Pharmacy, Pilathara", type: "Private" },
    ],
  },
  kasaragod: {
    nursing: [
      { name: "Government College of Nursing, Kasaragod", type: "Government" },
      { name: "SI-MET College of Nursing", type: "Private" },
      { name: "College of Nursing, Kanhangad", type: "Government" },
    ],
    pharmacy: [
      { name: "Malik Deenar College of Pharmacy, Seethangoli", type: "Private" },
    ],
  },
};

// Law colleges per district (replaces older Law lists).
const lawColleges: Record<string, College[]> = {
  thiruvananthapuram: [
    { name: "Government Law College, Thiruvananthapuram", type: "Government" },
    { name: "Kerala Law Academy Law College, Peroorkada", type: "Private" },
    { name: "Mar Gregorios College of Law, Nalanchira", type: "Private" },
    { name: "CSI Institute of Legal Studies, Parassala", type: "Private" },
  ],
  kollam: [
    { name: "Sree Narayana Guru College of Legal Studies, Kollam", type: "Private" },
  ],
  pathanamthitta: [
    { name: "Mount Zion Law College, Kadammanitta", type: "Private" },
  ],
  kottayam: [
    { name: "CSI College for Legal Studies, Ettumanoor", type: "Private" },
    { name: "St. Dominic's College of Law, Kanjirappally", type: "Private" },
  ],
  idukki: [
    { name: "Al-Azhar Law College, Thodupuzha", type: "Private" },
  ],
  ernakulam: [
    { name: "Government Law College, Ernakulam", type: "Government" },
    { name: "Bharata Mata School of Legal Studies, Aluva", type: "Private" },
    { name: "Sree Narayana Law College, Poothotta", type: "Private" },
  ],
  thrissur: [
    { name: "Government Law College, Thrissur", type: "Government" },
    { name: "AIM College of Law, Thrissur", type: "Private" },
  ],
  palakkad: [
    { name: "Al-Ameen Law College, Palakkad", type: "Private" },
  ],
  kozhikode: [
    { name: "Government Law College, Kozhikode", type: "Government" },
    { name: "Markaz Law College, Markaz Knowledge City", type: "Private" },
  ],
};

// Other course categories per district (replaces the older Medicine / Medical, Management,
// Agriculture, Commerce, B.Ed, Marine, Design, Fine Arts, Forestry and Veterinary lists).
// Checked against official lists: NMC / KUHS medical colleges, KAU and KVASU colleges,
// university department pages. Commerce is taught in the Arts & Science colleges above.
const otherColleges: Record<string, Category[]> = {
  thiruvananthapuram: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Thiruvananthapuram", type: "Government", note: "Est. 1951" },
        { name: "Dr. Somervell Memorial CSI Medical College, Karakonam", type: "Private" },
        { name: "Sree Gokulam Medical College, Venjaramoodu", type: "Private" },
        { name: "SUT Academy of Medical Sciences, Vattappara", type: "Private" },
      ],
    },
    {
      name: "Management",
      colleges: [
        { name: "Institute of Management in Kerala (IMK), University of Kerala", type: "Government" },
        { name: "CET School of Management, College of Engineering Trivandrum", type: "Government" },
        { name: "Kerala Institute of Tourism and Travel Studies (KITTS)", type: "Government" },
      ],
    },
    {
      name: "Agriculture",
      colleges: [{ name: "College of Agriculture, Vellayani", type: "Government", note: "Kerala Agricultural University" }],
    },
    {
      name: "Veterinary & Dairy",
      colleges: [{ name: "College of Dairy Science & Technology, Thiruvananthapuram", type: "Government", note: "KVASU" }],
    },
    {
      name: "Fine Arts",
      colleges: [{ name: "College of Fine Arts, Thiruvananthapuram", type: "Government" }],
    },
  ],
  kollam: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Kollam, Parippally", type: "Government" },
        { name: "Azeezia Institute of Medical Sciences, Meeyannoor", type: "Private" },
        { name: "Travancore Medical College, Mylapore", type: "Private" },
      ],
    },
    {
      name: "Management",
      colleges: [{ name: "TKM Institute of Management, Karuvelil", type: "Private" }],
    },
  ],
  pathanamthitta: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Konni", type: "Government" },
        { name: "Pushpagiri Institute of Medical Sciences, Thiruvalla", type: "Private" },
        { name: "Believers Church Medical College, Thiruvalla", type: "Private" },
        { name: "Mount Zion Medical College, Adoor", type: "Private" },
      ],
    },
    {
      name: "B.Ed",
      colleges: [
        { name: "NSS Training College, Pandalam", type: "Aided" },
        { name: "Titus II Teachers College, Thiruvalla", type: "Aided" },
      ],
    },
  ],
  alappuzha: [
    {
      name: "Medical",
      colleges: [{ name: "Government T.D. Medical College, Alappuzha", type: "Government", note: "Est. 1963" }],
    },
  ],
  kottayam: [
    {
      name: "Medical",
      colleges: [{ name: "Government Medical College Kottayam", type: "Government", note: "Est. 1962" }],
    },
    {
      name: "Management",
      colleges: [
        { name: "School of Management and Business Studies, Mahatma Gandhi University", type: "Government" },
        { name: "Amal Jyothi College of Engineering (MBA), Kanjirappally", type: "Private" },
      ],
    },
  ],
  idukki: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Idukki, Painavu", type: "Government" },
        { name: "Al-Azhar Medical College, Thodupuzha", type: "Private" },
      ],
    },
    {
      name: "Management",
      colleges: [{ name: "Marian International Institute of Management, Kuttikkanam", type: "Private" }],
    },
    {
      name: "Veterinary & Dairy",
      colleges: [{ name: "College of Dairy Science & Technology, Kolahalamedu", type: "Government", note: "KVASU" }],
    },
  ],
  ernakulam: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Ernakulam, Kalamassery", type: "Government" },
        { name: "Amrita Institute of Medical Sciences, Kochi", type: "Private", note: "Deemed university" },
        { name: "MOSC Medical College, Kolenchery", type: "Private" },
        { name: "Sree Narayana Institute of Medical Sciences, Chalakka", type: "Private" },
      ],
    },
    {
      name: "Management",
      colleges: [
        { name: "Rajagiri Business School, Kakkanad", type: "Private" },
        { name: "SCMS Cochin School of Business, Kalamassery", type: "Private" },
        { name: "School of Management Studies, CUSAT", type: "Government" },
        { name: "Albertian Institute of Management, Kochi", type: "Private" },
      ],
    },
    {
      name: "Fisheries & Marine",
      colleges: [
        { name: "Kerala University of Fisheries and Ocean Studies (KUFOS), Panangad", type: "Government" },
        { name: "School of Marine Sciences, CUSAT", type: "Government" },
      ],
    },
    {
      name: "Fine Arts",
      colleges: [{ name: "RLV College of Music and Fine Arts, Tripunithura", type: "Government" }],
    },
  ],
  thrissur: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Thrissur", type: "Government" },
        { name: "Amala Institute of Medical Sciences", type: "Private" },
        { name: "Jubilee Mission Medical College", type: "Private" },
      ],
    },
    {
      name: "Management",
      colleges: [
        { name: "College of Co-operation, Banking & Management, Vellanikkara", type: "Government", note: "Kerala Agricultural University" },
        { name: "Naipunnya Business School", type: "Private" },
      ],
    },
    {
      name: "Agriculture",
      colleges: [
        { name: "College of Agriculture, Vellanikkara", type: "Government", note: "Kerala Agricultural University" },
        { name: "College of Forestry, Vellanikkara", type: "Government" },
        { name: "College of Climate Change and Environmental Science, Vellanikkara", type: "Government" },
      ],
    },
    {
      name: "Veterinary & Dairy",
      colleges: [
        { name: "College of Veterinary and Animal Sciences, Mannuthy", type: "Government", note: "KVASU" },
        { name: "Dr. Verghese Kurien Institute of Dairy & Food Technology, Mannuthy", type: "Government" },
      ],
    },
    {
      name: "Fine Arts",
      colleges: [
        { name: "Government College of Fine Arts, Thrissur", type: "Government" },
        { name: "Kerala Kalamandalam, Cheruthuruthy", type: "Autonomous", note: "Deemed university" },
      ],
    },
  ],
  palakkad: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Palakkad", type: "Government" },
        { name: "Karuna Medical College, Chittur", type: "Private" },
        { name: "P.K. Das Institute of Medical Sciences, Vaniyamkulam", type: "Private" },
        { name: "Kerala Medical College, Mangode", type: "Private" },
      ],
    },
    {
      name: "Veterinary & Dairy",
      colleges: [{ name: "College of Avian Sciences & Management, Thiruvazhamkunnu", type: "Government", note: "KVASU" }],
    },
  ],
  malappuram: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Manjeri", type: "Government" },
        { name: "MES Medical College, Perinthalmanna", type: "Private" },
      ],
    },
    {
      name: "Management",
      colleges: [{ name: "School of Management Studies, University of Calicut", type: "Government" }],
    },
    {
      name: "Agriculture",
      colleges: [{ name: "Kelappaji College of Agricultural Engineering & Food Technology, Tavanur", type: "Government", note: "Kerala Agricultural University" }],
    },
  ],
  kozhikode: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Kozhikode", type: "Government", note: "Est. 1957" },
        { name: "KMCT Medical College, Mukkam", type: "Private" },
        { name: "Malabar Medical College, Ulliyeri", type: "Private" },
      ],
    },
    {
      name: "Management",
      colleges: [
        { name: "IIM Kozhikode, Kunnamangalam", type: "Autonomous", note: "Institute of National Importance" },
        { name: "School of Management Studies, NIT Calicut", type: "Government" },
        { name: "Farook Institute of Management Studies, Feroke", type: "Private" },
      ],
    },
  ],
  wayanad: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Wayanad, Mananthavady", type: "Government", note: "First MBBS batch 2025" },
        { name: "DM Wayanad Institute of Medical Sciences, Meppadi", type: "Private" },
      ],
    },
    {
      name: "Agriculture",
      colleges: [{ name: "College of Agriculture, Ambalavayal", type: "Government", note: "Kerala Agricultural University" }],
    },
    {
      name: "Veterinary & Dairy",
      colleges: [
        { name: "College of Veterinary and Animal Sciences, Pookode", type: "Government", note: "KVASU" },
        { name: "College of Dairy Science & Technology, Pookode", type: "Government" },
      ],
    },
  ],
  kannur: [
    {
      name: "Medical",
      colleges: [
        { name: "Government Medical College Kannur, Pariyaram", type: "Government" },
        { name: "Kannur Medical College, Anjarakandy", type: "Private" },
      ],
    },
    {
      name: "Management",
      colleges: [{ name: "Department of Management Studies, Kannur University", type: "Government" }],
    },
  ],
  kasaragod: [
    {
      name: "Medical",
      colleges: [{ name: "Government Medical College Kasaragod", type: "Government", note: "First MBBS batch 2025" }],
    },
    {
      name: "Management",
      colleges: [{ name: "Department of Management Studies, Central University of Kerala, Periye", type: "Government" }],
    },
    {
      name: "Agriculture",
      colleges: [{ name: "College of Agriculture, Padannakkad", type: "Government", note: "Kerala Agricultural University" }],
    },
  ],
};

const mergedDistricts: DistrictData[] = baseDistricts.map((d) => {
  const u = collegeUpdates[d.slug];
  if (!u) return d;
  const h = healthColleges[d.slug];
  const others = otherColleges[d.slug] ?? [];
  const health = [
    ...(h && h.nursing.length ? [{ name: "Nursing", colleges: h.nursing }] : []),
    ...(h && h.pharmacy.length ? [{ name: "Pharmacy", colleges: h.pharmacy }] : []),
    ...(lawColleges[d.slug] ? [{ name: "Law", colleges: lawColleges[d.slug]! }] : []),
  ];
  return {
    ...d,
    categories: [
      { name: "Engineering", colleges: u.engineering },
      { name: "Arts & Science", colleges: u.arts },
      ...others.filter((c) => c.name === "Medical"),
      ...health,
      ...others.filter((c) => c.name !== "Medical"),
    ],
  };
});

// Removed on request: all IIM entries and all Government colleges. Empty categories are dropped.
export const districtsData: DistrictData[] = mergedDistricts.map((d) => ({
  ...d,
  categories: d.categories
    .map((c) => ({
      ...c,
      colleges: c.colleges.filter(
        (col) => col.type !== "Government" && !/\bIIM\b|Indian Institute of Management/i.test(col.name),
      ),
    }))
    .filter((c) => c.colleges.length > 0),
}));

export function getDistrictBySlug(slug: string): DistrictData | undefined {
  return districtsData.find((d) => d.slug === slug);
}
