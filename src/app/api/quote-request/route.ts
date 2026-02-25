import { NextRequest, NextResponse } from "next/server";
import { quoteRequestSchema } from "@/lib/validators";
import { createClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = quoteRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données invalides", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const supabase = createClient();
    const { error: dbError } = await supabase.from("leads").insert({
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone || null,
      role: data.role || null,
      monthly_volume: data.monthlyVolume,
      estimated_roi: data.estimatedROI || null,
      design_config: data.designConfig || null,
      message: data.message || null,
      source: data.source,
    });

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      return NextResponse.json(
        { error: "Erreur lors de l'enregistrement" },
        { status: 500 }
      );
    }

    // CRM webhook (HubSpot/Pipedrive) - placeholder
    if (process.env.CRM_WEBHOOK_URL) {
      await fetch(process.env.CRM_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(console.error);
    }

    return NextResponse.json(
      { success: true, message: "Demande de devis enregistrée" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
