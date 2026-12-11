import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchToken, fetchSignature, setOrder } from "../store/orderSlice";
import generateOrder from "../utils/generateOrder";
import getCurrentTransactionTime from "../utils/getCurrentTransactionTime";
import { buildPaymentConfig } from "../utils/buildPaymentConfig";

const PaymentButton = ({
  integrationMethod,
  renderOptions,
  urlRedirect,
  amount,
  orderOptions,
  facilitatorCode,
  actionForm,
  arrayMethodPay,
  lenguageSelect,
  appearance,
  customThemeEnabled,
  customTheme,
  customizeEnabled,
  customizeConfig,
  customData,
  configCurrency,
  processType,
  cardEnabled,
  cardData,
  cardToken,
  merchantBuyerId,
  urlIpn,
  billingData,
  shippingEnabled,
  shippingData,
  appSettings,
  onConfigSent,
  onResponseReceived,
}) => {
  const [isRendered, setIsRendered] = useState(false);
  const dispatch = useDispatch();
  const { transactionId, orderNumber, token, signature, status } = useSelector(
    (state) => state.order
  );

  // Function to fetch a fresh token
  const fetchNewToken = (txId, reqOrderStr) => {
    const activeCreds =
      configCurrency.currency === "PEN"
        ? appSettings?.credentials?.PEN
        : appSettings?.credentials?.USD;

    dispatch(
      fetchToken({
        transactionId: txId,
        orderData: {
          requestSource: "ECOMMERCE",
          merchantCode: configCurrency.merchantCode,
          orderNumber: reqOrderStr,
          publicKey: activeCreds?.publicKey || "VErethUtraQuxas57wuMuquprADrAHAb",
          amount,
          environment: appSettings?.environment || "sandbox",
        },
      })
    );
  };

  // Generar transactionId y token SOLO cuando cambian los campos que afectan al token
  useEffect(() => {
    setIsRendered(false);
    const { transactionId: newTxId, orderNumber: newOrderNumber } =
      generateOrder();
    dispatch(setOrder({ transactionId: newTxId, orderNumber: newOrderNumber }));
    fetchNewToken(newTxId, newOrderNumber);
  }, [amount, configCurrency, appSettings, dispatch]);

  const handlePayment = async () => {
    const containerSelector =
      renderOptions?.container?.trim() || "#iframe-payment";
    const containerWrapper = document.querySelector("#container-iframe");

    if (isRendered) {
      const containerDOM = document.querySelector(containerSelector);
      if (containerDOM) containerDOM.innerHTML = "";
      if (containerWrapper) containerWrapper.style.display = "";

      const { transactionId: newTxId, orderNumber: newOrderNumber } =
        generateOrder();
      dispatch(
        setOrder({ transactionId: newTxId, orderNumber: newOrderNumber })
      );
      fetchNewToken(newTxId, newOrderNumber);

      setIsRendered(false);
      return;
    }

    if (onResponseReceived) onResponseReceived(null);

    const container = document.querySelector(containerSelector);
    if (!container && integrationMethod.embebed) {
      console.error(`El contenedor ${containerSelector} no existe en el DOM.`);
      return;
    }

    if (integrationMethod.embebed && container) {
      if (containerWrapper) containerWrapper.style.display = "";
      container.style.backgroundColor = "white";
    }

    if (!token || !window.Izipay) {
      console.error("Izipay no está cargado o el token es inválido.");
      return;
    }

    const dateTimeTransaction = getCurrentTransactionTime();

    // Si es pay_card_selector, generar la firma HMAC-SHA256
    let cardSelectorSignature = signature;
    if (actionForm.payCardSelector) {
      const activeCreds =
        configCurrency.currency === "PEN"
          ? appSettings?.credentials?.PEN
          : appSettings?.credentials?.USD;

      const signatureResult = await dispatch(
        fetchSignature({
          dateTimeTransaction,
          transactionId,
          amount,
          currency: configCurrency.currency,
          merchantBuyerId,
          documentType: billingData.documentType,
          document: billingData.document,
          hashKey: activeCreds?.hashKey || "Xom5Hlt9eSWoylYuBrenIbOsTljEdefR",
        })
      ).unwrap();
      cardSelectorSignature = signatureResult.response.signature;
    }

    const paymentConfig = buildPaymentConfig({
      transactionId,
      orderNumber,
      dateTimeTransaction,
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
      cardSelectorSignature,
    });

    console.log("🟢 Configuración enviada a Izipay:", paymentConfig);
    if (onConfigSent) onConfigSent(paymentConfig);

    const checkout = new window.Izipay({ config: paymentConfig });

    const callbackResponsePayment = (response) => {
      console.log("🔹 Respuesta de Izipay (completa con payloadHttp):", response);

      // Mostrar respuesta completa SIN ocultar payloadHttp
      if (onResponseReceived) onResponseReceived(response);
      if (onConfigSent) onConfigSent(paymentConfig);

      if (containerWrapper && integrationMethod.embebed) {
        containerWrapper.style.display = "none";
      }
    };

    checkout.LoadForm({
      authorization: token,
      keyRSA: "RSA",
      callbackResponse: callbackResponsePayment,
    });

    setIsRendered(true);
  };

  // Dynamic button color based on theme
  const getButtonBg = () => {
    const hColor = appearance.hColor || "";
    const match = hColor.match(/bg-\[([^\]]+)\]/);
    return match ? match[1] : "#FF4240";
  };

  const getCurrencySymbol = () => {
    return configCurrency.currency === "USD" ? "$" : "S/";
  };

  return (
    <button
      type="button"
      onClick={handlePayment}
      className={`pay-button text-white ${
        isRendered ? "animate-pulse bg-emerald-500" : ""
      }`}
      style={{ backgroundColor: isRendered ? "#10b981" : getButtonBg() }}
      disabled={status === "loading"}
    >
      {status === "loading"
        ? "⏳ Generando token..."
        : isRendered
        ? "🔄 Generar nuevo token de sesión"
        : amount === ""
        ? "Ingresar Monto"
        : `${getCurrencySymbol()} ${amount} →`}
    </button>
  );
};

export default PaymentButton;
