// import Button from "@/components/button";
import OfferCard from "@/components/Card/offer-card";
import { GamepadDirectional } from "lucide-react";
import nationalPark from "@/public/image/camp/nationalPark.jpg"
import ActivityCard from "@/components/Card/activity-card";
// import { Button } from "@/components/ui/button"

export default function home(){
    return <div className="bg-[#e8d6d971]">
              {/* <Button>Click me</Button> */}

        {/* <Button text="Read Me" icon={<GamepadDirectional/>} className="w-[120]" variants="secondary" /> */}
        <OfferCard image={nationalPark} title="sdd" desc="ssdd dfdsf sdfdsf sdfdf" /><br />
        <ActivityCard image={nationalPark} title="Avaja Park" desc="Book unique camping experiences on over 300,000 campsites." />
        
    </div>
}