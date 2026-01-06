import Card from "@/components/Card"

const shopItems = [
    {
        id: 1,
        name: "Pen",
        description: "This is a pen made in china",
        amount: 100
    },
     {
        id: 2,
        name: "Pen 1",
        description: "This is a pen made in china",
        amount: 343
    },
     {
        id: 3,
        name: "Pen 2",
        description: "This is a pen made in china",
        amount: 4545
    },
     {
        id: 4,
        name: "Pen 5",
        description: "This is a pen made in china",
        amount: 4545
    },
     {
        id: 5,
        name: "Pen 4",
        description: "This is a pen made in china",
        amount: 6778
    }, 
    {
        id: 6,
        name: "Pen 6",
        description: "This is a pen made in china",
        amount: 555
    }
]
0
export default function Shop() {
    return <div className="grid grid-cols-4 gap-4 p-4">
        {
            shopItems.map((items)=><Card key={items.id} name={items.name} description={items.description} amount={items.amount}/>)
        }
        
    </div>
}