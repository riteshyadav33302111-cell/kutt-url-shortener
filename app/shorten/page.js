"use client"
import React, { useState } from 'react'
import Link from "next/link";

const Shorten = () => {
    const [url,seturl] = useState("")
    const [shorturl,setshorturl] = useState("")
    const [generated,setGenerated] = useState("")
 const generate = () =>{
  const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const raw = JSON.stringify({
  "url": url,
  "shorturl": shorturl
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("/api/generate", requestOptions)
  .then((response) => response.json())
  .then((result) => {console.log(result)
    setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);
    seturl("")
    setshorturl("")

    alert(result.message)
  })
  .catch((error) => console.error(error));
 }
 const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(generated);
    alert("Link copied!");
  } catch (err) {
    alert("Failed to copy link.");
  }
};
  return (
    <div className='mx-auto max-w-lg bg-pink-100 my-16 p-8 rounded-lg flex flex-col gap-4'>
      <h1 className='font-bold text-2xl'>Generate your short URLs</h1>
      <div className='flex flex-col gap-2'>
        <input type='text'
        value={url}
        className='bg-white rounded-md py-1.5'
         placeholder='Enter your URL'
         onChange={e =>{seturl(e.target.value)}}
         />

        <input type='text'
        value={shorturl}
        className='p-4 bg-white rounded-md py-1.5'
         placeholder='Enter your preffered short URL text'
onChange={e =>{setshorturl(e.target.value)}}
         />
        <button onClick={generate} className='bg-pink-400 shadow-lg rounded-lg font-bold py-2 text-white my-2'>Generate</button>
      {generated && (
  <div className="flex flex-col gap-2">
    <span className="font-bold text-lg">Your Link:</span>

    <Link
      href={generated}
      target="_blank"
      className="text-blue-600 underline"
    >
      {generated}
    </Link>

    <button
      onClick={copyLink}
      className="bg-green-500 text-white px-3 py-2 rounded-md w-fit"
    >
      Copy Link
    </button>
  </div>
)}
      </div>
    </div>
  )
}

export default Shorten
