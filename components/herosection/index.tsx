
import Button, { ButtonHero } from "@/components/button";
import Title1 from "@/components/title";


export default function Herosection(){
    return <div className="">
            <div className=" flex flex-col bg-no-repeat  h-screen bg-size[length:100%_100vh] bg-center  text-center items-center justify-center rounded-b-[100px]" style={{backgroundImage: "url('/image/camp/bg1.png')"}}>
                <Title1 text="Find Yourself Outside"/>
                <p className="text-white mb-3.5">Book unique camping experiences on over 300,000 campsites, cabins, RV parks, public parks and more. </p>
                <ButtonHero text="Discover"/>
            </div>
        </div>
}