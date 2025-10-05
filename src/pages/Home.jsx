import React from 'react';
import ProductList from '../components/ProductList';
import { products } from '../products';

const Home = ({ addToCart }) => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', direction: 'rtl' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2.5rem' }}>LAP STORE</h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '2rem' }}>
        لابتوبات مستوردة بحالة ممتازة<br />
        بأسعار مناسبة وضمان شامل<br />
        <a href="https://wa.me/201234567890" target="_blank" rel="noopener noreferrer" 
          style={{ color: '#FF5722', fontWeight: 'bold' }}>تسوق الآن عبر واتساب</a>
      </p>

      <h2 style={{ marginBottom: '1rem' }}>اللابتوبات المتاحة</h2>
      <ProductList products={products} addToCart={addToCart} />

      <section style={{ marginTop: '3rem' }}>
        <h2>لماذا LAP STORE؟</h2>
        <ul>
          <li><strong>ضمان الجودة:</strong> جميع الأجهزة مفحوصة ومضمونة لمدة 3 أشهر</li>
          <li><strong>توصيل سريع:</strong> توصيل مجاني داخل القاهرة والجيزة</li>
          <li><strong>دعم فني:</strong> خدمة عملاء متميزة على مدار الساعة</li>
          <li><strong>أسعار منافسة:</strong> أفضل الأسعار في السوق المصري</li>
        </ul>
      </section>

      <section style={{ marginTop: '3rem' }}>
        <h2>من نحن</h2>
        <p>
          LAP STORE متجر موثوق متخصص في اللابتوبات المستوردة بحالة ممتازة مع الضمان ودعم ما بعد البيع.
          نحن نقدم أفضل الأجهزة المفحوصة بعناية وبأسعار تنافسية لضمان حصولك على أفضل قيمة مقابل المال.
        </p>
      </section>

      <footer style={{ marginTop: '3rem', padding: '1rem', backgroundColor: '#FF5722', color: 'white', textAlign: 'center' }}>
        <p>LAP STORE - متجرك الموثوق للابتوبات المستوردة بحالة ممتازة وأسعار مناسبة</p>
        <p>واتساب: +20 123 456 7890 | هاتف: +20 123 456 7890</p>
      </footer>
    </div>
  );
};

export default Home;
