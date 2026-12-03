CAPSTONE PLAN:
Problem: A tool that takes a list of job applications and flags which ones need a follow-up this week, ranked by how long ago they were submitted.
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
   Ans: Most overdue first (highest daysAgo)
6. What should the summary say?
   Ans: How many applications need a follow-up
Inputs:
Array of objects. Each object has:
- company (string)
- role (string)
- daysAgo (number)
- replied (boolean)

Steps:
1. Keep only applications that have not been replied to and have gone more than 7 days since applying.
2. Sort the remaining applications so the most overdue (highest daysAgo) comes first.
3. Print one line per application, then print the total count of applications that need a follow-up.
Outputs:
A ranked list of applications that need a follow-up (most overdue first), followed by a count of how many need follow-up.
Test cases:
- AmeriHealth Caritas, 7 days, not replied → does not appear (exactly 7 is not more than 7)
- Deloitte, 16 days, replied → does not appear (already replied)
- PwC, 21 days, not replied → appears at the top
- CVS Health, 4 days, not replied → does not appear (too recent)

Pseudocode:
FOR EACH application in the list
  IF the application has not been replied to AND days since applied is more than 7
    keep the application
SORT the kept applications, most overdue first
FOR EACH kept application
 PRINT "Follow up:", the company, the role, and the days
PRINT how many applications need a follow-up
