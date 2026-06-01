// prisma/seed.ts
import {
  PrismaClient,
  Lane,
  CardStatus,
  CampaignPhase,
  ApprovalMode,
  MediaType,
  ReleaseMode,
  PerformanceClass,
} from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Seed Ideas
  const idea1 = await prisma.idea.create({
    data: {
      title: "Soft Hands Business Card",
      lane: Lane.FAKE_BRAND,
      status: CardStatus.RAW_SPARK,
      phase: CampaignPhase.SEED_CONTAMINATION,
      hook:
        "Soft Hands Film Group business card appears on a wedding table with one corrupted frame",
      caption:
        "At Soft Hands, we believe every love story deserves to be remembered exactly how it felt.",
      goal: "Introduce Soft Hands as a wedding film brand with subtle unease.",
      viewerEmotion: "Curiosity",
      spoilerLevel: 0,
      approvalMode: ApprovalMode.AUTO_ELIGIBLE,
      requiredAssets: ["business_card.jpg"],
      missingAssets: [],
    },
  });

  const idea2 = await prisma.idea.create({
    data: {
      title: "Evidence: Wedding Ring",
      lane: Lane.EVIDENCE_LORE,
      status: CardStatus.RAW_SPARK,
      phase: CampaignPhase.SEED_CONTAMINATION,
      hook: "A ring recovered from the passenger side floor mat.",
      caption: "Evidence 04: ring recovered from passenger-side floor mat.",
      goal: "Introduce the evidence lane with a single object and mystery.",
      viewerEmotion: "Suspicion",
      spoilerLevel: 1,
      approvalMode: ApprovalMode.APPROVAL_REQUIRED,
      requiredAssets: ["ring_car.jpg"],
      missingAssets: [],
    },
  });

  // Seed MediaAssets
  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Business Card",
        filePath: "assets/business_card.jpg",
        mediaType: MediaType.PHOTO,
        lane: Lane.FAKE_BRAND,
        scene: "Wedding reception introduction",
        character: null,
        spoilerLevel: 0,
        visualStrength: 80,
        audioStrength: 0,
        editStatus: "RAW",
        releaseStatus: "UNUSED",
        notes:
          "A clean wedding-brand card with subtle glitch.",
      },
      {
        name: "Ring in Car",
        filePath: "assets/ring_car.jpg",
        mediaType: MediaType.PHOTO,
        lane: Lane.EVIDENCE_LORE,
        scene: "Car interior",
        character: null,
        spoilerLevel: 1,
        visualStrength: 85,
        audioStrength: 0,
        editStatus: "RAW",
        releaseStatus: "UNUSED",
        notes: "Evidence object: a ring found on the car floor.",
      },
    ],
    skipDuplicates: true,
  });

  // Seed ShotRequests
  await prisma.shotRequest.createMany({
    data: [
      {
        title: "Shoot Soft Hands business card stills",
        priority: "HIGH",
        lane: Lane.FAKE_BRAND,
        reason:
          "Need high-quality stills of Soft Hands business card for the introduction posts.",
        shots: [
          "Close-up of card on table",
          "Card being handed over",
          "Card on the reception table with soft focus",
        ],
        framing: "Macro/close",
        movement: "Static or slow reveal",
        props: ["Soft Hands card", "Table setting"],
        location: "Wedding table",
        actorNeeded: null,
        audioNeeded: null,
        deadline: "Week 1",
        status: "OPEN",
      },
      {
        title: "Ring in Car Evidence Photos",
        priority: "MEDIUM",
        lane: Lane.EVIDENCE_LORE,
        reason:
          "Capture multiple angles of the ring in the car interior for evidence posts.",
        shots: [
          "Ring close-up on car floor",
          "Ring under seat",
          "Ring and dirt on car mat",
        ],
        framing: "Macro/close",
        movement: "Static",
        props: ["Ring", "Car mat"],
        location: "Car interior",
        actorNeeded: null,
        audioNeeded: null,
        deadline: "Week 1",
        status: "OPEN",
      },
    ],
  });

  // Seed a ReleasePost
  const releasePost = await prisma.releasePost.create({
    data: {
      ideaId: idea1.id,
      title: "Soft Hands Business Card Introduction Post",
      platform: "Instagram",
      account: "Soft Hands Film Group",
      caption: idea1.caption!,
      cta: "Follow for more.",
      scheduledFor: new Date(),
      releaseMode: ReleaseMode.EXPORT_PACKAGE,
      status: CardStatus.READY_FOR_RELEASE,
      assetPaths: ["assets/business_card.jpg"],
      approvalRequired: false,
      safetyChecklist: {
        items: ["No spoilers", "Brand aesthetic check"],
      },
    },
  });

  // Seed Performance for the release post
  await prisma.performance.create({
    data: {
      releasePostId: releasePost.id,
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      saves: 0,
      followsGained: 0,
      profileVisits: 0,
      linkClicks: 0,
      classification: PerformanceClass.USEFUL,
    },
  });

  // Seed a CampaignRule
  await prisma.campaignRule.create({
    data: {
      key: "WEEKLY_FUEL_THRESHOLD",
      value: {
        hooks: 7,
        evidence: 5,
        BTS: 4,
        fakeBrand: 3,
        character: 3,
        interaction: 2,
        conversion: 2,
      },
      notes: "Minimum posts per lane per week for a healthy campaign.",
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());