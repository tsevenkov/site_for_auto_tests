import React, { useState, useEffect } from 'react';
import './Pages.css';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState(new Set());
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    brand: '',
    rating: ''
  });
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');

  // Генерация товаров
  useEffect(() => {
    const categories = ['Электроника', 'Одежда', 'Дом и сад', 'Спорт', 'Книги', 'Красота'];
    const brands = ['Apple', 'Samsung', 'Dell', 'HP', 'Lenovo', 'Sony', 'LG', 'Xiaomi'];
    const productNames = {
      'Электроника': ['Ноутбук', 'Смартфон', 'Планшет', 'Наушники', 'Телевизор', 'Клавиатура'],
      'Одежда': ['Рубашка', 'Джинсы', 'Куртка', 'Платье', 'Кроссовки', 'Сумка'],
      'Дом и сад': ['Кофеварка', 'Пылесос', 'Утюг', 'Чайник', 'Микроволновка', 'Блендер'],
      'Спорт': ['Кроссовки', 'Мяч', 'Гантели', 'Коврик', 'Велосипед', 'Ракетка'],
      'Книги': ['Роман', 'Учебник', 'Справочник', 'Детская книга', 'Комикс', 'Энциклопедия'],
      'Красота': ['Крем', 'Шампунь', 'Помада', 'Тушь', 'Парфюм', 'Маска']
    };

    const generateProducts = () => {
      return Array.from({ length: 200 }, (_, i) => {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const names = productNames[category];
        const name = names[Math.floor(Math.random() * names.length)];
        const brand = brands[Math.floor(Math.random() * brands.length)];

        return {
          id: i + 1,
          name: `${name} ${brand} ${i + 1}`,
          price: Math.floor(Math.random() * 100000) + 1000,
          category,
          brand,
          rating: (Math.random() * 2 + 3).toFixed(1), // От 3 до 5
          reviews: Math.floor(Math.random() * 1000),
          inStock: Math.random() > 0.1,
          discount: Math.random() > 0.7 ? Math.floor(Math.random() * 50) + 5 : 0,
          image: ['📱', '💻', '🎧', '👕', '📚', '🏠', '⚽', '💄'][Math.floor(Math.random() * 8)]
        };
      });
    };

    setProducts(generateProducts());
  }, []);

  // Фильтрация и поиск
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filters.category || product.category === filters.category;
    const matchesBrand = !filters.brand || product.brand === filters.brand;
    const matchesMinPrice = !filters.minPrice || product.price >= parseInt(filters.minPrice);
    const matchesMaxPrice = !filters.maxPrice || product.price <= parseInt(filters.maxPrice);
    const matchesRating = !filters.rating || parseFloat(product.rating) >= parseFloat(filters.rating);

    return matchesSearch && matchesCategory && matchesBrand && matchesMinPrice && matchesMaxPrice && matchesRating;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const toggleFavorite = (productId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
    } else {
      newFavorites.add(productId);
    }
    setFavorites(newFavorites);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="shop-page">
      <div className="page-header">
        <h1>Интернет-магазин</h1>
        <p>Каталог товаров с корзиной и фильтрами</p>
      </div>

      <div className="shop-layout">
        {/* Боковые фильтры */}
        <aside className="shop-sidebar">
          <div className="filter-section">
            <h3>Поиск</h3>
            <input
              type="text"
              className="form-input"
              placeholder="Поиск товаров..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-section">
            <h3>Категория</h3>
            <select
              className="form-input"
              value={filters.category}
              onChange={(e) => setFilters({...filters, category: e.target.value})}
            >
              <option value="">Все категории</option>
              {Array.from(new Set(products.map(p => p.category))).map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="filter-section">
            <h3>Цена</h3>
            <div className="price-inputs">
              <input
                type="number"
                className="form-input"
                placeholder="От"
                value={filters.minPrice}
                onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
              />
              <input
                type="number"
                className="form-input"
                placeholder="До"
                value={filters.maxPrice}
                onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
              />
            </div>
          </div>

          <div className="filter-section">
            <h3>Бренд</h3>
            <select
              className="form-input"
              value={filters.brand}
              onChange={(e) => setFilters({...filters, brand: e.target.value})}
            >
              <option value="">Все бренды</option>
              {Array.from(new Set(products.map(p => p.brand))).sort().map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>

          <div className="filter-section">
            <h3>Рейтинг</h3>
            <select
              className="form-input"
              value={filters.rating}
              onChange={(e) => setFilters({...filters, rating: e.target.value})}
            >
              <option value="">Любой рейтинг</option>
              <option value="4">4+ звезд</option>
              <option value="4.5">4.5+ звезд</option>
            </select>
          </div>

          <button 
            className="btn btn-outline btn-full"
            onClick={() => setFilters({category: '', minPrice: '', maxPrice: '', brand: '', rating: ''})}
          >
            Сбросить фильтры
          </button>
        </aside>

        <main className="shop-main">
          {/* Панель сортировки и корзина */}
          <div className="shop-controls">
            <div className="sort-controls">
              <label>Сортировка:</label>
              <select
                className="form-input"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">По названию</option>
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
                <option value="rating">По рейтингу</option>
              </select>
            </div>

            <div className="cart-info">
              🛒 Корзина: {cartItemsCount} товаров на {cartTotal.toLocaleString('ru-RU')} ₽
            </div>
          </div>

          {/* Сетка товаров */}
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                {product.discount > 0 && (
                  <div className="product-badge">-{product.discount}%</div>
                )}
                <div className="product-image">{product.image}</div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-category">{product.category}</div>
                  <div className="product-rating">
                    ⭐ {product.rating} ({product.reviews} отзывов)
                  </div>
                  <div className="product-price">
                    {product.discount > 0 && (
                      <span className="old-price">
                        {Math.floor(product.price / (1 - product.discount / 100)).toLocaleString('ru-RU')} ₽
                      </span>
                    )}
                    <span className="current-price">
                      {product.price.toLocaleString('ru-RU')} ₽
                    </span>
                  </div>
                  <div className="product-actions">
                    <button
                      className={`btn btn-primary btn-sm ${!product.inStock ? 'disabled' : ''}`}
                      disabled={!product.inStock}
                      onClick={() => addToCart(product)}
                    >
                      {product.inStock ? '🛒 В корзину' : 'Нет в наличии'}
                    </button>
                    <button
                      className={`btn btn-outline btn-sm ${favorites.has(product.id) ? 'active' : ''}`}
                      onClick={() => toggleFavorite(product.id)}
                    >
                      {favorites.has(product.id) ? '❤️' : '🤍'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <h3>Товары не найдены</h3>
              <p>Попробуйте изменить параметры поиска или фильтры</p>
            </div>
          )}

          <div className="products-count">
            Показано {filteredProducts.length} из {products.length} товаров
          </div>
        </main>
      </div>

      {/* Плавающая корзина */}
      {cart.length > 0 && (
        <div className="floating-cart">
          <div className="cart-summary">
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <span>{item.name}</span>
                  <span>{item.quantity}x {item.price.toLocaleString('ru-RU')} ₽</span>
                </div>
              ))}
            </div>
            <div className="cart-total">
              Итого: {cartTotal.toLocaleString('ru-RU')} ₽
            </div>
            <button className="btn btn-primary">
              Оформить заказ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
