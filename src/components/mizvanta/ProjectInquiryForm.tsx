import { useEffect, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { submitProjectInquiryAction } from "@/lib/project-inquiry-action";
import { projectInquiryTypes, type ProjectInquiryType } from "@/lib/project-inquiry-schema";

gsap.registerPlugin(MotionPathPlugin);

type FormValues = {
  name: string;
  email: string;
  projectType: ProjectInquiryType | "";
  message: string;
  website: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  projectType: "",
  message: "",
  website: "",
};

export function ProjectInquiryForm({
  initialProjectType,
}: {
  initialProjectType?: ProjectInquiryType;
}) {
  const [values, setValues] = useState<FormValues>(() => ({
    ...initialValues,
    projectType: initialProjectType ?? "",
  }));
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [notificationDelayed, setNotificationDelayed] = useState(false);
  const submissionId = useRef<string | null>(null);
  const successTimeline = useRef<gsap.core.Timeline | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const backSheetRef = useRef<HTMLDivElement>(null);
  const frontSheetRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<SVGSVGElement>(null);
  const planePathRef = useRef<SVGPathElement>(null);

  useEffect(
    () => () => {
      successTimeline.current?.kill();
    },
    [],
  );

  function updateValue(field: "name" | "email" | "message" | "website", value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function updateProjectType(value: string) {
    const projectType = projectInquiryTypes.find((option) => option === value);
    if (projectType) setValues((current) => ({ ...current, projectType }));
  }

  function playSuccessAnimation() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStatus("success");
      return;
    }

    const sheet = sheetRef.current;
    const backSheet = backSheetRef.current;
    const frontSheet = frontSheetRef.current;
    const plane = planeRef.current;
    const path = planePathRef.current;
    if (!sheet || !backSheet || !frontSheet || !plane || !path) {
      setStatus("success");
      return;
    }

    successTimeline.current = gsap
      .timeline({ defaults: { ease: "power2.inOut" }, onComplete: () => setStatus("success") })
      .to(backSheet, { duration: 0.62, y: -18, rotation: -3, autoAlpha: 0.25 }, 0)
      .to(frontSheet, { duration: 0.62, y: 15, rotation: 2.5, autoAlpha: 0.35 }, 0)
      .to(sheet, { duration: 0.58, rotateX: 11, y: -5, scale: 0.98, transformOrigin: "50% 0%" }, 0)
      .fromTo(plane, { autoAlpha: 0, scale: 0.72 }, { duration: 0.18, autoAlpha: 1, scale: 1 }, 0.2)
      .to(
        plane,
        {
          duration: 1.25,
          motionPath: {
            path,
            align: path,
            alignOrigin: [0.5, 0.5],
            autoRotate: true,
          },
          ease: "power2.inOut",
        },
        0.25,
      )
      .to(plane, { duration: 0.3, autoAlpha: 0, scale: 0.82 }, 1.2)
      .to(sheet, { duration: 0.28, autoAlpha: 0, y: -12 }, 1.35);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;
    const projectType = values.projectType;
    if (!projectType) {
      setErrorMessage("Please choose a project type before sending your inquiry.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");
    if (!submissionId.current) submissionId.current = crypto.randomUUID();

    try {
      const result = await submitProjectInquiryAction({
        data: { ...values, projectType, submissionId: submissionId.current },
      });
      if (!result.saved) {
        setErrorMessage(
          "Inquiry storage is not configured yet. Please email mizvantatech@gmail.com or contact us on WhatsApp instead.",
        );
        setStatus("idle");
        return;
      }
      setNotificationDelayed(!result.notificationSent);
      playSuccessAnimation();
    } catch (error) {
      console.error("Project inquiry submission failed.", error);
      setErrorMessage(
        "We couldn't confirm that your inquiry was saved. Your details are still here—please try again.",
      );
      setStatus("idle");
    }
  }

  return (
    <div className="inquiry-card" aria-live="polite">
      <div
        className="inquiry-card__sheet inquiry-card__sheet--back"
        ref={backSheetRef}
        aria-hidden="true"
      />
      <div
        className="inquiry-card__sheet inquiry-card__sheet--front"
        ref={frontSheetRef}
        aria-hidden="true"
      />

      {status === "success" ? (
        <div className="inquiry-success" role="status">
          <span className="inquiry-success__mark" aria-hidden="true">
            ✓
          </span>
          <p className="eyebrow">Mizvanta Tech</p>
          <h3>Inquiry received</h3>
          <p>
            {notificationDelayed
              ? "Your inquiry is safely recorded. Our email notification is delayed, but we’ll be in touch."
              : "Thank you for sharing your idea. We’ll be in touch soon."}
          </p>
        </div>
      ) : (
        <div className="inquiry-card__surface" ref={sheetRef}>
          <form className="inquiry-form" onSubmit={handleSubmit} aria-busy={status === "sending"}>
            <label className="inquiry-field">
              <span>Your name</span>
              <input
                autoComplete="name"
                maxLength={100}
                minLength={2}
                name="name"
                onChange={(event) => updateValue("name", event.target.value)}
                disabled={status === "sending"}
                required
                value={values.name}
              />
            </label>

            <label className="inquiry-field">
              <span>Email address</span>
              <input
                autoComplete="email"
                maxLength={254}
                name="email"
                onChange={(event) => updateValue("email", event.target.value)}
                disabled={status === "sending"}
                required
                type="email"
                value={values.email}
              />
            </label>

            <label className="inquiry-field">
              <span>What are you looking to build?</span>
              <select
                name="projectType"
                onChange={(event) => updateProjectType(event.target.value)}
                disabled={status === "sending"}
                required
                value={values.projectType}
              >
                <option disabled value="">
                  Choose a project type
                </option>
                {projectInquiryTypes.map((projectType) => (
                  <option key={projectType}>{projectType}</option>
                ))}
              </select>
            </label>

            <label className="inquiry-field">
              <span>A little about your project</span>
              <textarea
                maxLength={4000}
                minLength={20}
                name="message"
                onChange={(event) => updateValue("message", event.target.value)}
                disabled={status === "sending"}
                required
                rows={4}
                value={values.message}
              />
            </label>

            <label className="inquiry-trap" aria-hidden="true">
              Leave this field empty
              <input
                autoComplete="off"
                name="website"
                onChange={(event) => updateValue("website", event.target.value)}
                disabled={status === "sending"}
                tabIndex={-1}
                value={values.website}
              />
            </label>

            {errorMessage && (
              <p className="inquiry-error" role="alert">
                {errorMessage}
              </p>
            )}

            <button
              className="button button--copper inquiry-submit"
              disabled={status === "sending"}
              type="submit"
            >
              <span aria-live="polite">
                {status === "sending" ? "Sending your inquiry…" : "Send inquiry"}
              </span>
              {status === "sending" && (
                <span className="inquiry-submit__spinner" aria-hidden="true" />
              )}
              {status !== "sending" && <span aria-hidden="true">↗</span>}
            </button>
          </form>

          <svg
            className="inquiry-flight"
            viewBox="0 0 640 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 75 318 C 162 300, 204 164, 312 189 S 490 196, 574 32"
              fill="none"
              ref={planePathRef}
            />
            <svg ref={planeRef} className="inquiry-flight__plane" viewBox="0 0 60 48">
              <path d="M4 20 56 3 39 44 29 28 4 20Z" fill="#b77c5a" />
              <path d="m29 28 27-25-17 41-10-16Z" fill="#d09b79" />
              <path
                d="m29 28 8 3"
                fill="none"
                stroke="#f2f0e8"
                strokeOpacity=".7"
                strokeWidth="1.5"
              />
            </svg>
          </svg>
        </div>
      )}
    </div>
  );
}
