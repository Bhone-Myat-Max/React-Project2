import { FooterTitle } from "@/components/title";

export default function Footer() {
    return <footer className="rounded-t-[100px] bg-black text-white ">
        <section className="m-20">
            <div className="flex gap-10 p-5 justify-between ">
                <div className=" w-1/2">
                    <FooterTitle text="Hipcamp is everywhere you want to camp." />
                    <p className="font-light">Discover unique experiences on ranches, nature preserves, farms,
                        vineyards, and public campgrounds across the U.S. Book tent camping,
                        treehouses, cabins, yurts, primitive backcountry sites, car camping,
                        airstreams, tiny houses, RV camping, glamping tents and more.</p>


                </div>

                <div className="p-2.5  flex gap-8 *:text-white w-1/2" >
                    <div className="w-56 text-black">
                        <FooterTitle text="Get to Know Us" />
                        <ul className="font-light">
                            <li><a href=""> About Us </a></li>
                            <li><a href=""> Rlies & Reservation Policies</a></li>
                            <li><a href="">Accessibility</a></li>
                            <li><a href=""> Media Center</a></li>
                            <li><a href="">Site Map</a></li>
                        </ul>

                    </div>

                    <div className="">
                        <FooterTitle text="Plan With  Us" />
                        <ul>

                            <li><a href="">Find Trip Inspiration </a></li>

                            <li><a href=""> Build a Trip</a></li>
                            <li><a href="">Buy a Pass</a></li>
                            <li><a href="">Enter a Lottery</a></li>
                        </ul>


                    </div>
                    <div className="">
                        <FooterTitle text="Let Us Help You" />
                        <ul>
                            <li><a href="#">Your Account</a></li>
                            <li><a href="#">Your Reservations</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Submit Feedback</a></li>
                        </ul>

                    </div>
                </div>
            </div>

        </section>
        <section className="downloadApp">
            <h3>Download Our App</h3>
            <div className="downloadbtn_display">
                <a href="" style={{ backgroundImage: "url('/image/camp/download-on-the-app-store-apple-2.png')" }}></a>
                <a href="" style={{ backgroundImage: "url('/image/camp/google-play-badge.png')" }}></a>
            </div>
        </section>
        <div className="p-5 text-center w-flil" ><p>© 2020. All right reserved.</p></div>
    </footer>
}