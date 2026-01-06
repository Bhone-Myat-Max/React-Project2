export default function Title1(prop:{text:string}){
    return <h1 className="text-7xl font-extrabold text-white mb-3.5">{prop.text}</h1>
}
export  function Title2(prop:{text:string}){
    return <h1 className="text-4xl font-bold mb-10">{prop.text}</h1>
}
export  function FooterTitle(prop:{text:string}){
    return <h1 className="text-xl font-bold mb-10">{prop.text}</h1>
}