"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { StudioChrome } from "@/components/studio/StudioChrome";
import { NailShapePicker } from "@/components/studio/NailShapePicker";
import { PODSubtypePicker } from "@/components/studio/PODSubtypePicker";
import { AssetUploader } from "@/components/studio/AssetUploader";
import { GenerationStage } from "@/components/studio/GenerationStage";
import { ImageResultGallery } from "@/components/studio/ImageResultGallery";
import { VideoAnalysisStage } from "@/components/studio/VideoAnalysisStage";
import { VideoGenerationStage } from "@/components/studio/VideoGenerationStage";
import { VideoResultPlayer } from "@/components/studio/VideoResultPlayer";
import { NeonButton } from "@/components/shared/NeonButton";
import { useStudioStore } from "@/lib/store";
import { getImageSteps } from "@/lib/mock/pipeline-steps";
import { getNailResults, pickRandomNailName, NAIL_SHAPES } from "@/lib/mock/nails";
import { getPodResults, getPodSubtypeLabel, POD_SUBTYPES } from "@/lib/mock/pod";
import { resolveDemoVideo } from "@/lib/mock/videos";
import type { Category, NailShape, PODSubtype, Stage } from "@/lib/types";

const STAGE_ORDER: Stage[] = [
  "pick-subtype",
  "upload",
  "image-gen",
  "image-result",
  "video-analysis",
  "video-gen",
  "video-result",
];

const STAGE_LABELS: Record<Stage, string> = {
  "pick-subtype": "Pick style",
  upload: "Upload reference",
  "image-gen": "Rendering images",
  "image-result": "Images ready",
  "video-analysis": "Analyzing reference",
  "video-gen": "Rendering video",
  "video-result": "Video ready",
};

export function StudioClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlCategory = (searchParams.get("category") as Category) ?? null;

  const {
    category,
    subtype,
    uploadedAsset,
    stage,
    generatedName,
    imageResults,
    videoChoice,
    videoSrc,
    videoFilename,
    setCategory,
    setSubtype,
    setUploadedAsset,
    setStage,
    setGeneratedName,
    setImageResults,
    setVideoChoice,
    setVideoSrc,
    reset,
  } = useStudioStore();

  // Hydrate category from URL on first load
  useEffect(() => {
    if (urlCategory && (urlCategory === "nails" || urlCategory === "pod")) {
      if (category !== urlCategory) {
        reset();
        setCategory(urlCategory);
        setStage("pick-subtype");
      }
    } else if (!category) {
      // No category at all — bounce to home
      router.replace("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlCategory]);

  const stepIndex = Math.max(0, STAGE_ORDER.indexOf(stage));

  if (!category) {
    return null;
  }

  const handleSubtypeConfirm = () => {
    if (!subtype) return;
    setStage("upload");
  };

  const handleUploadConfirm = () => {
    if (!uploadedAsset) return;
    setStage("image-gen");
  };

  const handleImageGenComplete = () => {
    if (!subtype) return;
    // Populate results + mock name
    if (category === "nails") {
      const res = getNailResults(String(subtype));
      setImageResults(res);
      const pick = pickRandomNailName();
      setGeneratedName({ title: pick.title, colorDesc: pick.color });
    } else {
      const res = getPodResults(String(subtype));
      setImageResults(res);
      setGeneratedName({
        title: `${getPodSubtypeLabel(String(subtype))} · Drop`,
        colorDesc: "brand palette — extracted from your pattern",
      });
    }
    setStage("image-result");
  };

  const handleGenerateVideo = (referenceUrl: string | null) => {
    if (referenceUrl) {
      setVideoChoice({ kind: "link", url: referenceUrl });
      setStage("video-analysis");
    } else {
      setVideoChoice({ kind: "default" });
      setStage("video-gen");
    }
  };

  const handleAnalysisComplete = () => setStage("video-gen");

  const handleVideoGenComplete = () => {
    const video = resolveDemoVideo(category, subtype);
    setVideoSrc(video.src, video.filename);
    setStage("video-result");
  };

  const handleStartOver = () => {
    const cat = category;
    reset();
    setCategory(cat);
    setStage("pick-subtype");
  };

  const uploadedThumb = uploadedAsset?.objectUrl ?? null;

  // Back navigation mapping — disable once the user has committed to generating.
  const backFor = (s: Stage): { label: string; handler: () => void } | null => {
    if (s === "pick-subtype") return null;
    // Don't allow "back" once we're mid-generation; keeps state honest and the demo linear.
    if (
      s === "image-gen" ||
      s === "video-analysis" ||
      s === "video-gen" ||
      s === "video-result"
    ) {
      return null;
    }
    const idx = STAGE_ORDER.indexOf(s);
    const prev = STAGE_ORDER[Math.max(0, idx - 1)];
    return {
      label: STAGE_LABELS[prev],
      handler: () => setStage(prev),
    };
  };

  const back = backFor(stage);

  return (
    <>
      <StudioChrome
        stepIndex={stepIndex}
        totalSteps={STAGE_ORDER.length}
        stepLabel={STAGE_LABELS[stage]}
        onBack={back ? back.handler : () => router.push("/")}
        backLabel={back ? `Back · ${back.label}` : "Home"}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 160, damping: 22 }}
          >
            {stage === "pick-subtype" && (
              <section className="mx-auto max-w-6xl">
                <Heading
                  kicker={category === "nails" ? "Nails Studio" : "POD Studio"}
                  title={
                    category === "nails"
                      ? "Pick a nail shape"
                      : "Pick a product type"
                  }
                  subtitle={
                    category === "nails"
                      ? "Choose the silhouette — we'll project your design onto real hands."
                      : "Pick the garment. We'll composite your pattern onto product, cover, model and digital-human renders."
                  }
                />

                {category === "nails" ? (
                  <NailShapePicker
                    value={subtype as NailShape | null}
                    onChange={(v) => setSubtype(v)}
                  />
                ) : (
                  <PODSubtypePicker
                    value={subtype as PODSubtype | null}
                    onChange={(v) => setSubtype(v)}
                  />
                )}

                <div className="mt-10 flex justify-center">
                  <NeonButton
                    size="lg"
                    onClick={handleSubtypeConfirm}
                    disabled={!subtype}
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </NeonButton>
                </div>
              </section>
            )}

            {stage === "upload" && (
              <section className="mx-auto max-w-3xl">
                <Heading
                  kicker={category === "nails" ? "Step 2 · Nails" : "Step 2 · POD"}
                  title="Upload your reference"
                  subtitle={
                    category === "nails"
                      ? "Any nail-art image works — we'll extract the design and render it on hands + flat."
                      : "Drop your prepared pattern / logo. We'll treat it as camera-ready artwork."
                  }
                />
                <AssetUploader
                  asset={uploadedAsset}
                  onChange={(a) => setUploadedAsset(a)}
                  hint={
                    category === "nails"
                      ? `Shape: ${NAIL_SHAPES.find((s) => s.key === subtype)?.label ?? ""} — upload any style reference.`
                      : `Product: ${POD_SUBTYPES.find((s) => s.key === subtype)?.label ?? ""} — upload your ready-to-print artwork.`
                  }
                />
                <div className="mt-8 flex justify-center">
                  <NeonButton
                    size="lg"
                    onClick={handleUploadConfirm}
                    disabled={!uploadedAsset}
                  >
                    Start Generating <ArrowRight className="h-4 w-4" />
                  </NeonButton>
                </div>
              </section>
            )}

            {stage === "image-gen" && (
              <GenerationStage
                title={
                  category === "nails"
                    ? "Crafting your press-on set"
                    : "Compositing your product kit"
                }
                subtitle={
                  category === "nails"
                    ? "Naming · color analysis · hand renders · flat lay"
                    : "Product · cover · model · digital human"
                }
                steps={getImageSteps(category)}
                onComplete={handleImageGenComplete}
              />
            )}

            {stage === "image-result" && (
              <ImageResultGallery
                results={imageResults}
                name={generatedName}
                uploadedThumb={uploadedThumb}
                onGenerateVideo={handleGenerateVideo}
                onStartOver={handleStartOver}
              />
            )}

            {stage === "video-analysis" && videoChoice && videoChoice.kind !== "default" && (
              <VideoAnalysisStage
                choice={videoChoice}
                onComplete={handleAnalysisComplete}
              />
            )}

            {stage === "video-gen" && (
              <VideoGenerationStage
                onComplete={handleVideoGenComplete}
                color={generatedName?.colorDesc ?? "warm pink glitter"}
                shape={String(subtype ?? "almond")}
              />
            )}

            {stage === "video-result" && videoSrc && (
              <VideoResultPlayer
                src={videoSrc}
                filename={videoFilename ?? "picflow.mp4"}
                name={generatedName?.title ?? "Your PicFlow drop"}
                onStartOver={handleStartOver}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </StudioChrome>
    </>
  );
}

function Heading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8 text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-widest text-white/60">
        {kicker}
      </div>
      <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 text-sm text-white/60 sm:text-base">{subtitle}</p>
    </div>
  );
}
