import working from "../assets/working.jpg";
import LiveDash from '../components/liveDash';
import Socials from "../components/socials";

function Home(){
    return(
        <div className="flex flex-col items-center">
            <i><h1>ANDREW WALLACE</h1></i>
            <img src={working} alt="Hang in there cat meme" className="w-[250px]"/>
            <p>Blog site coming soon...</p>
            <LiveDash />
            <Socials />
        </div>
    );
}

export default Home;