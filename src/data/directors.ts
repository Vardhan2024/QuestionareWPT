import type { Workflow } from "../types/workflow";

export type InsightBlock = {
  id: string;
  label: string;
  text: string;
  /** Company logo key — Amazon, Netflix, Tesla, Google, Microsoft */
  logo?: "amazon" | "netflix" | "tesla" | "google" | "microsoft";
};

export type DirectorProblem = {
  id: string;
  title: string;
  problem: string;
  currentWorking: string;
  /** Narrative explanation of the proposed approach */
  approach: string;
  /** Optional visual pipeline for multi-step solutions */
  flow?: Workflow;
  /** Company / theme cards for research-style responses (e.g. Mitch) */
  insightBlocks?: InsightBlock[];
};

export type SectionKind = "team" | "feature" | "insight";

export type DirectorProfile = {
  id: string;
  name: string;
  initials: string;
  accent: string;
  problems: DirectorProblem[];
  /** Team Q&A, research insight (Mitch), or feature implementation (chatbot) */
  sectionKind?: SectionKind;
  /** Placeholder until their questions are added */
  comingSoon?: boolean;
};

export const directors: DirectorProfile[] = [
  {
    id: "becky",
    name: "Becky",
    initials: "B",
    accent: "#006241",
    problems: [
      {
        id: "becky-1",
        title: "Document due-date tracking",
        problem:
          "The team needs to track documents that are due or overdue, but since the process depends on manually checking a checklist, documents can sometimes be missed or delayed.",
        currentWorking:
          "Currently, documents are tracked using a checklist, and employees must manually remember to review the checklist regularly to follow up on pending or overdue documents.",
        approach:
          "I would build a simple automated document tracking system where employees enter or upload document details along with due dates. The system automatically tracks the dates in the background and sends reminder emails or dashboard alerts before documents become overdue. Employees can also view pending and overdue documents from one dashboard instead of manually checking a checklist every time.",
        flow: {
          type: "linear",
          steps: [
            "Employee enters document & due date",
            "System tracks dates automatically",
            "Reminder emails & dashboard alerts",
            "Pending & overdue dashboard",
          ],
        },
      },
      {
        id: "becky-2",
        title: "Resume screening & shortlisting",
        problem:
          "The hiring process takes time because resumes need to be reviewed manually, and candidates are shortlisted through manual phone screenings.",
        currentWorking:
          "Currently, the team manually reviews resumes, checks candidate skills and experience, then calls candidates individually for initial phone screening and shortlisting.",
        approach:
          "I would build a simple resume screening portal where recruiters can upload resumes directly into the system. The recruiter can first define required skills, experience, education, or keywords for the job role. The system then scans each uploaded resume, matches it against those requirements, and gives a ranking or score based on how closely the resume matches the job criteria. Recruiters can then review only the top-ranked candidates instead of manually checking every resume, which reduces screening time and keeps the process simple and efficient.",
        flow: {
          type: "linear",
          steps: [
            "Define job criteria (skills, experience, keywords)",
            "Upload resumes to portal",
            "System scans & scores each resume",
            "Ranked candidate list",
            "Review top matches only",
          ],
        },
      },
      {
        id: "becky-3",
        title: "Interview scheduling",
        problem:
          "Scheduling interviews takes time because recruiters need to manually contact candidates, wait for responses, and coordinate available timings before confirming appointments.",
        currentWorking:
          "Currently, the team calls or emails candidates manually, waits for their response, and then schedules interviews based on availability.",
        approach:
          "I would build a simple interview scheduling system integrated with email and calendar availability. Recruiters can select available interview slots, and the system automatically sends scheduling links to candidates. Candidates can choose a suitable time directly, and the interview gets added to the calendar automatically with confirmation emails and reminders. This reduces back-and-forth communication and speeds up interview scheduling.",
        flow: {
          type: "linear",
          steps: [
            "Recruiter sets available interview slots",
            "Scheduling link sent to candidate",
            "Candidate picks a time slot",
            "Calendar invite & confirmation emails",
            "Automatic reminders before interview",
          ],
        },
      },
    ],
  },
  {
    id: "milind",
    name: "Milind (Saf Infra)",
    initials: "M",
    accent: "#1e3932",
    problems: [
      {
        id: "milind-1",
        title: "Monthly attendance log",
        problem:
          "Creating the monthly attendance log takes time because attendance data needs to be collected and organized manually every month.",
        currentWorking:
          "Currently, the team manually creates the attendance log even though attendance data is already available in Paylocity.",
        approach:
          "Since the company is already using Paylocity, I would integrate directly with the system and automate attendance log generation instead of creating a separate manual process. The system can automatically pull attendance data every month, generate the attendance report in Excel or PDF format, and send it to the required team members. This would reduce repetitive manual work and improve accuracy.",
        flow: {
          type: "linear",
          steps: [
            "Paylocity attendance data",
            "Automatic monthly data pull",
            "Generate Excel / PDF report",
            "Email report to team",
          ],
        },
      },
      {
        id: "milind-2",
        title: "Safety meeting reminders & attendance",
        problem:
          "Employees sometimes miss or arrive late to safety meetings because reminders and announcements are not always effective.",
        currentWorking:
          "Currently, the company uses Paylocity announcements and manual reminders from supervisors and managers, but attendance tracking and follow-up are not completely reliable.",
        approach:
          "Since the company already uses Paylocity, I would build a simple meeting reminder and attendance tracking system integrated with Paylocity or company calendars. The system can automatically send reminder emails or notifications before the meeting and track attendance after the meeting. Managers can also receive a simple list of employees who missed or joined late, instead of manually following up with everyone. This keeps the process simple, improves accountability, and reduces manual reminders.",
        flow: {
          type: "linear",
          steps: [
            "Paylocity / calendar integration",
            "Automatic pre-meeting reminders",
            "Attendance captured after meeting",
            "Missed / late employee list for managers",
          ],
        },
      },
      {
        id: "milind-3",
        title: "Missed training session list",
        problem:
          "Creating a list of employees who missed training sessions takes time because attendance information needs to be collected and updated manually.",
        currentWorking:
          "Currently, the team manually checks attendance records and creates the missed training list through manual data entry.",
        approach:
          "Since training attendance and meeting tracking are already being monitored, I would extend the same attendance tracking system to training sessions as well. The system can automatically compare the employee attendance list with the training participant list and generate a report of employees who missed the training. Managers can then receive the report automatically without manual data entry or follow-up.",
        flow: {
          type: "linear",
          steps: [
            "Training session attendance recorded",
            "Compare employee list vs participants",
            "Generate missed-training report",
            "Automatic report to managers",
          ],
        },
      },
      {
        id: "milind-4",
        title: "Daily tow motor inspections",
        problem:
          "Tow motor inspections are not being checked consistently every day, and it is difficult to confirm whether inspections were completed on time.",
        currentWorking:
          "Currently, the process depends on paperwork filled out for each tow motor. However, since it is paper-based, there is no reliable way to confirm exactly when the inspection was completed or whether it was missed.",
        approach:
          "I would replace the paper checklist with a simple internal web form or tablet-based inspection page. Employees can select the tow motor number and complete a daily checklist such as brakes, battery, tires, fluid levels, horn, lights, and general safety condition before using the equipment. Once submitted, the system automatically stores the employee name, tow motor ID, inspection status, date, and exact submission time. Managers can then track completed or missed inspections from a dashboard instead of depending on paper records.",
        flow: {
          type: "linear",
          steps: [
            "Select tow motor on web / tablet form",
            "Complete daily safety checklist",
            "Submit with employee ID & timestamp",
            "Manager dashboard: completed / missed",
          ],
        },
      },
      {
        id: "milind-5",
        title: "Work order management & document attachments",
        problem:
          "The current work ordering system does not easily support assigning responsibilities, delegating tasks, or attaching related documents. This makes task tracking and communication difficult.",
        currentWorking:
          "Currently, responsibilities are assigned manually, and employees must separately manage related documents, instructions, or updates outside the work ordering system.",
        approach:
          "I would build a simple centralized work order management portal where managers can create work orders, assign tasks to employees, set due dates, and attach related documents such as PDFs, images, or instructions directly to the task. Employees can receive notifications when tasks are assigned, update task status, and upload completion notes or files if needed. Managers can also track pending, completed, and overdue work orders from one dashboard, making responsibility tracking and communication much easier and more organized.",
        flow: {
          type: "linear",
          steps: [
            "Manager creates work order & assigns task",
            "Attach documents & set due date",
            "Employee notification & status updates",
            "Dashboard: pending / completed / overdue",
          ],
        },
      },
      {
        id: "milind-6",
        title: "Maintenance vs infrastructure work orders",
        problem:
          "Maintenance work orders and infrastructure work orders are not clearly separated, which creates confusion and results in incorrect ticket handling.",
        currentWorking:
          "Currently, the exact limitations of the existing work order system are not fully known, but employees manually review tickets and cancel or delete work orders that are incorrectly categorized as maintenance-related.",
        approach:
          "I would first analyze the current work order system and understand whether customization or integration is possible within the existing platform before building a separate solution. If supported, I would add separate work order categories for Maintenance and Infrastructure along with dedicated workflows for each type. During ticket creation, employees can select the work order category, and the system can automatically assign the request to the correct team. Simple keyword-based validation can also help suggest the correct category before submission. This would reduce manual ticket cleanup, improve task routing, and make the work order process more organized.",
        flow: {
          type: "fork",
          head: ["Analyze current work order system"],
          decision: "Customization possible?",
          paths: [
            {
              label: "Extend existing platform",
              steps: ["Add Maintenance & Infrastructure categories", "Dedicated workflows per type"],
            },
            {
              label: "Separate solution",
              steps: ["Build categorized work order portal"],
            },
          ],
          tail: [
            "Employee selects category at creation",
            "Auto-assign to correct team",
            "Keyword validation before submit",
          ],
        },
      },
    ],
  },
  {
    id: "jayathu",
    name: "Jayathu",
    initials: "J",
    accent: "#00754a",
    problems: [
      {
        id: "jayathu-1",
        title: "Weekly sales report",
        problem:
          "The weekly sales report is currently prepared manually using multiple Excel templates. Whenever forecast numbers or territory assignments change, employees must manually update the sheets and verify the numbers again, which takes time and can lead to errors.",
        currentWorking:
          "Currently, the team is using various Excel templates to reduce manual work and speed up report preparation, but the process still requires manual updates and checking whenever changes happen throughout the year.",
        approach:
          "I would build a simple automated reporting system that pulls sales data directly from P21 or Excel exports into one centralized place and generates the weekly report automatically. Forecast and territory changes can be updated from a small admin page instead of editing multiple Excel files manually. AI can be used only for simple summaries or alerts, making the solution cost-effective, faster, and easier to maintain.",
        flow: {
          type: "linear",
          steps: [
            "P21 / Excel files",
            "Automatic data import",
            "Centralized database",
            "Admin page (forecast & territory updates)",
            "Automatic weekly report generation",
            "AI summary / alerts",
            "Email report to team",
          ],
        },
      },
      {
        id: "jayathu-2",
        title: "Supplier price comparison",
        problem:
          "The team needs to compare new supplier prices with competitor pricing, historical prices, P21 costs, and current price sheets to decide whether product pricing should be updated. Since the data comes from different places, the comparison process is time-consuming and difficult to manage manually.",
        currentWorking:
          "Currently, the team is using Excel sheets and manually compiling data from historical pricing, P21 costs, supplier quotes, and current price sheets to compare and analyze pricing changes.",
        approach:
          "I would create a centralized pricing comparison dashboard that automatically pulls pricing data from P21, supplier files, and historical records into one place. The system can compare old and new prices automatically and highlight major price differences or margin changes. Instead of using heavy AI, I would mainly use automation and simple analytics, while AI can optionally provide quick suggestions like “supplier price increased by 15%, consider updating customer pricing.” This would reduce manual comparison work and speed up pricing decisions.",
        flow: {
          type: "linear",
          steps: [
            "Supplier files / P21 / historical pricing",
            "Automatic data import",
            "Centralized pricing database",
            "Pricing comparison dashboard",
            "Price difference & margin analysis",
            "Suggested pricing updates",
          ],
        },
      },
      {
        id: "jayathu-3",
        title: "Purchase order vs proforma invoice",
        problem:
          "The team needs to compare the Proforma Invoice (PI) received from the supplier with the original Purchase Order (PO). Sometimes price differences or quantity mismatches are missed, which later requires requesting credit notes from suppliers.",
        currentWorking:
          "Currently, this comparison is done manually by employees. The user checks the PO and PI line by line, which depends heavily on human attention and can sometimes result in errors being noticed too late.",
        approach:
          "If both the PO and PI follow a consistent format, I would use a simple automation-based comparison system. The system can automatically read both files, compare prices, quantities, and taxes line by line, and highlight mismatches instantly before approval. This would be faster, cheaper, and easier to maintain than using AI.\n\nIf supplier formats are different or scanned PDFs are used, then I would add light AI/OCR support to extract the data automatically from different document layouts. After extraction, the comparison can still be handled using simple validation rules.",
        flow: {
          type: "fork",
          head: ["PO & PI documents received"],
          decision: "Consistent PO & PI format?",
          paths: [
            {
              label: "Yes — consistent format",
              steps: [
                "Automatically read both files",
                "Compare prices, quantities & taxes line by line",
              ],
            },
            {
              label: "Different format or scanned PDF",
              steps: [
                "OCR / light AI extracts data from each layout",
                "Apply simple validation rules to compared data",
              ],
            },
          ],
          tail: [
            "Highlight mismatches instantly before approval",
            "Employee approves or requests correction",
          ],
        },
      },
      {
        id: "jayathu-4",
        title: "Order entry accuracy",
        problem:
          "During order entry, employees sometimes select the wrong shipping method or wrong product because customers use their own part numbers instead of internal part numbers. This can lead to billing issues, customer credits, or incorrect products being shipped.",
        currentWorking:
          "Currently, employees manually read customer emails and attachments, then enter the order details into P21. Most mistakes are identified later by the shipping team, sales team, or customer after the Order Acknowledgment is sent.",
        approach:
          "I would build a smart order entry assistant connected to Outlook and P21. The system can automatically read customer emails and extract order details from attachments. For existing customers, the system can use saved part number mappings and previous order history to suggest the correct internal product automatically. For new customers, the system can search product descriptions or keywords and suggest the closest matching products for employee review before submission. The system can also validate the shipping method based on customer history and shipping rules, showing a warning if something looks unusual. This keeps employees in control while reducing manual mistakes and improving order accuracy.",
        flow: {
          type: "fork",
          head: [
            "Outlook & P21 connected",
            "Read customer email & attachments",
            "Extract order details automatically",
          ],
          decision: "Existing customer?",
          paths: [
            {
              label: "Returning customer",
              steps: [
                "Use saved part number mappings",
                "Reference previous order history",
                "Suggest correct internal product",
              ],
            },
            {
              label: "New customer",
              steps: [
                "Search product descriptions & keywords",
                "Suggest closest matching products",
              ],
            },
          ],
          tail: [
            "Employee reviews suggestions before submission",
            "Validate shipping method (history & rules)",
            "Warn if shipping looks unusual",
            "Submit approved order to P21",
          ],
        },
      },
      {
        id: "jayathu-5",
        title: "Customer sales trend analysis",
        problem:
          "The team needs to analyze customer sales trends by product group and item throughout the year to make better buying decisions. Since trends keep changing, it becomes difficult and time-consuming to track everything manually.",
        currentWorking:
          "Currently, the team is using SSRS reports and Excel sheets to analyze sales trends and make buying decisions. This process takes a lot of time and the reports are not dynamic or real-time.",
        approach:
          "I would first build a centralized dashboard connected to P21 and historical sales data. The system would continuously track product sales, customer buying patterns, seasonal demand, and fast-moving and slow-moving items. On top of that, I would use a simple Machine Learning forecasting model to predict future demand based on historical sales trends, seasonal behavior, and customer purchase patterns. The goal is not to fully automate buying decisions, but to help the purchasing team make faster and smarter decisions using real-time insights and demand predictions.",
        flow: {
          type: "linear",
          steps: [
            "P21 & historical sales data",
            "Automatic data collection",
            "Centralized trend dashboard",
            "Machine learning demand prediction",
            "Buying recommendations & alerts",
          ],
        },
      },
    ],
  },
  {
    id: "milind-qc",
    name: "Milind (QC)",
    initials: "MQ",
    accent: "#3d5a52",
    problems: [
      {
        id: "milind-qc-1",
        title: "SF roll test results & reporting",
        problem:
          "After testing SF rolls, the test data is stored in different folders and the results are not easily printable. This creates extra manual work and makes result sharing inefficient.",
        currentWorking:
          "Currently, employees manually write the test results on paper, scan the documents, and send them to the appropriate individuals. This process is time-consuming and difficult to manage.",
        approach:
          "I would build a centralized test result management system where SF roll test data can be uploaded or captured directly into one system instead of storing files in multiple folders. The system can automatically generate a printable report in PDF format with all required test details, timestamps, and operator information. Employees can then directly print, download, or email the report to the required individuals without manually writing and scanning paperwork. This would simplify record management, improve accuracy, and reduce manual administrative work.",
        flow: {
          type: "linear",
          steps: [
            "Upload or capture SF roll test data",
            "Centralized test result storage",
            "Auto-generate printable PDF report",
            "Print, download, or email to recipients",
          ],
        },
      },
      {
        id: "milind-qc-2",
        title: "Bulk QC Hold disposition updates",
        problem:
          "The disposition for each item in QC Hold needs to be entered separately into P21, which creates repetitive manual work and increases the chance of data entry errors.",
        currentWorking:
          "Currently, employees manually update the disposition of every QC Hold item individually in P21, even when multiple items share the same disposition or action.",
        approach:
          "I would build a bulk QC disposition update tool integrated with P21. Employees can select multiple QC Hold items at once and apply the same disposition, comments, or action to all selected records together instead of updating each item separately. The system can also provide filters such as item type, batch, supplier, or QC status to simplify selection. This would reduce repetitive data entry, speed up processing, and improve consistency while still allowing manual updates for unique cases when needed.",
        flow: {
          type: "linear",
          steps: [
            "View QC Hold items from P21",
            "Filter by item type, batch, supplier, or status",
            "Select multiple items with same disposition",
            "Apply bulk disposition, comments & action",
            "Sync updates to P21",
          ],
        },
      },
      {
        id: "milind-qc-3",
        title: "RMA to DIT/LIT form integration",
        problem:
          "Employees need to enter the same information multiple times for DIT and LIT forms, which creates duplicate work and increases the chance of errors.",
        currentWorking:
          "Currently, employees manually transfer information from the RMA form into the DIT/LIT form by re-entering the same data again.",
        approach:
          "I would integrate the RMA and DIT/LIT process so the system can automatically generate the DIT/LIT form using the information already entered in the RMA form. When the employee selects an RMA record, the related fields such as customer details, item information, quantities, and issue descriptions can automatically populate into the DIT/LIT form. Employees would only need to review or update any additional fields before submission. This would reduce duplicate data entry, improve accuracy, and save time.",
        flow: {
          type: "linear",
          steps: [
            "RMA form completed in system",
            "Select RMA record for DIT/LIT",
            "Auto-populate customer, item, quantity & issue fields",
            "Employee reviews & submits DIT/LIT form",
          ],
        },
      },
      {
        id: "milind-qc-4",
        title: "ISO document master list sync",
        problem:
          "When changes are made to ISO controlled documents, the Document Master List is sometimes not updated, which can lead to outdated records and tracking issues.",
        currentWorking:
          "Currently, employees manually update the Document Master List whenever changes are made to ISO controlled documents.",
        approach:
          "I would build a centralized document management system where ISO controlled documents and the Document Master List are connected. Whenever a document is updated, approved, or revised, the system can automatically update related fields in the Document Master List such as revision number, modified date, document owner, and status. This removes dependency on manual updates, improves accuracy, and helps maintain proper document control compliance.",
        flow: {
          type: "linear",
          steps: [
            "ISO controlled document updated or approved",
            "System links document to master list",
            "Auto-update revision, date, owner & status",
            "Document control compliance maintained",
          ],
        },
      },
      {
        id: "milind-qc-5",
        title: "MRM quarterly update portal",
        problem:
          "Quarterly updates for MRM are manually entered into agendas and meeting minutes, and employees must manually decide which category each update belongs to.",
        currentWorking:
          "Currently, employees manually review updates, determine the correct category, and enter the information into the MRM agenda and minutes documents.",
        approach:
          "I would build a centralized MRM update portal where employees can submit quarterly updates through a structured form instead of manually editing documents. The system can automatically organize updates into predefined categories such as Quality, Safety, Operations, Customer Issues, or Compliance based on selected options or simple keyword matching. The categorized updates can then automatically populate the MRM agenda and meeting minutes template. This would reduce manual document preparation, improve consistency, and make quarterly reporting easier to manage.",
        flow: {
          type: "linear",
          steps: [
            "Submit quarterly update via structured form",
            "Auto-categorize (Quality, Safety, Operations, etc.)",
            "Populate MRM agenda template",
            "Populate meeting minutes template",
          ],
        },
      },
    ],
  },
  {
    id: "ravi",
    name: "Ravi",
    initials: "R",
    accent: "#2b5148",
    problems: [
      {
        id: "ravi-1",
        title: "Software development lifecycle",
        problem:
          "Development consume significant time because many features, validations, testing scenarios, and debugging activities are handled manually. Even for repetitive or standard functionalities, developers often need to build components from scratch, review large codebases manually, and spend additional effort on testing and issue resolution.",
        currentWorking:
          "Traditionally, development relies heavily on manual coding, code reviews, debugging, testing, and documentation. Each stage requires developer involvement, coordination between teams, and repeated validation to ensure quality and security.",
        approach:
          "AI can significantly accelerate the software development lifecycle by assisting in code generation, debugging, testing, documentation, and issue analysis. Instead of developing every component from scratch, developers can use AI-assisted workflows to generate baseline implementations, reusable patterns, and automated test cases more efficiently.\n\nAlthough AI-generated code may initially require optimization and validation, properly guided prompts and developer review can help produce production-ready solutions faster. This reduces repetitive manual effort and allows developers to focus more on architecture, business logic, performance optimization, and final validation rather than routine implementation tasks.\n\nAI-assisted testing and troubleshooting can also reduce resolution time by identifying errors, suggesting fixes, and improving development efficiency across the overall application lifecycle.",
      },
      {
        id: "ravi-2",
        title: "IT troubleshooting",
        problem:
          "IT troubleshooting is taking longer because most issues are being diagnosed and resolved manually by the IT team.",
        currentWorking:
          "Currently, troubleshooting is handled manually by checking systems, reviewing logs, searching documentation, and resolving issues one by one.",
        approach:
          "I would build an internal AI-assisted IT support system focused on company-specific tools such as Microsoft services, Epicor Prophet 21, network issues, and common internal applications. Employees can enter issues through a support portal or chatbot, and the system can search troubleshooting documents, previous tickets, knowledge base articles, and system-specific solutions to suggest possible fixes instantly. Instead of replacing IT staff, the AI system would act as a first-level support assistant to reduce troubleshooting time, improve response speed, and help IT teams focus on more critical issues.",
      },
    ],
  },
  {
    id: "mitch",
    name: "Mitch",
    initials: "M",
    accent: "#cba258",
    sectionKind: "insight",
    problems: [
      {
        id: "mitch-1",
        title: "How top companies are using AI in real-world business operations",
        problem:
          "How are top companies using AI in real-world business operations?",
        currentWorking: "",
        approach: "",
        insightBlocks: [
          {
            id: "thesis",
            label: "Opening perspective",
            text: "Today, top companies are using AI not just for technology innovation, but mainly to make employees' work easier, faster, and more productive.",
          },
          {
            id: "amazon",
            label: "Amazon",
            logo: "amazon",
            text: "For example, in Amazon, AI helps employees manage inventory, predict customer demand, and optimize delivery systems. In warehouses, AI-powered robots assist workers in moving products quickly, which reduces manual effort and improves efficiency.",
          },
          {
            id: "netflix",
            label: "Netflix",
            logo: "netflix",
            text: "In Netflix, AI studies customer viewing behavior and recommends personalized content. Employees use this data to understand audience interests and decide what type of movies or shows should be produced next.",
          },
          {
            id: "tesla",
            label: "Tesla",
            logo: "tesla",
            text: "Tesla uses AI for self-driving technology and smart manufacturing. Engineers use AI to analyze real-time driving data and continuously improve vehicle performance, while factory workers use AI-based automation systems to speed up production with better accuracy.",
          },
          {
            id: "google",
            label: "Google",
            logo: "google",
            text: "In Google, AI is used in products like Search, Gmail, and YouTube. Employees use AI tools for data analysis, software testing, spam detection, and improving user experience. This helps teams solve problems faster and work more efficiently.",
          },
          {
            id: "microsoft",
            label: "Microsoft",
            logo: "microsoft",
            text: "Microsoft uses AI through Microsoft Copilot, where employees can generate reports, summarize meetings, write emails, and even get coding assistance. This reduces repetitive work and saves a lot of time.",
          },
          {
            id: "summary",
            label: "In summary",
            text: "Overall, AI in top companies works by collecting data, learning patterns using machine learning, and helping employees make smarter decisions. Instead of replacing employees, AI is mainly helping them become more productive, accurate, and innovative in their daily work.",
          },
        ],
      },
    ],
  },
  {
    id: "chatbot",
    name: "Chatbot (Phase 2)",
    initials: "AI",
    accent: "#1e003e",
    sectionKind: "feature",
    problems: [
      {
        id: "chatbot-phase2",
        title: "Secure P21 pricing & inventory in chat",
        problem:
          "Currently, the chatbot Phase 1 only supports publicly available information. Phase 2 requires secure access to customer-specific pricing and inventory data from Prophet P21 while maintaining authentication and access control.",
        currentWorking: "",
        approach:
          "I would implement a hybrid AI chatbot architecture using a Knowledge Base first approach, followed by secure validation and controlled database access only when required.\n\nFor general questions, the chatbot first searches the knowledge base. If a matching answer is found, the chatbot sends the KB content and user question to AI (Gemini/Botpress) to generate a more natural response for the customer.\n\nIf the question requires customer-specific information such as pricing or inventory, the chatbot asks the user to authenticate using Customer ID, Email, and Password. The credentials are sent securely to backend authentication APIs instead of storing them inside AI. The backend validates the customer against P21 and creates a temporary verified session.\n\nOnce authenticated, the chatbot receives only the verified customer session information such as:\n• customer ID\n• assigned price library\n• session token\n• access permissions\n\nThe AI never gets direct unrestricted database access. Instead, the backend sends only:\n• validated customer ID\n• allowed database schema\n• user question\nto AI for controlled SQL generation. The generated SQL is validated by backend business rules before execution on the database. After retrieving the database result, the result is sent back to AI to generate a clean, user-friendly response.\n\nThis architecture keeps:\n• authentication secure\n• P21 protected\n• business logic centralized\n• AI usage controlled\n• chatbot responses more natural\n• system scalable and maintainable\n\nIt also clearly separates:\n• chatbot UI\n• backend APIs\n• AI processing\n• authentication\n• database access\nwhich makes future enhancements easier and more secure.",
        flow: {
          type: "fork",
          head: ["User question", "Knowledge base search"],
          decision: "Answer found in knowledge base?",
          paths: [
            {
              label: "Yes — KB match",
              steps: [
                "KB content + question sent to AI (Gemini / Botpress)",
                "AI generates natural customer-facing response",
              ],
            },
            {
              label: "No — customer-specific data needed",
              steps: [
                "Customer login (Customer ID, email, password)",
                "Credentials sent to backend authentication API",
                "Backend validates customer against P21.",
                "Temporary verified session (token + permissions)",
                "Backend passes customer ID, price library, session token",
                "Validated customer ID + allowed schema + question sent to AI",
                "AI generates controlled SQL",
                "Backend validates SQL against business rules",
                "Execute query on database",
                "Database result sent to AI for final response",
              ],
            },
          ],
          tail: ["Return response to customer"],
        },
      },
    ],
  },
];

export const totalQuestionCount = directors.reduce((n, d) => n + d.problems.length, 0);

export function getGlobalQuestionPosition(directorId: string, questionIndex: number): number {
  let offset = 0;
  for (const d of directors) {
    if (d.id === directorId) return offset + questionIndex + 1;
    offset += d.problems.length;
  }
  return 1;
}

/** Two-step story for “What this proposal covers” */
export const proposalCoverageFlow = [
  {
    value: String(totalQuestionCount),
    label: "Workflows raised",
    sub: "Real questions from your team's day-to-day work",
  },
  {
    value: String(totalQuestionCount),
    label: "Mapped & automated",
    sub: "A clear path forward for every workflow",
  },
];
