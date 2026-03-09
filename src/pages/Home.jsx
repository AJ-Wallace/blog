import Socials from "../components/socials";
import Nav from "../components/nav";
import Footer from "../components/footer";
import AboutMe from "../components/aboutMe";

function Home(){
    return(
        <div className="flex flex-col items-center max-w-full min-h-screen overflow-x-hidden">
            <div className="flex flex-row justify-between w-full ml-0 sm:ml-2 sm:pl-8 sm:pr-8 py-4">
                <Socials />
                <Nav />
            </div>

            <h1 className="text-[1.6rem] pt-8 sm:text-[4.5rem]">Full-Stack · Mechatronics</h1>
            <h1 className="text-[1rem]/5 sm:text-[2.2rem]/0 text-[#CCC9C6]">Pro libertate.</h1>
            <h1 className="text-[6rem] sm:text-[16rem] xl:text-[38rem]/150 text-[#CCC9C6]">Wallace</h1>

            <div className="flex flex-row justify-between w-full px-2 sm:pl-8 sm:pr-8">
                <p className="text-base sm:text-[2rem]">Hello There</p>
                <p className="text-base sm:text-[2rem]">Hello There</p>
            </div>

            {/* About me widget */}
            <AboutMe />

            {/* top projects widget */}

            {/* blog widget */}

            <Footer />
        </div>
    );
}

export default Home;