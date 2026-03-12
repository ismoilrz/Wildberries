import type React from "react";
import { useCart } from "../../context/cartContext";
import '../components.css'

const Toast: React.FC = () => {
  const { toast, setToast } = useCart();

  if (!toast.open) return null;

  return (
    <div className="toastWrap">
      <div className="toastBox" onClick={() => setToast({ open: false, message: "" })}>
        {toast.message}
      </div>
    </div>
  );
}

export default Toast;