import React, { useState } from 'react';

const Contact = () => {
  const [btnText, setBtnText] = useState('SEND MESSAGE');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setBtnText('SENDING...');

    setTimeout(() => {
      setBtnText('MESSAGE SENT!');
      e.target.reset();

      setTimeout(() => {
        setBtnText('SEND MESSAGE');
        setIsSending(false);
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" style={{ backgroundColor: 'var(--card-bg)' }}>
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="contact-container">
        <div className="contact-info">
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--accent-color)' }}>TRAIN WITH A CHAMPION</h3>
          <p>Whether you're looking for elite coaching, seminars, or speaking engagements, connect directly with Nauman Karim's team.</p>
          <br />
          <p><i className="fas fa-envelope"></i> info@naumankarim.com</p>
          <p><i className="fas fa-phone"></i> +92 300 1234567</p>
          <p><i className="fas fa-map-marker-alt"></i> National Sports Complex, Islamabad, Pakistan</p>
        </div>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" className="form-control" placeholder="YOUR NAME" required />
          </div>
          <div className="form-group">
            <input type="email" className="form-control" placeholder="YOUR EMAIL" required />
          </div>
          <div className="form-group">
            <input type="text" className="form-control" placeholder="SUBJECT" required />
          </div>
          <div className="form-group">
            <textarea className="form-control" placeholder="YOUR MESSAGE" required></textarea>
          </div>
          <button 
            type="submit" 
            className="btn" 
            style={isSending ? { backgroundColor: 'var(--accent-color)' } : {}}
            disabled={isSending}
          >
            {btnText}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
