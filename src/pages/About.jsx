import Footer from "../components/footer";
import Socials from "../components/socials";
import Nav from "../components/nav";

function About(){
    return(
        <div className="flex flex-col items-center max-w-full min-h-screen overflow-x-hidden">
            <div className="flex flex-row justify-between w-full ml-0 sm:ml-2 sm:pl-8 sm:pr-8 py-4">
                <Socials />
                <Nav />
            </div>

            <Footer />
        </div>
    );
}

export default About;