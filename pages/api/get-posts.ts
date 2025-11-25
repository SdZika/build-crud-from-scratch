import { supabase } from "@/supabase/client";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const {data, error} =  await supabase.from("posts").select("*")

  if (error) {res.status(404).send({message: "Something went wrong"})}
  res.status(200).json(data)

  
}