import { ImageResponse } from "next/og";
import { getHypeLabel } from "@/lib/hype";
import { getProposalBySlug } from "@/lib/data";

export const runtime = "edge";

type OgRouteProps = {
  params: {
    slug: string;
  };
};

export async function GET(_: Request, { params }: OgRouteProps) {
  const proposal = getProposalBySlug(params.slug);

  if (!proposal) {
    return new Response("Not found", { status: 404 });
  }

  const isOnFire = proposal.hypeLevel === "on_fire";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0E1A",
          color: "#F5F5F5",
          padding: 56,
          fontFamily: "Arial"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 24,
            border: "6px solid transparent",
            borderRadius: 28,
            background: isOnFire
              ? "linear-gradient(#0A0E1A,#0A0E1A) padding-box, linear-gradient(135deg,#FF4500,#FFD700,#FF4500) border-box"
              : `linear-gradient(#0A0E1A,#0A0E1A) padding-box, linear-gradient(135deg,${proposal.targetTeam.primaryColor},${proposal.targetTeam.secondaryColor}) border-box`
          }}
        />
        <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 42, fontWeight: 900 }}>FanCall</div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: isOnFire ? "#0A0E1A" : "#FFD700",
              background: isOnFire ? "#FFD700" : "transparent",
              border: "2px solid #FFD700",
              padding: "12px 18px",
              borderRadius: 14
            }}
          >
            {getHypeLabel(proposal.hypeLevel)}
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 34, color: "#9CA3AF", fontWeight: 800 }}>{proposal.player.nationality}</div>
          <div style={{ marginTop: 10, fontSize: 88, lineHeight: 0.92, fontWeight: 900 }}>
            {proposal.player.name}
          </div>
          <div style={{ marginTop: 22, fontSize: 42, color: "#F5F5F5", fontWeight: 900 }}>
            Fan target: {proposal.targetTeam.name}
          </div>
          <div style={{ marginTop: 12, fontSize: 28, color: "#9CA3AF", fontWeight: 700 }}>
            Club watch: {proposal.player.currentTeam ?? "unverified"} · {proposal.position}
          </div>
        </div>
        <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontSize: 42, fontWeight: 900, color: "#FF4500" }}>
              {proposal.supportCount.toLocaleString("en-US")} supporters
            </div>
            <div style={{ marginTop: 8, fontSize: 28, color: "#9CA3AF", fontWeight: 700 }}>
              {proposal.approvalRate}% approval · {proposal.targetTeam.league}
            </div>
          </div>
          <div style={{ fontSize: 28, color: "#F5F5F5", fontWeight: 900 }}>fancall.io</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630
    }
  );
}
