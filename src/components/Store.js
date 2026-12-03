import { useEffect, useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBagShopping,
  faCheck,
  faPlus,
  faMinus,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import Dialog from "@/common/Dialog";
import AuthRequiredDialog from "@/components/AuthRequiredDialog";
import { useAuth } from "@/context/AuthContext";
import {
  storeData,
  storeDataUpdatedAt,
  storeSourceUrl,
} from "@/data/StoreData";
import "@/scss/Store.scss";

const categories = ["추천", "콤보", "팝콘", "음료", "스낵", "캐릭터굿즈"];
const products = storeData;

const formatPrice = (price) => `${price.toLocaleString("ko-KR")}원`;

function Store() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState("추천");
  const [cart, setCart] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [authRequired, setAuthRequired] = useState(false);

  const visibleProducts = useMemo(
    () =>
      activeCategory === "추천"
        ? products.filter((product) => product.featured)
        : products.filter((product) => product.category === activeCategory),
    [activeCategory]
  );
  const cartItems = products.filter((product) => cart[product.id] > 0);
  const cartCount = cartItems.reduce(
    (total, product) => total + cart[product.id],
    0
  );
  const cartTotal = cartItems.reduce(
    (total, product) => total + product.price * cart[product.id],
    0
  );

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!user) {
      setCart({});
      setCartOpen(false);
    }
  }, [user]);

  const changeQuantity = (productId, amount) => {
    if (!user) {
      setAuthRequired(true);
      return;
    }
    setCart((current) => {
      const nextQuantity = (current[productId] || 0) + amount;
      const nextCart = { ...current };
      if (nextQuantity <= 0) delete nextCart[productId];
      else nextCart[productId] = nextQuantity;
      return nextCart;
    });
  };

  const addToCart = (product) => {
    if (!user) {
      setSelectedProduct(null);
      setAuthRequired(true);
      return;
    }
    changeQuantity(product.id, 1);
    setToast(`${product.name}을(를) 담았어요.`);
    setSelectedProduct(null);
  };

  const openCart = () => {
    if (!user) {
      setAuthRequired(true);
      return;
    }
    setCartOpen(true);
  };

  return (
    <>
    <section aria-labelledby="store-title" className="store" id="store">
      <div className="section-shell">
        <div className="store-notice">
          <div>
            <span className="eyebrow">A LITTLE EXTRA</span>
            <p>영화 한 편을 더 기분 좋게</p>
          </div>
          <div className="store-notice-source">
            <span className="store-notice-text">
              CGV 공식 스토어 기준 · {storeDataUpdatedAt} 스냅샷
            </span>
            <a href={storeSourceUrl} rel="noreferrer" target="_blank">
              공식 스토어 <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        </div>
        <div className="section-heading store-heading">
          <div>
            <h2 id="store-title">스토어</h2>
            <p>오늘의 관람을 완성하는 작은 즐거움.</p>
          </div>
          <button
            aria-label={`장바구니 보기, ${cartCount}개 상품`}
            className="cart-button"
            onClick={openCart}
            type="button"
          >
            <FontAwesomeIcon icon={faBagShopping} />
            <span>장바구니</span>
            <strong>{cartCount}</strong>
          </button>
        </div>
        <div aria-label="스토어 카테고리 필터" className="store-tabs" role="group">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={activeCategory === category ? "active" : ""}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        <div className="store-product-grid">
          {visibleProducts.map((product) => (
            <article className="store-product-card" key={product.id}>
              <button
                aria-label={`${product.name} 자세히 보기`}
                className="store-product-image"
                onClick={() => setSelectedProduct(product)}
                type="button"
              >
                <img alt="" loading="lazy" src={product.image} />
                <span>자세히 보기</span>
              </button>
              <div className="store-product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.detail}</p>
                <div>
                  <strong>{formatPrice(product.price)}</strong>
                  <button
                    aria-label={`${product.name} 장바구니에 담기`}
                    onClick={() => addToCart(product)}
                    type="button"
                  >
                    <FontAwesomeIcon icon={faPlus} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="store-footer-note">
          <span>CGV STORE</span>
          <p>상품 정보는 CGV 공식 스토어 스냅샷이며, 주문·결제 기능은 연결되지 않습니다.</p>
          <button className="text-link" onClick={openCart} type="button">
            장바구니 확인 <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
        {toast && (
          <p aria-live="polite" className="store-toast" role="status">
            <FontAwesomeIcon icon={faCheck} /> {toast}
          </p>
        )}
      </div>
      {selectedProduct && (
        <Dialog
          className="product-dialog"
          onClose={() => setSelectedProduct(null)}
          title={selectedProduct.name}
        >
          <img alt="" className="product-dialog-image" src={selectedProduct.image} />
          <span className="product-dialog-category">{selectedProduct.category}</span>
          <p className="product-dialog-detail">{selectedProduct.detail}</p>
          <div className="product-dialog-bottom">
            <strong>{formatPrice(selectedProduct.price)}</strong>
            <button
              className="primary-button"
              onClick={() => addToCart(selectedProduct)}
              type="button"
            >
              장바구니 담기 <FontAwesomeIcon icon={faPlus} />
            </button>
          </div>
          <p className="product-demo-note">
            실제 CGV 상품 정보를 참고한 포트폴리오 데모입니다. 주문·결제는 불가합니다.
          </p>
        </Dialog>
      )}
      {cartOpen && user && (
        <Dialog
          className="cart-dialog"
          onClose={() => setCartOpen(false)}
          title="장바구니"
        >
          {cartItems.length ? (
            <>
              <ul className="cart-items">
                {cartItems.map((product) => (
                  <li key={product.id}>
                    <img alt="" src={product.image} />
                    <span className="cart-item-copy">
                      <strong>{product.name}</strong>
                      <small>{formatPrice(product.price)}</small>
                    </span>
                    <span className="quantity-control">
                      <button
                        aria-label={`${product.name} 수량 줄이기`}
                        onClick={() => changeQuantity(product.id, -1)}
                        type="button"
                      >
                        <FontAwesomeIcon icon={faMinus} />
                      </button>
                      <span>{cart[product.id]}</span>
                      <button
                        aria-label={`${product.name} 수량 늘리기`}
                        onClick={() => changeQuantity(product.id, 1)}
                        type="button"
                      >
                        <FontAwesomeIcon icon={faPlus} />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="cart-total">
                <span>예상 합계</span>
                <strong>{formatPrice(cartTotal)}</strong>
              </div>
              <button className="primary-button checkout-demo-button" disabled type="button">
                결제 기능은 데모에서 제공하지 않습니다
              </button>
              <p className="product-demo-note">
                이 장바구니는 브라우저 메모리에서만 유지되며 주문·결제되지 않습니다.
              </p>
            </>
          ) : (
            <div className="cart-empty">
              <FontAwesomeIcon icon={faBagShopping} />
              <strong>장바구니가 비어 있어요.</strong>
              <span>마음에 드는 상품을 담아보세요.</span>
              <button
                className="secondary-button"
                onClick={() => setCartOpen(false)}
                type="button"
              >
                상품 둘러보기
              </button>
            </div>
          )}
        </Dialog>
      )}
    </section>
    {authRequired && (
      <AuthRequiredDialog
        message="장바구니는 로그인 후 이용할 수 있어요."
        onClose={() => setAuthRequired(false)}
        onAuthenticated={() => setAuthRequired(false)}
      />
    )}
    </>
  );
}

export default Store;
