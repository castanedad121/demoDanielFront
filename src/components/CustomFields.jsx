import { RiArrowDownSLine } from "react-icons/ri";

export const CustomFields = ({
  customData,
  setCustomData,
  viewCustomFields,
  setViewCustomFields,
}) => {
  const filledCount = Object.values(customData).filter(
    (v) => v && v.trim() !== ""
  ).length;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewCustomFields(!viewCustomFields)}
      >
        <div className="flex items-center gap-2">
          <h2>📝 Custom Fields (customFields)</h2>
          {filledCount > 0 ? (
            <span className="section-badge active">{filledCount} activos</span>
          ) : (
            <span className="section-badge optional">Opcional</span>
          )}
        </div>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewCustomFields ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${!viewCustomFields ? "hidden-section" : ""}`}
      >
        <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1 mb-2.5">
          Solo se enviarán los campos con valor (1 a 100 caracteres, máx. 10 campos: <code>field1</code>–<code>field10</code>).
        </p>
        <div className="grid grid-cols-2 gap-2 px-1">
          {Object.keys(customData).map((field) => (
            <div key={field} className="flex flex-col gap-1">
              <label className="field-label">{field}</label>
              <input
                type="text"
                maxLength={100}
                value={customData[field] || ""}
                name={field}
                onChange={handleChange}
                placeholder={`Valor para ${field}`}
                className="config-input"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
