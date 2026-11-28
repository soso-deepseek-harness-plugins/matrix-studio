import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
const PATH = {
    media: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5z" }), _jsx("path", { d: "M3.5 12 12 16.5 20.5 12" }), _jsx("path", { d: "M3.5 16 12 20.5 20.5 16" })] })),
    commerce: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M6.5 8h11l-.8 11.2a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6.5 8z" }), _jsx("path", { d: "M9 8V6.2A3 3 0 0 1 12 3.2 3 3 0 0 1 15 6.2V8" })] })),
    office: (_jsxs(_Fragment, { children: [_jsx("rect", { x: "3", y: "7", width: "18", height: "13", rx: "2" }), _jsx("path", { d: "M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" }), _jsx("path", { d: "M3 12.5h18" })] })),
    stock: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M4 19V5" }), _jsx("path", { d: "M4 19h16" }), _jsx("path", { d: "m7.5 14.5 3.2-4 2.6 2.4L19.5 7" })] })),
    xhs: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M6 4.5h9.5A2.5 2.5 0 0 1 18 7v12.5H8.5A2.5 2.5 0 0 0 6 22V4.5z" }), _jsx("path", { d: "M6 19.5A2.5 2.5 0 0 1 8.5 17H18" })] })),
    wx: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M6.2 17.6 4 20.2l.7-3.2A7.2 7.2 0 1 1 12.2 19a7.4 7.4 0 0 1-6-1.4z" }), _jsx("path", { d: "M9 11.2h.01M13.2 11.2h.01" })] })),
    config: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M4 7h3" }), _jsx("path", { d: "M13 7h7" }), _jsx("circle", { cx: "9", cy: "7", r: "2.15" }), _jsx("path", { d: "M4 12h8" }), _jsx("path", { d: "M18 12h2" }), _jsx("circle", { cx: "15", cy: "12", r: "2.15" }), _jsx("path", { d: "M4 17h2" }), _jsx("path", { d: "M12 17h8" }), _jsx("circle", { cx: "8", cy: "17", r: "2.15" })] })),
    discover: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "12", r: "8.25" }), _jsx("path", { d: "m14.8 9.2-1.2 4.4-4.4 1.2 1.2-4.4 4.4-1.2z" })] })),
    create: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M4 20h4l10.2-10.2a1.8 1.8 0 0 0-2.5-2.6L5.5 17.4 4 20z" }), _jsx("path", { d: "m13.2 6.8 2.6 2.6" })] })),
    plus: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M12 5v14" }), _jsx("path", { d: "M5 12h14" })] })),
    search: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "11", cy: "11", r: "6.25" }), _jsx("path", { d: "m16 16 4 4" })] })),
    pin: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M8 4.5h8l-1 5.2 2.2 2.3H6.8L9 9.7 8 4.5z" }), _jsx("path", { d: "M12 12v7.5" })] })),
    check: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "12", r: "8.25" }), _jsx("path", { d: "m8.2 12.2 2.6 2.6 5-5.2" })] })),
    alert: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "12", r: "8.25" }), _jsx("path", { d: "M12 8v4.5" }), _jsx("path", { d: "M12 16.2h.01" })] })),
    file: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M7 3.5h6.8L19 8.8V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7.5 3.5H7z" }), _jsx("path", { d: "M13.5 3.8V9H18.7" }), _jsx("path", { d: "M9 13h6.5" }), _jsx("path", { d: "M9 16.5h4.5" })] })),
    plug: (_jsxs(_Fragment, { children: [_jsx("path", { d: "M8.5 7.5v4" }), _jsx("path", { d: "M15.5 7.5v4" }), _jsx("path", { d: "M7 11.5h10v1.8a5 5 0 0 1-10 0v-1.8z" }), _jsx("path", { d: "M12 18.3V21" })] })),
    user: (_jsxs(_Fragment, { children: [_jsx("circle", { cx: "12", cy: "8.2", r: "3.1" }), _jsx("path", { d: "M5.6 19.4a6.4 6.4 0 0 1 12.8 0" })] })),
};
export function Glyph({ name, size = 15 }) {
    return (_jsx("svg", { className: "matrix-studio-glyph", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: PATH[name] }));
}
//# sourceMappingURL=glyphs.js.map