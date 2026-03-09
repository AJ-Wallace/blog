import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Nav(){
    return(
        <div className='pr-2'>
            <nav>
                <Link to='/projects' className='text-[1rem] sm:text-[2rem] sm:p-3'>Projects.</Link>
                <Link to='/blog' className='text-[1rem] sm:text-[2rem] pl-2 sm:p-3'>Blog.</Link>
                <Link to='/about' className='text-[1rem] sm:text-[2rem] pl-2 sm:p-3'>About.</Link>
            </nav>
        </div>
    );
}

export default Nav;