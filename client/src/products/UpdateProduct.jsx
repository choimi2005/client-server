import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import api from '../api/api'    

const UpdateProduct =  () => {
    const {id} = useParams();
    const navigate = useNavigate(); 

    const [formData, setFormData] = useState({
        productName: '',
        price: ''
    });     


    useEffect(() => {
        // API 호출하여 상품 정보 가져오기
        api.get(`/products/${id}`)
            .then(response => {
                const product = response.data;
                setFormData({
                    productName: product.product_name || '',
                    price: product.price || ''
                });
            })
            .catch(error => {
                console.error('상품 정보를 가져오는 중 오류 발생:', error);
            });
    }, [id]);


 // 폼 입력값 변경처리 

    const handleInputChange = (e) => {
        const {name, value} = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

    }

    // 폼 제출 처리 
    const handleSubmit = (e) => {
        e.preventDefault(); // 폼 제출 시 페이지 새로고침 방지
        api.put(`/products/${id}`, formData)
        .then(response => {
            alert('상품이 성공적으로 수정되었습니다.');
            navigate(`/products/${id}`);
        })
        .catch(error => {
            console.error('상품 수정 중 오류 발생:', error);
        });
    }

    return(
        <div className="update-product">
            <h1>Update Product</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="productName">상품명:</label>
                    <input type="text" id="productName" name="productName" 
                    value={formData.productName || ''} onChange={handleInputChange} />
                </div>
                <div>
                    <label htmlFor="price">가격:</label>
                    <input type="number" id="price" name="price" 
                    value={formData.price || ''} onChange={handleInputChange} />
                </div>
                <button type="submit">수정</button>
            </form>

        </div>
    )
}   

export default UpdateProduct