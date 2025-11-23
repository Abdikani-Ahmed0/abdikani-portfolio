import React, { useRef, useEffect } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { Linkedin, Github, Phone } from 'lucide-react';
import './Contact.css';
import useReveal from '../hooks/useReveal';
import '../components/reveal.css';

export default function Contact() {
  const [state, handleSubmit] = useForm('xkgyjqlp');
  const formRef = useRef(null);

  // After a successful submit, return to the contact page (reset) automatically
  useEffect(() => {
    let t;
    if (state.succeeded) {
      // reload after a short delay so the user sees the success message
      t = setTimeout(() => {
        // reload the page to reset Formspree state and show the form again
        window.location.reload();
      }, 4000);
    }
    return () => clearTimeout(t);
  }, [state.succeeded]);

  if (state.succeeded) {
    return (
      <section className="page-section">
        <h2 className='section-title reveal' ref={useReveal()}>Contact</h2>
        <div className="contact-wrap">
          <p>Thanks — your message has been sent. I'll get back to you soon.</p>
          <p className="sr-only" aria-live="polite">Your message was sent successfully.</p>
          <p>
            <button type="button" className="btn" onClick={() => window.location.reload()}>
              Send another message
            </button>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <h2 className='section-title reveal' ref={useReveal()}>Contact</h2>
        <div className="contact-wrap">
          <p>If you'd like to work together or have a question, send a message using the form below or email <a href="mailto:faantaastik10@gmail.com" aria-label="Email Abdikani">faantaastik10@gmail.com</a>.</p>

          <p>Connect with me: 
            <a href="https://wa.me/252613056964" target="_blank" rel="noreferrer" className="social-link" aria-label="WhatsApp contact" style={{marginLeft: 8}}>
              <Phone size={16} aria-hidden="true" /> <span>WhatsApp</span>
            </a>
            <span aria-hidden="true"> <span style={{margin: '0 8px', color: 'var(--muted)'}}>•</span> </span>
            
            
            <a href="https://linkedin.com/in/abdikani-ahmed-abdi-06ba29184" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn profile">
              <Linkedin size={16} aria-hidden="true" /> <span>LinkedIn</span>
            </a>
            <span aria-hidden="true"> <span style={{margin: '0 8px', color: 'var(--muted)'}}>•</span> </span>
            <a href="https://github.com/Abdikani-Ahmed0" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub profile">
              <Github size={16} aria-hidden="true" /> <span>GitHub</span>
            </a>
          </p>

          <form
            className="contact-form"
            onSubmit={(e) => {
              // prefer native HTML validation first
              if (formRef.current && !formRef.current.checkValidity()) {
                e.preventDefault();
                formRef.current.reportValidity();
                return;
              }
              return handleSubmit(e);
            }}
            ref={formRef}
            noValidate
          >
            <label className="sr-only" htmlFor="name">Your name</label>
            <input id="name" type="text" name="name" placeholder="Your name" aria-label="Your name" required aria-required="true" />

            <label className="sr-only" htmlFor="email">Your email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Your email"
              aria-label="Your email"
              required
              aria-required="true"
              pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
            />
            <ValidationError prefix="Email" field="email" errors={state.errors} />

            <label className="sr-only" htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={6} placeholder="Tell me about your project" aria-label="Message" required aria-required="true"></textarea>
            <ValidationError prefix="Message" field="message" errors={state.errors} />

            <button type="submit" disabled={state.submitting}>Send message</button>
          </form>
        </div>
    </section>
  );
}
