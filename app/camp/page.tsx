import About from "@/components/About"
import Campingcard from "@/components/campingCard"
import Footer from "@/components/footer"
import Herosection from "@/components/herosection"
import Navbar from "@/components/navbar/input"
import Title1, { Title2 } from "@/components/title"

const campingItems = [
    {
        id: 1,
        name: "Kindred Spirits Cabin",
        price: 57800,
        description: "Book unique camping experiences on over 300,000 campsites.",
        image: "/image/camp/zach-betten-K9olx8OF36A-unsplash.png",


    },
    {
        id: 2,
        name: "Kindred Spirits Cabin",
        price: 78000,
        description: "Book unique camping experiences on over 300,000 campsites.",
        image: "/image/camp/zach-betten-K9olx8OF36A-unsplash.png",


    },
    {
        id: 3,
        name: "Kindred Spirits Cabin",
        price: 856000,
        description: "Book unique camping experiences on over 300,000 campsites.",
        image: "/image/camp/zach-betten-K9olx8OF36A-unsplash.png",


    },
    {
        id: 4,
        name: "Kindred Spirits Cabin",
        price: 597600,
        description: "Book unique camping experiences on over 300,000 campsites.",
        image: "/image/camp/zach-betten-K9olx8OF36A-unsplash.png",


    },

]


export default function Shop() {
    return <div>
        <Navbar />
        <Herosection />
        <main>
            <div className="py-10 px-40">
                <div className="text-center"><Title2 text="About Us"/></div>
                <About/>
            </div>
            <div className="py-10 px-40">
                <div className="text-center"> <Title2 text="Explore Destinations & Activities"/> </div>
                {/* <div className="grid grid-cols-4 gap-4 p-5 m-3"> */}
                <div className="flex flex-wrap gap-6">

                    {
                        campingItems.map((items) => <Campingcard key={items.id} name={items.name} description={items.description} price={items.price} image={items.image} />)
                    }

                </div>
            </div>

        </main>
        <Footer />
    </div>

}

