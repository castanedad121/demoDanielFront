import { RiArrowDownSLine } from "react-icons/ri";

export const FormActions = ({
  actionForm,
  setActionForm,
  cardToken,
  setCardToken,
  merchantBuyerId,
  setMerchantBuyerId,
  viewFormActions,
  setViewFormActions,
}) => {
  const handleActionClick = (action) => {
    setActionForm({
      pay: action === "pay",
      register: action === "register",
      payRegister: action === "payRegister",
      payToken: action === "payToken",
      payCardSelector: action === "payCardSelector",
    });
  };

  const actions = [
    { id: "pay", label: "Pay", icon: "💳" },
    { id: "register", label: "Register", icon: "📝" },
    { id: "payRegister", label: "Pay Register", icon: "💳📝" },
    { id: "payToken", label: "Pay Token", icon: "🔑" },
    { id: "payCardSelector", label: "Pay Card Selector", icon: "🗂️" },
  ];

  return (
    <div className="config-section">
      <div
        className="section-header"
        onClick={() => setViewFormActions(!viewFormActions)}
      >
        <h2>🎯 Acción del formulario (action* / token)</h2>
        <RiArrowDownSLine
          className={`arrow-icon ${!viewFormActions ? "collapsed" : ""}`}
        />
      </div>
      <div
        className={`section-content ${!viewFormActions ? "hidden-section" : ""}`}
      >
        <div className="flex flex-wrap gap-2 px-1 mb-3">
          {actions.map((a) => (
            <button
              type="button"
              key={a.id}
              id={a.id}
              className={`pill-btn ${actionForm[a.id] ? "active" : "inactive"}`}
              onClick={() => handleActionClick(a.id)}
            >
              {a.icon} {a.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 px-1">
          <div className="flex flex-col gap-1 flex-1 min-w-[180px]">
            <label className="field-label">order.merchantBuyerId*</label>
            <input
              type="text"
              value={merchantBuyerId}
              onChange={(e) => setMerchantBuyerId(e.currentTarget.value)}
              placeholder="Ej: mc1991"
              className="config-input"
            />
          </div>

          <div className="flex flex-col gap-1 flex-1 min-w-[180px]">
            <label className="field-label">
              token.cardToken{" "}
              {!actionForm.payToken && (
                <span className="opacity-60 font-normal">(opc.)</span>
              )}
            </label>
            <input
              type="text"
              maxLength={64}
              value={cardToken}
              onChange={(e) => setCardToken(e.currentTarget.value)}
              placeholder="Token de tarjeta (hasta 64 chars)..."
              className="config-input"
            />
          </div>
        </div>

        {actionForm.payCardSelector && (
          <p className="mt-2.5 mx-1 text-xs text-blue-600 dark:text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-2">
            🗂️ <strong>pay_card_selector</strong> activo: se generará automáticamente la firma HMAC-SHA256 en <code>cardSelector.signature</code> usando <code>merchantBuyerId</code> y los datos de documento de <code>billing</code>.
          </p>
        )}
      </div>
    </div>
  );
};
