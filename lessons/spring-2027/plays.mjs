// Practice activities for the Spring lessons. Each option gives feedback before the learner writes their own response.

export const PLAYS = {
  "01": {
    mindset: { more: ["A belief changes when the action changes. “I am bad at this” is a label. “I asked one question and the next try was clearer” is a belief you can revise."], ask: "Which note shows a belief that changed because of an action?", options: [
      { label: "I am just bad at explaining.", reply: "That is a label. Name the old belief, the action, and the new belief.", ok: false },
      { label: "I used to skip asking. I asked what was confusing, and the next try was clearer.", reply: "That names the old belief, the action, and what changed. Write your own version in the box.", ok: true },
    ]},
    values: { more: ["Match the job, not the sound of the word. Learning and STEM skills sit with Kūlia i ka nuʻu. Work habits sit with Hoʻokūpono. The team sits with Laulima. Breaking a hard task into pieces sits with the cliff proverb."], ask: "Which card belongs with Laulima?", options: [
      { label: "Arrive on time and finish the task.", reply: "That is Hoʻokūpono, the work-habit job.", ok: false },
      { label: "Listen, then add your idea to the group.", reply: "That is Laulima, many hands. Use a different example of your own in the box.", ok: true },
      { label: "Break a stuck task into two smaller pieces.", reply: "That is the cliff proverb, the problem-solving job.", ok: false },
    ]},
    colors: { ask: "What does a red mark mean on this page?", options: [
      { label: "A grade.", reply: "The colors are private. They are not a grade.", ok: false },
      { label: "A skill you need to improve.", reply: "Red means you need to improve it. Yellow means you are unsure. Green means you already do it. Mark one of your own skills in the box.", ok: true },
    ]},
    goal: { ask: "Which goal can someone check this month?", options: [
      { label: "Be better at teamwork.", reply: "That has no action and no time. Name what someone would see.", ok: false },
      { label: "At the next site day I will ask one teammate what they noticed before I choose the next step.", reply: "That has a skill, a visible action, and a time. Write a goal for a skill that is not the model.", ok: true },
    ]},
    profile: { ask: "A profile marks problem-solving as Emerging and learning as Excelling. Which sentence matches that picture?", options: [
      { label: "I am excelling at everything.", reply: "The picture has a low point. The sentence has to name it.", ok: false },
      { label: "Learning is my strongest area. Problem-solving is the area to strengthen.", reply: "That matches the high point and the low point. Plot your own five marks in the box.", ok: true },
    ]},
  },
  "03": {
    section: { ask: "Malia led the watering team at the loʻi on Saturdays. Where does that fact go?", options: [
      { label: "Next to her math grade.", reply: "A grade is her school record. The watering role belongs in Activities because it says what Malia did and when she did it.", ok: false },
      { label: "In Activities, with the years and the role.", reply: "Yes. Academic history is classes and grades. Activities is what she did and when. Now write one fact from your own life, not Malia’s.", ok: true },
    ]},
    bullet: { ask: "Which line shows the actual task?", options: [
      { label: "Hard worker and team player.", reply: "A reader cannot picture the job. Start with what the person did, then add one real detail.", ok: false },
      { label: "Kept the seedling count and told the mentor when a tray dried out.", reply: "That line shows the task. It is the example. Write a different line from your own work.", ok: true },
    ]},
    ai: { ask: "The notes say “helped at the fishpond, two hours, pulled algae.” Which rewrite is safe to keep?", options: [
      { label: "Managed a large restoration staff.", reply: "The notes never say that. The tool invented a job. Cross it out.", ok: false },
      { label: "Pulled algae for two hours at the fishpond.", reply: "That matches the notes. In the box, write four lines: the notes you started with, the exaggeration you would delete, the true phrase you would keep, and why the rewrite was wrong.", ok: true },
    ]},
  },
  "04": {
    outline: { more: ["The essay moves in four ways: a moment that gets attention, evidence in the middle, a future line that restates the same point, and no new claim at the end. Evidence is a specific day."], ask: "Which ending adds a new idea the essay did not earn?", options: [
      { label: "The log habit is the same skill I want to use in a lab course.", reply: "That returns to the skill the story already showed.", ok: false },
      { label: "I also won a state award in debate, which proves I am a leader.", reply: "That is a new claim at the end. Leave it out. Fill your six boxes from your own life.", ok: true },
    ]},
    revise: { ask: "Which revision shows a day instead of a feeling?", options: [
      { label: "I have always loved science.", reply: "That is the vague sentence. Replace it with one moment.", ok: false },
      { label: "The inlet was lower than the mark, so I wrote the time before I opened the gate.", reply: "That is a scene. In the box, revise a sentence from your own draft, not this example.", ok: true },
    ]},
    draft: { ask: "Which opening can a reader picture?", options: [
      { label: "I have always been passionate about science.", reply: "That is a label. Name the day.", ok: false },
      { label: "The inlet was lower than the mark, so I wrote the time before I opened the gate.", reply: "That is a scene. Draft at least a short paragraph from your own outline, not this model.", ok: true },
    ]},
  },
  "06": {
    wblo: { more: ["WBLO means work-based learning opportunity. You are a student intern. A mentor, a task, and feedback are what this page means by the internship. Pay is not the difference."], ask: "Which description matches this internship?", options: [
      { label: "A weekend shift with no one assigned to teach the work.", reply: "That is the job card. This internship has a mentor and a learning task.", ok: false },
      { label: "Site work with a mentor, a task, and a way to get feedback.", reply: "That is the definition. In the box, say who you are in it.", ok: true },
    ]},
    difference: { ask: "What is one difference you can name?", options: [
      { label: "The internship pays more.", reply: "This page does not use pay as the difference.", ok: false },
      { label: "A mentor is assigned to teach the work.", reply: "Use that idea, then write the difference in your own sentence.", ok: true },
    ]},
    toolkit: { more: ["Do: send a note if you will be late, and ask a teammate what the next step is. Skip: tell a friend a client’s private request. Keeping to yourself, staying silent and avoiding the team, is also Skip."], ask: "Which line is Skip?", options: [
      { label: "Send a note if you will be late.", reply: "That is Do.", ok: false },
      { label: "Tell a friend the client’s private request.", reply: "That is Skip. In the box, sort all three lines.", ok: true },
    ]},
    log: { ask: "Which log row is complete?", options: [
      { label: "Worked at the site.", reply: "That misses what you did, what you learned, and a question.", ok: false },
      { label: "Checked the inlet. Learned the lower patch fills last. Question: which patch do we open first?", reply: "That is the model. Write a different hour: what you did, what you learned, and one question.", ok: true },
    ]},
    colors: { ask: "You are unsure how to show “ask for the method before inventing one.” Which color is that?", options: [
      { label: "Green.", reply: "Green means you already do it.", ok: false },
      { label: "Yellow.", reply: "Yellow means you are unsure. Mark all three skills in the box, with one reason each.", ok: true },
    ]},
  },
  "07": {
    grant: { more: ["A grant is money you apply for and, if you meet the rules, you keep. A loan is money you repay. Some loans start charging interest when they are approved. Others start when you are no longer enrolled."], ask: "For Pua, which sentence is the loan?", options: [
      { label: "The award she keeps if she meets the grade rule.", reply: "That is a grant. She does not repay it.", ok: false },
      { label: "The bank note she must repay.", reply: "That is a loan. In the box, write one grant sentence and one loan sentence with an award name other than the harbor example.", ok: true },
    ]},
    rule: { more: ["A grant can require you to stay enrolled, keep a grade, or finish a term. If you miss the rule, you may have to pay the money back. Ask the aid office before you assume it stays."], ask: "Which check belongs before you count a grant as money you keep?", options: [
      { label: "Assume every grant has no rule.", reply: "That skips the requirement. Name one rule you would look up.", ok: false },
      { label: "Ask what happens if enrollment drops below the stated level.", reply: "That is a rule check. Write the rule you would verify.", ok: true },
    ]},
    scholarship: { ask: "Where do you copy the requirement from?", options: [
      { label: "A guess about what scholarships usually want.", reply: "Write the requirement the page states. Do not invent a rule.", ok: false },
      { label: "Harbor Scholars Grant, on this page: stay enrolled in at least 12 credits.", reply: "Copy that name and that rule. You do not need to leave the lesson.", ok: true },
    ]},
    work: { more: ["Work-study is a job, usually on or near campus. You receive a paycheck. Hours are often capped. It is not a grant. An internship is a different kind of experience."], ask: "Which line is work-study?", options: [
      { label: "A grant I do not repay.", reply: "A grant is not the job.", ok: false },
      { label: "The library posting says work-study, and the job is shelving books.", reply: "The word work-study on the posting is what makes it work-study. A paycheck alone does not. Write that in your sentence.", ok: true },
    ]},
    offers: { ask: "You can stay in 12 credits and you do not want a job. Which offer do you have to pay back?", options: [
      { label: "Harbor Scholars Grant, while you meet the credit rule.", reply: "You keep that grant. You pay back the Coast Bank Loan. In the box, write the choice, then revise it after the grant rule changes, and add one question for the aid office.", ok: false },
      { label: "Coast Bank Loan.", reply: "Yes. The loan is the one you repay. Write the comparison, the revised choice, and one aid-office question.", ok: true },
    ]},
    check: { more: ["FAFSA is the Free Application for Federal Student Aid. You apply each year. See whether a tool cites a real page. Verify on a university or government page. Do not decide from the tool alone."], ask: "A tool says a grant never has a grade rule and cites no page. What do you do?", options: [
      { label: "Skip the grade rule.", reply: "No page was cited. Check the official page before you drop a rule.", ok: false },
      { label: "Write where you will verify it, and what you will not decide from the tool.", reply: "Put those three lines in the box: citation, where you will check, and what you will not decide yet.", ok: true },
    ]},
  },
  "09": {
    questions: { more: ["A useful mentor question names a tool, a count, a place, or a time. “How do I succeed?” does not tell the mentor what you cannot see."], ask: "Which question can a mentor answer from the site?", options: [
      { label: "How do I become successful?", reply: "Make it specific. Ask where something is, what a wrong count means, or when the day ends.", ok: false },
      { label: "If a count looks wrong, do I recount before I write it down?", reply: "That is the shape. Write three of your own. Do not copy the model.", ok: true },
    ]},
    readiness: { ask: "Which line is a readiness step you can do before the first day?", options: [
      { label: "Wait and guess what the team expects.", reply: "Name one step and who can confirm it.", ok: false },
      { label: "Practice the check-in and ask where to report.", reply: "Write your own step and the person who confirms it.", ok: true },
    ]},
    project: { more: ["Name who is stuck, what you could try in about a week, and what you would look at to know it helped. A team cannot reorganize a whole site in a week."], ask: "Which project is small enough to try?", options: [
      { label: "Rebuild the entire supply system this week.", reply: "That is larger than one week. Shrink it to one shelf, one log, or one handoff.", ok: false },
      { label: "Test a sign-out board on one shelf and ask if search time drops.", reply: "That has a person, a try, and a check. Describe your own version in the box.", ok: true },
    ]},
  },
  "10": {
    permission: { more: ["A presentation uses someone else’s work only when you have a yes. A photo of a person, a client story, and a site log are not yours to show because they are interesting."], ask: "Which item needs a yes before it goes on a slide?", options: [
      { label: "A diagram you drew of a public process.", reply: "You made that. A person’s photo or a private site story still needs a yes.", ok: false },
      { label: "A photo of a teammate at the site.", reply: "Ask before you show a person. In the box, name what you would leave out until you have a yes.", ok: true },
    ]},
    formats: { ask: "Families are standing by a table. There is no screen. Which format fits?", options: [
      { label: "Slides.", reply: "Slides need a screen. A poster can stay on the table.", ok: false },
      { label: "A poster on the table.", reply: "That matches the room. In the box, storyboard the three beats and write the opening sentence you would rehearse.", ok: true },
    ]},
    shots: { more: ["A three-minute talk has time for a few shots, not a tour of the whole site. Each shot needs a picture and one sentence the audience should remember."], ask: "Which list fits three minutes?", options: [
      { label: "Twelve slides, one for every week of the internship.", reply: "That is a tour. Cut to the shots that carry the point.", ok: false },
      { label: "The problem, the one change you tried, and what you would check next.", reply: "Three shots. Write your own three, with one sentence each.", ok: true },
    ]},
  },
  "11": {
    log: { more: ["A required log row has the date, what you did, and a fact someone else could check. “Worked hard” is not a row. Use a fictional hour on this page."], ask: "Which row could a mentor check?", options: [
      { label: "Did my best today.", reply: "Add the task and a fact.", ok: false },
      { label: "March 3, 9:00–9:40: labeled 14 trays and left two untitled.", reply: "That can be checked. Write a different fictional row.", ok: true },
    ]},
    packet: { ask: "The log is missing a time. The photo line and the mentor signature are blank. What can you finish yourself?", options: [
      { label: "Sign the mentor’s name and check yes on the photo.", reply: "You cannot sign for them. Fill only the missing time.", ok: false },
      { label: "Add a start and end time. Name the person and the mentor for the rest.", reply: "Yes. Write the time you added, and name who must resolve the photo and the signature.", ok: true },
    ]},
    consent: { more: ["Consent is a yes for a specific use. A form that says “photos” does not automatically allow a public slide, a group chat, or a story that names a client."], ask: "The form allows a site photo for the program report. Which use still needs a new yes?", options: [
      { label: "The program report named on the form.", reply: "That use is the one the form allows.", ok: false },
      { label: "Posting the same photo in a public club account.", reply: "That is a different use. In the box, say what you would not share until you ask.", ok: true },
    ]},
  },
  "13": {
    science: { more: ["On this page, science is a claim you can check against what you observed. A value word without an observation is not the science note."], ask: "Which note is a science observation?", options: [
      { label: "The loʻi is important to the community.", reply: "That may be true, and it is not an observation of the patch.", ok: false },
      { label: "The lower patch still had standing water after the upper patch drained.", reply: "That is something you could check. Write what you would measure or watch next.", ok: true },
    ]},
    technology: { ask: "Which note is the tool, not the value?", options: [
      { label: "People should respect the loʻi.", reply: "That is a value. Name the tool or method.", ok: false },
      { label: "They use a board to set the water level at the inlet.", reply: "That is a technology note. Add how you would know the board is working.", ok: true },
    ]},
    engineering: { ask: "Which note is an engineering choice?", options: [
      { label: "The site feels peaceful.", reply: "Name the structure and the problem it solves.", ok: false },
      { label: "The bank is raised so the path stays dry when the patch is flooded.", reply: "That is a design with a purpose. Describe one choice in your own words.", ok: true },
    ]},
    math: { ask: "Which note uses a quantity?", options: [
      { label: "The patch looks healthy.", reply: "Add a count, a length, or a comparison.", ok: false },
      { label: "Fourteen bundles fit on the bank, and three did not.", reply: "That is a count. Record one quantity you could check.", ok: true },
    ]},
    sort: { ask: "Four notes are in front of you. Which one is the observation, not the slogan?", options: [
      { label: "Loʻi teaches us to be patient.", reply: "That is a slogan until you add what you saw.", ok: false },
      { label: "Water reached the third row twenty minutes after the gate opened.", reply: "Sort that one as the observation. Then sort the other three in the box: tool, structure, and quantity.", ok: true },
    ]},
    reject: { ask: "Which note is too weak to keep?", options: [
      { label: "The bank is about two boards high and holds the path above the water.", reply: "That has a structure and a purpose. Keep it.", ok: false },
      { label: "It is just culture, not STEM.", reply: "That rejects the observation without looking. Write the weak note you would send back, and what detail it needs.", ok: true },
    ]},
  },
  "14": {
    catalog: { more: ["A prerequisite is a course the catalog says you must finish before the next one. General education is the set of courses the degree requires outside the major. The names differ by campus. Read the catalog for that campus."], ask: "A page says CHEM 161 requires MATH 140. What is MATH 140 here?", options: [
      { label: "An optional club.", reply: "The catalog named it as a requirement for the next course.", ok: false },
      { label: "A prerequisite for CHEM 161.", reply: "Write one prerequisite you found, and the course it unlocks. Use the catalog’s words.", ok: true },
    ]},
    week: { more: ["A week that can be lived has travel, class, study, and sleep. Stacking three labs on one afternoon with no gap is a plan that fails when the bus is late."], ask: "Which mock week needs a change?", options: [
      { label: "A lab, then a 40-minute gap, then a discussion.", reply: "That can be lived. Look for the week with no room to move.", ok: false },
      { label: "Three labs back to back and a night class that starts when the last lab ends.", reply: "Move one course. In the box, show the week before and the week after.", ok: true },
    ]},
  },
  "15": {
    qualification: { ask: "Which line is a qualification, not a wish?", options: [
      { label: "I want to help people.", reply: "Name the course, license, hour, or skill the posting lists.", ok: false },
      { label: "The posting asks for one lab course and a CPR card.", reply: "That is a qualification. Copy one from a real posting, in its words.", ok: true },
    ]},
    benefit: { more: ["A benefit is what the experience gives you. A cost is the hour, the fare, or the course you cannot also take. Name both."], ask: "Which pair is a benefit and a cost?", options: [
      { label: "It will look good, and it is an opportunity.", reply: "Those are two slogans. Name the hour or the money.", ok: false },
      { label: "The lab teaches the instrument. It meets at the same time as the bus home.", reply: "That is a benefit and a cost. Write your own pair.", ok: true },
    ]},
    types: { ask: "Which list is four different kinds of experience?", options: [
      { label: "Four names for the same volunteer afternoon.", reply: "Change the kind, not the label.", ok: false },
      { label: "A class lab, a paid campus job, a volunteer shift, and a faculty research hour.", reply: "Those are four types. Name one of each that you could actually reach.", ok: true },
    ]},
    aid: { more: ["Aid rules live on the campus aid page and on the award letter, not in a chat reply. Write the office and the question."], ask: "Where do you check whether a research job changes your aid?", options: [
      { label: "A tool that cites no page.", reply: "Ask the aid office and read the award letter.", ok: false },
      { label: "The campus financial aid office, about that job.", reply: "Write the office and the question in the box.", ok: true },
    ]},
  },
  "16": {
    services: { more: ["Five kinds of help show up on a campus sheet: advising, tutoring, health, disability access, and a place to find money for school. The names on the sheet are the ones you use. Do not invent an office."], ask: "A student cannot read the exam font. Which office is the first match?", options: [
      { label: "The cashier, to pay a fee.", reply: "The barrier is access to the exam, not a payment.", ok: false },
      { label: "Disability access, to ask for a format they can use.", reply: "Use the name printed on the campus sheet. Write the five services that sheet actually lists.", ok: true },
    ]},
    campus: { ask: "What belongs on your campus sheet?", options: [
      { label: "Offices you hope exist.", reply: "Copy the name, the place, and how to reach them from the campus page.", ok: false },
      { label: "The office name, where it is, and how a student contacts it.", reply: "Fill one row for real from the page you have open.", ok: true },
    ]},
  },
  "17": {
    definition: { more: ["Dual credit counts for high school and college. Early Admission is college credit only. Early College meets at the high school. Running Start meets on a UH campus."], ask: "Which program counts on both the high school transcript and the college transcript?", options: [
      { label: "Early Admission only.", reply: "Early Admission is college credit only.", ok: false },
      { label: "Dual credit, including Early College and Running Start.", reply: "That is the distinction. Say it in your own sentence.", ok: true },
    ]},
    programs: { ask: "Where does Running Start meet?", options: [
      { label: "At the high school, in a college course.", reply: "That meeting place is Early College.", ok: false },
      { label: "On a UH campus.", reply: "Running Start meets on a UH campus. Early College meets at the high school.", ok: true },
    ]},
    form: { more: ["Public and charter students use a dual credit application. Private and home-school students use an early admit application for this program’s SCI 295V course. If you are unsure which form is yours, the counselor is the check."], ask: "A public-school student wants the course at their high school. Which form does this page name?", options: [
      { label: "The early admit application.", reply: "This page names the dual credit application for public and charter students.", ok: false },
      { label: "The dual credit application.", reply: "Write which form applies to you, and the sentence you will use if you are unsure.", ok: true },
    ]},
    question: { ask: "Which question is ready for a counselor?", options: [
      { label: "Can you just tell me everything about college?", reply: "Name the program, the form, or the credit.", ok: false },
      { label: "Does this course count on my high school transcript, and which form do I complete?", reply: "That can be answered. Write your own question for your campus.", ok: true },
    ]},
  },
};
