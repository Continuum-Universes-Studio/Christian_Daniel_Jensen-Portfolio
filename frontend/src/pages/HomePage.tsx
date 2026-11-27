export default function HomePage() {
  return (
    <main id="top">
      <section className="hero-universe">
        <div className="heaven-quote">
          <p className="heaven-label">From the Continuum</p>
          <blockquote>
            “Not all stories are meant to be scientific or realistic. Many are meant to be grand-scale
            fantasies, flavored and seasoned with science and reality.”
          </blockquote>
          <cite>— Christian Daniel Jensen</cite>
          <p className="heaven-sub">Man of Many Hats</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View projects →
            </a>
            <a className="btn btn-secondary" href="#contact">
              Contact
            </a>
          </div>
        </div>

        <div className="solar-stage">
          <div className="solar-system" aria-label="Christian Daniel Jensen among the heavens">
            <div className="sun-wrap">
              <div className="sun-corona" aria-hidden="true" />
              <div className="sun-flare sun-flare-a" aria-hidden="true" />
              <div className="sun-flare sun-flare-b" aria-hidden="true" />
              <div className="sun-star" role="img" aria-label="Christian Daniel Jensen — a presence among the heavens" />
              <div className="sun-heat" aria-hidden="true" />
              <div className="sun-sheen" aria-hidden="true" />
            </div>
          </div>
          <ul className="orbit-skills" aria-label="Skills">
            <li>3D Artist</li>
            <li>Author</li>
            <li>Game Developer</li>
            <li>Full Stack Web Developer</li>
            <li>Sound Designer</li>
            <li>Creative Universes Architect</li>
            <li>Amateur Ocarinist</li>
            <li>Aspiring Flutist</li>
          </ul>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-head">
          <h2>Selected projects</h2>
          <p>Three engines drive the Project.</p>
        </div>
        <div className="project-grid">
          <article className="project-card">
            <div className="project-top">
              <h3>The Continuum Wiki</h3>
              <a className="project-link" href="https://continuum-universes-wiki.com/" target="_blank" rel="noopener noreferrer" aria-label="Open Continuum Wiki">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <p>
              A custom MediaWiki installation closing on its first thousand articles. Its own cosmology, its own
              divine court, and a canon that plays for keeps.
            </p>
            <div className="tags">
              <span>MediaWiki</span>
              <span>Worldbuilding</span>
              <span>Canon</span>
              <span>Lore</span>
            </div>
          </article>
          <article className="project-card">
            <div className="project-top">
              <h3>The Continuum CCG</h3>
              <a className="project-link" href="https://continuum-universes-studio.com/" target="_blank" rel="noopener noreferrer" aria-label="Open Continuum Universes Studio">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <p>An original trading card game with its own rules language, full card-set pipeline, in active design and development.</p>
            <div className="tags">
              <span>CCG</span>
              <span>Game Design</span>
              <span>C#</span>
              <span>Pipelines</span>
            </div>
          </article>
          <article className="project-card">
            <div className="project-top">
              <h3>The Jensen Saga trilogy</h3>
              <a className="project-link" href="https://jensen-saga-studio.com/" target="_blank" rel="noopener noreferrer" aria-label="Open Jensen Saga Studio">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <p>Novels in revision: the story the rest of the universe orbits.</p>
            <div className="tags">
              <span>Novels</span>
              <span>Narrative</span>
              <span>Revision</span>
              <span>Story</span>
            </div>
          </article>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-head">
          <h2>About Me</h2>
        </div>
        <div className="prose">
          <p>
            I’m Christian Daniel Jensen, and my life’s work is the Continuum Universes — a vast, interconnected
            multiverse where stories, games, and lore evolve as one. Every creation I touch — a game mechanic, a
            novel, a wiki entry, a custom-built system — exists to expand this ever-growing universe.
          </p>
          <p>
            Jensen Saga Studio is my creative empire, built to turn storytelling into experience — through games,
            immersive lore, and dynamic, evolving universes. All of it hands-on by design: AI tooling accelerates my
            pipeline; it never authors the canon. I’m early-career in professional web development, but I ship real
            things: custom MediaWiki installations, self-hosted infrastructure, and homegrown tooling — including
            custom MCP integrations that automate my card-production pipeline.
          </p>
        </div>
      </section>

      <section className="section" id="history">
        <div className="section-head">
          <h2>Project History — Confidential</h2>
        </div>
        <div className="prose">
          <p>
            One of my completed project credits comes from an engagement I won’t name. The work shipped — finished,
            polished, and real — but the business agreement behind it ended early and unhappily, and we keep the
            project out of the public record. That’s confidentiality doing its job, not a grudge being aired. What I
            can say: the engagement sharpened exactly the skills listed on this page, and details about my role and
            scope are available privately on request.
          </p>
        </div>
      </section>

      <section className="section" id="road">
        <div className="section-head">
          <h2>The Road So Far</h2>
        </div>
        <div className="prose">
          <p>
            I built Jensen Saga Studio not just as a creative outlet, but as a way forward — out of poverty, out of
            disability, out of being trapped in a system that doesn’t value creative minds.
          </p>
          <p>
            I’m neurodivergent, and I fight through Bipolar Depression, along with the financial struggles and
            setbacks that come with it. For years I battled with my health — the named fight and the invisible ones —
            bouncing between jobs I couldn’t sustain, stuck in a cycle that felt impossible to break.
          </p>
          <p>
            I refuse to stay in survival mode forever. Jensen Saga Studio is my path to self-sufficiency: through my
            games, my stories, and my worlds, I’m building something that will support me, outlive me, and inspire
            others who feel just as trapped as I once did. To the other neurodivergent builders out there: you are
            not broken, and you are not alone. Build anyway. Creativity isn’t just my passion — it’s my lifeline.
          </p>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-head">
          <h2>Professional Identity & Skillset</h2>
          <p>
            Founder of Jensen Saga Game Studio — Lead Programmer, Full Stack Web Designer, 3D Artist, Head of
            UI/Modeling Design, Author, and Sound Designer.
          </p>
        </div>
        <div className="skill-grid">
          <article className="skill-card">
            <h3>Full Stack Web Development</h3>
            <ul>
              <li>Custom MediaWiki installations & CMS customization</li>
              <li>Website development & theme/template work</li>
              <li>Server-side management, self-hosting, database structuring</li>
              <li>Custom tooling & automation (MCP integrations, production pipelines)</li>
              <li>AI assistant engineering: persona design, long-term memory systems, MCP tool integration, self-hosted operation</li>
            </ul>
          </article>
          <article className="skill-card">
            <h3>Game Development</h3>
            <ul>
              <li>Original CCG design: rule systems, card sets, balance passes</li>
              <li>Unity development & game modding (Skyrim!)</li>
              <li>Favorite language: C#</li>
            </ul>
          </article>
          <article className="skill-card">
            <h3>3D Art & Design</h3>
            <ul>
              <li>Character & environment modeling: Blender, Daz3D, Unreal Engine</li>
              <li>Concept & UI/UX: GIMP, Inkscape, Affinity</li>
              <li>Custom 3D assets for games, wikis, and immersive lore projects</li>
            </ul>
          </article>
          <article className="skill-card">
            <h3>Worldbuilding, Narrative & Sound</h3>
            <ul>
              <li>Narrative design & lore systems</li>
              <li>Sound design & music composition</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section" id="fun">
        <div className="section-head">
          <h2>Fun Facts & Personal Touches</h2>
        </div>
        <ul className="fact-list">
          <li>Writing since preschool; game dev since 8th grade</li>
          <li>Open-source advocate — Linux, GIMP, LibreOffice, MediaWiki, and more</li>
          <li>Hobbies: Unity development, modding games (Skyrim!), ocarina playing, and worldbuilding</li>
          <li>Philosophy: Creativity is my purpose — born from struggle, refined through passion, shared with the world</li>
        </ul>
      </section>

      <section className="section contact" id="contact">
        <div className="section-head">
          <h2>Closing Statement</h2>
        </div>
        <div className="prose">
          <p>
            My story is far from over. From books to games to entire universes, I’m dedicated to sharing my vision
            with those who seek adventure beyond the ordinary.
          </p>
          <p>
            I design it, I build it, I ship it — every card, every article, every line of lore passes through my own
            hands first. My AI collaborators — Anita and Onika among them — keep the production floor moving; the
            creative chair stays mine. With my crew at my side, and you — my future collaborators and allies — before
            me, let’s build worlds worth remembering.
          </p>
          <p>
            🐶 If you actually made it here, send me a message with the 🐶 emoji — I’ll know you read every word.
          </p>
        </div>
        <div className="contact-actions">
          <a className="btn btn-primary" href="https://linktr.ee/cdjensen94" target="_blank" rel="noopener noreferrer">
            My Linktree →
          </a>
          <a className="btn btn-secondary" href="https://continuum-universes.com/" target="_blank" rel="noopener noreferrer">
            Continuum Universes
          </a>
          <a className="btn btn-secondary" href="https://discord.gg/mSKFUMVzVM" target="_blank" rel="noopener noreferrer">
            Discord Community
          </a>
        </div>
      </section>
    </main>
  );
}
