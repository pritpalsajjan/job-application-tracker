# Job Application Follow-up Tracker

A simple tool that looks through a list of job applications and shows the ones that need a follow-up, sorted with the oldest first.

## The problem

When you have many applications open, it is easy to lose track of which ones are getting old and still have no reply. 
This tool checks the list for you, keeps only the ones that need attention, and sorts them so the most overdue appear at the top.

## How the logic works (in plain language)

- Each application is stored with a company name, a role, how many days ago it was submitted, whether the company has replied, and a status.
- The program keeps only the applications that have not replied and are more than 7 days old.
- It then sorts that shorter list so the applications with the highest number of days appear first.
- It adds a simple priority score to each one: the number of days plus an extra 5 points if the status is still “applied”.
- It prints the follow-up list with company, role, days, and priority score.
- If the list is empty it prints a clear message instead of a blank result.
- It finishes with a count that says “1 application” or “N applications” correctly.

## How to run it

1. Open the live page:https://github.com/pritpalsajjan/job-application-tracker/new/main
2. Or click Code → Download ZIP, unzip the folder, and open `index.html` in any browser.

You will see the follow-up list (most overdue first, with priority scores) and the total count at the end.

## What it looks like when it works

Follow up: AmeriHealth Caritas - Director IT, Clinical Applications, 18 days, priority 23  
Follow up: Bon Secours Mercy - Principal Data Architect, 18 days, priority 23  
Follow up: Stryker - Principal Data Architect, 17 days, priority 22  
32 applications need a follow-up

## Files

- `index.html` – the page structure. It loads the stylesheet and the script, and contains the empty area where the results appear.
- `style.css` – the basic styling that controls fonts, spacing, and layout so the page is readable.
- `script.js` – the list of applications and the follow-up rules (filter, sort, priority, and print).
- `README.md` – this file, which explains the project.
