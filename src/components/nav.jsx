import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Nav(){
    return(
        <div>
            <nav>
                <Link to='/' className='text-[2rem] p-3'>Projects.</Link>
                <Link to='/' className='text-[2rem] p-3'>Blog.</Link>
                <Link to='/' className='text-[2rem] p-3'>About.</Link>
            </nav>
        </div>
    );
}

export default Nav;