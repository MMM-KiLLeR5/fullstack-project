import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`).then((response) => {
      setProduct(response.data);
    });
    axios.get(`http://localhost:3001/comments?productId=${id}`).then((response) => {
      setComments(response.data);
    });
  }, [id]);

  return (
    <div>
      <h1>Страница товара</h1>
      {product && (
        <div>
          <div>Информация про продавца</div>
          <div>Информация про товар: {product.description}</div>
          <div>Комментарии:</div>
          <ul>
            {comments.map((comment) => (
              <li key={comment.id}>{comment.text}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ProductPage;

