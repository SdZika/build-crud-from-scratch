import { NextApiResponse } from 'next';
import { NextApiRequest } from 'next';
import { supabase } from '@/supabase/client';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {

  if (req.method==="POST") {
    const {email, content} = req.body

    const {data } = await supabase.from('posts').insert([{email, content}])

    return res.status(200).send(data)
  }

  
}