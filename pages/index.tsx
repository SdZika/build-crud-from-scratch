import { supabase } from "@/supabase/client";
import { useEffect, useState } from "react";

interface Post {
  id: number;
  email: string;
  content: string;
}

export default function Home() {

  const [posts, setPosts] = useState<Post[] | null>([])

  useEffect( () => {
      const fetchData = async() => {
        const { data: posts, error } = await supabase.from('posts').select('*')
        
        if (error) {
          console.error("Something get wrong")
        }
        
        setPosts(posts)
      }
      fetchData()
  }, [])

  //console.log(data)

  return (
    <div>
    
      {posts?.map((post,index) => (
        <div key={index}>
          <p>{post.email}</p>
          <p>{post.content}</p>
        </div>
      ))}

    </div>
  );
}
