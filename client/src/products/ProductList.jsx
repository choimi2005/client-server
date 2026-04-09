import { useEffect } from 'react'
import api from '../api/api'
import { use, useState } from 'react'
import { Link } from 'react-router-dom'
import day from 'dayjs'   


const ProductList = () => {
    
    const [products, setProducts] = useState([]); 
    
    useEffect(() => {
        // API 호출하여 상품 목록 가져오기
        api.get('/products')    
        .then(response => {
            setProducts(response.data); // 상품 목록 상태 업데이트
        })
        .catch(error => {
            console.error('상품 목록 가져오기 실패:', error);
        }); 
    }, []); // 컴포넌트가 처음 렌더링될 때 한 번만 실행     

    
    return (
        <div className="product-list">
            <h2>상품목록 </h2>
            <table>

                <thead>
                    <tr>
                        <th>번호</th>
                        <th>상품명</th>
                        <th>가격</th>
                        <th>등록일</th>
                        <th>작업</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td> <Link to={`/products/${product.id}`}>{product.product_name}</Link></td>
                            
                            <td>{product.price}원</td>
                            <td>{day(product.created_at).format('YYYY-MM-DD HH:mm:ss')}</td>
                            <td><Link to={`/products/${product.id}/update`}>수정</Link></td>
                        </tr>
                    ))}
                </tbody>


            </table>
        
        </div>
    )
}

export default ProductList  