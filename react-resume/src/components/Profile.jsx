import profileImage from '../assets/profile-image.png'

export default function Profile(){

  const avatar = profileImage;
  const description = 'My Profile Images';

  const aboutMe = "About Me I am a passionate and dedicated software developer with a deep love for crafting elegant and efficient solutions through code. My journey into the world of programming began with a curiosity that quickly blossomed into a full-fledged obsession. I thrive on the challenge of transforming complex problems into clean, functional, and user-friendly applications. Whether it\'s diving into new technologies, optimizing existing systems, or collaborating on innovative projects, I find immense satisfaction in every line of code I write. My goal is to continuously learn, grow, and contribute to the ever-evolving landscape of software development."


    return (
        <>
            <img
             className="aboutMe"
             src={avatar}
             alt={description}
            />
                
            <section>{aboutMe}</section>
        </>
    )
}