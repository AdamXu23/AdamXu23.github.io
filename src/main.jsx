import React from 'react'
import { createRoot } from 'react-dom/client'
import portrait from '../Image/Exquisite-ID-Photo/128x160.jpg'
import contactCard from '../VCF/AdamXuCompany.vcf?url'
import { biography, businessCard, credentials, experience, profile, skills } from './resume.js'
import './styles.css'

const profiles = [
  ['LinkedIn', 'https://www.linkedin.com/in/%E5%96%84%E6%98%AD-%E5%BE%90-a18098141/'],
  ['Instagram', 'https://www.instagram.com/xu.adam23/'],
  ['Facebook', 'https://www.facebook.com/Xu.Adam23/'],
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
            <a href="#biography">自傳介紹</a>
            <a href="#experience">工作經歷</a>
            <a href="#skills">專業技能</a>
            <a href="#credentials">證照與獲獎</a>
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
            <p className="company">{latestRole.company} · {latestRole.department}</p>
            <p className="summary">{profile.summary}</p>
            <div className="intro-actions">
              <a className="primary-link" href="mailto:xsz1993@live.com">電子郵件 <span aria-hidden="true">↗</span></a>
              <a className="secondary-link" href={contactCard} download="AdamXuCompany.vcf">下載電子名片 <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="portrait">
            <img src={portrait} width="128" height="160" alt="徐善昭的個人照片" />
          </figure>
        </section>

        <section className="resume-section biography" id="biography" aria-labelledby="biography-title">
          <h2 id="biography-title">自傳介紹</h2>
          {biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section className="resume-section" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">工作經歷</h2>
          <ol className="experience">
            {experience.map(({ title, company, department, period, employment, location, description, tools, departmentResult }) => (
              <li key={`${company}-${title}`}>
                <article>
                  <h3>{title}</h3>
                  <p className="company">{[company, employment].filter(Boolean).join(' · ')}</p>
                  {department && <p>{department}</p>}
                  <p className="period">{period} · {location}</p>
                  <p className="experience-description">{description}</p>
                  {departmentResult && <p>{departmentResult}</p>}
                  {tools && <p className="period">相關工具：{tools}</p>}
                </article>
              </li>
            ))}
          </ol>
        </section>
        <section className="resume-section" id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">專業技能</h2>
          <ul className="skills">
            {skills.map(({ name, details }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{details}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="resume-section" id="credentials" aria-labelledby="credentials-title">
          <h2 id="credentials-title">證照與獲獎</h2>
          {credentials.map(({ category, entries }) => (
            <div className="credential-group" key={category}>
              <h3>{category}</h3>
              <ul className="credentials">
                {entries.map(({ title, details, description }) => (
                  <li key={title}>
                    <h4>{title}</h4>
                    <p>{details}</p>
                    {description && <p>{description}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section" aria-labelledby="card-title">
          <h2 id="card-title">公司名片</h2>
          <article className="business-card">
            <h3>{latestRole.company}</h3>
            <p lang="en">Avex-SG Technology Inc.</p>
            <p className="card-name">{profile.name} <span lang="en">{profile.englishName}</span></p>
            <p>{businessCard.department} · {businessCard.title}</p>
            <p lang="en">Deputy Section Manager · New Product Development Div.</p>
            <dl>
              <dt>公司信箱</dt>
              <dd><a href={`mailto:${businessCard.email}`}>{businessCard.email}</a></dd>
              <dt>行動電話</dt>
              <dd><a href={businessCard.mobile.href}>{businessCard.mobile.label}</a></dd>
              <dt>公司電話</dt>
              <dd><a href={businessCard.office.href}>{businessCard.office.label}</a></dd>
              <dt>總部地址</dt>
              <dd>{businessCard.headquarters}</dd>
              <dt>公司網站</dt>
              <dd><a href={businessCard.website}>www.avex-sg.com</a></dd>
            </dl>
          </article>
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
