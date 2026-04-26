"use client";

import { ToastContainer, type ToastContainerProps } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Reutilizable: acepta y propaga todas las props al ToastContainer
export default function ToastNotification(props: ToastContainerProps) {
  return <ToastContainer {...props} />;
}
