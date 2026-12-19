import { createContext, useContext, useState } from 'react';
import OrderForm from './OrderForm';

const OrderFormContext = createContext(null);

// Tombol order di mana pun cukup memanggil useOrderForm().open() untuk membuka Form Order Singkat.
export const OrderFormProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  // source: nama asal form untuk Lead Meta Pixel; fromAd: pesan WA menyebut iklan.
  const [options, setOptions] = useState({});

  return (
    <OrderFormContext.Provider value={{ open: (opts = {}) => { setOptions(opts); setIsOpen(true); } }}>
      {children}
      <OrderForm isOpen={isOpen} onClose={() => setIsOpen(false)} {...options} />
    </OrderFormContext.Provider>
  );
};

export const useOrderForm = () => useContext(OrderFormContext);
