const categories = [
  "Electronics",
  "TVs & Appliances",
  "Men",
  "Women",
  "Baby & Kids",
  "Home & Furniture",
  "Sports, Books & More",
  "Flights",
  "Offer Zone",
];

const filters = [
  "AMERICAN TOURISTER",
  "SKYBAGS",
  "ARISTOCRAT",
  "VIP",
  "HRX",
  "Kamiliant by American Tourist",
];

const products = [
  {
    image: "/suitcase-red.jpg",
    sponsor: "Sponsored",
    brand: "HRX",
    title: "Small Cabin Suitcase (57 cm) 4 ...",
    price: "1,399",
    mrp: "7,999",
    discount: "82% off",
    tag: "Hot Deal",
  },
  {
    image: "/suitcase-grey.jpg",
    sponsor: "Sponsored",
    brand: "Safari",
    title: "Small Cabin Suitcase (55 cm) 4 ...",
    price: "1,599",
    mrp: "7,385",
    discount: "78% off",
    tag: "Bank Offer",
  },
  {
    image: "/suitcase-silver.jpg",
    sponsor: "Sponsored",
    brand: "HRX by Hrithik Roshan",
    title: "Small Cabin Suitcase (55 cm) 8 ...",
    price: "2,599",
    mrp: "10,999",
    discount: "76% off",
    tag: "Hot Deal",
  },
  {
    image: "/suitcase-print.jpg",
    sponsor: "",
    brand: "Safari",
    title: "Small Cabin Suitcase (55 cm) 8 ...",
    price: "1,999",
    mrp: "8,400",
    discount: "78% off",
    tag: "Hot Deal",
  },
  {
    image: "/suitcase-red.jpg",
    sponsor: "Sponsored",
    brand: "Skybags",
    title: "Small Cabin Luggage - 22 inch",
    price: "1,849",
    mrp: "6,900",
    discount: "73% off",
    tag: "Hot Deal",
  },
  {
    image: "/suitcase-grey.jpg",
    sponsor: "",
    brand: "Aristocrat",
    title: "Hard Body Cabin Suitcase",
    price: "1,749",
    mrp: "5,999",
    discount: "70% off",
    tag: "Bank Offer",
  },
  {
    image: "/suitcase-silver.jpg",
    sponsor: "Sponsored",
    brand: "VIP",
    title: "Cabin Trolley Bag with Wheels",
    price: "2,249",
    mrp: "8,100",
    discount: "72% off",
    tag: "Hot Deal",
  },
  {
    image: "/suitcase-print.jpg",
    sponsor: "",
    brand: "Kamiliant",
    title: "Printed Small Cabin Suitcase",
    price: "1,699",
    mrp: "7,200",
    discount: "76% off",
    tag: "Hot Deal",
  },
];

function Chevron() {
  return (
    <svg className="chevron" viewBox="0 0 8 5" aria-hidden="true">
      <path d="M1 1l3 3 3-3" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="searchIcon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.5 4a6.5 6.5 0 0 1 5.18 10.43l4.45 4.45-1.77 1.77-4.45-4.45A6.5 6.5 0 1 1 10.5 4Zm0 2.3a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4Z" />
    </svg>
  );
}

function CartIcon() {
  return <img className="cartIcon" src="/cart-icon.png" alt="" aria-hidden="true" />;
}

function Header() {
  return (
    <header className="header">
      <div className="headerInner">
        <a className="logo" href="#" aria-label="Flipkart home">
          <span>Flipkart</span>
          <small>
            Explore <b>Plus</b> +
          </small>
        </a>
        <label className="search">
          <input placeholder="Search for products, brands and more" />
          <button aria-label="Search">
            <SearchIcon />
          </button>
        </label>
        <button className="login">Login</button>
        <a href="#">Become a Seller</a>
        <a className="moreLink" href="#">
          More <Chevron />
        </a>
        <a className="cart" href="#">
          <CartIcon /> Cart
        </a>
      </div>
    </header>
  );
}

function CategoryBar() {
  return (
    <nav className="categoryBar" aria-label="Product categories">
      <div className="categoryInner">
        {categories.map((category) => (
          <a href="#" key={category}>
            {category}
            {!["Flights", "Offer Zone"].includes(category) && <Chevron />}
          </a>
        ))}
      </div>
    </nav>
  );
}

function FilterSidebar() {
  return (
    <aside className="filters">
      <div className="filterTitle">
        <h2>Filters</h2>
        <button>CLEAR ALL</button>
      </div>
      <div className="chips">
        <span>&times; Zouk</span>
        <span>&times; SKYSCAPE BY SWISS MILIT...</span>
      </div>
      <button className="showMore">SHOW MORE</button>
      <section className="filterSection">
        <h3>CATEGORIES</h3>
        <p>&lsaquo; Bags, Wallets & Belts</p>
        <p>&lsaquo; Luggage & Travel</p>
        <strong>Suitcases</strong>
      </section>
      <section className="filterSection">
        <h3>
          BRAND <span className="upCaret" />
        </h3>
        <p className="clearLine">&times; Clear all</p>
        <label className="brandSearch">
          <SearchIcon />
          <input placeholder="Search Brand" />
        </label>
        {filters.map((filter) => (
          <label className="check" key={filter}>
            <input type="checkbox" defaultChecked />
            <span>{filter}</span>
          </label>
        ))}
        <button className="moreBrands">366 MORE</button>
      </section>
      {["PACK OF", "TYPE", "DISCOUNT", "CUSTOMER RATINGS"].map((title) => (
        <section className="folded" key={title}>
          <h3>{title}</h3>
          <Chevron />
        </section>
      ))}
    </aside>
  );
}

function ProductCard({ product, index }) {
  return (
    <article className="product">
      <button className="heart" aria-label={`Wishlist ${product.brand}`}>
        &#9829;
      </button>
      <div className="productImage">
        <img src={product.image} alt={`${product.brand} suitcase`} />
      </div>
      <div className="productInfo">
        <p className="sponsor">{product.sponsor || "\u00a0"}</p>
        <h3>{product.brand}</h3>
        <p className="productName">
          {product.title}
          {index < 4 && <span className="assured"> Assured</span>}
        </p>
        <p className="priceRow">
          <strong>&#8377;{product.price}</strong>
          <del>&#8377;{product.mrp}</del>
          <span>{product.discount}</span>
        </p>
        <p className={product.tag === "Bank Offer" ? "bankOffer" : "deal"}>
          {product.tag}
        </p>
      </div>
    </article>
  );
}

function Listing() {
  return (
    <main className="listing">
      <FilterSidebar />
      <section className="results">
        <div className="crumbs">
          Home &rsaquo; Bags, Wallet... &rsaquo; Luggage & T... &rsaquo; Suitcases
        </div>
        <h1>
          Bags And Luggage <span>(Showing 1 - 40 products of 2,156 products)</span>
        </h1>
        <div className="sort">
          <strong>Sort By</strong>
          <button className="active">Popularity</button>
          <button>Price -- Low to High</button>
          <button>Price -- High to Low</button>
          <button>Newest First</button>
        </div>
        <div className="grid">
          {products.map((product, index) => (
            <ProductCard key={`${product.brand}-${index}`} product={product} index={index} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <CategoryBar />
      <Listing />
    </>
  );
}
