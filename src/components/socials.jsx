import YT_ICON from '../assets/youtube.png'
import GITHUB_ICON from '../assets/github.png'
import LINKEDIN_ICON from '../assets/linkedin.png'

function Socials(){
    return(
        <div className='flex flex-row gap-2'>
            <a href='https://www.youtube.com/@ajwallz'><img src={YT_ICON} alt="youtube icon" className="w-[30px]"/></a>
            <a href='https://www.linkedin.com/in/wallaceaj'><img src={LINKEDIN_ICON} alt="youtube icon" className="w-[30px]"/></a>
            <a href='https://github.com/AJ-Wallace'><img src={GITHUB_ICON} alt="youtube icon" className="w-[30px]"/></a>
        </div>
    );
}

export default Socials;