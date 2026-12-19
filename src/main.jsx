import React, { useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import portrait from '../Image/Exquisite-ID-Photo/128x160.jpg'
import contactCard from '../VCF/AdamXuCompany.vcf?url'
import * as zh from './resume.js'
import * as en from './resume.en.js'
import './styles.css'

const profiles = [
  ['LinkedIn', 'https://www.linkedin.com/in/%E5%96%84%E6%98%AD-%E5%BE%90-a18098141/'],
  ['Instagram', 'https://www.instagram.com/xu.adam23/'],
  ['Facebook', 'https://www.facebook.com/Xu.Adam23/'],
  ['LINE', 'https://line.me/ti/p/qb5_56YMAw'],
]

function usePreference(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) ?? fallback
    } catch {
      return fallback
    }
  })

  function update(next) {
    setValue(next)
    try {
      localStorage.setItem(key, next)
    } catch {
      // Keep the in-memory preference when browser storage is disabled.
    }
  }

  return [value, update]
}

function App() {
  const [language, setLanguage] = usePreference('resume-language', 'zh-Hant')
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  const [theme, setTheme] = usePreference('resume-theme', prefersDark ? 'dark' : 'light')
  const english = language === 'en'
  const dark = theme === 'dark'
  const pdfName = `/Adam-Xu-Resume-${english ? 'EN' : 'ZH'}${dark ? '-Dark' : ''}`
  const { about, businessCard, credentials, experience, profile, projects, skills } = english ? en : zh
  const labels = {
    biography: english ? 'About' : '自傳介紹',
    experience: english ? 'Experience' : '工作經歷',
    skills: english ? 'Skills' : '專業技能',
    credentials: english ? 'Credentials & Awards' : '證照與獲獎',
    contact: english ? 'Contact' : '聯絡',
  }

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dataset.theme = theme
    document.title = english ? 'Adam Xu | Résumé' : '徐善昭 Adam Xu｜個人履歷'
    document.querySelector('meta[name="description"]').content = about.introduction
  }, [language, theme, english, about])

  const latestRole = experience[0]

  return (
    <>
      <a className="skip-link" href="#main">{english ? 'Skip to content' : '跳到主要內容'}</a>
      <header className="site-header">
        <nav className="wrap navigation" aria-label={english ? 'Main navigation' : '主要導覽'}>
          <a className="wordmark" href="#intro" lang="en">Adam Xu<span>.</span></a>
          <div className="nav-links">
            {Object.entries(labels).map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </div>
          <div className="preferences">
            <button type="button" lang={english ? 'zh-Hant' : 'en'}
              onClick={() => setLanguage(english ? 'zh-Hant' : 'en')}>
              {english ? '繁體中文' : 'English'}
            </button>
            <button type="button" onClick={() => setTheme(dark ? 'light' : 'dark')}>
              <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
              {dark ? (english ? 'Light' : '亮色') : (english ? 'Dark' : '暗色')}
            </button>
            <button className="print-button" type="button" onClick={() => window.print()}>
              {english ? 'Print' : '列印履歷'}
            </button>
            {['', '-Mobile'].map(layout => (
              <a key={layout} className={layout ? 'pdf-link mobile' : 'pdf-link desktop'}
                href={`${pdfName}${layout}.pdf`} download>
                {english ? 'Download PDF' : '下載 PDF'}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="wrap" id="main">
        <section className="intro" id="intro" aria-labelledby="name">
          <div>
            <p className="location">{profile.location}</p>
            <h1 id="name">{profile.name} <span lang={english ? 'zh-Hant' : 'en'}>{profile.secondaryName}</span></h1>
            <p className="role">{profile.headline}</p>
            <p className="company">{latestRole.company} · {latestRole.department}</p>
            <div className="intro-actions">
              <a className="primary-link" href="mailto:xsz1993@live.com">{english ? 'Email' : '電子郵件'} <span aria-hidden="true">↗</span></a>
              <a className="secondary-link" href={contactCard} download="AdamXuCompany.vcf">{english ? 'Download vCard' : '下載電子名片'} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="portrait">
            <img src={portrait} width="128" height="160" alt={english ? 'Portrait of Adam Xu' : '徐善昭的個人照片'} />
          </figure>
        </section>

        <section className="resume-section biography" id="biography" aria-labelledby="biography-title">
          <h2 id="biography-title">{labels.biography}</h2>
          <p>{about.introduction}</p>
          <p>{about.focus}</p>
          <h3>{about.heading}</h3>
          <ul className="expertise">
            {about.expertise.map(item => <li key={item}>{item}</li>)}
          </ul>
          <p>{about.approach}</p>
          <p>{about.learning}</p>
        </section>

        <section className="resume-section biography" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">{english ? 'Selected Projects' : '專案經歷'}</h2>
          {projects.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section className="resume-section" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">{labels.experience}</h2>
          <ol className="experience">
            {experience.map(({ title, company, department, period, employment, location, description, tools }) => (
              <li key={`${company}-${title}`}>
                <article>
                  <h3>{title}</h3>
                  <p className="company">{[company, employment].filter(Boolean).join(' · ')}</p>
                  {department && <p>{department}</p>}
                  <p className="period">{period} · {location}</p>
                  <p className="experience-description">{description}</p>
                  {tools && <p className="period">{english ? 'Tools: ' : '相關工具：'}{tools}</p>}
                </article>
              </li>
            ))}
          </ol>
        </section>
        <section className="resume-section" id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">{labels.skills}</h2>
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
          <h2 id="credentials-title">{labels.credentials}</h2>
          {credentials.map(({ category, entries }) => (
            <div className="credential-group" key={category}>
              <h3>{category}</h3>
              <ul className="credentials">
                {entries.map(({ title, scope, details, description }) => (
                  <li key={title}>
                    <div className="credential-heading">
                      <h4>{title}</h4>
                      <span className="credential-scope">{scope}</span>
                    </div>
                    <p>{details}</p>
                    {description && <p>{description}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section" aria-labelledby="card-title">
          <h2 id="card-title">{english ? 'Business card' : '公司名片'}</h2>
          <article className="business-card">
            <h3>{latestRole.company}</h3>
            {!english && <p lang="en">Avex-SG Technology Inc.</p>}
            <p className="card-name">{profile.name} <span lang={english ? 'zh-Hant' : 'en'}>{profile.secondaryName}</span></p>
            <p>{businessCard.department} · {businessCard.title}</p>
            {!english && <p lang="en">Deputy Section Manager · New Product Development Div.</p>}
            <dl>
              <dt>{english ? 'Work email' : '公司信箱'}</dt>
              <dd><a href={`mailto:${businessCard.email}`}>{businessCard.email}</a></dd>
              <dt>{english ? 'Mobile' : '行動電話'}</dt>
              <dd><a href={businessCard.mobile.href}>{businessCard.mobile.label}</a></dd>
              <dt>{english ? 'Office' : '公司電話'}</dt>
              <dd><a href={businessCard.office.href}>{businessCard.office.label}</a></dd>
              <dt>{english ? 'Head office' : '總部地址'}</dt>
              <dd>{businessCard.headquarters}</dd>
              <dt>{english ? 'Website' : '公司網站'}</dt>
              <dd><a href={businessCard.website}>www.avex-sg.com</a></dd>
            </dl>
          </article>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap contact">
          <div>
            <h2>{english ? 'Contact' : '聯絡方式'}</h2>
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
