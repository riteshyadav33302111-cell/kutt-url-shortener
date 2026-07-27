import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
   
     <main className="bg-pink-50">
<section className="grid grid-cols-2 h-[50vh]">
<div className=" flex flex-col gap-4 items-center justify-center ">
  <p className="text-2xl font-bold"> the best url shortner app till now</p>
 <p> we are most trusted platforn for these tasks.</p>
<li className='flex gap-3 text-white '>
        <Link href="/shorten"><button className='bg-pink-400 shadow-lg rounded-lg font-bold '>Try Now</button></Link>
      <Link href="/github"><button className='bg-pink-400 shadow-lg rounded-lg font-bold'>Github</button></Link>
      </li>
</div>
<div className="bg-red-50 flex justify-start relative">
<Image className="mix-blend-darken" alt="an image for my app" src={"/vector.jpg"} fill={true}/>
</div>
</section>
     </main>
    
  );
}
