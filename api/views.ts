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
      // 1. Get current count
      const { data, error } = await supabase
        .from("views")
        .select("count")
        .eq("id", 1)
        .single();

      if (error) throw error;

      const newCount = (data?.count || 0) + 1;

      // 2. Update count
      const { data: updatedData, error: updateError } = await supabase
        .from("views")
        .update({ count: newCount })
        .eq("id", 1)
        .select()
        .single();

      if (updateError) throw updateError;

      res.status(200).json({ totalViews: updatedData.count });
    } else {
      res.status(405).end();
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
}

