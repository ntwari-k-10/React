import userImage from '../src/assets/user.png'
export default function Info(){
    return(
        <div className='info'>
        <img src={userImage} alt='Profile picture' width='100%' height='317px'/>
        <div className='name'>
            <h1>Laura Smith</h1>
            <p style={{color: '#F3BF99'}} className='detail'>Frontend Developer</p>
            <p>laurasmith.website</p>
        </div>
        <div className='button-info'>
            <button style={{background:'white' ,color:'black'} } >
                <img src="https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/mail.svg" alt="Email" />
                <p>Email</p>
            </button>
            <button style={{background:'#5093E2' ,color:'white'} }>
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" alt="LinkedIn"/>
                <p>Linkedin</p>
            </button>
        </div>
        

        </div>
    )
}