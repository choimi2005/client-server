import { use } from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react';
import api from '../api/api';   

const ProductInfo = () => {
     
    const {id} = useParams();
    const [product, setProduct] = useState(null); // 상품 정보 상태
    const navigate = useNavigate();


    useEffect(() => {
        // API 호출하여 상품 정보 가져오기
        api.get(`/products/${id}`)
            .then(response => {
                setProduct(response.data);
            })
            .catch(error => {
                console.error("Error fetching product:", error);
            });
    }, [id]);// id가 변경될 때마다 상품 정보 다시 가져오기


    return(
        <div className="product-info">
            <h1>Product Info</h1>
            {product ? (
                <div>
                    <h2>{product.product_name}</h2>
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                </div>
            ) : (
                <p>Loading...</p>
            )}


            <div>
                <button onClick={() => navigate('/products')}> 목록

                </button>

                <button onClick={() => {

                    if(!window.confirm('정말로 이 상품을 삭제하시겠습니까?')) {
                        return;    // 삭제 API 호출 취소
                    }

                    api.delete(`/products/${id}`)
                    .then(response => {
                        alert('상품이 성공적으로 삭제되었습니다.');
                        navigate('/products'); // 상품 목록 페이지로 이동
                    })
                    .catch(error => {
                        console.error('상품 삭제 실패:', error);
                        alert('상품 삭제 중 오류가 발생했습니다.');
                    });

                }}> 삭제
                </button>
            </div>

        </div>
     )

}


export default ProductInfo  