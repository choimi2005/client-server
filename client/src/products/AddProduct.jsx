
import { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
const AddProduct = () => {  

    const [formData, setFormData] = useState({
        productName: '',
        price: ''
    });

    const { productName, price } = formData;

    const navigate = useNavigate();

    // 폼 입력값 변경 처리
    const handleInputChange = (e) => {
        const {name, value} = e.target;
    
    setFormData({
        ...formData,
        [name]: value // name이 productName 또는 price인 경우 해당 값 업데이트
        });
    }


// 폼 제출 처리
const handleSubmit = (e) => {
        e.preventDefault(); // 폼 제출 시 페이지 새로고침 방지  
        // API 호출하여 상품 등록
        api.post('/products', formData) 
        .then(response => {
            alert('상품이 성공적으로 등록되었습니다.' );
            console.log(response.data);
            
            navigate('/products'); // 상품 목록 페이지로 이동   
        })
        .catch(error => {
            console.error('상품 등록 실패:', error);
            alert('상품 등록 중 오류가 발생했습니다.');
        }); 

    }



    return(
        <div className="add-product">
            <h2>상품 등록</h2> 
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="productName">상품명:</label>
                    <input type="text" 
                        name="productName"
                        value={productName} 
                        onChange={handleInputChange} required />
                </div>
                <div>
                    <label htmlFor="price">가격:</label>
                    <input type="number" 
                            name="price"
                            value={price} 
                            onChange={handleInputChange} required />
                </div>
                <button type="submit">등록</button>
            </form>
        </div>


    )

}

export default AddProduct