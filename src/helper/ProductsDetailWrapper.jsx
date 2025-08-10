import { useParams, useNavigate } from "react-router-dom";
import { mockProducts } from "../dummydata";
import { ProductDetail } from "../components/browse/ProductDetail";

const ProductDetailWrapper = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = mockProducts.find((p) => p.id === id);
  if (!product) {
    navigate("/browse-items", { replace: true });
    return null;
  }
  return (
    <ProductDetail product={product} onBack={() => navigate("/browse-items")} />
  );
};

export default ProductDetailWrapper;
