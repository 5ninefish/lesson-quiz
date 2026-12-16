// Student practice for Spring 2027. Official staff tests are not in this file.

export const PACKS = {
  "01": {
    title: "Goal Setting (Hōkūlani Mindset)",
    minutes: "about 50",
    source: "Hōkūlani Mindset lesson plan. The five profile areas are the ones named for the July 2026 handout.",
    visual: {
      src: "media/01-five-areas.svg",
      alt: "Five profile areas in a row: willingness to learn, STEM skill, ethical conduct, collaboration, and problem solving.",
      caption: "Rate each area Emerging, Growing, or Excelling. The picture names the areas. It does not rate you.",
    },
    media: {
      label: "Turn an intention into a goal",
      mp4: "media/01-turn-an-intention-into-a-goal.mp4",
      vtt: "media/01-turn-an-intention-into-a-goal.vtt",
      transcript: "media/01-turn-an-intention-into-a-goal.md",
    },
    topics: [
      { id: "mindset", title: "Mindset", save: "Save my belief", prompt: "Write one belief about yourself as a learner that is different from a year ago. Name the old belief and the new one.", body: ["A mindset is the set of beliefs you hold about yourself, including how you learn. It shows up in habits, and it can change.", "Beliefs about who you are affect what you do as a student. They are not fixed. This program asks scholars to grow as a community contributor, aim high in learning, act uprightly, work with others, and solve problems with persistence.", "Worked example, not yours to submit: a student who believed “I am bad at group work” later noticed they could ask one clarifying question. The belief changed because the action changed."] },
      { id: "values", title: "Four values", save: "Save this match", prompt: "Match each job to one value, in your own sentence: ask for a resource and try it; arrive ready and finish the task; listen and then add your idea; break a stuck task into two smaller pieces.", body: ["Kūlia i ka nuʻu means strive to reach the highest. Its job here is learning and STEM skills.", "Hoʻokūpono means to behave uprightly and proceed correctly. Its job is work habits and career interest.", "Laulima means many hands, to work together. Its job is communication, teamwork, and leadership.", "ʻAʻohe puʻu kiʻekiʻe ke hōʻāʻō ʻia e piʻi means no cliff is so tall that it cannot be scaled. Its job is creative and critical problem-solving.", "A scholar who shows up on time and finishes the assigned task is in Hoʻokūpono. Do not submit that example."] },
      { id: "colors", title: "My colors", save: "Save my colors", prompt: "Pick one skill from each value. Mark it green (you already do this), yellow (unsure), or red (you need to improve it). At least one mark must be red or yellow.", body: ["The colors are private and honest. They are not a grade.", "Green means you already do this. Red means you need to improve it. Yellow means you are unsure what it means or how to show it.", "Do not copy the model marks. The model uses “reports as scheduled” as green and “breaks a problem into pieces” as red."] },
      { id: "goal", title: "One goal", save: "Save this goal", prompt: "Choose one of your red or yellow skills other than promptness. Write a goal that names the skill, an action someone could see, and a time inside this month.", body: ["A goal names the skill, an action someone could see, and a time inside this month. “Be better” is not a goal.", "Model, not yours to submit: “In the next two site days I will open the session on time and send a one-line note if I will be late.”"] },
      { id: "profile", title: "Hōkū Profile", save: "Save my profile", prompt: "For willingness to learn, STEM skill, ethical conduct, collaboration, and problem solving, mark Emerging, Growing, or Excelling. Then write your strongest area, the area to strengthen, and the goal you already saved.", body: ["Plot where you are now. Mentors make another profile later. This one is your baseline.", "The axis names follow the handout areas: willingness to learn, STEM skill development, ethical conduct, collaboration, and problem solving.", "A fictional profile is not yours to submit. Use your own ratings."] },
    ],
  },
  "03": {
    title: "College Application & Resume Building",
    minutes: "about 60",
    source: "August 2025 instructor plan. Practice is not the staff test.",
    topics: [
      { id: "section", title: "One application section", save: "Save this section", prompt: "Name one application section in your own words and one fact from your life that belongs there. Do not list a class grade.", body: ["An application collects who you are, what you have studied, and what you are applying to. Hawaiʻi campuses and other campuses ask for the same kinds of facts on different forms.", "Use these bands only: personal information, academic history, activities, and program material. This page does not add another band.", "Worked example, not yours: Malia writes “loʻi Saturdays, 2025–26, team watering lead” in the activities section."] },
      { id: "bullet", title: "One résumé bullet", save: "Save my bullet", prompt: "Write one résumé bullet from a job, a class project, a family responsibility, or this program. Name what you did and one concrete thing.", body: ["A résumé bullet says what you did, with a concrete noun. A list of classes and grades is not the bullet this lesson builds.", "Model, not yours to submit: “Kept the daily count of seedlings and told the mentor when a tray dried out.”"] },
      { id: "ai", title: "Judge a draft", save: "Save my AI note", prompt: "Write four lines: notes you would paste, what a tool might exaggerate, one useful phrase that was already in your notes, and one error or vague line. Do not call a model from this page.", body: ["A tool can turn notes into a first line. It can also invent a job or smooth away the true detail. You compare. You do not submit the tool’s paragraph as your own.", "Model: notes “helped at the fishpond, two hours, pulled algae.” A bad rewrite says “Managed a large restoration staff.” The useful piece is “pulled algae.” The error is the invented staff."] },
    ],
  },
  "04": {
    title: "Personal Statement",
    minutes: "about 60",
    source: "September 2025 instructor plan. The worked example is a fictional fishpond log, not a challenge story to paste.",
    topics: [
      { id: "outline", title: "Six-box outline", save: "Save my outline", prompt: "Fill six boxes from your own experience: hook, thesis, two pieces of evidence, what stays true in the conclusion, and what you will not add as a new idea.", body: ["The essay moves in four ways: attention in the opening, evidence in the middle, a future line and a restated point at the end, and no brand-new claim at the end.", "Evidence is a specific day, not a label such as “a challenging time.”", "The fictional model is a student who learned to keep a fishpond log. Do not paste that story."] },
      { id: "draft", title: "Draft", save: "Save my draft", prompt: "Draft at least 120 words from your outline. Use your own experience.", body: ["Write the scene a reader can picture. Keep the two pieces of evidence you already named.", "If a box is empty, go back and fill that box before you add sentences."] },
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
      { id: "wblo", title: "WBLO", save: "Save my WBLO lines", prompt: "Write two sentences: what WBLO means, and who you are in it.", body: ["WBLO means work-based learning opportunity. In this project you are a student intern. You learn the role by doing site work with a mentor.", "A job with no learning project is not the description this page uses. Pay is not the difference."] },
      { id: "difference", title: "Not the same as a job", save: "Save this difference", prompt: "Name one difference between a job and this internship, using the mentor or the learning project.", body: ["An internship here has a mentor, a project or task, and a way to get feedback.", "A weekend cashier shift with no one assigned to teach the work is the job card. Do not submit that sentence as your answer."] },
      { id: "toolkit", title: "Toolkit", save: "Save this sort", prompt: "Sort these three: “Send a note if you will be late.” “Tell a friend the client’s private request.” “Ask a teammate what the next step is.” Say which are Do and which is Skip.", body: ["Keep client or customer information at the site, be on time, be flexible when the task changes, and do not keep to yourself.", "Keeping to yourself means staying silent and avoiding the team. That one goes in Skip.", "Telling a friend a client’s private request is not a practice this page accepts."] },
      { id: "log", title: "Daily log", save: "Save my log row", prompt: "For a fictional hour of sorting shoreline samples, write what you did, what you learned, and one question.", body: ["You complete a daily log each internship day. Your mentor completes their part.", "Model, not yours: “Checked the water level at the loʻi inlet. Learned the lower patch fills last. Question: which patch do we open first tomorrow?”"] },
      { id: "colors", title: "Three skills", save: "Save my colors", prompt: "Mark each skill green, yellow, or red and give one reason: arrive when the site day starts; ask for the method before inventing one; write the log before you leave.", body: ["Mentors complete an intern assessment at the end. Today the marks are for you. They are not a grade.", "Green means you already do this. Red means you need to improve it. Yellow means you are unsure."] },
    ],
  },
  "07": {
    title: "Ways to Pay for College",
    minutes: "about 55",
    source: "September 2025 instructor plan and recovered lesson summary. This page does not score the staff test.",
    topics: [
      { id: "grant", title: "Grants and loans", save: "Save my two sentences", prompt: "For a fictional student named Pua, write one grant sentence and one loan sentence. Use an award name other than the harbor example. Say who repays.", body: ["A grant is money you apply for and, if you meet the rules, you keep. A loan is money you repay.", "Some loans start charging interest when they are approved. Others start when you are no longer enrolled.", "Model, not yours: “The harbor scholarship is a grant if I meet the grade rule and do not repay it. The bank note I must repay is a loan.”"] },
      { id: "rule", title: "When free money has a rule", save: "Save my rule", prompt: "Write one rule you would check before you count a grant as money you keep.", body: ["Scholarships and grants often have requirements you must keep meeting. If you do not, you may have to pay the money back.", "Model, not yours: “If I drop below half-time, I ask the aid office before I assume the grant stays.”"] },
      { id: "scholarship", title: "One scholarship", save: "Save this scholarship", prompt: "Copy one award name and one requirement from a project scholarship sheet or from studentaid.gov. Use the page’s words.", body: ["A scholarship is money you apply for. You look for awards you qualify for now, or will qualify for by the end of the school year.", "Write the requirement the page states. Do not guess a rule that the page does not print."] },
      { id: "work", title: "Work-study", save: "Save my work-study line", prompt: "Write one sentence that places a tutoring job on campus on the work-study side, and say it is not a grant.", body: ["Work-study is a job, usually on or near campus. Supervisors know you are a student. Hours are often capped. You receive a paycheck.", "The work may or may not match your major. An internship is a different type of experience.", "Model, not yours: “Shelving in the campus library 12 hours a week, with a paycheck, is the work-study side.”"] },
      { id: "check", title: "Check a claim", save: "Save my AI check", prompt: "For one aid question of your own, write three lines: whether a tool cited a real page, where you will verify it, and what you will not decide from the tool alone.", body: ["FAFSA is the Free Application for Federal Student Aid. You apply each year. The plan says you need family tax information and you do not write an essay for FAFSA.", "See whether a tool cites a real source. Verify on a university or government page. Do not decide from the tool alone.", "A tool that says a grant never has a grade rule has not cited a page. Check the official page before you skip a rule."] },
    ],
  },
  "09": {
    title: "Internship Project, Understand My Needs, and Meet My Team",
    minutes: "about 50",
    source: "Lesson 2 student summary, 2025-02-28. The lesson-plan document was not read. This page does not ask for a diagnosis.",
    topics: [
      { id: "questions", title: "Three mentor questions", save: "Save my questions", prompt: "Write three questions you would ask a mentor. Use your own site or a fictional one. Do not copy the tool, count, and end-of-day examples.", body: ["You are a team of one on this page. The questions are still specific.", "Model, not yours: where tools are stored, what to do if a count looks wrong, and when the day ends."] },
      { id: "readiness", title: "Readiness", save: "Save my readiness note", prompt: "Name one public skill you already use and one way you will prepare. A needs line is optional. You may write “I will tell my mentor in private” without stating the need.", body: ["The page does not ask for a diagnosis. You choose what to keep private.", "Readiness is a skill someone can see you practice, plus a next step."] },
      { id: "project", title: "What the final project is for", save: "Save my project line", prompt: "Write one sentence about what the final project is for. If you use the photo prompt, add a two-sentence service idea that is not graded as a single correct business.", body: ["The final project is the work you will be able to explain to your team and at the hōʻike.", "Think Links, on your own: look at three objects from the site and write a two-sentence service idea. There is not one correct business."] },
    ],
  },
  "10": {
    title: "Presentation Content & Formats",
    minutes: "about 45",
    source: "Presentation formats slides, modified 2026-05-12. Spring 2027 timing is May 29 and three minutes per team. Older dates on the slides are not this cohort’s destination.",
    topics: [
      { id: "permission", title: "Permission", save: "Save my permission note", prompt: "Write one note that says the mentor has to approve photos, and that a detail shot must not identify a person.", body: ["A hōʻike shows the work. It is not a place to publish someone’s face without permission.", "The slides mention an older hōʻike site and older dates. Do not treat that address or those dates as the Spring 2027 place to submit files. Staff confirm the live destination."] },
      { id: "shots", title: "Three-minute shot list", save: "Save my shot list", prompt: "Write a six-shot plan: one wide shot of the work, one detail that does not identify a person, the sentence the audience will hear, and the permission note. Use your site or a second fictional site, not the loʻi example.", body: ["Each team has three minutes on May 29.", "Model, not yours: a loʻi weeding day told in three sentences. Use a different site."] },
    ],
  },
  "11": {
    title: "Required Forms",
    minutes: "about 40",
    source: "Forms content on the presentation slides. The internship manual was not read. This page does not name a live submission link.",
    topics: [
      { id: "log", title: "One fictional log row", save: "Save my form notes", prompt: "Write one fictional daily-log row for an hour that is not the weeding example. Include what was done.", body: ["The slides include the daily log, consent, and a forms link. Staff still have to confirm the live form list, dates, and destinations before anyone submits a real file.", "Model, not yours: a weeding hour. Use a different fictional hour."] },
      { id: "consent", title: "Consent", save: "Save my consent line", prompt: "Write one sentence that says who must consent before an identifiable photo is used.", body: ["An identifiable photo needs consent before it is used.", "This page does not assign a deadline or a destination. Ask a staff member for the current list."] },
    ],
  },
  "13": {
    title: "STEM in Native Hawaiian Culture",
    minutes: "about 55",
    source: "Mentoring lesson on STEM in Native Hawaiian culture. Practice uses loʻi kalo. The waʻa examples are models, not your submission.",
    topics: [
      { id: "science", title: "Science", save: "Save my science line", prompt: "Define science in one sentence without copying the wood example. Then name one observation a grower could make about how kalo makes new plants.", body: ["Science is knowledge about the natural world based on facts learned through experiments and observation.", "A claim that cannot be checked, because any result can be made to fit it, is not this kind of knowledge.", "Model, not yours: knowing which wood floats, because someone can test the wood in water."] },
      { id: "technology", title: "Technology", save: "Save my technology line", prompt: "Name the loʻi terrace as a technology in one sentence, and say what problem it solves.", body: ["Technology is a method or tool used to solve a problem. It does not have to be a machine. A terrace, a carving method, or a way of measuring with the hand can be technology.", "Model, not yours: the carving tools and the steps for shaping a hull."] },
      { id: "engineering", title: "Engineering", save: "Save my engineering line", prompt: "For a loʻi, write one sentence for the water-flow structure as engineering. Name what would be tested, such as whether water reaches every plant, and what you would change if it did not.", body: ["Engineering is the application of scientific knowledge to create useful machines or structures. It is the process: design, test, and redesign.", "Technology is the method or tool. Engineering is developing it.", "Model, not yours: attaching the ama, the float, so a waʻa is less likely to capsize."] },
      { id: "math", title: "Mathematics", save: "Save my math line", prompt: "Write one measurement relationship for a loʻi, such as how the space between plants changes how many plants fit.", body: ["Mathematics is the study of numbers, quantities, measurements, and the relationships between them.", "Pointing at a number that happens to be in the scene is not enough.", "Model, not yours: comparing the volume of two hulls."] },
      { id: "sort", title: "Sort four loʻi notes", save: "Save this sort", prompt: "Put each note in science, technology, engineering, or mathematics: growers learn which part of the kalo can grow a new plant; the flooded terrace is the method that holds the water; people change the ʻauwai when a patch downstream stays dry; the count of plants follows the area of the patch and the space between them.", body: ["One practice can use all four words. Use the definitions you saved.", "ʻAuwai means the watercourse that feeds the patch."] },
      { id: "reject", title: "Reject a weak note", save: "Save my rejection", prompt: "Reject one note and name the definition it missed: “The patch has four corners, so this is mathematics,” or “The terrace is science because it is old.”", body: ["A note fails when it uses the wrong definition.", "Four corners is not a measured relationship. Age is not an observation of the natural world."] },
    ],
  },
  "14": {
    title: "STEM Pre-requisite & Course Planning",
    minutes: "about 45",
    source: "Lesson plan dated 2026-01-12. The plan’s objective list skips a number. This page teaches the objectives that were read.",
    topics: [
      { id: "catalog", title: "Catalog and general education", save: "Save my definitions", prompt: "In your own words, say what a catalog is and what general education is.", body: ["A catalog is the list of courses a college offers.", "General education is the shared early coursework.", "Students build a schedule. The college does not hand every class to you already assigned."] },
      { id: "week", title: "Mock week", save: "Save my week", prompt: "Sketch one week with two classes, the hours you already work or practice, and one sentence on why those class times fit. If a class hits work, move the class.", body: ["The model is a Tuesday chemistry block that collides with a job and gets moved. Use your own hours.", "Name the hours you already have before you add a class on top of them."] },
    ],
  },
  "15": {
    title: "STEM Career Development at College",
    minutes: "about 50",
    source: "September 2025 summary. Co-op detail waits on the videos. This page does not guess whether work-study pay changes aid.",
    topics: [
      { id: "qualification", title: "One qualification", save: "Save this qualification", prompt: "From a posting other than the weekend nursery example, copy one qualification in the posting’s words.", body: ["A posting tells you the skills and experience the employer wants. This lesson calls that part the qualifications.", "Pay, hours, and a job title are not the same as a qualification.", "Model, not yours: a nursery posting that says “can lift a tray and has worked with plants.”"] },
      { id: "benefit", title: "Benefit and cost", save: "Save this pair", prompt: "For the posting you chose, write one benefit of working while in school and one schedule cost.", body: ["Working while in college can build readiness, connections, and a place to use what you are learning. It is also hard to schedule.", "It is not required. It does not, by itself, promise a job after graduation.", "Model, not yours: practice talking with customers, and a Saturday shift that hits a lab."] },
      { id: "types", title: "Four types", save: "Save the four names", prompt: "Write the four names: internship, part-time job, federal work-study, and cooperative education (co-op). Next to co-op, write one sentence you heard in the video or read on the instructor’s page. If the video is missing, write “video not available” and do not guess a rule.", body: ["The summary names those four types. The videos are the source of the differences.", "Do not invent what a co-op requires if you have not watched the video or read the linked page."] },
      { id: "aid", title: "Where to check aid", save: "Save my aid check", prompt: "Write the page or office you will check before you decide whether a work-study paycheck changes a financial-aid offer. Use studentaid.gov or the campus aid office.", body: ["Federal work-study is one of the four types.", "This lesson’s sources do not say whether that paycheck changes an aid offer. You do not fill in that rule from memory."] },
    ],
  },
  "16": {
    title: "Campus Student Service Program",
    minutes: "about 40",
    source: "Spring 2026 student summary. Do not copy hours from memory. Read the campus page.",
    topics: [
      { id: "services", title: "Five services", save: "Save my service list", prompt: "Name the five lines a campus sheet needs: a freshman resource, a Native Hawaiian student resource, health-service hours, the disability-service contact, and how to find an academic counselor. Do not invent the hours.", body: ["The job is to tell campus services apart and to know where you would look.", "Eligibility rules belong to each program’s own page. This lesson does not teach a blanket eligibility claim."] },
      { id: "campus", title: "Your campus sheet", save: "Save my campus sheet", prompt: "Pick one UH campus. For each of the five lines, write what the live campus page says, or write “I still need the live page” if you cannot open it. Replace every model line.", body: ["A fictional filled card is only a shape. Every fact has to come from the campus page you opened.", "Do not hard-code hours on this page."] },
    ],
  },
  "17": {
    title: "Early College and Dual Enrollment Program",
    minutes: "about 50",
    source: "September 2025 instructor plan. For this program’s Windward Community College SCI 295V course, public and charter students complete a dual credit application, and private and home school students complete an early admit application.",
    topics: [
      { id: "definition", title: "Dual credit", save: "Save my definition", prompt: "Write what dual credit means without using the chemistry example.", body: ["Dual credit means a Hawaiʻi DOE high school student takes a class that counts toward the high school diploma and toward a UH degree.", "The two programs the handout names for that are Early College and Running Start.", "Model, not yours: “A chemistry class that counts for my diploma and for a UH degree is dual credit.”"] },
      { id: "programs", title: "Three programs", save: "Save my three rows", prompt: "In your own words, make three rows for Early College, Running Start, and Early Admission. For each, say where the class meets and whether high school credit is also earned.", body: ["Early College brings the college class to a public high school. A UH professor may teach it, or a qualified high school teacher may teach the college course. The handout says these classes are free to participating students, and the school decides whether a class is offered.", "Running Start is dual credit on a UH campus in fall, spring, and summer. Students apply. The handout says limited scholarships may be available. It does not say the classes are free at every campus.", "Early Admission is not dual credit. The student earns college credit only."] },
      { id: "form", title: "Which form", save: "Save my form note", prompt: "Write the kind of school in general terms (public, charter, private, or home) and the form you would ask about for this program’s SCI 295V course. If you do not know, write the question instead of a form name.", body: ["Public and charter students who want this program’s Windward Community College SCI 295V course complete a dual credit application.", "Private and home school students complete an early admit application.", "If you are not sure, ask the counselor. Do not guess."] },
      { id: "question", title: "One counselor question", save: "Save my question", prompt: "Write one question you will ask a counselor. Include the program name and the form.", body: ["The question should be specific enough that a counselor can point you to the right form.", "This page does not submit an application."] },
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

