import { useState } from 'react'

function Contact() {
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    window.location.href = `mailto:your.email@example.com?subject=Portfolio%20Inquiry&body=${encodeURIComponent(
      message,
    )}`
  }

  return (
    <section className="page-panel">
      <div className="section-intro">
        <p className="eyebrow">My-Contact</p>
        <h1>Let’s build something modern and professional together.</h1>
      </div>
      <div className="contact-grid">
        <div>
          <p>
            Use the message form below to reach out about internships, collaboration, or project feedback.
          </p>
          <p>
            Follow me on GitHub, and other possible platform send a direct email to get a quick response.
          </p>
          <div className="contact-links">
            <a href="https://github.com/Abduljewad-edres" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="tg user name:@Abdi83o" target="_blank" rel="noreferrer">
              
              Telegram un:@Abdi83o
            </a>
            <a href="phone number:et;0996355393 ,sc;0716963553" target="_blank" rel="noreferrer">
              
              tel
            </a>
            <a href="mailto:your.abduljewadedres@gmail.com">Email</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Message
            <textarea
              rows="6"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Hi, I’d like to talk about ..."
              required
            />
          </label>
          <button type="submit" className="button button-primary">
            Send request
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
