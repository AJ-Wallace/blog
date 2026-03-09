import React, {useState} from "react";

function ProjectCard(props){

    const [isHovered, setIsHovered] = useState(false);

    return(
        <div onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} className={`w-45 h-45 bg-[#CCC9C6] rounded-2xl overflow-clip text-left
        ${isHovered ? 'scale-110' : 'scale-100'}`}>
            <img src={props.image} className={`w-45 ${isHovered ? 'h-30' : 'h-45'}`}/>
            <h1>{props.name}</h1>
        </div>
    );
}

export default ProjectCard;