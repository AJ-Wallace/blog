import working from "../assets/working.jpg";
import LiveDash from '../components/liveDash';
import Socials from "../components/socials";
import Nav from "../components/nav";

function Home(){
    return(
        <div className="flex flex-col items-center w-full min-h-screen scrollbar-hidden">
            <div className="flex flex-row justify-between w-full">
                <Socials />
                <Nav />
            </div>
            <h1 className="text-[4.5rem]">Full-Stack · Mechatronics</h1>
            <h1 className="text-[2.2rem]/0 text-[#CCC9C6]">Pro libertate.</h1>
            <h1 className="text-[38rem]/150 text-[#CCC9C6]">Wallace</h1>
            <div className="flex flex-row justify-between w-full">
                <p className="">Hello There</p>
                <p className="">Hello There</p>
            </div>
        </div>
    );
}

export default Home;