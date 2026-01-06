import Image from "next/image";
import Button from "@/components/button";
export default function About() {
    return <section className="grid grid-cols-2 items-center gap-36 ">

        <div className="about-img" id="special-img">

            <Image alt="Blank Image" className="w-full h-150 rounded-2xl object-cover" src="/image/camp/nationalPark.jpg" width={500} height={300}></Image>


        </div>



        <div className="about-text *:mb-6">
            <h3 className="text-orange-600 uppercase tracking-tight text-3xl">Jim Corbett National Park</h3>
            <h2 className="font-bold text-6xl">Do you want to try a new camping lifestyle?</h2>
            <p>You will be amazed if you take part in this collaboration Camping trip at India.
                The first national park of India certainly deserves the first place on our list. Located in the terai region of Uttarakhand, it was specifically created to protect the Bengal tiger, in 1936.
                Its lush hills all around, thick forest cover and wide, open grasslands are prime big cat territory. Moreover, the park is home to around 650 species of birds, so remember to bring a camera.
                All five zones of Corbett National Park — Dikhala, Bijrani, Jhirna, Durgadevi and Dhela — are open for tourists.</p>
            <Button text="Read More" className=""/>
        </div>
    </section>
}