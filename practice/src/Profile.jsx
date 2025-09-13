function Profile(){
    const name="mani"
    const age=19
    const isstudent=true
    
    return(
        <div>
            <p>i am profile</p>
            <p>{isstudent===true?"i am a student":"i am not a student"} </p>
        </div>
    )
}
export default Profile;