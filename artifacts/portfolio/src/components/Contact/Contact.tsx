import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import './Contact.css';

// Replace these with your actual EmailJS credentials when ready
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function Contact() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{type: 'success' | 'error' | null, message: string}>({
    type: null, message: ''
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    // Remove this block when you add real credentials
    if (EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID") {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setStatus({
          type: 'success',
          message: 'This is a demo. EmailJS credentials need to be configured.'
        });
        formRef.current?.reset();
      }, 1500);
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      
      setStatus({
        type: 'success',
        message: 'Message sent successfully! I will get back to you soon.'
      });
      formRef.current.reset();
    } catch (error) {
      console.error('Email sending failed:', error);
      setStatus({
        type: 'error',
        message: 'Failed to send message. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-container">
      <div ref={ref} className={`animate-on-scroll ${isIntersecting ? 'is-visible' : ''}`}>
        <h2 className="section-title">
          <span>Get In Touch</span>
        </h2>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3 className="contact-subtitle">Let's talk about your project</h3>
            <p className="contact-text">
              I'm currently available for freelance work and full-time opportunities. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-icon"><FaEnvelope /></div>
                <div>
                  <h4>Email</h4>
                  <p>hello@yourdomain.com</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-icon"><FaMapMarkerAlt /></div>
                <div>
                  <h4>Location</h4>
                  <p>San Francisco, CA</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-icon"><FaPhoneAlt /></div>
                <div>
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="user_name" 
                  placeholder="John Doe" 
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="user_email" 
                  placeholder="john@example.com" 
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  placeholder="Project Inquiry" 
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  placeholder="Tell me about your project..." 
                  rows={5} 
                  required
                ></textarea>
              </div>
              
              {status.type && (
                <div className={`status-message ${status.type}`}>
                  {status.message}
                </div>
              )}

              <button 
                type="submit" 
                className={`btn btn-primary submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
