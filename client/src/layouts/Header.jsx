


import {NavLink} from 'react-router-dom'

const Header = () =>{
    
    return(
        <header className="header">           
            <nav>
                <NavLink to = "/">home</NavLink>
                <NavLink to = "/products">상품 목록</NavLink>
                <NavLink to = "/products/new">상품 등록</NavLink>
            </nav>
            <h1>My App</h1>
        </header>
    )
}

export default Header