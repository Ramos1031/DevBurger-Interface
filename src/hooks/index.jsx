import { CartProvider } from "./CartContext";
import { UseProvider } from "./UseContext";

const AppProvider = ({ children }) => {
    return (
        <UseProvider>
            <CartProvider>{children}</CartProvider>;
        </UseProvider>
    );
};


export default AppProvider;