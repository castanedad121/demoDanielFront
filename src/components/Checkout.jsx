import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import PaymentButton from "./PaymentButton";
import { PaymentMethods } from "./PaymentMethods";
import { IntegrationMethods } from "./IntegrationMethods";
import { FormActions } from "./FormActions";
import { LanguageSelector } from "./LanguageSelector";
import { AmountInput } from "./AmountInput";
import { LogoInput } from "./LogoInput";
import { ThemeColor } from "./ThemeColor";
import { CustomFields } from "./CustomFields";
import { ProcessType } from "./ProcessType";
import { BillingInfo } from "./BillingInfo";
import { ShippingInfo } from "./ShippingInfo";
import { CardEncryptedConfig } from "./CardEncryptedConfig";
import {
  CustomThemeConfig,
  INITIAL_CUSTOM_THEME,
} from "./CustomThemeConfig";
import {
  CustomizeFormConfig,
  INITIAL_CUSTOMIZE_CONFIG,
} from "./CustomizeFormConfig";
import { IpnUrlInput } from "./IpnUrlInput";
import { buildPaymentConfig } from "../utils/buildPaymentConfig";
// icons
import { MdCopyAll } from "react-icons/md";
import { RiArrowDownSLine } from "react-icons/ri";

const Checkout = ({ appSettings }) => {
  const { transactionId, orderNumber } = useSelector((state) => state.order);

  const [viewResponse, setViewResponse] = useState(true);
  const [viewObjetConfig, setViewObjetConfig] = useState(true);
  const [viewAllCustom, setViewAllCustom] = useState(false);

  // Accordion section states
  const [viewAmountInput, setViewAmountInput] = useState(false);
  const [viewIntegrationMethods, setViewIntegrationMethods] = useState(false);
  const [viewProcessType, setViewProcessType] = useState(false);
  const [viewFormActions, setViewFormActions] = useState(false);
  const [viewPaymentMethods, setViewPaymentMethods] = useState(false);
  const [viewLanguageSelector, setViewLanguageSelector] = useState(false);
  const [viewLogoInput, setViewLogoInput] = useState(false);
  const [viewThemeColor, setViewThemeColor] = useState(false);
  const [viewCustomTheme, setViewCustomTheme] = useState(false);
  const [viewCustomize, setViewCustomize] = useState(false);
  const [viewIpnUrlInput, setViewIpnUrlInput] = useState(false);
  const [viewCardConfig, setViewCardConfig] = useState(false);
  const [viewBillingInfo, setViewBillingInfo] = useState(false);
  const [viewShippingInfo, setViewShippingInfo] = useState(false);
  const [viewCustomFields, setViewCustomFields] = useState(false);

  // Top-level & order state
  const [merchantBuyerId, setMerchantBuyerId] = useState("MC2149");
  const [facilitatorCode, setFacilitatorCode] = useState("");
  const [cardToken, setCardToken] = useState("");
  const [processType, setProcessType] = useState(
    window.Izipay?.enums?.processType?.AUTHORIZATION || "AT"
  );
  const [configCurrency, setConfigCurrency] = useState({
    currency: "PEN",
    merchantCode: appSettings?.credentials?.PEN?.merchantCode || "4004353",
  });
  const [amount, setAmount] = useState("1.99");
  const [orderOptions, setOrderOptions] = useState({
    showAmount: true,
    installments: "",
    deferred: "",
  });

  // Language state
  const [lenguageSelect, setLenguageSelect] = useState({
    init: window.Izipay?.enums?.langInit?.ESP || "ESP",
    control: true,
    ESP: true,
    ENG: false,
  });

  // Payment methods state
  const [methodPay, setMethodPay] = useState({
    all: [true, window.Izipay?.enums?.showMethods?.ALL || "all"],
    card: [true, window.Izipay?.enums?.showMethods?.CARD || "CARD"],
    qr: [true, window.Izipay?.enums?.showMethods?.QR || "QR"],
    apple_pay: [
      true,
      window.Izipay?.enums?.showMethods?.APPLE_PAY || "APPLE_PAY",
    ],
    yape: [true, window.Izipay?.enums?.showMethods?.YAPE || "YAPE_CODE"],
    ibk_app: [true, window.Izipay?.enums?.showMethods?.IBK_APP || "PAGO_PUSH"],
    miles: [true, window.Izipay?.enums?.showMethods?.MILES || "MILES"],
  });

  const [arrayMethodPay, setArrayMethodPay] = useState([
    window.Izipay?.enums?.showMethods?.ALL || "all",
  ]);

  // Render & redirect state
  const [integrationMethod, setIntegrationMethod] = useState({
    popUp: true,
    embebed: false,
    redirect: false,
  });
  const [renderOptions, setRenderOptions] = useState({
    container: "#iframe-payment",
    showButtonProcessForm: true,
    redirectUrls: {
      onSuccess: "https://demodanielfront.onrender.com/",
      onError: "https://demodanielfront.onrender.com/",
      onCancel: "https://demodanielfront.onrender.com/",
    },
  });
  const [urlRedirect, setUrlRedirect] = useState(
    "https://demodanielfront.onrender.com/"
  );

  // Action state (preserves pay_card_selector)
  const [actionForm, setActionForm] = useState({
    pay: true,
    register: false,
    payRegister: false,
    payToken: false,
    payCardSelector: false,
  });

  // Appearance state
  const [appearance, setAppearance] = useState({
    logo: "",
    styleInput: "",
    theme: window.Izipay?.enums?.theme?.RED || "red",
    hColor: "bg-[#FF4240]",
  });
  const [customThemeEnabled, setCustomThemeEnabled] = useState(false);
  const [customTheme, setCustomTheme] = useState(() =>
    JSON.parse(JSON.stringify(INITIAL_CUSTOM_THEME))
  );
  const [customizeEnabled, setCustomizeEnabled] = useState(false);
  const [customizeConfig, setCustomizeConfig] = useState(() =>
    JSON.parse(JSON.stringify(INITIAL_CUSTOMIZE_CONFIG))
  );

  // IPN URL state
  const [urlIpn, setUrlIpn] = useState("");

  // Card RSA encrypted data state (optional)
  const [cardEnabled, setCardEnabled] = useState(false);
  const [cardData, setCardData] = useState({
    brand: "",
    pan: "",
    expirationMonth: "",
    expirationYear: "",
    cvc: "",
  });

  // Billing state
  const [billingData, setBillingData] = useState({
    firstName: "Daniel",
    lastName: "Castañeda",
    email: "test@example.com",
    phoneNumber: "989339999",
    street: "calle el demo",
    city: "Lima",
    state: "Lima",
    country: "PE",
    postalCode: "00001",
    document: "12345678",
    documentType: "DNI",
    companyName: "",
  });

  // Shipping state (optional)
  const [shippingEnabled, setShippingEnabled] = useState(false);
  const [shippingData, setShippingData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    street: "",
    city: "",
    state: "",
    country: "PE",
    postalCode: "",
    documentType: "DNI",
    document: "",
  });

  // Custom fields state
  const [customData, setCustomData] = useState({
    field1: "",
    field2: "",
    field3: "",
    field4: "",
    field5: "",
    field6: "",
    field7: "",
    field8: "",
    field9: "",
    field10: "",
  });

  // Sent config & full response output state
  const [sentConfig, setSentConfig] = useState(null);
  const [paymentResponse, setPaymentResponse] = useState(null);
  const [copiedMessage, setCopiedMessage] = useState("");

  // Sync merchantCode when appSettings change
  useEffect(() => {
    const newMerchantCode =
      configCurrency.currency === "PEN"
        ? appSettings?.credentials?.PEN?.merchantCode
        : appSettings?.credentials?.USD?.merchantCode;
    if (newMerchantCode && newMerchantCode !== configCurrency.merchantCode) {
      setConfigCurrency((prev) => ({ ...prev, merchantCode: newMerchantCode }));
    }
  }, [appSettings, configCurrency.currency, configCurrency.merchantCode]);

  useEffect(() => {
    let newArrayMethodPay = [];
    if (methodPay.all[0]) {
      newArrayMethodPay = [methodPay.all[1]];
    } else {
      newArrayMethodPay = Object.keys(methodPay)
        .filter((key) => key !== "all" && methodPay[key][0])
        .map((key) => methodPay[key][1]);
    }
    setArrayMethodPay(newArrayMethodPay);
  }, [methodPay]);

  // Live preview of the config object
  const livePreviewConfig = useMemo(
    () =>
      buildPaymentConfig({
        transactionId: transactionId || "(se genera automáticamente)",
        orderNumber: orderNumber || "(se genera automáticamente)",
        dateTimeTransaction: "(generado al iniciar pago)",
        actionForm,
        configCurrency,
        facilitatorCode,
        amount,
        orderOptions,
        arrayMethodPay,
        processType,
        merchantBuyerId,
        cardEnabled,
        cardData,
        cardToken,
        billingData,
        shippingEnabled,
        shippingData,
        lenguageSelect,
        integrationMethod,
        renderOptions,
        urlRedirect,
        urlIpn,
        appearance,
        customThemeEnabled,
        customTheme,
        customizeEnabled,
        customizeConfig,
        customData,
        cardSelectorSignature: actionForm.payCardSelector
          ? "(firma HMAC-SHA256 generada al pagar)"
          : "",
      }),
    [
      transactionId,
      orderNumber,
      actionForm,
      configCurrency,
      facilitatorCode,
      amount,
      orderOptions,
      arrayMethodPay,
      processType,
      merchantBuyerId,
      cardEnabled,
      cardData,
      cardToken,
      billingData,
      shippingEnabled,
      shippingData,
      lenguageSelect,
      integrationMethod,
      renderOptions,
      urlRedirect,
      urlIpn,
      appearance,
      customThemeEnabled,
      customTheme,
      customizeEnabled,
      customizeConfig,
      customData,
    ]
  );

  // Switch back to live preview whenever any config field is edited
  useEffect(() => {
    setSentConfig(null);
  }, [livePreviewConfig]);

  const displayedConfig = sentConfig || livePreviewConfig;

  const handleCopy = (id) => {
    const text = document.getElementById(id)?.innerText;
    if (text) {
      navigator.clipboard.writeText(text);
      setCopiedMessage(id);
      setTimeout(() => setCopiedMessage(""), 2000);
    }
  };

  const handleViewAllCustom = () => {
    setViewAllCustom((prev) => {
      const newState = !prev;
      setViewAmountInput(newState);
      setViewIntegrationMethods(newState);
      setViewProcessType(newState);
      setViewFormActions(newState);
      setViewPaymentMethods(newState);
      setViewLanguageSelector(newState);
      setViewLogoInput(newState);
      setViewThemeColor(newState);
      setViewCustomTheme(newState);
      setViewCustomize(newState);
      setViewIpnUrlInput(newState);
      setViewCardConfig(newState);
      setViewBillingInfo(newState);
      setViewShippingInfo(newState);
      setViewCustomFields(newState);
      return newState;
    });
  };

  return (
    <div className="w-full flex md:flex-row flex-col gap-4 md:items-start items-center justify-center px-4 pb-8">
      {/* Left Column: Settings Panel */}
      <section className="glass-panel flex flex-col gap-0 md:w-[540px] w-full p-5 shadow-2xl transition-all duration-500">
        <div className="p-4 border-b border-gray-100 dark:border-white/5 flex justify-between items-center bg-gray-50/30 dark:bg-transparent rounded-t-2xl">
          <h2 className="text-slate-900 dark:text-white font-bold text-sm tracking-tight">
            ⚡ Configuración del objeto Config
          </h2>
          <button
            type="button"
            className="text-xs font-bold px-4 py-1.5 rounded-full bg-blue-600/10 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 hover:bg-blue-600/20 transition-all shadow-sm"
            onClick={handleViewAllCustom}
          >
            {viewAllCustom ? "Colapsar todo" : "Expandir todo"}
          </button>
        </div>

        <AmountInput
          amount={amount}
          setAmount={setAmount}
          configCurrency={configCurrency}
          setConfigCurrency={setConfigCurrency}
          orderOptions={orderOptions}
          setOrderOptions={setOrderOptions}
          facilitatorCode={facilitatorCode}
          setFacilitatorCode={setFacilitatorCode}
          viewAmountInput={viewAmountInput}
          setViewAmountInput={setViewAmountInput}
          appSettings={appSettings}
        />
        <IntegrationMethods
          integrationMethod={integrationMethod}
          setIntegrationMethod={setIntegrationMethod}
          renderOptions={renderOptions}
          setRenderOptions={setRenderOptions}
          urlRedirect={urlRedirect}
          setUrlRedirect={setUrlRedirect}
          viewIntegrationMethods={viewIntegrationMethods}
          setViewIntegrationMethods={setViewIntegrationMethods}
        />
        <ProcessType
          processType={processType}
          setProcessType={setProcessType}
          viewProcessType={viewProcessType}
          setViewProcessType={setViewProcessType}
        />
        <FormActions
          actionForm={actionForm}
          setActionForm={setActionForm}
          cardToken={cardToken}
          setCardToken={setCardToken}
          merchantBuyerId={merchantBuyerId}
          setMerchantBuyerId={setMerchantBuyerId}
          viewFormActions={viewFormActions}
          setViewFormActions={setViewFormActions}
        />
        <PaymentMethods
          methodPay={methodPay}
          setMethodPay={setMethodPay}
          viewPaymentMethods={viewPaymentMethods}
          setViewPaymentMethods={setViewPaymentMethods}
        />
        <LanguageSelector
          lenguageSelect={lenguageSelect}
          setLenguageSelect={setLenguageSelect}
          viewLanguageSelector={viewLanguageSelector}
          setViewLanguageSelector={setViewLanguageSelector}
        />
        <LogoInput
          appearance={appearance}
          setAppearance={setAppearance}
          viewLogoInput={viewLogoInput}
          setViewLogoInput={setViewLogoInput}
        />
        <ThemeColor
          appearance={appearance}
          setAppearance={setAppearance}
          viewThemeColor={viewThemeColor}
          setViewThemeColor={setViewThemeColor}
        />
        <CustomThemeConfig
          customThemeEnabled={customThemeEnabled}
          setCustomThemeEnabled={setCustomThemeEnabled}
          customTheme={customTheme}
          setCustomTheme={setCustomTheme}
          viewCustomTheme={viewCustomTheme}
          setViewCustomTheme={setViewCustomTheme}
        />
        <CustomizeFormConfig
          customizeEnabled={customizeEnabled}
          setCustomizeEnabled={setCustomizeEnabled}
          customizeConfig={customizeConfig}
          setCustomizeConfig={setCustomizeConfig}
          viewCustomize={viewCustomize}
          setViewCustomize={setViewCustomize}
        />
        <IpnUrlInput
          urlIpn={urlIpn}
          setUrlIpn={setUrlIpn}
          viewIpnUrlInput={viewIpnUrlInput}
          setViewIpnUrlInput={setViewIpnUrlInput}
        />
        <CardEncryptedConfig
          cardEnabled={cardEnabled}
          setCardEnabled={setCardEnabled}
          cardData={cardData}
          setCardData={setCardData}
          viewCardConfig={viewCardConfig}
          setViewCardConfig={setViewCardConfig}
        />
        <BillingInfo
          billingData={billingData}
          setBillingData={setBillingData}
          viewBillingInfo={viewBillingInfo}
          setViewBillingInfo={setViewBillingInfo}
        />
        <ShippingInfo
          shippingEnabled={shippingEnabled}
          setShippingEnabled={setShippingEnabled}
          shippingData={shippingData}
          setShippingData={setShippingData}
          billingData={billingData}
          viewShippingInfo={viewShippingInfo}
          setViewShippingInfo={setViewShippingInfo}
        />
        <CustomFields
          customData={customData}
          setCustomData={setCustomData}
          viewCustomFields={viewCustomFields}
          setViewCustomFields={setViewCustomFields}
        />
      </section>

      {/* Right Panel - Payment + Output */}
      <section className="flex flex-col items-center md:w-[540px] w-full gap-4 md:sticky md:top-24">
        <PaymentButton
          integrationMethod={integrationMethod}
          renderOptions={renderOptions}
          urlRedirect={urlRedirect}
          amount={amount}
          orderOptions={orderOptions}
          facilitatorCode={facilitatorCode}
          actionForm={actionForm}
          arrayMethodPay={arrayMethodPay}
          lenguageSelect={lenguageSelect}
          appearance={appearance}
          customThemeEnabled={customThemeEnabled}
          customTheme={customTheme}
          customizeEnabled={customizeEnabled}
          customizeConfig={customizeConfig}
          customData={customData}
          configCurrency={configCurrency}
          processType={processType}
          cardEnabled={cardEnabled}
          cardData={cardData}
          cardToken={cardToken}
          merchantBuyerId={merchantBuyerId}
          urlIpn={urlIpn}
          billingData={billingData}
          shippingEnabled={shippingEnabled}
          shippingData={shippingData}
          appSettings={appSettings}
          onConfigSent={setSentConfig}
          onResponseReceived={setPaymentResponse}
        />

        {/* Config Output */}
        <div className="output-panel w-full shadow-lg border-emerald-500/10 dark:border-white/5">
          <div className="output-panel-header">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                📄 Objeto Config
              </h2>
              <span
                className={`section-badge ${
                  sentConfig ? "active" : "optional"
                }`}
              >
                {sentConfig ? "Enviado al SDK" : "Vista previa"}
              </span>
            </div>
            <div className="flex gap-2">
              <MdCopyAll
                className="size-5 text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors"
                onClick={() => handleCopy("objet-config")}
                title="Copiar JSON"
              />
              <RiArrowDownSLine
                className={`size-5 text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-all ${
                  !viewObjetConfig && "rotate-180"
                }`}
                onClick={() => setViewObjetConfig(!viewObjetConfig)}
              />
            </div>
          </div>
          <div className={`relative ${viewObjetConfig ? "block" : "hidden"}`}>
            <pre
              id="objet-config"
              className="w-full p-4 font-mono text-slate-950 dark:text-slate-300 text-xs overflow-auto max-h-[300px] font-medium"
            >
              {JSON.stringify(displayedConfig, null, 2)}
            </pre>
            {copiedMessage === "objet-config" && (
              <div className="copy-toast">¡Copiado! ✅</div>
            )}
          </div>
        </div>

        {/* Response Output */}
        <div className="output-panel response w-full shadow-lg border-red-500/10 dark:border-white/5">
          <div className="output-panel-header">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-red-600 dark:text-red-400">
                📨 Response
              </h2>
              <span className="section-badge optional">con payloadHttp</span>
            </div>
            <div className="flex gap-2">
              <MdCopyAll
                className="size-5 text-gray-400 hover:text-red-500 dark:hover:text-red-400 cursor-pointer transition-colors"
                onClick={() => handleCopy("payment-message")}
                title="Copiar respuesta"
              />
              <RiArrowDownSLine
                className={`size-5 text-gray-400 hover:text-red-500 dark:hover:text-red-400 cursor-pointer transition-all ${
                  !viewResponse && "rotate-180"
                }`}
                onClick={() => setViewResponse(!viewResponse)}
              />
            </div>
          </div>
          <div className={`relative ${viewResponse ? "block" : "hidden"}`}>
            <pre
              id="payment-message"
              className="w-full p-4 font-mono text-slate-950 dark:text-slate-300 text-xs overflow-auto max-h-[300px] font-medium min-h-[56px]"
            >
              {paymentResponse
                ? JSON.stringify(paymentResponse, null, 2)
                : "// La respuesta completa del SDK (incluyendo payloadHttp) aparecerá aquí."}
            </pre>
            {copiedMessage === "payment-message" && (
              <div className="copy-toast">¡Copiado! ✅</div>
            )}
          </div>
        </div>

        <div
          id="container-iframe"
          className={`relative z-10 w-full md:w-[540px] bg-white rounded-2xl overflow-hidden p-4 sm:p-6 shadow-xl transition-all duration-300 mt-2 ${
            integrationMethod.embebed ? "block" : "hidden"
          }`}
        >
          <div id="iframe-payment"></div>
        </div>
      </section>
    </div>
  );
};

export default Checkout;
