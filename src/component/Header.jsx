import {Link} from 'react-router';

function Header(){
    return (
         <header>
            <h1>Routing</h1>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/about">About</Link>
                </li>
                {/* <li>
                    <Link to="/404">NotFound</Link>
                </li> */}
            </ul>
      </header>
    )
}

export default Header;