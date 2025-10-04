import type { NextApiRequest, NextApiResponse } from "next";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === "GET") {
      const { data, error } = await supabase
        .from("views")
        .select("count")
        .eq("id", 1)
        .single();

      if (error) throw error;
      res.status(200).json({ totalViews: data.count });
    } else if (req.method === "POST") {
      const { data, error } = await supabase
        .from("views")
        .update({ count: supabase.raw("count + 1") })
        .eq("id", 1)
        .select()
        .single();

      if (error) throw error;
      res.status(200).json({ totalViews: data.count });
    } else {
      res.status(405).end(); // Method not allowed
    }
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
}

