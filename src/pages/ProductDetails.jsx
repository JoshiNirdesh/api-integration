import React, { useEffect, useState } from "react";
import ProductServices from "../services/ProductServices";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const [product, setProduct] = useState([]);
  const { id } = useParams();
  useEffect(() => {
    const fetchData = async () => {
      const data = await ProductServices.getProductById(id);
      setProduct(data);
    };
    fetchData();
  }, []);
  return <div>{product.title}</div>;
};

export default ProductDetails;
