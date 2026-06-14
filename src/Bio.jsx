import { useState, useRef } from "react";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

export default function Form() {
  const previewRef = useRef(null);

  const [step, setStep] = useState(1);

  // Personal Information
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [summary, setSummary] = useState("");

  // Education
  const [school, setSchool] = useState("");
  const [degree, setDegree] = useState("");
  const [graduationYear, setGraduationYear] = useState("");

  // Experience
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [experienceDescription, setExperienceDescription] =
    useState("");

  // Skills
  const [skills, setSkills] = useState("");

  // Projects
  const [projectName, setProjectName] = useState("");
  const [projectTech, setProjectTech] = useState("");
  const [projectDescription, setProjectDescription] =
    useState("");

  const downloadPDF = async () => {
  if (!previewRef.current) return;

  try {
    const dataUrl = await toPng(previewRef.current, {
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: "#ffffff",
    });

    const pdf = new jsPDF("p", "mm", "a4");

    const img = new Image();
    img.src = dataUrl;

    img.onload = () => {
      const pdfWidth =
        pdf.internal.pageSize.getWidth();

      const pdfHeight =
        (img.height * pdfWidth) / img.width;

      pdf.addImage(
        dataUrl,
        "PNG",
        0,
        0,
        pdfWidth,
        pdfHeight
      );

      pdf.save(
        `${name.trim() || "My_CV"}.pdf`
      );
    };
  } catch (error) {
    console.error(
      "Error generating PDF:",
      error
    );
  }
};

  const nextStep = () => {
    if (step < 6) {
      setStep(step + 1);
      window.scrollTo({
        top: document.getElementById("form").offsetTop - 20,
        behavior: "smooth",
      });
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({
        top: document.getElementById("form").offsetTop - 20,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      id="form"
      className="max-w-4xl mx-auto p-8 bg-base-100 rounded-2xl shadow-xl"
    >
      {/* Progress */}
      <div className="mb-10">
        <progress
          className="progress progress-success w-full"
          value={step}
          max="6"
        ></progress>

        <p className="text-center mt-3 font-medium">
          Step {step} of 6
        </p>
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <>
          <h2 className="text-3xl font-bold text-center mb-8">
            Personal Information
          </h2>

          <div className="space-y-5">
            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Full Name
                </span>
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="input input-bordered w-full"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Email
                </span>
              </label>
              <input
                type="email"
                placeholder="john@email.com"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Phone Number
                </span>
              </label>
              <input
                type="tel"
                placeholder="+62xxxxxxxxx"
                className="input input-bordered w-full"
                value={phoneNumber}
                onChange={(e) =>
                  setPhoneNumber(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Address
                </span>
              </label>
              <input
                type="text"
                placeholder="Bandung, Indonesia"
                className="input input-bordered w-full"
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  LinkedIn
                </span>
              </label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/..."
                className="input input-bordered w-full"
                value={linkedin}
                onChange={(e) =>
                  setLinkedin(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Professional Summary
                </span>
              </label>

              <textarea
                rows="5"
                className="textarea textarea-bordered w-full"
                placeholder="Tell recruiters about yourself..."
                value={summary}
                onChange={(e) =>
                  setSummary(e.target.value)
                }
              />
            </div>
          </div>
        </>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <>
          <h2 className="text-3xl font-bold text-center mb-8">
            Education
          </h2>

          <div className="space-y-5">
            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  School / University
                </span>
              </label>

              <input
                type="text"
                className="input input-bordered w-full"
                value={school}
                onChange={(e) =>
                  setSchool(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Degree
                </span>
              </label>

              <input
                type="text"
                className="input input-bordered w-full"
                value={degree}
                onChange={(e) =>
                  setDegree(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Graduation Year
                </span>
              </label>

              <input
                type="number"
                className="input input-bordered w-full"
                value={graduationYear}
                onChange={(e) =>
                  setGraduationYear(
                    e.target.value
                  )
                }
              />
            </div>
          </div>
        </>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <>
          <h2 className="text-3xl font-bold text-center mb-8">
            Experience
          </h2>

          <div className="space-y-5">
            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Company
                </span>
              </label>

              <input
                type="text"
                className="input input-bordered w-full"
                value={company}
                onChange={(e) =>
                  setCompany(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Position
                </span>
              </label>

              <input
                type="text"
                className="input input-bordered w-full"
                value={position}
                onChange={(e) =>
                  setPosition(e.target.value)
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Description
                </span>
              </label>

              <textarea
                rows="6"
                className="textarea textarea-bordered w-full"
                value={experienceDescription}
                onChange={(e) =>
                  setExperienceDescription(
                    e.target.value
                  )
                }
              />
            </div>
          </div>
        </>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <>
          <h2 className="text-3xl font-bold text-center mb-8">
            Skills
          </h2>

          <textarea
            rows="8"
            className="textarea textarea-bordered w-full"
            placeholder="React, Laravel, Tailwind CSS, JavaScript"
            value={skills}
            onChange={(e) =>
              setSkills(e.target.value)
            }
          />
        </>
      )}

      {/* STEP 5 */}
      {step === 5 && (
        <>
          <h2 className="text-3xl font-bold text-center mb-8">
            Projects
          </h2>

          <div className="space-y-5">
            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Project Name
                </span>
              </label>

              <input
                type="text"
                className="input input-bordered w-full"
                value={projectName}
                onChange={(e) =>
                  setProjectName(
                    e.target.value
                  )
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Technologies
                </span>
              </label>

              <input
                type="text"
                className="input input-bordered w-full"
                value={projectTech}
                onChange={(e) =>
                  setProjectTech(
                    e.target.value
                  )
                }
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium pb-2">
                  Project Description
                </span>
              </label>

              <textarea
                rows="6"
                className="textarea textarea-bordered w-full"
                value={projectDescription}
                onChange={(e) =>
                  setProjectDescription(
                    e.target.value
                  )
                }
              />
            </div>
          </div>
        </>
      )}

      {/* STEP 6 */}
      {step === 6 && (
        <>
          <h2 className="text-3xl font-bold text-center mb-8">
            CV Preview
          </h2>

          <div
              ref={previewRef}
              style={{
                backgroundColor: "#ffffff",
                color: "#000000",
              }}
              className="p-10 rounded-xl"
            >
            <div className="border-b-4 border-green-500 pb-4 mb-6">
              <h1 className="text-4xl font-bold">
                {name}
              </h1>

              <div className="mt-3 text-sm space-y-1">
                <p>{email}</p>
                <p>{phoneNumber}</p>
                <p>{address}</p>
                {linkedin && (
                  <p>{linkedin}</p>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-2">
                  Professional Summary
                </h2>
                <p>{summary}</p>
              </section>

              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-2">
                  Education
                </h2>
                <p className="font-semibold">
                  {degree}
                </p>
                <p>{school}</p>
                <p>{graduationYear}</p>
              </section>

              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-2">
                  Experience
                </h2>
                <p className="font-semibold">
                  {position}
                </p>
                <p>{company}</p>
                <p className="mt-2">
                  {experienceDescription}
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-2">
                  Skills
                </h2>
                <p>{skills}</p>
              </section>

              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-2">
                  Projects
                </h2>

                <p className="font-semibold">
                  {projectName}
                </p>

                <p>{projectTech}</p>

                <p className="mt-2">
                  {projectDescription}
                </p>
              </section>
            </div>
          </div>

          <button
            onClick={downloadPDF}
            className="btn btn-success w-full mt-6"
          >
            Download PDF
          </button>
        </>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={prevStep}
          disabled={step === 1}
          className="btn btn-outline"
        >
          Previous
        </button>

        <button
          onClick={nextStep}
          disabled={step === 6}
          className="btn btn-success"
        >
          Next
        </button>
      </div>
    </div>
  );
}