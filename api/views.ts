import type { NextApiRequest, NextApiResponse } from "next";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Fetch the row
    let { data, error } = await supabase
      .from("views")
      .select("id, count")
      .eq("id", 1);

    if (error) throw error;

    // If no row exists, create it
    if (!data || data.length === 0) {
      const { data: newData, error: insertError } = await supabase
        .from("views")
        .insert({ id: 1, count: 0 })
        .select();

      if (insertError) throw insertError;
      data = newData;
    }

    const currentCount = data[0].count;

    if (req.method === "GET") {
      return res.status(200).json({ totalViews: currentCount });
    }

    if (req.method === "POST") {
      const newCount = currentCount + 1;

      const { data: updatedData, error: updateError } = await supabase
        .from("views")
        .update({ count: newCount })
        .eq("id", 1)
        .select();

      if (updateError) throw updateError;

      return res.status(200).json({ totalViews: updatedData[0].count });
    }

    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
}
