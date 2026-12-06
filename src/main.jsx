import React from 'react'
import { createRoot } from 'react-dom/client'
import portrait from '../Image/Exquisite-ID-Photo/128x160.jpg'
import contactCard from '../VCF/AdamXuCompany.vcf?url'
import { experience, profile } from './resume.js'
import './styles.css'

const profiles = [
  ['LinkedIn', 'https://www.linkedin.com/in/%E5%96%84%E6%98%AD-%E5%BE%90-a18098141/'],
  ['Instagram', 'https://www.instagram.com/xu.adam/'],
  ['Facebook', 'https://www.facebook.com/adam.xu.1297/'],
  ['LINE', 'https://line.me/ti/p/qb5_56YMAw'],
]

function App() {
  const latestRole = experience[0]

  return (
    <>
      <a className="skip-link" href="#main">跳到主要內容</a>
      <header className="site-header">
        <nav className="wrap navigation" aria-label="主要導覽">
          <a className="wordmark" href="#intro" lang="en">Adam Xu<span>.</span></a>
          <div className="nav-links">
            <a href="#experience">工作經歷</a>
            <a href="#contact">聯絡</a>
          </div>
          <button className="print-button" type="button" onClick={() => window.print()}>
            列印履歷
          </button>
        </nav>
      </header>

      <main className="wrap" id="main">
        <section className="intro" id="intro" aria-labelledby="name">
          <div>
            <p className="location">{profile.location}</p>
            <h1 id="name">{profile.name} <span lang="en">{profile.englishName}</span></h1>
            <p className="role">{latestRole.title}</p>
            <p className="summary">{latestRole.company} · {latestRole.department}</p>
            <div className="intro-actions">
              <a className="primary-link" href="mailto:xsz1993@live.com">電子郵件 <span aria-hidden="true">↗</span></a>
              <a className="secondary-link" href={contactCard} download="AdamXuCompany.vcf">下載名片 <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="portrait">
            <img src={portrait} width="128" height="160" alt="徐善昭的個人照片" />
          </figure>
        </section>

        <section className="resume-section" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">工作經歷</h2>
          <ol className="experience">
            {experience.map(({ title, company, department }) => (
              <li key={`${company}-${title}`}>
                <article>
                  <h3>{title}</h3>
                  <p className="company">{company}</p>
                  <p>{department}</p>
                </article>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap contact">
          <div>
            <h2>聯絡方式</h2>
            <a href="mailto:xsz1993@live.com">xsz1993@live.com</a>
          </div>
          <ul className="profiles">
            {profiles.map(([name, url]) => (
              <li key={name}><a href={url}>{name} <span aria-hidden="true">↗</span></a></li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
