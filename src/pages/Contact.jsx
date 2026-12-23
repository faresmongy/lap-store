
import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>تواصل معنا</h1>
      <p className="intro-text">
        لديك أي استفسار؟ نحن هنا لمساعدتك! تواصل معنا عبر الطرق التالية:
      </p>

      <div className="contact-card">
        <h3>واتساب</h3>
        <p>يمكنك مراسلتنا مباشرة على واتساب للحصول على الدعم الفوري.</p>
        <a href="https://wa.me/201234567890" target="_blank" rel="noopener noreferrer">
          تواصل عبر واتساب
        </a>
      </div>

      <div className="contact-card highlight">
        <h3>الهاتف</h3>
        <p>يمكنك الاتصال بنا على الرقم التالي:</p>
        <p className="phone-number">+20 123 456 7890</p>
      </div>

      <div className="contact-card">
        <h3>البريد الإلكتروني</h3>
        <p>للاستفسارات أو الدعم يمكنك مراسلتنا عبر البريد الإلكتروني:</p>
        <a href="mailto:info@lapstore.com">info@lapstore.com</a>
      </div>
    </div>
  );
};

export default Contact;
