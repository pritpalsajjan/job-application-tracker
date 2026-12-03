CAPSTONE PLAN:
Problem: A tool that takes a list of job applications and flags which ones need a follow-up this week, ranked by how long ago they were submitted, with a calculated priority score.

Questions (with answers):
1. How many days since applying before an application needs a follow-up?
   Ans: 7
2. Is exactly 7 days included, or only more than 7?
   Ans: Only more than 7
3. What does each record hold?
   Ans: company, role, days since applied, whether the company has replied
4. Should applications that already have a reply appear?
   Ans: No — they do not need a follow-up
5. In what order should the list appear?
   Ans: Most overdue first (highest priority score)
6. What should the summary say?
   Ans: How many applications need a follow-up, and the average priority score of those applications

Inputs:
Array of objects. Each object has:
- company (string)
- role (string)
- daysAgo (number)
- replied (boolean)

Steps:
1. Keep only applications that have not been replied to and have gone more than 7 days since applying.
2. For each remaining application, calculate priorityScore = daysAgo - 7.
3. Sort the remaining applications so the highest priorityScore comes first.
4. Print one line per application (company, role, daysAgo, priorityScore), then print the total count and the average priority score.

Outputs:
A ranked list of applications that need a follow-up (highest priorityScore first), each showing its priority score, followed by a count of how many need follow-up and the average priority score.

Test cases:
- AmeriHealth Caritas, 7 days, not replied → does not appear (exactly 7 is not more than 7)
- Deloitte, 16 days, replied → does not appear (already replied)
- PwC, 21 days, not replied → priorityScore = 14, appears near the top
- CVS Health, 4 days, not replied → does not appear (too recent)

Pseudocode:
FOR EACH application in the list
  IF the application has not been replied to AND days since applied is more than 7
    calculate priorityScore = daysAgo - 7
    keep the application
SORT the kept applications by priorityScore, highest first
FOR EACH kept application
  PRINT "Follow up:", the company, the role, the days, and the priorityScore
PRINT how many applications need a follow-up
PRINT the average priority score of the kept applications

