import { useParams } from "react-router-dom";
import ProductDetails from "../../components/ProductDetails/ProductDetails.jsx";

export default function ProductPage() {
  const { id } = useParams();

  return (
    <>
      <ProductDetails id={id} />
    </>
  );
}
