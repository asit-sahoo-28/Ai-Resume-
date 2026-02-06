const ATSClassicTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white text-gray-900 text-sm leading-relaxed">
      
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-3xl font-bold mb-2">
          {data.personal_info?.full_name || "Your Name"}
        </h1>

        <p className="text-gray-700">
          {[
            data.personal_info?.email,
            data.personal_info?.phone,
            data.personal_info?.location,
            data.personal_info?.linkedin,
            data.personal_info?.website,
          ]
            .filter(Boolean)
            .join(" | ")}
        </p>
      </header>

      {/* Professional Summary */}
      {data.professional_summary && (
        <section className="mb-6">
          <h2
            className="font-bold uppercase mb-2 border-b pb-1"
            style={{ color: accentColor }}
          >
            Professional Summary
          </h2>
          <p>{data.professional_summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <section className="mb-6">
          <h2
            className="font-bold uppercase mb-3 border-b pb-1"
            style={{ color: accentColor }}
          >
            Experience
          </h2>

          {data.experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between">
                <h3 className="font-semibold">
                  {exp.position} – {exp.company}
                </h3>
                <span className="text-gray-600">
                  {formatDate(exp.start_date)} –{" "}
                  {exp.is_current ? "Present" : formatDate(exp.end_date)}
                </span>
              </div>

              {exp.description && (
                <ul className="list-disc list-inside mt-2 space-y-1">
                  {exp.description.split("\n").map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {data.project && data.project.length > 0 && (
        <section className="mb-6">
          <h2
            className="font-bold uppercase mb-3 border-b pb-1"
            style={{ color: accentColor }}
          >
            Projects
          </h2>

          {data.project.map((proj, index) => (
            <div key={index} className="mb-3">
              <h3 className="font-semibold">{proj.name}</h3>
              {proj.description && (
                <ul className="list-disc list-inside mt-1 space-y-1">
                  {proj.description.split("\n").map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <section className="mb-6">
          <h2
            className="font-bold uppercase mb-3 border-b pb-1"
            style={{ color: accentColor }}
          >
            Education
          </h2>

          {data.education.map((edu, index) => (
            <div key={index} className="mb-2 flex justify-between">
              <div>
                <p className="font-semibold">
                  {edu.degree} {edu.field && `in ${edu.field}`}
                </p>
                <p className="text-gray-700">{edu.institution}</p>
              </div>
              <div className="text-gray-600">
                {formatDate(edu.graduation_date)}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <section>
          <h2
            className="font-bold uppercase mb-3 border-b pb-1"
            style={{ color: accentColor }}
          >
            Skills
          </h2>
          <p>{data.skills.join(", ")}</p>
        </section>
      )}
    </div>
  );
};

export default ATSClassicTemplate;
