
import { Link } from 'react-router-dom'
import Reveal from './Reveal.jsx'

export default function Footer() {
  const columns = [
    {
      title: 'Citizen Services',
      links: [
        ['Submit a petition', '/citizen'],
        ['Track a petition', '/track'],
        ['Register', '/citizen/register']
      ]
    },
    {
      title: 'Department Services',
      links: [
        ['Admin login', '/admin/login'],
        ['Officer login', '/officer/login'],
        ['Departments', '/#services']
      ]
    }
  ]

  return (
    <footer className="footer">
      <div className="container foot-grid">

        <Reveal>
          <h4>Petition Management</h4>
          <p>
            A transparent digital platform connecting citizens,
            departments and authorised officers.
            College project demonstration.
          </p>
        </Reveal>

        {columns.map((column, i) => (
          <Reveal key={column.title} delay={i * 150}>
            <h5>{column.title}</h5>

            {column.links.map(([label, path]) => (
              <Link key={label} to={path}>{label}</Link>
            ))}
          </Reveal>
        ))}

        <Reveal delay={300}>
          <h5>Contact</h5>
          <p>help@petitions.demo</p>
          <p>1800-000-0000 (sample)</p>
          <a href="#top">Back to top ↑</a>
        </Reveal>

      </div>

      <div className="container foot-base">
        © 2026 Petition Management System · Sample data for demonstration
      </div>
    </footer>
  )
}
