import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Feed = () => {
    const navigate = useNavigate()

    const [posts, setPosts] = useState([
        
       { 
        _id : '1',
        image :'https://t3.ftcdn.net/jpg/02/70/35/00/360_F_270350073_WO6yQAdptEnAhYKM5GuA9035wbRnVJSr.jpg',
        caption : 'Beautiful Scenery'
    }
    ])

    useEffect(()=>{
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            setPosts(res.data.posts.reverse())
        })
    },[])
    

    
  return (
    <div>
             <div className='flex justify-end mb-2 mt-5'>
          <button onClick={()=>navigate("/create-post")} className='bg-green-600 rounded-md px-10 py-5 active:scale-90  '>Create Post</button>
        </div>
   <section className='feed-section'>
    {
        posts.length>0 ?(
            posts.map((post)=>(
                <div key={post._id} className='post-card'>
                    <img src={post.image} alt={post.caption} />
                    <p>{post.caption} </p>
                    <p className="text-sm text-gray-500">
                           {post.createdAt?
                           new Date(post.createdAt).toLocaleString():'Old posts'}
                                 </p>
                                 
                </div>
            ) )
        ) :(
            <h1>No post available</h1>
        )
    }

   </section>
   </div>
  )
}

export default Feed
