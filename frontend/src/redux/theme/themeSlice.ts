import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Mode = "light" | "dark";
export type Color =
  | "default"
  | "blue"
  | "green"
  | "orange"
  | "red"
  | "rose"
  | "violet"
  | "yellow";

const defaultTheme = {
  mode: "dark" as Mode,
  color: "default" as Color,
};

function getInitialMode(): Mode {
  if (typeof window === "undefined") return defaultTheme.mode;
  const saved = localStorage.getItem("theme-mode");
  if (!saved) {
    localStorage.setItem("theme-mode", defaultTheme.mode);
    return defaultTheme.mode;
  }
  return saved as Mode;
}

function getInitialColor(): Color {
  if (typeof window === "undefined") return defaultTheme.color;
  const saved = localStorage.getItem("theme-color");
  if (!saved) {
    localStorage.setItem("theme-color", defaultTheme.color);
    return defaultTheme.color;
  }
  return (saved as Color) || defaultTheme.color;
}

function setModeColor(color: Color, mode: Mode): void {
  const root = document.documentElement;
  Array.from(root.classList)
    .filter((c) => c.startsWith("theme-"))
    .forEach((c) => root.classList.remove(c));

  if (color === "default") {
    root.classList.toggle("dark", mode === "dark");
  } else {
    let themeColor: string = `theme-${color}`;
    if (mode === "dark") themeColor += "-dark";
    root.classList.add(themeColor);
  }
}

type ThemeState = {
  mode: Mode;
  color: Color;
};

const initialState: ThemeState = {
  mode: getInitialMode(),
  color: getInitialColor(),
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    initTheme: (state) => {
      setModeColor(state.color, state.mode);
    },
    setMode: (state, action: PayloadAction<Mode>) => {
      state.mode = action.payload;
      localStorage.setItem("theme-mode", state.mode);
      setModeColor(state.color, state.mode);
    },
    setColor: (state, action: PayloadAction<Color>) => {
      state.color = action.payload;
      localStorage.setItem("theme-color", state.color);
      setModeColor(state.color, state.mode);
    },
  },
});

export const { setMode, setColor, initTheme } = themeSlice.actions;
export default themeSlice.reducer;
