import Footer from "../components/footer";
import Socials from "../components/socials";
import Nav from "../components/nav";
import ProjectCard from "../components/projectCard";

function Projects(){
    return(
        <div className="flex flex-col items-center max-w-full min-h-screen overflow-x-hidden">
            <div className="flex flex-row justify-between w-full ml-0 sm:ml-2 sm:pl-8 sm:pr-8 py-4">
                <Socials />
                <Nav />
            </div>

            <div className="flex flex-row gap-10">
                <ProjectCard image='./public/working.jpg' name='Project'/>
                <ProjectCard image='./public/working.jpg' name='Project'/>
                <ProjectCard image='./public/working.jpg' name='Project'/>
                <ProjectCard image='./public/working.jpg' name='Project'/>
            </div>
            
            <Footer />
        </div>
    );
}

export default Projects;