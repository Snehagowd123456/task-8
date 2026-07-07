const { useState, useEffect, useMemo, useRef } = React;

const TASKS = [
  { id: 1,  label: "Show Product Count" },
  { id: 2,  label: "Only Product Names" },
  { id: 3,  label: "Price < $100" },
  { id: 4,  label: "Price > $100" },
  { id: 5,  label: "Show Category" },
  { id: 6,  label: "Display Rating" },
  { id: 7,  label: "Product Search" },
  { id: 8,  label: "Electronics Only" },
  { id: 9,  label: "Men's Clothing" },
  { id: 10, label: "Women's Clothing" },
  { id: 11, label: "Jewellery Only" },
  { id: 12, label: "First 5 Products" },
  { id: 13, label: "Last 5 Products" },
  { id: 14, label: "Add Serial Number" },
  { id: 15, label: "Long Description Trim" },
  { id: 16, label: "Highest Rated Product" },
  { id: 17, label: "Cheapest Product" },
  { id: 18, label: "Costliest Product" },
  { id: 19, label: "Simulate Error Page" },
  { id: 20, label: "Mini Project: Product Page" },
  { id: 21, label: "Vanilla JS Challenge (No Frameworks)" },
];

function Stars({ rate }) {
  return <span>⭐ {rate}</span>;
}

function ProductCard({ p, mode, index }) {
  const showImage = !(mode === 2);
  const showDesc = !(mode === 2);
  const showPrice = !(mode === 2);

  let descNode = null;
  if (showDesc && p.description) {
    if (mode === 15 && p.description.length > 100) { 
      descNode = (
        <div className="desc">
          {p.description.slice(0, 100)}
          <span className="read-more"> Read More...</span>
        </div>
      );
    } else if (mode !== 2) {
      descNode = <div className="desc">{p.description}</div>;
    }
  }

  return (
    <div className="card">
      {mode === 14 && <div className="sn">Product {index + 1}</div>}
      {showImage && <img src={p.image} alt={p.title} />}
      <div className="title">{p.title}</div>
      {mode === 5 && <div className="cat">Category : {p.category}</div> }
      {mode === 6 && <div className="rating"><Stars rate={p.rating?.rate} /></div> }
      {showPrice && <div className="price">${p.price}</div>}
      {mode !== 2 && mode !== 5 && mode !== 6 && mode !== 14 && mode !== 15 && (
        <div className="cat">Category : {p.category}</div>
      )}
      {descNode}
    </div>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeTask, setActiveTask] = useState(1);
  const [query, setQuery] = useState("");
  const [simulateError, setSimulateError] = useState(false);

  
  const [pQuery, setPQuery] = useState("");
  const [pCategory, setPCategory] = useState("all");
  const [boughtId, setBoughtId] = useState(null);

  
  const vanillaRef = useRef(null);

  useEffect(() => {
    if (activeTask !== 21 || !vanillaRef.current) return;

    var container = vanillaRef.current;
    container.innerHTML = `
      <div class="project-controls">
        <input type="text" id="vSearch" class="project-search" placeholder="Search by title..." />
        <select id="vCategory" class="project-select">
          <option value="all">All Categories</option>
        </select>
        <input type="number" id="vPrice" class="project-search" placeholder="Max price ($)" min="0" />
      </div>
      <p id="vCount" class="count-line">Total Products : 0</p>
      <div id="vList" class="grid"></div>
    `;

    var vanillaProducts = [];
    var searchInput = container.querySelector("#vSearch");
    var categorySelect = container.querySelector("#vCategory");
    var priceInput = container.querySelector("#vPrice");
    var countDisplay = container.querySelector("#vCount");
    var productList = container.querySelector("#vList");

    function populateCategories(products) {
      var seenCategories = [];

      products.forEach(function (product) {
        if (seenCategories.indexOf(product.category) === -1) {
          seenCategories.push(product.category);
        }
      });

      seenCategories.forEach(function (category) {
        var option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
      });
    }

    function render() {
      productList.innerHTML = "";

      var searchValue = searchInput.value.toLowerCase();
      var categoryValue = categorySelect.value;
      var maxPriceValue = priceInput.value;
      var matchCount = 0;

      vanillaProducts.forEach(function (product) {
        var titleLower = product.title.toLowerCase();
        var titleMatches = titleLower.indexOf(searchValue) !== -1;

        var categoryMatches = true;
        if (categoryValue !== "all") {
          categoryMatches = product.category === categoryValue;
        }

        var priceMatches = true;
        if (maxPriceValue !== "") {
          priceMatches = product.price <= Number(maxPriceValue);
        }

        if (titleMatches && categoryMatches && priceMatches) {
          matchCount = matchCount + 1;

          var card = document.createElement("div");
          card.className = "card";
          card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <div class="title">${product.title}</div>
            <div class="cat">Category : ${product.category}</div>
            <div class="price">$${product.price}</div>
          `;
          productList.appendChild(card);
        }
      });

      countDisplay.textContent = `Total Products : ${matchCount}`;

      if (matchCount === 0) {
        var noResults = document.createElement("p");
        noResults.className = "state-msg";
        noResults.textContent = "No Products Found";
        productList.appendChild(noResults);
      }
    }

    function showVanillaError() {
      countDisplay.textContent = "Total Products : 0";
      productList.innerHTML = "";

      var errorBox = document.createElement("div");
      errorBox.className = "error-box";
      errorBox.innerHTML = `
        <div class="big">❌ Unable to Load Products</div>
        <div class="small">Please try again later.</div>
      `;
      productList.appendChild(errorBox);
    }

    fetch("https://fakestoreapi.com/products")
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then(function (data) {
        vanillaProducts = data;
        populateCategories(data);
        render();
      })
      .catch(function (error) {
        showVanillaError();
      });

    searchInput.addEventListener("input", render);
    categorySelect.addEventListener("change", render);
    priceInput.addEventListener("input", render);
  }, [activeTask]);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const displayError = error || (activeTask === 19 && simulateError); 

  const filtered = useMemo(() => {
    let list = [...products];
    switch (activeTask) {
      case 3: 
        return list.filter((p) => p.price < 100);
      case 4: 
        return list.filter((p) => p.price > 100);
      case 7: 
        return query.trim()
          ? list.filter((p) =>
              p.title.toLowerCase().includes(query.trim().toLowerCase())
            )
          : list;
      case 8: 
        return list.filter((p) => p.category === "electronics");
      case 9: 
        return list.filter((p) => p.category === "men's clothing");
      case 10: 
        return list.filter((p) => p.category === "women's clothing");
      case 11: 
        return list.filter((p) => p.category === "jewelery");
      case 12: 
        return list.slice(0, 5);
      case 13:
        return list.slice(-5);
      case 16: { 
        if (!list.length) return [];
        const best = list.reduce((a, b) =>
          (b.rating?.rate || 0) > (a.rating?.rate || 0) ? b : a
        );
        return [best];
      }
      case 17: { 
        if (!list.length) return [];
        const cheapest = list.reduce((a, b) => (b.price < a.price ? b : a));
        return [cheapest];
      }
      case 18: { 
        if (!list.length) return [];
        const costliest = list.reduce((a, b) => (b.price > a.price ? b : a));
        return [costliest];
      }
      default:
        return list;
    }
  }, [products, activeTask, query]);

  const currentTask = TASKS.find((t) => t.id === activeTask);

  
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, [products]);

  
  const projectFiltered = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery = p.title.toLowerCase().includes(pQuery.trim().toLowerCase());
      const matchesCategory = pCategory === "all" || p.category === pCategory;
      return matchesQuery && matchesCategory;
    });
  }, [products, pQuery, pCategory]);

  return (
    <div id="app">
      <div className="main">
        <div className="top-selector">
          <h1>Product Explorer</h1>
          <select
            className="task-select"
            value={activeTask}
            onChange={(e) => setActiveTask(Number(e.target.value))}
          >
            {TASKS.map((t) => (
              <option key={t.id} value={t.id}>
                {String(t.id).padStart(2, "0")} — {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="headline">
          <h2>Task {activeTask} — {currentTask.label}</h2>
          {activeTask === 19 && !error && (
            <button
              className="task-btn"
              style={{
                color: "#B3421D",
                border: "1px solid #B3421D",
                borderRadius: 6,
                padding: "6px 12px",
              }}
              onClick={() => setSimulateError((s) => !s)}
            >
              {simulateError ? "Restore API" : "Simulate API Failure"}
            </button>
          )}
        </div>
        {activeTask === 21 ? ( 
          <div ref={vanillaRef}></div>
        ) : displayError ? (
          <div className="error-box">
            <div className="big">❌ Unable to Load Products</div>
            <div className="small">Please try again later.</div>
          </div>
        ) : loading ? (
          <div className="state-msg">
            <div className="spinner"></div>
            Loading products...
          </div>
        ) : activeTask === 20 ? (
          <>
            <div className="project-controls">
              <input
                type="text"
                className="project-search"
                placeholder="Search products..."
                value={pQuery}
                onChange={(e) => setPQuery(e.target.value)}
              />
              <select
                className="project-select"
                value={pCategory}
                onChange={(e) => setPCategory(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === "all" ? "All Categories" : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="count-line">Total Products : {projectFiltered.length}</div>

            {projectFiltered.length === 0 ? (
              <div className="state-msg">No products match your search.</div>
            ) : (
              <div className="grid">
                {projectFiltered.map((p) => (
                  <div className="card" key={p.id}>
                    <img src={p.image} alt={p.title} />
                    <div className="title">{p.title}</div>
                    <div className="cat">Category : {p.category}</div>
                    <div className="rating"><Stars rate={p.rating?.rate} /></div>
                    <div className="price">${p.price}</div>
                    <button
                      className="buy-btn"
                      onClick={() => setBoughtId(p.id)}
                    >
                      {boughtId === p.id ? "Added ✓" : "Buy Now"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {activeTask === 1 && ( 
              <div className="count-line">Total Products : {products.length}</div>
            )}

            {activeTask === 7 && ( 
              <div className="search-box">
                <input
                  type="text"
                  placeholder='Try "shirt"...'
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="state-msg">No products match this view.</div>
            ) : activeTask === 2 ? ( 
              <div className="name-list">
                {filtered.map((p) => (
                  <div className="name-row" key={p.id}>{p.title}</div>
                ))}
              </div>
            ) : (
              <div className="grid">
                {filtered.map((p, i) => (
                  <ProductCard p={p} mode={activeTask} index={i} key={p.id} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);