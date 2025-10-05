import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <h1 className="designer-name">فارس منجي</h1>
      <h2>مرحبًا بكم في LAP STORE – بني سويف</h2>

      <div className="about-section">
        <h3>عن المتجر</h3>
        <p>
          نحن في LAP STORE نقدم أفضل اللابتوبات المستوردة بحالة ممتازة، مع ضمان شامل ودعم فني مستمر.
          هدفنا تقديم أجهزة موثوقة بأسعار مناسبة لضمان رضا عملائنا.
        </p>
      </div>

      <div className="about-section highlight">
        <h3>شكراً لزيارتكم</h3>
        <p>
          شكراً لاختياركم LAP STORE! نتمنى لكم تجربة تسوق ممتعة ومريحة.
        </p>
      </div>

      <div className="about-section">
        <h3>المكان الرئيسي</h3>
        <p>
          بني سويف، مصر – مكاننا مجهز لاستقبال زوارنا وتقديم أفضل خدمة ممكنة.
        </p>
      </div>
    </div>
  );
};

export default About;
