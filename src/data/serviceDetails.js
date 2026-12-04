export const serviceDetails = {
  'mobile-app-development': {
    pageHeading: 'Mobile app development',
    metaDescription: 'Build useful iOS and Android applications with Galactic TechWorks. Plan customer apps, business tools and connected mobile experiences around your users.',
    summary: 'An app should make a specific task easier. We help turn that task into an iOS or Android experience that feels clear, works with your systems, and fits the people using it.',
    brief: ['Who will use the app?', 'Which tasks need to work on mobile?', 'What systems does it need to connect to?'],
    scenarios: [
      { title: 'Customer-facing applications', text: 'Give customers a clear way to browse information, manage their account, make requests or follow the progress of a service. Start with the tasks they repeat most often and keep the path to completion short.' },
      { title: 'Tools for teams on the move', text: 'Bring everyday work to a phone or tablet: collecting information, updating records and checking the details needed away from a desk. Plan device permissions, connectivity and access around the working environment.' },
      { title: 'Connected mobile experiences', text: 'Connect the app to existing APIs, account systems and business software. Map the information each screen needs and decide how loading, errors and interrupted connections should be handled.' },
    ],
    approach: [
      { title: 'Define the useful first version', text: 'Agree on the audience, platform requirements and essential user journeys before expanding the feature list.' },
      { title: 'Design around real tasks', text: 'Work through screen flows, readable interfaces and practical interactions, including the less visible error and empty states.' },
      { title: 'Build, test and prepare for release', text: 'Check the experience on relevant devices and plan the release, feedback and improvements that follow.' },
    ],
    questions: [
      { question: 'Should we launch on both iOS and Android?', answer: 'That depends on your audience, budget and the devices they use. We start with those constraints and choose a platform plan rather than assuming every project needs both on day one.' },
      { question: 'Can an app connect to software we already use?', answer: 'Often, yes. The starting point is reviewing the available APIs, authentication and data access. Those details determine what can be connected and what additional work is needed.' },
    ],
  },
  'web-development': {
    pageHeading: 'Web development',
    metaDescription: 'Galactic TechWorks develops business websites and web applications with clear interfaces, responsive layouts and integrations shaped around your needs.',
    summary: 'A website should explain your business clearly. A web application should make the next task straightforward. We build both around the people, content and workflows they need to support.',
    brief: ['What should visitors understand or do?', 'Who will manage the content?', 'Which tools or accounts need to connect?'],
    scenarios: [
      { title: 'Business and product websites', text: 'Present your services, products and company information with a clear page structure. Give visitors useful answers, readable content and a direct route to making an enquiry.' },
      { title: 'Web applications and portals', text: 'Build interfaces for tasks such as accessing information, submitting requests and managing records. Shape navigation, forms and account permissions around the roles using the application.' },
      { title: 'Connected business experiences', text: 'Bring existing systems into a useful browser interface. Plan API connections, loading states and validation so people can understand what is happening when information moves between tools.' },
    ],
    approach: [
      { title: 'Plan content and journeys', text: 'Map the pages, information and actions that matter. Decide what should be publicly accessible and what needs an account.' },
      { title: 'Make the interface work everywhere', text: 'Design for smaller screens, keyboard access and readable layouts, with performance considered from the start.' },
      { title: 'Prepare for everyday operation', text: 'Test important journeys and agree on hosting, content updates and how the site will be maintained after launch.' },
    ],
    questions: [
      { question: 'Do we need a website or a web application?', answer: 'A website usually focuses on information and enquiries. An application supports ongoing tasks, data or accounts. Some projects need both; defining the main visitor journeys helps determine the right structure.' },
      { question: 'Can we improve an existing website?', answer: 'Yes. Reviewing its content, current technology, navigation and performance helps identify whether focused improvements or a larger rebuild would be more practical.' },
    ],
  },
  'custom-software-development': {
    pageHeading: 'Custom software development',
    metaDescription: 'Build custom business software with Galactic TechWorks. Connect workflows, manage information and create tools shaped around how your team operates.',
    summary: 'When your process does not fit an off-the-shelf tool, custom software can close the gap. We start with how the work gets done and shape the system around the people doing it.',
    brief: ['Which process is causing friction?', 'Where does the information live today?', 'Who needs access, and to what?'],
    scenarios: [
      { title: 'Internal business tools', text: 'Replace fragmented steps with a focused interface for the work your team repeats. Bring requests, records and progress into a structure that matches your process.' },
      { title: 'Workflow and system integrations', text: 'Connect business tools so information can move between them with fewer manual handoffs. Define the source of truth, validation rules and what should happen when a connection fails.' },
      { title: 'Platforms built around your operations', text: 'Organize the information and roles behind your service into a usable platform. Consider permissions, change history and reporting alongside the main features rather than adding them later.' },
    ],
    approach: [
      { title: 'Understand the current process', text: 'Work through the people, tools, exceptions and decisions involved. Identify the specific problem a new system should solve.' },
      { title: 'Build around the essential workflow', text: 'Start with a practical scope and clear acceptance criteria. Review working features against the day-to-day tasks they support.' },
      { title: 'Plan the handover', text: 'Prepare for data migration, user feedback and ongoing operation so the transition is considered alongside development.' },
    ],
    questions: [
      { question: 'When is custom software a sensible choice?', answer: 'It is worth considering when a critical workflow needs capabilities that existing tools cannot reasonably provide. We first look at the process and integration options so the decision reflects the actual problem.' },
      { question: 'Can a project be delivered in stages?', answer: 'Yes. Separating an essential first workflow from later improvements makes it easier to review assumptions and learn from the people using the software.' },
    ],
  },
  'ai-integration-automation': {
    pageHeading: 'AI integration and automation',
    metaDescription: 'Bring practical AI into your business with Galactic TechWorks: document search, AI assistants and workflow automation connected to your existing tools.',
    summary: 'AI is useful when it helps someone complete a real task. We focus on assistants, document search and automation that connect to your existing information and workflows, with clear boundaries and review points.',
    brief: ['Which task should AI help with?', 'What information is it allowed to use?', 'Where should a person review the result?'],
    scenarios: [
      { title: 'Assistants for specific tasks', text: 'Help users find information, draft a response or work through a defined process. Keep the assistant focused on a clear role, with a straightforward way to review its output or hand the task to a person.' },
      { title: 'Search across your documents', text: 'Make relevant information easier to find in your own material. Plan how documents are prepared, which users can access them and how answers can point back to supporting sources.' },
      { title: 'Automation connected to your tools', text: 'Use AI to help classify incoming information, summarize content or prepare the next step in a workflow. Set approval boundaries for actions that change records or communicate with customers.' },
    ],
    approach: [
      { title: 'Choose a bounded use case', text: 'Start with a specific task and decide how to assess whether AI is helping. Review data access and operational constraints before selecting tools.' },
      { title: 'Connect and evaluate', text: 'Integrate the relevant information and test representative examples, including incomplete documents and questions the system should not answer.' },
      { title: 'Make review part of the workflow', text: 'Consider source references, human approval and feedback so users can judge the output and handle mistakes.' },
    ],
    questions: [
      { question: 'Can AI work with our own documents?', answer: 'Yes, when the documents can be accessed and prepared appropriately. Access permissions, document quality, source references and how updates are handled all need to be part of the design.' },
      { question: 'Will AI replace the entire process?', answer: 'That is not the starting assumption. Many useful projects assist a person or automate a limited step, while keeping review and important decisions with your team.' },
    ],
  },
  'it-services': {
    pageHeading: 'IT services and technology support',
    metaDescription: 'Galactic TechWorks provides practical IT services and technology support to help businesses maintain their tools, resolve issues and plan improvements.',
    summary: 'Day-to-day technology should support your work. We help businesses review their setup, address practical issues and make considered improvements to the tools they depend on.',
    brief: ['Which systems does your team rely on?', 'What is currently getting in the way?', 'What needs to change as the business grows?'],
    scenarios: [
      { title: 'Everyday technology support', text: 'Work through issues affecting the software and tools your team uses. Identify the symptoms, check the relevant setup and agree on practical next steps rather than applying changes without context.' },
      { title: 'System and workflow reviews', text: 'Understand where disconnected tools or unclear processes are adding effort. Review how information is stored, shared and accessed before deciding whether configuration, integration or new software is needed.' },
      { title: 'Planning technology improvements', text: 'Turn a list of recurring problems into a manageable improvement plan. Consider the impact on users, existing systems and the time needed to make a change.' },
    ],
    approach: [
      { title: 'Understand the setup', text: 'Review the systems involved, how the team uses them and the issue that needs attention.' },
      { title: 'Agree on a practical scope', text: 'Clarify the work, access requirements and impact before making changes to the tools your business relies on.' },
      { title: 'Document the outcome', text: 'Record useful changes and recommendations so the next step is clear and the same issue is easier to recognize.' },
    ],
    questions: [
      { question: 'Can you review our existing tools first?', answer: 'Yes. Understanding the current setup is a useful first step, especially when the problem involves several systems or recurring manual work.' },
      { question: 'How do we discuss support requirements?', answer: 'Send a short description of the tools involved, the issue and its effect on your team. We can then discuss the scope and access needed to assess it.' },
    ],
  },
};
