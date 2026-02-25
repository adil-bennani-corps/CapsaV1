import { NextRequest, NextResponse } from "next/server";
import { designPreviewSchema } from "@/lib/validators";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = designPreviewSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Configuration invalide", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const config = parsed.data;

    // In production, this would use sharp to composite the logo onto a bag template.
    // For now, return a configuration summary that the client can use for preview.
    const previewId = `preview_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const preview = {
      id: previewId,
      config: {
        primaryColor: config.primaryColor,
        secondaryColor: config.secondaryColor,
        material: config.material,
        finish: config.finish,
        hasLogo: Boolean(config.logoBase64 || config.logoUrl),
      },
      generatedAt: new Date().toISOString(),
      previewUrl: `/api/design-preview/${previewId}`,
    };

    return NextResponse.json(preview, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la génération du preview" },
      { status: 500 }
    );
  }
}
