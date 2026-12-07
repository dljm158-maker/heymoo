type AdminDashboardProps = {
  onLogout: () => void;
};

const recentContents = [
  {
    title: "Understanding Modern UI Patterns",
    date: "2025-05-10",
    status: "Published",
  },
  {
    title: "Optimizing Team Collaboration",
    date: "2025-05-08",
    status: "Draft",
  },
  {
    title: "Advanced Automation Techniques",
    date: "2025-05-02",
    status: "Published",
  },
  {
    title: "Design Systems at Scale",
    date: "2025-04-29",
    status: "Review",
  },
];

const sections = ["Dashboard", "AI Agent", "Content", "Social Links", "Settings"];

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  return (
    <main className="admin-page">
      <header className="admin-header">
        <h1>meetmooai Admin</h1>
        <label className="admin-search">
          <span className="visually-hidden">검색</span>
          <input type="search" placeholder="Search..." />
        </label>
        <div className="admin-account">
          <span className="admin-user">Admin User</span>
          <button className="admin-logout" onClick={onLogout} type="button">
            LOG-OUT
          </button>
        </div>
      </header>

      <div className="admin-layout">
        <nav className="admin-sidebar" aria-label="관리자 메뉴">
          {sections.map((section, index) => (
            <div
              aria-current={index === 0 ? "page" : undefined}
              className={index === 0 ? "admin-nav-item active" : "admin-nav-item"}
              key={section}
            >
              {section}
            </div>
          ))}
        </nav>

        <section className="admin-content" aria-labelledby="admin-title">
          <div className="admin-intro">
            <h2 id="admin-title">Dashboard</h2>
            <p>
              Overview of system metrics, recent activities, and AI agent
              configuration.
            </p>
          </div>

          <div className="admin-metrics">
            <article className="admin-metric">
              <h3>VISITORS</h3>
              <p>12,480</p>
            </article>
            <article className="admin-metric">
              <h3>CONTENTS</h3>
              <p>248</p>
            </article>
            <article className="admin-metric">
              <h3>MESSAGES</h3>
              <p>64</p>
            </article>
          </div>

          <div className="admin-panels">
            <section className="admin-panel" aria-labelledby="agent-status-title">
              <h3 id="agent-status-title">AI Agent Status</h3>
              <div className="admin-agent-placeholder">
                [ AI Agent settings - TBD ]
              </div>
              <p>
                Configure automated response rules, prompt presets, and model
                fine-tuning settings here.
              </p>
            </section>

            <section className="admin-panel" aria-labelledby="recent-contents-title">
              <h3 id="recent-contents-title">Recent Contents</h3>
              <div className="admin-table-scroll">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th scope="col">Title</th>
                      <th scope="col">Date</th>
                      <th scope="col">Status</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentContents.map((content) => (
                      <tr key={content.title}>
                        <td>{content.title}</td>
                        <td>{content.date}</td>
                        <td>{content.status}</td>
                        <td className="admin-actions">
                          <span>Edit</span>
                          <span>Delete</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="admin-add-content" type="button">
                + Add New Content
              </button>
            </section>
          </div>
        </section>
      </div>

      <footer className="admin-footer">© meetmooai Admin</footer>
    </main>
  );
}
