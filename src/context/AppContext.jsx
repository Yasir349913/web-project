import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";

const AppContext = createContext(null);

const initialState = {
  theme: "light",
  ui: { cartOpen: false },
  cart: { items: [] }, // {id,title,price,image,qty}
  messages: [], // contact submissions
};

function cartTotal(items) {
  return items.reduce((sum, it) => sum + it.price * it.qty, 0);
}

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };

    case "TOGGLE_CART":
      return { ...state, ui: { ...state.ui, cartOpen: !state.ui.cartOpen } };

    case "ADD_TO_CART": {
      const exists = state.cart.items.find((x) => x.id === action.payload.id);
      const items = exists
        ? state.cart.items.map((x) =>
            x.id === action.payload.id ? { ...x, qty: x.qty + 1 } : x,
          )
        : [{ ...action.payload, qty: 1 }, ...state.cart.items];

      return {
        ...state,
        cart: { ...state.cart, items },
        ui: { ...state.ui, cartOpen: true },
      };
    }

    case "INC_QTY": {
      const items = state.cart.items.map((x) =>
        x.id === action.id ? { ...x, qty: x.qty + 1 } : x,
      );
      return { ...state, cart: { ...state.cart, items } };
    }

    case "DEC_QTY": {
      const items = state.cart.items.map((x) =>
        x.id === action.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x,
      );
      return { ...state, cart: { ...state.cart, items } };
    }

    case "REMOVE_FROM_CART": {
      const items = state.cart.items.filter((x) => x.id !== action.id);
      return { ...state, cart: { ...state.cart, items } };
    }

    case "ADD_MESSAGE":
      return { ...state, messages: [action.payload, ...state.messages] };

    case "CLEAR_MESSAGES":
      return { ...state, messages: [] };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Apply theme to body (useEffect requirement)
  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(state.theme);
  }, [state.theme]);

  const api = useMemo(() => {
    const total = cartTotal(state.cart.items);
    const count = state.cart.items.reduce((s, it) => s + it.qty, 0);

    return {
      state,
      cartTotal: total,
      cartCount: count,
      toggleTheme: () => dispatch({ type: "TOGGLE_THEME" }),
      toggleCart: () => dispatch({ type: "TOGGLE_CART" }),
      addToCart: (product) =>
        dispatch({ type: "ADD_TO_CART", payload: product }),
      incQty: (id) => dispatch({ type: "INC_QTY", id }),
      decQty: (id) => dispatch({ type: "DEC_QTY", id }),
      removeFromCart: (id) => dispatch({ type: "REMOVE_FROM_CART", id }),
      addMessage: (payload) => dispatch({ type: "ADD_MESSAGE", payload }),
      clearMessages: () => dispatch({ type: "CLEAR_MESSAGES" }),
    };
  }, [state]);

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
