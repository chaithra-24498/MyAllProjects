import "./Home.css";

function Home() {
  return (
    <div id="cha">
      <h1>Welcome to Hem's Beauty Salon</h1>
      <h2>Where Beauty Meets Confidence</h2>

      <p>
        At Hem’s Beauty Salon, we believe beauty is not just about appearance,
        but about confidence, comfort, and care. Our salon is designed to be a
        peaceful retreat where expert professionals, premium products, and
        personalized services come together to create a truly refreshing
        experience for every client.
      </p>

      <img
        src="https://cdn.dribbble.com/userupload/39357685/file/original-ff315c8babcb58c3b2ef12d8f5b02fd8.png?resize=400x0"
        width={320}
        height={320}
        alt="Salon Experience"
      />

      <h2>Why Choose Us</h2>
      <p>
        We focus on understanding your individual needs and delivering services
        that enhance your natural beauty. Whether it’s a special occasion or
        everyday self-care, our team ensures you leave feeling confident and
        radiant.
      </p>

      <h2>Our Services</h2>
      <h3>A wide range of professional beauty treatments</h3>

      <ol>
        <li>Bridal, party & professional makeup services</li>
        <li>Haircuts, styling, coloring & hair spa treatments</li>
        <li>Facials, skincare therapies & rejuvenation treatments</li>
        <li>Waxing, threading, clean-ups & body care</li>
        <li>Manicure, pedicure & advanced nail care</li>
        <li>Saree draping, styling & complete makeovers</li>
        <li>Personal beauty consultations & customized packages</li>
      </ol>

      <h2>Our Work Gallery</h2>
      <div className="sri">
        <div className="niva">
          <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuHSU_DYVbNpeYDpaVkcWkX4N_tULN6OudYw&s"
        width={300}
        height={300}
        alt="Makeup Service"/>
        </div>

        <div className="niva">
          <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXLdBPvTJVLyJRXTYoeqCG9dWSTtNuF7cVHg&s"
        width={300}
        height={300}
        alt="Hair Styling"/>

        </div>

        <div className="niva">
           <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3RliNKpEij7IssZau3_COo_grOXbdaDs-FQ&s"
        width={300}
        height={300}
        alt="Salon Interior"/>
        </div>
        <div className="niva">
          <img src="https://cdn0.weddingwire.in/vendor/6155/3_2/960/jpg/r2_15_176155.jpeg"
          width={300}
          height={300}
          alt="Salon Interior"/>
        </div>
        <div className="niva">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl08Rg8fqQPvGM5rnBzTT-TV-Vn_OCkznxdw&s"
          width={300}
          height={300}
          alt="Salon Interior"/>
        </div>
        <div className="niva">
          <img src="https://ik.imagekit.io/4sjmoqtje/tr:w-1000,c-at_max/cdn/shop/files/gold-bridal-lehenga-with-heavy-zari-and-sequin-detailing-sg326774-1.jpg?v=1753267244"
          width={300}
          height={300}
          alt="Salon Interior"/>
        </div>
        <div className="niva">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx_uwwWqlZIJX_Jc40pRyYeAUOal8Sz5jbGA&s" width={300} height={300}
          alt="Salon Interior"/>
        </div>
         <div className="niva">
          <img src="https://image.wedmegood.com/resized-nw/700X/wp-content/uploads/2019/05/281383489_605104717197289_4486893850867462064_n.jpg" width={300} height={300}
          alt="Salon Interior"/>
        </div>

      </div>
       <p>
        Visit Hem’s Beauty Salon and experience professional care, relaxing
        ambience, and beauty services designed to bring out the best version of
        you.
      </p>
    </div>
  );
}

export default Home;
