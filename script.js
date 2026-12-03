/*
Keeping the same list of the companies from my previous exercise as these jobs and company are publicly displayed and only thing I did was fabricated the application status for each listing
*/
const applications = [
  { 
    company: "AmeriHealth Caritas", 
    role: "Director IT, Clinical Applications", 
    daysAgo: 18, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "CVS Health", 
    role: "Principal Data Architect", 
    daysAgo: 12, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Revecore", 
    role: "Senior Director, Data Architecture", 
    daysAgo: 8, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Emory University", 
    role: "Director of Data Architecture", 
    daysAgo: 15, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "NTT Data", 
    role: "Principal Data Architect", 
    daysAgo: 9, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "OncoHealth", 
    role: "Director of Data & Analytics", 
    daysAgo: 22, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "CohnReznick", 
    role: "Data Architecture Lead", 
    daysAgo: 6, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Nationwide", 
    role: "Enterprise Data Architect", 
    daysAgo: 14, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Axiome", 
    role: "Director of Data Architecture", 
    daysAgo: 11, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Avery Dennison", 
    role: "Principal Data Architect", 
    daysAgo: 19, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Gifthealth", 
    role: "Data Platform Architect", 
    daysAgo: 7, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Kemper", 
    role: "Director, Data Architecture", 
    daysAgo: 16, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Latent Health", 
    role: "Senior Data Architect", 
    daysAgo: 10, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Mercury Insurance", 
    role: "Principal Data Architect", 
    daysAgo: 13, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "SHL International", 
    role: "Director of Data Platforms", 
    daysAgo: 5, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Supplier.io", 
    role: "Enterprise Data Architect", 
    daysAgo: 21, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Patra Corporation", 
    role: "Data Architecture Director", 
    daysAgo: 4, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Stryker", 
    role: "Principal Data Architect", 
    daysAgo: 17, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Medallia", 
    role: "Director of Data Architecture", 
    daysAgo: 8, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Harnham", 
    role: "Senior Data Architect", 
    daysAgo: 12, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Egen", 
    role: "Principal Data Architect", 
    daysAgo: 9, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Beacon Pointe", 
    role: "Director of Data & Analytics", 
    daysAgo: 15, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "3Cloud", 
    role: "Data Architecture Lead", 
    daysAgo: 6, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Comagine Health", 
    role: "Enterprise Data Architect", 
    daysAgo: 11, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Bon Secours Mercy", 
    role: "Principal Data Architect", 
    daysAgo: 18, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Pivotal Health", 
    role: "Director of Data Architecture", 
    daysAgo: 7, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Relation Insurance", 
    role: "Senior Data Architect", 
    daysAgo: 13, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Crowe", 
    role: "Principal Data Architect", 
    daysAgo: 10, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "MedRisk", 
    role: "Director of Data Platforms", 
    daysAgo: 16, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Versapay", 
    role: "Data Architecture Director", 
    daysAgo: 5, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "CuraLinc Health", 
    role: "Enterprise Data Architect", 
    daysAgo: 20, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Ascension", 
    role: "Principal Data Architect", 
    daysAgo: 9, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "TriEdge Investment", 
    role: "Director of Data Architecture", 
    daysAgo: 14, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Huron", 
    role: "Senior Data Architect", 
    daysAgo: 8, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Cutter", 
    role: "Principal Data Architect", 
    daysAgo: 12, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "AllState", 
    role: "Director of Data Architecture", 
    daysAgo: 17, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "BridgeNext", 
    role: "Data Platform Architect", 
    daysAgo: 6, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Ahead", 
    role: "Enterprise Data Architect", 
    daysAgo: 11, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Bonterra", 
    role: "Sr. Data Architect-Enterprise Data", 
    daysAgo: 14, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Deloitte", 
    role: "Senior Manager Data Lead", 
    daysAgo: 10, 
    status: "applied", 
    replied: false 
  }
];

/* Keep only applications that need follow-up */
const needsFollowUp = applications.filter(app => 
  app.replied === false && app.daysAgo > 7
);

/* Sort most overdue first */
needsFollowUp.sort ((a,b) => b.daysAgo - a.daysAgo);

/* Adding a simple priority score logice */
needsFollowUp.forEach(app =>{app.priority = app.daysAgo +(app.status ==="applied" ? 5:0);});

/* Print the results */
/* CHANGE: Added check for empty list so the user gets a clear message */
if (needsFollowUp.length === 0)
    {console.log("No applications need a follow up");
    }else {
      for (const app of needsFollowUp)
      {console.log(`Follow up: ${app.company} - ${app.role}, ${app.daysAgo}   days, priority ${app.priority}`)
        }
  /* CHANGE: Fixed grammar so it says "1 application" or "N applications" */
  const word = needsFollowUp.length === 1 ? "application" : "applications";
  console.log(`${needsFollowUp.length} ${word} need a follow-up`);
}
