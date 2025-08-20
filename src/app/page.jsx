import Image from "next/image";

export default function Home(){
  return (
    <>
      <h1>welcome to react class</h1>
      <div className="flex">

      <Image src={'/sky.jpg'}  alt="sky at night" width={500} height={500}/>
      
      <Image src={'https://images.unsplash.com/photo-1500295771654-ba174ead99a9?q=80&w=1033&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}  alt="sky at night" width={500} height={500}/>
      </div>
    </>
  )
}