import portrait from '../assets/edited.png'

function AboutMe(){
    return(
        <div className="flex flex-row w-full bg-[#CCC9C6] justify-center pt-4 mx-20">
            <img src={portrait} alt="Andrew Wallace" className='w-45 h-80 sm:w-67.5 sm:h-120'></img>
            <div className='text-left pl-10 sm:pl-50 w-200'>
                <h1 className='text-[1.3rem] sm:text-[2rem]'>About me.</h1>
                <p className='text-[0.8rem] sm:text-[1rem]'>Hi! My name is Andrew Wallace. I am a student at Curtin University in Western Australia studying Mechatronic
                    Engineering and Computer Science.
                </p>

                <a href="/about" className=''>
                    <button>Resume and Other Details</button>
                </a>

            </div>
        </div>
    );
}

export default AboutMe