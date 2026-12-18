// Student practice for Spring 2027. Official staff tests are not in this file.

export const PACKS = {
  "01": {
    title: "Goal Setting (Hōkūlani Mindset)",
    minutes: "about 50",
    source: "Hōkūlani Mindset lesson plan. The five profile areas are the ones named for the July 2026 handout.",
    visual: {
      src: "media/01-five-areas.svg",
      alt: "Five profile areas in a row: willingness to learn, STEM skill, ethical conduct, collaboration, and problem solving.",
      caption: "These are the five areas you will rate for yourself.",
    },
    media: {
      label: "Turn an intention into a goal",
      mp4: "media/01-turn-an-intention-into-a-goal.mp4",
      vtt: "media/01-turn-an-intention-into-a-goal.vtt",
    },
    topics: [
      { id: "mindset", title: "Mindset", save: "Save my belief", prompt: "Write one belief about yourself as a learner that is different from a year ago. Name the old belief and the new one.", body: ["A mindset is what you believe about yourself as a learner. It shows up in what you do after something is hard. Those beliefs can change.", "This program asks you to help your community, aim high in school, do the work the right way, work with other people, and keep going when a problem is difficult.", "Here is an example. Do not copy it. A student believed “I am bad at group work.” Later they asked one question when they were confused, and the next try went better. The belief changed because the action changed."] },
      { id: "values", title: "Four values", save: "Save this match", prompt: "In your own sentences, match each job to one value: ask for a resource and try it; arrive ready and finish the task; listen and then add your idea; break a stuck task into two smaller pieces.", body: ["Each value has a plain meaning and a job in this program.", "Kūlia i ka nuʻu means strive to reach the highest. Its job is learning and STEM skills.", "Hoʻokūpono means to behave uprightly and proceed correctly. Its job is how you do the work: show up, finish, and take the task seriously.", "Laulima means many hands, working together. Its job is talking with your team, sharing the work, and leading when that is your part.", "ʻAʻohe puʻu kiʻekiʻe ke hōʻāʻō ʻia e piʻi means no cliff is so tall that it cannot be climbed. Its job is problem-solving: break a hard task into smaller pieces and try again.", "Example, not yours to copy: a student who arrives ready and finishes the task is showing Hoʻokūpono."] },
      { id: "colors", title: "My colors", save: "Save my colors", prompt: "Pick one skill from each value. Mark it green if you already do it, yellow if you are unsure, or red if you need to improve it. At least one mark must be red or yellow.", body: ["These colors are for you. They are not a grade, and you do not have to show them to the class.", "Green means you already do this. Red means you need to get better at it. Yellow means you are not sure what it looks like yet.", "Example, not yours to copy: “shows up when expected” is green, and “breaks a problem into pieces” is red."] },
      { id: "goal", title: "One goal", save: "Save this goal", prompt: "Pick one red or yellow skill that is not “showing up on time.” Write a goal that names the skill, something a person could see you do, and a time this month.", body: ["A goal needs three parts. The skill. An action someone could see. A time inside this month. “Be better” is not a goal, because nobody can tell when you have done it.", "Example, not yours to copy: “In the next two site days I will open the session on time and send a one-line note if I will be late.” Use a different skill."] },
      { id: "profile", title: "Hōkū Profile", save: "Save my profile", prompt: "For willingness to learn, STEM skill, doing the work the right way, working with others, and problem solving, mark Emerging, Growing, or Excelling. Then write your strongest area, the area you want to strengthen, and the goal you already saved.", body: ["This profile is your starting picture. A mentor may make another one later. Today you mark where you are now.", "Emerging means you are just starting to show the skill. Growing means you do it sometimes. Excelling means you do it often and other people can see it.", "The five areas are willingness to learn, STEM skill, doing the work the right way, working with others, and problem solving. Use your own marks."] },
    ],
  },
  "03": {
    title: "College Application & Resume Building",
    minutes: "about 60",
    source: "You are practicing the form. This page is not the official test.",
    topics: [
      { id: "section", title: "Where each fact goes", save: "Save this section", prompt: "Name one part of an application in your own words. Then write one fact from your life that belongs in that part. Do not use a class grade.", body: ["A college application is the packet a school reads before it offers you a seat. The people reading it have not met you. The form is how they learn who you are, what you have done in school, and which campus or program you want.", "Schools do not all use the same website. A UH campus, a private college, and a scholarship form can look different. They still ask for the same kinds of facts. Your job is to put each fact in the box that matches it.", "This lesson uses four parts.", "Personal information is how they reach you. That means your name, your email, your phone number, and the high school you attend now.", "Academic history is your school record. Classes, grades, and GPA go here. A grade answers “what did you earn in class?” It does not answer “what job did you do?”", "Activities are what you did outside that grade. A sport, a club, a job, a family responsibility, or Saturday work at a loʻi belongs here. Write the role and the years. Do not write a slogan such as “hard worker.”", "Program material is an extra piece that only some programs ask for. It might be a short essay or a sample of your work. If the application did not ask for it, do not invent a new section.", "Here is a finished example. Do not copy it. Malia watered loʻi on Saturdays from 2025 to 2026, and she led the watering team. She writes “loʻi Saturdays, 2025–26, team watering lead” under Activities. She does not type it next to her math grade. The grade is school record. The Saturday job is an activity."] },
      { id: "bullet", title: "One résumé line", save: "Save my line", prompt: "Write one résumé line from your own work. Start with what you did. Add one real detail. Do not copy the seedling line.", body: ["A résumé is a one-page list you give to an employer, a scholarship, or a program. It is shorter than the application. A bullet is one line on that list.", "The reader should be able to picture the task. “Hard worker” and “team player” do not show the task. Those words could describe anyone.", "A clear line has two parts. First, what you did. Second, one real detail: what you counted, carried, taught, fixed, or wrote down.", "Here is a finished line. Do not copy it. “Kept the daily count of seedlings and told the mentor when a tray dried out.” The action is keeping the count and telling the mentor. The detail is the seedlings and the dry tray.", "Your classes and grades stay on the application, in academic history. They are not this résumé line. Use a job, a class project, a family responsibility, or work in this program."] },
      { id: "ai", title: "Check a rewritten line", save: "Save my check", prompt: "Write four things: the notes you would start with, the exaggeration you would delete, the true phrase you would keep, and why the rewrite was wrong. Do not paste a tool’s paragraph as your own.", body: ["A writing tool can turn rough notes into a smoother sentence. It can also add a job you never had. You are the person who checks.", "Put the tool’s sentence next to your notes. Keep a phrase that was already true. Cross out anything the notes do not say. Do not turn in the tool’s paragraph as if you lived it.", "Here is the check. The notes say “helped at the fishpond, two hours, pulled algae.” A bad rewrite says “Managed a large restoration staff.” “Pulled algae” was in the notes, so that part can stay. “Managed a large restoration staff” was not. The person pulled algae for two hours. They did not manage a staff."] },
    ],
  },
  "04": {
    title: "Personal Statement",
    minutes: "about 60",
    source: "September 2025 instructor plan. The worked example is a fictional fishpond log, not a challenge story to paste.",
    topics: [
      { id: "outline", title: "Six-box outline", save: "Save my outline", prompt: "Fill six boxes from your own life: the opening moment, the point you want the reader to remember, two details that prove it, what stays true at the end, and one idea you will not add at the end.", body: ["A personal statement is a short essay about you. The reader should be able to picture one real moment, not just a label.", "Start with a moment that gets attention. In the middle, give two details from that day. At the end, say what you hope to do next, using the same point. Do not drop in a new award or a new claim in the last sentence.", "“A challenging time” is a label. A detail is a specific day: what you saw, what you did, and what changed.", "Example, not yours to copy: a student learned to keep a fishpond log and wrote about one morning when the water level did not match the mark. Use a moment from your life."] },
      { id: "draft", title: "Draft", save: "Save my draft", prompt: "Write at least 120 words from your outline. Use your own experience.", body: ["Write the scene so a reader can picture it. Use the two details you already named.", "If one of your boxes is empty, fill that box before you add more sentences."] },
    ],
  },
  "06": {
    title: "Intro to Hōkūlani Internship",
    minutes: "about 55",
    source: "Instructor introduction. The 2026 lesson-plan file was not readable, so this page does not invent a new rule from it.",
    media: {
      label: "Keep an accurate Daily Log",
      mp4: "media/02-keep-an-accurate-daily-log.mp4",
      vtt: "media/02-keep-an-accurate-daily-log.vtt",
      transcript: "media/02-keep-an-accurate-daily-log.md",
    },
    topics: [
      { id: "wblo", title: "What this internship is", save: "Save my two sentences", prompt: "Write two sentences. First, say what a work-based learning opportunity means. Second, say who you are in this project.", body: ["WBLO means work-based learning opportunity. In plain words, you learn a job by doing real work with someone who teaches you.", "In this project you are a student intern. You do site work, and a mentor helps you understand it. A shift with nobody assigned to teach you is just a job. Pay is not what makes this an internship."] },
      { id: "difference", title: "Not the same as a job", save: "Save this difference", prompt: "Name one difference between a regular job and this internship. Use the mentor or the learning task in your sentence.", body: ["This internship has three parts: a mentor, a task or project, and a way to get feedback.", "A weekend cashier shift with nobody assigned to teach the work is a job. Do not turn that sentence in as your answer. Write the difference in your own words."] },
      { id: "toolkit", title: "What to do and what to skip", save: "Save this sort", prompt: "Sort these three. Say which are Do and which is Skip. “Send a note if you will be late.” “Tell a friend a client’s private request.” “Ask a teammate what the next step is.”", body: ["Do: keep a client’s private information at the site, arrive on time, and stay flexible when the task changes.", "Skip: stay silent and avoid the team. Skip: tell a friend something a client told you in private."] },
      { id: "log", title: "Daily log", save: "Save my log row", prompt: "Imagine one hour sorting shoreline samples. Write what you did, what you learned, and one question.", body: ["You fill in a daily log on each internship day. Your mentor fills in their part.", "A useful row has three pieces: what you did, what you learned, and a question. Example, not yours to copy: “Checked the water level at the loʻi inlet. Learned the lower patch fills last. Question: which patch do we open first tomorrow?”"] },
      { id: "colors", title: "Three skills", save: "Save my colors", prompt: "Mark each skill green, yellow, or red, and give one reason. The skills are: arrive when the site day starts; ask how to do it before you invent a method; write the log before you leave.", body: ["A mentor rates you at the end of the internship. Today these marks are only for you. They are not a grade.", "Green means you already do this. Red means you need to get better at it. Yellow means you are not sure."] },
    ],
  },
  "07": {
    title: "Ways to Pay for College",
    minutes: "about 55",
    source: "September 2025 instructor plan and recovered lesson summary. This page does not score the staff test.",
    topics: [
      { id: "grant", title: "Grants and loans", save: "Save my two sentences", prompt: "Pretend you are helping a student named Pua. Write one sentence about a grant and one sentence about a loan. Use an award name that is not the harbor example. Say who pays the money back.", body: ["A grant is money you apply for. If you follow the rules, you keep it. You do not pay it back.", "A loan is money you have to pay back. Some loans start charging extra, called interest, as soon as you get the money. Others wait until you are no longer in school.", "Example, not yours to copy: “The harbor scholarship is a grant if I keep the grade rule, and I do not pay it back. The bank note I must pay back is a loan.”"] },
      { id: "rule", title: "When free money has a rule", save: "Save my rule", prompt: "Write one rule you would check before you treat a grant as money you get to keep.", body: ["A scholarship or a grant can come with a rule you have to keep meeting. You might have to stay enrolled, keep a grade, or finish the term. If you break the rule, the school can ask for the money back.", "Example, not yours to copy: “If I drop below half-time, I ask the aid office before I assume the grant stays.”"] },
      { id: "scholarship", title: "One scholarship", save: "Save this scholarship", prompt: "Copy one award name and one requirement from a scholarship sheet or from studentaid.gov. Use the words on that page.", body: ["A scholarship is money you apply for. Look for awards you qualify for now, or will qualify for by the end of this school year.", "Write the requirement the page actually prints. Do not invent a rule that is not on the page."] },
      { id: "work", title: "Work-study", save: "Save my work-study line", prompt: "Write one sentence about a tutoring job on campus. Say it is work-study, and say it is not a grant.", body: ["Work-study is a job, usually on or near campus. Your boss knows you are a student. The hours are often limited. You get a paycheck.", "The job might match your major, or it might not. An internship is a different kind of experience.", "Example, not yours to copy: “Shelving books in the campus library 12 hours a week, with a paycheck, is work-study.”"] },
      { id: "check", title: "Check a claim", save: "Save my check", prompt: "Pick one question about paying for college. Write three lines: did the tool name a real page, where you will check it, and what you will not decide from the tool alone.", body: ["FAFSA is the Free Application for Federal Student Aid. You fill it out each year. You need family tax information. You do not write an essay for FAFSA.", "A writing tool can sound sure and still be wrong. If it does not name a real page, do not follow it. Check a university page or a government page.", "Example: a tool says a grant never has a grade rule, and it cites no page. Do not skip the grade rule until you read the official page."] },
    ],
  },
  "09": {
    title: "Internship Project, Understand My Needs, and Meet My Team",
    minutes: "about 50",
    source: "Lesson 2 student summary, 2025-02-28. The lesson-plan document was not read. This page does not ask for a diagnosis.",
    topics: [
      { id: "questions", title: "Three mentor questions", save: "Save my questions", prompt: "Write three questions you would ask a mentor. Use your own site, or invent a site. Do not copy the examples about tools, counts, and the end of the day.", body: ["You are working alone on this page. The questions still have to be specific. A mentor should be able to answer them from the site.", "“How do I succeed?” is too vague. A useful question names a tool, a number, a place, or a time.", "Examples, not yours to copy: Where are the tools stored? What do I do if a count looks wrong? When does the day end?"] },
      { id: "readiness", title: "Getting ready", save: "Save my readiness note", prompt: "Name one skill other people can already see you use, and one way you will practice it before the first day. If you have a need you want kept private, you may write “I will tell my mentor in private.” You do not have to explain the need here.", body: ["This page does not ask you to share a private medical or personal story. You choose what to keep private.", "Getting ready means a skill someone can see you practice, plus one next step."] },
      { id: "project", title: "What the final project is for", save: "Save my project line", prompt: "Write one sentence about what the final project is for. If you look at three objects from a site, add two sentences about a service those objects could support. There is not one correct business.", body: ["The final project is work you can explain to your team and at the hōʻike, the sharing at the end of the program.", "A project names who is stuck, what you could try in about a week, and how you would know it helped. “Help the site” is not yet a project."] },
    ],
  },
  "10": {
    title: "Presentation Content & Formats",
    minutes: "about 45",
    source: "Presentation formats slides, modified 2026-05-12. Spring 2027 timing is May 29 and three minutes per team. Older dates on the slides are not this cohort’s destination.",
    topics: [
      { id: "permission", title: "Permission", save: "Save my permission note", prompt: "Write one note. Say that a mentor has to approve photos, and that a close-up must not show who a person is.", body: ["The hōʻike is the sharing at the end of the program. You show the work. You do not put someone’s face on a slide unless that person, and your mentor, said yes.", "Older slides may name an old website or an old date. Do not use those as the place to turn in Spring 2027 files. Ask a staff member where files go."] },
      { id: "shots", title: "Three-minute plan", save: "Save my plan", prompt: "Plan a talk of about three minutes. Include one wide view of the work, one close-up that does not show a person’s identity, the sentence the audience will hear, and your permission note. Use your site, or a made-up site. Do not use the loʻi example.", body: ["Each team has about three minutes on May 29. That is enough for a few pictures, not a tour of every week.", "Example, not yours to copy: a loʻi weeding day told in three sentences. Use a different place."] },
    ],
  },
  "11": {
    title: "Required Forms",
    minutes: "about 40",
    source: "Forms content on the presentation slides. The internship manual was not read. This page does not name a live submission link.",
    topics: [
      { id: "log", title: "One practice log row", save: "Save my form notes", prompt: "Write one made-up daily-log row for an hour that is not weeding. Say what was done.", body: ["The forms for this program include a daily log and a permission form. A staff member confirms which forms are due, and where they go, before you turn in a real file.", "A row someone else could check has a date, a time, and the task. “Did my best” is not a row.", "Example, not yours to copy: one hour of weeding. Use a different hour."] },
      { id: "consent", title: "Permission to use a photo", save: "Save my permission line", prompt: "Write one sentence that says who has to say yes before a photo that shows a person’s face is used.", body: ["If a photo shows who someone is, you need that person’s yes before you use it. A mentor’s yes matters too.", "This page does not set the deadline or the place to turn the form in. Ask a staff member for the current list."] },
    ],
  },
  "13": {
    title: "STEM in Native Hawaiian Culture",
    minutes: "about 55",
    source: "Mentoring lesson on STEM in Native Hawaiian culture. Practice uses loʻi kalo. The waʻa examples are models, not your submission.",
    topics: [
      { id: "science", title: "Science", save: "Save my science line", prompt: "In one sentence, say what science means. Do not copy the wood example. Then name one thing a grower could watch to learn how kalo makes new plants.", body: ["Science is knowledge about the natural world that comes from watching and from tests. Someone else should be able to check it.", "If any result can be made to fit the claim, it is not this kind of knowledge.", "Example, not yours to copy: knowing which wood floats, because someone can put the wood in water and see."] },
      { id: "technology", title: "Technology", save: "Save my technology line", prompt: "In one sentence, call the loʻi terrace a technology and say what problem it solves.", body: ["Technology is a method or a tool that solves a problem. It does not have to be a machine. A terrace, a way of carving, or measuring with the hand can be technology.", "Example, not yours to copy: the tools and the steps for shaping a canoe hull."] },
      { id: "engineering", title: "Engineering", save: "Save my engineering line", prompt: "For a loʻi, write one sentence about the water-flow structure as engineering. Say what you would test, such as whether water reaches every plant, and what you would change if it did not.", body: ["Engineering uses what you know to build something useful, then test it and change it. Design, test, and redesign is the process.", "Technology is the tool or the method. Engineering is how you develop it.", "Example, not yours to copy: attaching the ama, the float, so a canoe is less likely to tip."] },
      { id: "math", title: "Mathematics", save: "Save my math line", prompt: "Write one measurement relationship for a loʻi. For example, how the space between plants changes how many plants fit.", body: ["Mathematics studies numbers, amounts, measurements, and how those amounts relate to each other.", "Pointing at a number that happens to be in the picture is not enough. You need a relationship: if this changes, that changes.", "Example, not yours to copy: comparing how much space two canoe hulls hold."] },
      { id: "sort", title: "Sort four loʻi notes", save: "Save this sort", prompt: "Put each note in science, technology, engineering, or mathematics. Growers learn which part of the kalo can grow a new plant. The flooded terrace is the method that holds the water. People change the ʻauwai when a patch downstream stays dry. The count of plants follows the size of the patch and the space between plants.", body: ["One place can use all four words. Use the meanings you already wrote.", "ʻAuwai means the waterway that feeds the patch."] },
      { id: "reject", title: "Send back a weak note", save: "Save my rejection", prompt: "Pick one weak note and say which meaning it missed. The notes are: “The patch has four corners, so this is mathematics,” and “The terrace is science because it is old.”", body: ["A note fails when it uses the wrong meaning.", "Four corners is not a measured relationship. Being old is not an observation of how the natural world works."] },
    ],
  },
  "14": {
    title: "STEM Pre-requisite & Course Planning",
    minutes: "about 45",
    source: "Lesson plan dated 2026-01-12. The plan’s objective list skips a number. This page teaches the objectives that were read.",
    topics: [
      { id: "catalog", title: "Catalog and general education", save: "Save my definitions", prompt: "In your own words, say what a catalog is and what general education is.", body: ["A catalog is the college’s list of courses. It tells you the course name, what you have to finish first, and when the class is offered.", "General education is the set of courses most degrees require outside your major. English, math, and other shared early classes often sit here. The exact list depends on the campus.", "You build the week. The college does not hand you a finished schedule."] },
      { id: "week", title: "A practice week", save: "Save my week", prompt: "Sketch one week with two classes, the hours you already work or practice, and one sentence on why those class times fit. If a class lands on top of work, move the class.", body: ["Put your job, practice, and travel on the week before you add a class.", "Example, not yours to copy: a Tuesday chemistry block lands on a job, so the student moves the class. Use your own hours."] },
    ],
  },
  "15": {
    title: "STEM Career Development at College",
    minutes: "about 50",
    source: "September 2025 summary. Co-op detail waits on the videos. This page does not guess whether work-study pay changes aid.",
    topics: [
      { id: "qualification", title: "One qualification", save: "Save this qualification", prompt: "Find a job posting that is not the weekend nursery example. Copy one qualification in the posting’s own words.", body: ["A job posting says what the employer wants you to be able to do. That part is the qualification.", "The pay, the hours, and the job title are not qualifications. “Can lift a tray and has worked with plants” is a qualification. “$15 an hour” is not.", "Example, not yours to copy: a nursery posting that says “can lift a tray and has worked with plants.”"] },
      { id: "benefit", title: "What you gain and what it costs", save: "Save this pair", prompt: "For the posting you chose, write one benefit of working while you are in school, and one schedule problem.", body: ["Working during college can help you practice the work, meet people, and use what you are learning. It is also hard to fit on a calendar.", "It is not required. Working does not, by itself, promise you a job after you graduate.", "Example, not yours to copy: you get practice talking with customers, and a Saturday shift lands on a lab."] },
      { id: "types", title: "Four kinds of work", save: "Save the four names", prompt: "Write the four names: internship, part-time job, federal work-study, and cooperative education (co-op). Next to co-op, write one sentence you heard in a video or read on the instructor’s page. If that video is missing, write “video not available.” Do not guess a rule.", body: ["These four names are different kinds of work you might do in college. A video or the instructor’s page is where the differences come from.", "Do not invent what a co-op requires if you have not watched the video or read the page."] },
      { id: "aid", title: "Where to check aid", save: "Save my aid check", prompt: "Write the page or office you will check before you decide whether a work-study paycheck changes a financial-aid offer. Use studentaid.gov or the campus aid office.", body: ["Federal work-study is one of the four kinds of work.", "This lesson does not tell you whether that paycheck changes your aid offer. Do not fill in that rule from memory. Ask the aid office or read the official page."] },
    ],
  },
  "16": {
    title: "Campus Student Service Program",
    minutes: "about 40",
    source: "Spring 2026 student summary. Do not copy hours from memory. Read the campus page.",
    topics: [
      { id: "services", title: "Five services", save: "Save my service list", prompt: "Name the five lines a campus sheet needs: help for new students, a Native Hawaiian student resource, health-service hours, the disability-service contact, and how to find an academic counselor. Do not invent the hours.", body: ["A campus has different offices for different problems. This step is how you tell them apart and where you would look.", "Who qualifies is written on each program’s own page. This lesson does not give one rule that covers every office."] },
      { id: "campus", title: "Your campus sheet", save: "Save my campus sheet", prompt: "Pick one UH campus. For each of the five lines, write what that campus page says. If you cannot open the page, write “I still need the live page.” Do not leave the example in your answer.", body: ["A filled example only shows the shape of the sheet. Every fact has to come from the campus page you opened.", "Do not write hours from memory. If the page is closed, say so."] },
    ],
  },
  "17": {
    title: "Early College and Dual Enrollment Program",
    minutes: "about 50",
    source: "September 2025 instructor plan. For this program’s Windward Community College SCI 295V course, public and charter students complete a dual credit application, and private and home school students complete an early admit application.",
    topics: [
      { id: "definition", title: "Dual credit", save: "Save my definition", prompt: "Write what dual credit means. Do not use the chemistry example.", body: ["Dual credit means a Hawaiʻi public-school student takes a class that counts for the high school diploma and for a UH degree.", "The handout names two programs that can do that: Early College and Running Start.", "Example, not yours to copy: “A chemistry class that counts for my diploma and for a UH degree is dual credit.”"] },
      { id: "programs", title: "Three programs", save: "Save my three rows", prompt: "In your own words, make three rows: Early College, Running Start, and Early Admission. For each, say where the class meets and whether you also earn high school credit.", body: ["Early College brings the college class to a public high school. A UH professor may teach it, or a qualified high school teacher may teach the college course. The handout says these classes are free for students in the program. The school decides whether a class is offered.", "Running Start is dual credit on a UH campus in fall, spring, and summer. You apply. The handout says limited scholarships may be available. It does not say the classes are free at every campus.", "Early Admission is not dual credit. You earn college credit only. It does not also count for the high school diploma."] },
      { id: "form", title: "Which form", save: "Save my form note", prompt: "Write the kind of school in general terms, public, charter, private, or home, and the form you would ask about for this program’s SCI 295V course at Windward Community College. If you do not know, write the question instead of a form name.", body: ["Public and charter students who want this program’s Windward Community College SCI 295V course fill out a dual credit application.", "Private-school and home-school students fill out an early admit application.", "If you are not sure which one is yours, ask the counselor. Do not guess."] },
      { id: "question", title: "One counselor question", save: "Save my question", prompt: "Write one question you will ask a counselor. Include the program name and the form.", body: ["The question should be specific enough that a counselor can point you to the right form.", "This page does not turn in an application."] },
    ],
  },
};

for (const id of Object.keys(PACKS)) {
  PACKS[id].draft = true;
}

/** Short spring packs stay marked Draft and do not claim a full runtime. */
export function packPresentation(pack) {
  const draft = !!(pack && pack.draft);
  return {
    kicker: draft ? "Spring 2027" : ("Spring 2027 · " + ((pack && pack.minutes) || "")),
    draftLabel: draft ? "Draft" : "",
  };
}

