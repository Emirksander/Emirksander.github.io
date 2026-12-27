const skills = [
  {
    group: 'Languages I write code in',
    items: 'Java, JavaScript, TypeScript, C and SQL',
  },
  {
    group: 'Web development tools I use',
    items: 'React, Node.js, HTML5, CSS3, Bootstrap, jQuery and Tailwind CSS',
  },
  {
    group: 'Tools and platforms I work on',
    items: 'Git and GitHub, Linux with Ubuntu, VS Code, Figma and JavaFX',
  },
  {
    group: 'What I am learning next',
    items: 'Spring Boot, PostgreSQL, Docker and Python for machine learning',
  },
]

const facts = [
  {
    label: 'Currently studying',
    value: 'Computer science at the University of Nyíregyháza in Hungary',
  },
  {
    label: 'Graduating in',
    value: 'June 2027, with availability to start work in July 2027',
  },
  {
    label: 'Originally from',
    value: 'São Tomé and Príncipe, now living in Nyíregyháza',
  },
  {
    label: 'Looking for',
    value: 'A graduate software role, with willingness to relocate',
  },
]

const projects = [
  {
    name: 'EduNexus',
    context: 'This is my bachelor thesis project and it is currently in progress.',
    description:
      'EduNexus is a classroom web application for teachers and students. It brings classes, assignments and course materials into one place, with a React front end and a Node.js back end.',
    builtWith:
      'Built with React, Node.js, JavaScript and SQL, using a REST API between the front end and the back end.',
  },
  {
    name: 'File Manager',
    context: 'This was built for my GUI Programming coursework at university.',
    description:
      'File Manager is a desktop tool that shows where disk space is being used. A folder tree stays in sync with size charts while recursive scanning runs in the background with live progress, pause and cancel controls, and file operations that ask for confirmation before anything is deleted.',
    builtWith:
      'Built with Java and JavaFX, using FXML for the interface, CSS for styling and background threads so the window never freezes during a scan.',
  },
]

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/95">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="text-lg font-semibold tracking-tight">
            Emirksander Monteiro
          </a>
          <div className="flex flex-wrap items-center gap-7 text-[15px]">
            <a className="text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline" href="#projects">
              Projects
            </a>
            <a className="text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline" href="#skills">
              Skills
            </a>
            <a className="text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline" href="#about">
              About
            </a>
            <a
              className="text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline"
              href="https://github.com/Emirksander"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="bg-blue-700 px-4 py-2 font-medium text-white hover:bg-neutral-900"
              href="/Emirksander-Monteiro-CV.pdf"
              download
            >
              Download my CV
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 sm:pt-28">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="text-5xl font-semibold leading-[1.04] tracking-tight sm:text-7xl">
                I build <span className="text-blue-700">practical software</span> for real
                users.
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-neutral-700">
                My name is Emirksander Monteiro and I am a final year computer science student
                in Hungary. My thesis project is EduNexus, a classroom web application built
                with React and Node.js, and I am preparing for graduate software roles that
                start in July 2027.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="bg-neutral-900 px-7 py-3.5 font-medium text-white hover:bg-blue-700"
                >
                  Read about my projects
                </a>
                <a
                  href="https://github.com/Emirksander"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-neutral-300 px-7 py-3.5 font-medium hover:border-neutral-900"
                >
                  Visit my GitHub profile
                </a>
              </div>
            </div>

            <dl className="lg:col-span-4 lg:pt-3">
              {facts.map((fact) => (
                <div key={fact.label} className="border-t border-neutral-200 py-5 first:border-t-2 first:border-neutral-900">
                  <dt className="text-sm font-medium text-blue-700">{fact.label}</dt>
                  <dd className="mt-1.5 leading-relaxed text-neutral-800">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
          <div className="border-t-2 border-neutral-900 pt-10">
            <h2 className="text-4xl font-semibold tracking-tight">Projects I have built</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-700">
              These are the two projects that best represent my work so far. I would rather show
              a small number of honest projects than a long list of unfinished experiments.
            </p>
          </div>

          <div className="mt-10">
            {projects.map((project) => (
              <article
                key={project.name}
                className="grid gap-5 border-t border-neutral-200 py-12 hover:bg-neutral-50 sm:grid-cols-12 sm:gap-10"
              >
                <div className="sm:col-span-4">
                  <h3 className="text-3xl font-semibold tracking-tight">{project.name}</h3>
                  <p className="mt-3 leading-relaxed text-blue-700">{project.context}</p>
                </div>
                <div className="sm:col-span-8">
                  <p className="text-lg leading-relaxed text-neutral-800">{project.description}</p>
                  <p className="mt-5 leading-relaxed text-neutral-600">{project.builtWith}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
          <div className="border-t-2 border-neutral-900 pt-10">
            <h2 className="text-4xl font-semibold tracking-tight">What I can work with</h2>
          </div>
          <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.group} className="border-t border-neutral-200 py-7">
                <dt className="text-lg font-medium">{skill.group}</dt>
                <dd className="mt-2 leading-relaxed text-neutral-700">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
          <div className="border-t-2 border-neutral-900 pt-10">
            <h2 className="text-4xl font-semibold tracking-tight">About me and my education</h2>
          </div>
          <div className="mt-10 grid gap-12 text-lg leading-relaxed text-neutral-800 md:grid-cols-2">
            <div className="space-y-6">
              <p>
                I study computer science in English at the University of Nyíregyháza on a
                Stipendium Hungaricum scholarship. The subjects where I have done best so far
                are mobile application development, computer graphics and Linux, and my thesis
                work has given me the most experience with building a complete web application
                from the database to the interface.
              </p>
              <p>
                Before university I spent a summer working in customer service in Guarda,
                Portugal. That job taught me to communicate clearly and stay organised when
                things get busy, and I bring the same habits to working in a development team.
              </p>
            </div>
            <div className="space-y-6">
              <p>
                I speak Portuguese as my native language and English at B2 level. I have also
                studied Hungarian while living here, and I am comfortable learning another
                language if a role or a master programme requires it.
              </p>
              <p>
                During 2027 I plan to build a Java backend service with Spring Boot, proper
                tests and a real deployment, followed by a Python machine learning project
                connected to EduNexus. Both will appear on this page when they are finished
                and documented.
              </p>
              <p>
                <span className="font-medium text-neutral-900">Education.</span> Bachelor of
                Science in Computer Science at the University of Nyíregyháza in Hungary, from
                2024 to June 2027, funded by the Stipendium Hungaricum scholarship.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-neutral-950 text-white">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              I graduate in June 2027 and I can start work in July, so please get in touch if
              your team is hiring.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">
              I am most interested in graduate software roles and backend leaning teams where
              Java, web development and a willingness to relocate are useful.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="mailto:monteiroemirksander@gmail.com"
                className="bg-white px-7 py-3.5 font-medium text-neutral-950 hover:bg-blue-700 hover:text-white"
              >
                Write to monteiroemirksander@gmail.com
              </a>
              <a
                href="/Emirksander-Monteiro-CV.pdf"
                download
                className="border border-neutral-600 px-7 py-3.5 font-medium text-white hover:border-white"
              >
                Download my CV as a PDF
              </a>
              <a
                href="https://github.com/Emirksander"
                target="_blank"
                rel="noreferrer"
                className="border border-neutral-600 px-7 py-3.5 font-medium text-white hover:border-white"
              >
                See my work on GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-6 text-sm text-neutral-600">
          <p>Copyright {new Date().getFullYear()} Emirksander Monteiro</p>
          <p>
            Find me on{' '}
            <a
              className="font-medium text-blue-700 underline underline-offset-4"
              href="https://github.com/Emirksander"
              target="_blank"
              rel="noreferrer"
            >
              github.com/Emirksander
            </a>
          </p>
          <p>This website was built with React, TypeScript and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}
