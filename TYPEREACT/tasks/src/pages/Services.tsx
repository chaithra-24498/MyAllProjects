import "./Services.css";

const Services = () => {
  return (
    <div className="services">
      <h1>Our Services</h1>
      <p>
        At Eco Basket, we offer a range of organic food services designed to
        support healthy living and sustainable choices.
      </p>

      <div className="cards">
        <div className="card">
          <h1>Fresh Organic Produce</h1>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyWpLHu-ohKReHFl5pWHLXy_L-3mJLTzeAZQ&s" alt="Fresh Organic Produce" />
        </div>

        <div className="card">
          <h1>Organic Grains & Pulses</h1>
          <img src="https://www.agroexporters.net/uploaded-files/thumb-cache/member_127/thumb---organic-pulses4948.jpg" alt="Organic Grains and Pulses" />
        </div>

        <div className="card">
          <h1>Natural & Healthy Products</h1>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVikw52P46lgu7P0RYOI4jhOuX_CWWm6qmUQ&s" alt="Natural and Healthy Products" />
        </div>

        <div className="card">
          <h1>Eco-Friendly Packaging</h1>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm94lCAeXWiQC2XEDmtvsNvz_T0xXSHiT0rA&s" alt="Eco-Friendly Packaging" />
        </div>

        <div className="card">
          <h1>Home Delivery Service</h1>
          <img src="https://cpimg.tistatic.com/11099558/b/4/Home-Delivery-Service..jpg" alt="Home Delivery Service" />
        </div>

        <div className="card">
          <h1>Farmer-Sourced Products</h1>
          <img src="https://cdn.prod.website-files.com/65e8c28f089978cd40da4f5c/672e3bc619fd97f55220590e_Group%20of%20People%20Harvesting%20Lettuce%20in%20a%20Farmland.webp" alt="Farmer-Sourced Products" />
        </div>
      </div>
    </div>
  );
};

export default Services;
