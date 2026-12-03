
/* Job applications I fabricated the status of applications */
const applications = [
  { 
    company: "Lakeshore Logistics", 
    role: "Office Systems Assistant", 
    daysAgo: 18, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Ridgeview Health", 
    role: "Operations Analyst", 
    daysAgo: 1, 
    status: "interview", 
    replied: true 
  },
  { 
    company: "Maple Street Credit Union", 
    role: "Junior Data Analyst", 
    daysAgo: 9, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Northcoast Analytics", 
    role: "Junior Web Developer", 
    daysAgo: 21, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Brightwater Utilities", 
    role: "Technical Support Specialist", 
    daysAgo: 15, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Harbor Light Insurance", 
    role: "Junior Web Developer", 
    daysAgo: 30, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Cuyahoga Data Co.", 
    role: "Office Systems Assistant", 
    daysAgo: 6, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Ironbridge Manufacturing", 
    role: "Customer Success Associate", 
    daysAgo: 17, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Summit Pediatric Group", 
    role: "Junior Data Analyst", 
    daysAgo: 18, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Greenfield Grocers", 
    role: "Office Systems Assistant", 
    daysAgo: 1, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Old Mill Software", 
    role: "Junior Data Analyst", 
    daysAgo: 22, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Bluestone Bank", 
    role: "QA Tester", 
    daysAgo: 19, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Riverbend Schools", 
    role: "Junior Web Developer", 
    daysAgo: 21, 
    status: "interview", 
    replied: true 
  },
  { 
    company: "Keystone Freight", 
    role: "QA Tester", 
    daysAgo: 20, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Lantern Media", 
    role: "QA Tester", 
    daysAgo: 5, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Silverline Pharmacy", 
    role: "IT Help Desk Technician", 
    daysAgo: 9, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Oakhurst Property", 
    role: "Junior Web Developer", 
    daysAgo: 8, 
    status: "interview", 
    replied: true 
  },
  { 
    company: "Cedar Point Hospitality", 
    role: "Technical Support Specialist", 
    daysAgo: 25, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Union Square Legal", 
    role: "IT Help Desk Technician", 
    daysAgo: 10, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Westgate Retail", 
    role: "Technical Support Specialist", 
    daysAgo: 16, 
    status: "interview", 
    replied: true 
  },
  { 
    company: "Copperleaf Energy", 
    role: "Customer Success Associate", 
    daysAgo: 15, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Foundry Robotics", 
    role: "Data Support Specialist", 
    daysAgo: 17, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Pinecrest Senior Living", 
    role: "Junior Web Developer", 
    daysAgo: 30, 
    status: "interview", 
    replied: true 
  },
  { 
    company: "Harborview Port Authority", 
    role: "QA Tester", 
    daysAgo: 16, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Clearwater Labs", 
    role: "Office Systems Assistant", 
    daysAgo: 30, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Granite State Mutual", 
    role: "IT Help Desk Technician", 
    daysAgo: 9, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Meadowbrook Dental", 
    role: "IT Help Desk Technician", 
    daysAgo: 22, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Ember Coffee Roasters", 
    role: "Operations Analyst", 
    daysAgo: 17, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Northfield Library", 
    role: "Customer Success Associate", 
    daysAgo: 30, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Tidewater Shipping", 
    role: "Office Systems Assistant", 
    daysAgo: 30, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Starling Marketing", 
    role: "Junior Data Analyst", 
    daysAgo: 10, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Quarry Hill Construction", 
    role: "Junior Data Analyst", 
    daysAgo: 22, 
    status: "interview", 
    replied: true 
  },
  { 
    company: "Bayside Clinic", 
    role: "Web Content Coordinator", 
    daysAgo: 10, 
    status: "rejected", 
    replied: true 
  },
  { 
    company: "Fairmont Hotels Group", 
    role: "IT Help Desk Technician", 
    daysAgo: 12, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Elmwood Engineering", 
    role: "QA Tester", 
    daysAgo: 24, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Prairie Wind Farms", 
    role: "Data Support Specialist", 
    daysAgo: 17, 
    status: "offer", 
    replied: true 
  },
  { 
    company: "Kingsbury Auto Parts", 
    role: "Customer Success Associate", 
    daysAgo: 23, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Lighthouse Nonprofit Network", 
    role: "Technical Support Specialist", 
    daysAgo: 18, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Redwood Payroll", 
    role: "Junior Data Analyst", 
    daysAgo: 30, 
    status: "applied", 
    replied: false 
  },
  { 
    company: "Sunrise Home Care", 
    role: "Technical Support Specialist", 
    daysAgo: 24, 
    status: "rejected", 
    replied: true 
  }
];

/* Keep only applications that need follow-up */
const needsFollowUp = applications.filter(app => 
  app.replied === false && app.daysAgo > 7
);

/* Sort most overdue first */
needsFollowUp.sort((a, b) => b.daysAgo - a.daysAgo);

/* Print results */
/* CHANGE: Added check for empty list so the user gets a clear message */
if (needsFollowUp.length === 0) {
  console.log("No applications need a follow-up");
} else {
  for (const app of needsFollowUp) {
    console.log(`Follow up: ${app.company} – ${app.role}, ${app.daysAgo} days`);
  }

  /* CHANGE: Fixed grammar so it says "1 application" or "N applications" */
  const word = needsFollowUp.length === 1 ? "application" : "applications";
  console.log(`${needsFollowUp.length} ${word} need a follow-up`);
}
